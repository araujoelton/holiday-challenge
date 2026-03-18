import { format, parseISO } from "date-fns";

export const API_DATE_FORMAT = "yyyy-MM-dd";
export const DISPLAY_DATE_FORMAT = "dd/MM/yyyy";

export const formatHolidayDate = (dateValue: string): string =>
  format(parseISO(dateValue), DISPLAY_DATE_FORMAT);

export const formatFilterDate = (date: Date): string =>
  format(date, API_DATE_FORMAT);
