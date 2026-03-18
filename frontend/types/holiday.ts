export type HolidayType = "national" | "municipal";
export type SortOrder = "asc" | "desc";

export interface Holiday {
  id: string;
  name: string;
  date: string;
  type: HolidayType;
}

export interface HolidayFilterOptions {
  appliedSearchTerm: string;
  selectedType: HolidayType | "all";
  selectedDate: Date | null;
  sortOrder: SortOrder;
}
