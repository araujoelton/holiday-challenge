import { apiClient } from "@/services/apiClient";
import type { Holiday } from "@/types/holiday";

export const holidayService = {
  async getHolidays(year?: number): Promise<Holiday[]> {
    const { data } = await apiClient.get<Holiday[]>("/api/holidays", {
      params: year ? { year } : undefined,
    });

    return data;
  },

  async getHolidaysByDate(date: string): Promise<Holiday[]> {
    const { data } = await apiClient.get<Holiday[]>(`/api/holidays/${date}`);
    return data;
  },
};
