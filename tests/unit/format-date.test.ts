import { formatDate } from "@/lib/format-date";
import { describe, expect, it } from "vitest";

describe("formatDate", () => {
  it("is empty without any dates", () => {
    expect(formatDate()).toBe("");
    expect(formatDate(undefined, undefined)).toBe("");
  });

  it("is empty without a start date, even with an end date", () => {
    expect(formatDate(undefined, "12-01-2022")).toBe("");
  });

  it("shows a single month when start and end match", () => {
    expect(formatDate("11-01-2022", "11-01-2022")).toBe("Nov 2022");
  });

  it("shows a range", () => {
    expect(formatDate("05-01-2022", "07-01-2022")).toBe("May 2022 - Jul 2022");
  });

  it("shows a range across years", () => {
    expect(formatDate("10-01-2021", "01-01-2022")).toBe("Oct 2021 - Jan 2022");
  });

  it("marks a missing end date as ongoing", () => {
    expect(formatDate("11-01-2022")).toBe("Nov 2022 - Present");
  });

  it("accepts single-digit months", () => {
    expect(formatDate("9-01-2024", "12-01-2024")).toBe("Sep 2024 - Dec 2024");
  });
});
