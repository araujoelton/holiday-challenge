import { parseISO } from "date-fns";
import type { Holiday, HolidayFilterOptions } from "@/types/holiday";
import { formatFilterDate } from "@/utils/date";

export const applyHolidayFilters = (
  holidays: Holiday[],
  options: HolidayFilterOptions
): Holiday[] => {
  const normalizedSearch = options.appliedSearchTerm.trim().toLowerCase();
  const selectedDateValue = options.selectedDate
    ? formatFilterDate(options.selectedDate)
    : null;

  const filtered = holidays.filter((holiday) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      holiday.name.toLowerCase().includes(normalizedSearch);

    const matchesType =
      options.selectedType === "all" || holiday.type === options.selectedType;

    const matchesDate =
      selectedDateValue === null || holiday.date === selectedDateValue;

    return matchesSearch && matchesType && matchesDate;
  });

  const sorted = [...filtered].sort((left, right) => {
    const leftDate = parseISO(left.date).getTime();
    const rightDate = parseISO(right.date).getTime();

    if (leftDate === rightDate) {
      return left.name.localeCompare(right.name);
    }

    return options.sortOrder === "asc"
      ? leftDate - rightDate
      : rightDate - leftDate;
  });

  return sorted;
};
