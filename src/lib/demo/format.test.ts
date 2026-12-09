import { describe, expect, it } from "vitest";
import { formatDemoShortDate } from "@/lib/demo/format";

// Wednesday, May 13, 2026 at 14:00 in Buenos Aires.
const appointmentStart = new Date("2026-05-13T17:00:00.000Z");

describe("formatDemoShortDate", () => {
  it("formats the practice-local weekday, day, and month without the year", () => {
    expect(formatDemoShortDate(appointmentStart, "es")).toBe("Mié 13 may");
    expect(formatDemoShortDate(appointmentStart, "en")).toBe("Wed 13 May");
  });

  it("uses the practice time zone near midnight UTC", () => {
    const lateEvening = new Date("2026-05-13T02:30:00.000Z");

    expect(formatDemoShortDate(lateEvening, "en")).toBe("Tue 12 May");
  });
});
