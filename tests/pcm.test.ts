import { describe, expect, it } from "vitest";
import { floatToInt16, int16ToFloat, resampleLinear, rms } from "../src/lib/audio/pcm";
import { clubFrequency, initials } from "../src/lib/format";

describe("pcm helpers", () => {
  it("round-trips int16 conversion", () => {
    const original = new Float32Array([0, 0.5, -0.5, 1, -1]);
    const back = int16ToFloat(floatToInt16(original));
    for (let i = 0; i < original.length; i += 1) {
      expect(Math.abs(back[i] - original[i])).toBeLessThan(0.0001);
    }
  });

  it("resamples a constant signal without changing amplitude", () => {
    const input = new Float32Array(48).fill(0.25);
    const out = resampleLinear(input, 48000, 24000);
    expect(out.length).toBe(24);
    expect(rms(out)).toBeCloseTo(0.25, 5);
  });
});

describe("format helpers", () => {
  it("builds initials and frequencies", () => {
    expect(initials("Danny Crowe")).toBe("DC");
    expect(initials("Clubcast")).toBe("CL");
    expect(clubFrequency("riverside-netball")).toMatch(/^\d+\.\d$/);
  });
});
