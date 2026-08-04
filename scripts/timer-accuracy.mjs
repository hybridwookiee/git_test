import { chromium } from 'playwright'

function parseTimer(text) {
  const m = text.trim().match(/^(\d{2}):(\d{2})(?:\.(\d))?$/)
  if (!m) throw new Error(`Bad timer text: ${text}`)
  const minutes = Number(m[1])
  const seconds = Number(m[2])
  const tenths = m[3] == null ? 0 : Number(m[3])
  return minutes * 60_000 + seconds * 1000 + tenths * 100
}

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
await page.evaluate(() => localStorage.clear())
await page.reload({ waitUntil: 'networkidle' })

await page.getByRole('button', { name: /start hang/i }).click()
await page.getByText('HANGING', { exact: true }).waitFor({ timeout: 10_000 })

const hangStart = Date.now()
await page.waitForTimeout(6000)

const digits = page.locator('.timer-digits')
const displayBeforeClick = await digits.innerText()
const wallElapsed = Date.now() - hangStart

await page.getByRole('button', { name: /drop & log/i }).click()
await page.getByText(/hang logged|goal reached|new personal best/i).waitFor()

const resultDigits = await digits.innerText()
const resultNote = await page.locator('.result-note').innerText()

const displayMs = parseTimer(displayBeforeClick)
const loggedMs = parseTimer(resultDigits)

console.log(
  JSON.stringify(
    {
      displayBeforeClick,
      resultDigits,
      resultNote,
      wallElapsedMs: wallElapsed,
      displayMs,
      loggedMs,
      displayVsLoggedDiffMs: Math.abs(displayMs - loggedMs),
      wallVsLoggedDiffMs: Math.abs(wallElapsed - loggedMs),
      passDisplayMatch: Math.abs(displayMs - loggedMs) <= 1500,
      passWallMatch: Math.abs(wallElapsed - loggedMs) <= 1500,
    },
    null,
    2,
  ),
)

await browser.close()

if (Math.abs(displayMs - loggedMs) > 1500 || Math.abs(wallElapsed - loggedMs) > 1500) {
  process.exit(1)
}
