import { applyHolidayFilters } from "@/utils/holidayFilters";

describe("applyHolidayFilters", () => {
  const holidays = [
    { id: "1", name: "Alpha National", date: "2025-01-01", type: "national" as const },
    { id: "2", name: "Beta Municipal", date: "2025-12-25", type: "municipal" as const },
    { id: "3", name: "Gamma National", date: "2025-12-25", type: "national" as const },
  ];

  it("filters by search term", () => {
    const result = applyHolidayFilters(holidays, {
      appliedSearchTerm: "beta",
      selectedType: "all",
      selectedDate: null,
      sortOrder: "asc",
    });

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Beta Municipal");
  });

  it("filters by type", () => {
    const result = applyHolidayFilters(holidays, {
      appliedSearchTerm: "",
      selectedType: "national",
      selectedDate: null,
      sortOrder: "asc",
    });

    expect(result).toHaveLength(2);
    expect(result.every((holiday) => holiday.type === "national")).toBe(true);
  });

  it("filters by date", () => {
    const result = applyHolidayFilters(holidays, {
      appliedSearchTerm: "",
      selectedType: "all",
      selectedDate: new Date(2025, 11, 25),
      sortOrder: "asc",
    });

    expect(result).toHaveLength(2);
    expect(result.every((holiday) => holiday.date === "2025-12-25")).toBe(true);
  });

  it("sorts results by date descending when requested", () => {
    const result = applyHolidayFilters(holidays, {
      appliedSearchTerm: "",
      selectedType: "all",
      selectedDate: null,
      sortOrder: "desc",
    });

    expect(result[0].date).toBe("2025-12-25");
    expect(result[result.length - 1].date).toBe("2025-01-01");
  });
});
