const SIZES = [
  { uk: 6, eu: 39, us: 7, cm: "24.5" },
  { uk: 6.5, eu: 40, us: 7.5, cm: "25.0" },
  { uk: 7, eu: 40.5, us: 8, cm: "25.4" },
  { uk: 7.5, eu: 41, us: 8.5, cm: "25.7" },
  { uk: 8, eu: 42, us: 9, cm: "26.0" },
  { uk: 8.5, eu: 42.5, us: 9.5, cm: "26.7" },
  { uk: 9, eu: 43, us: 10, cm: "27.0" },
  { uk: 9.5, eu: 44, us: 10.5, cm: "27.3" },
  { uk: 10, eu: 44.5, us: 11, cm: "27.9" },
  { uk: 10.5, eu: 45, us: 11.5, cm: "28.3" },
  { uk: 11, eu: 45.5, us: 12, cm: "28.6" },
  { uk: 11.5, eu: 46, us: 12.5, cm: "29.0" },
  { uk: 12, eu: 47, us: 13, cm: "29.4" },
];

const nav = document.getElementById("nav");
const toggle = document.querySelector(".menu-toggle");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function renderChart() {
  const body = document.getElementById("chart-body");
  if (!body) return;
  body.innerHTML = SIZES.map(
    (row) =>
      `<tr><td>${row.uk}</td><td>${row.eu}</td><td>${row.us}</td><td>${row.cm}</td></tr>`
  ).join("");
}

function bindConverter() {
  const select = document.getElementById("uk");
  if (!select) return;
  const eu = document.querySelector("[data-eu]");
  const us = document.querySelector("[data-us]");
  const cm = document.querySelector("[data-cm]");

  const paint = () => {
    const row = SIZES.find((item) => String(item.uk) === select.value);
    if (!row) return;
    eu.textContent = row.eu;
    us.textContent = row.us;
    cm.textContent = `${row.cm}cm`;
  };

  select.addEventListener("change", paint);
  paint();
}

function bindWaitlist() {
  const form = document.querySelector("form[name='xix-waitlist']");
  const success = document.getElementById("waitlist-success");
  if (!form || !success) return;

  form.addEventListener("submit", async (event) => {
    const hosted = Boolean(form.getAttribute("data-netlify"));
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    delete payload["bot-field"];

    const existing = JSON.parse(localStorage.getItem("xix-waitlist") || "[]");
    existing.push({ ...payload, at: new Date().toISOString() });
    localStorage.setItem("xix-waitlist", JSON.stringify(existing));

    if (window.location.hostname === "localhost" || window.location.protocol === "file:") {
      event.preventDefault();
      form.classList.add("hidden");
      success.classList.add("show");
      return;
    }

    if (hosted && window.location.hostname.includes("netlify")) {
      return;
    }

    event.preventDefault();
    form.classList.add("hidden");
    success.classList.add("show");
  });
}

renderChart();
bindConverter();
bindWaitlist();
