"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { authService } from "@/services/authService";
import { holidayService } from "@/services/holidayService";
import { tokenStorage } from "@/services/tokenStorage";
import type { Holiday } from "@/types/holiday";
import { formatFilterDate } from "@/utils/date";

const DEFAULT_USERNAME = process.env.NEXT_PUBLIC_AUTH_USERNAME || "admin";
const DEFAULT_PASSWORD = process.env.NEXT_PUBLIC_AUTH_PASSWORD || "admin123";
const AUTH_ERROR_MESSAGE =
  "Falha na autenticacao. Verifique as credenciais do backend.";
const LOAD_ERROR_MESSAGE =
  "Nao foi possivel carregar os feriados agora. Tente novamente.";

interface HolidayDataState {
  holidays: Holiday[];
  isLoading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

const ensureToken = async (): Promise<void> => {
  const existingToken = tokenStorage.getToken();
  if (existingToken) {
    return;
  }

  const response = await authService.login({
    username: DEFAULT_USERNAME,
    password: DEFAULT_PASSWORD,
  });

  tokenStorage.setToken(response.token);
};

const hasStatusCode = (error: unknown, statusCode: number): boolean =>
  axios.isAxiosError(error) && error.response?.status === statusCode;

const isNotFoundError = (error: unknown): boolean => hasStatusCode(error, 404);

const isUnauthorizedError = (error: unknown): boolean =>
  hasStatusCode(error, 401);

const loadHolidays = async (selectedDate?: Date | null): Promise<Holiday[]> => {
  if (selectedDate) {
    return holidayService.getHolidaysByDate(formatFilterDate(selectedDate));
  }

  return holidayService.getHolidays();
};

const loadHolidaysWithRetry = async (
  selectedDate?: Date | null
): Promise<Holiday[]> => {
  await ensureToken();

  try {
    return await loadHolidays(selectedDate);
  } catch (error) {
    if (!isUnauthorizedError(error)) {
      throw error;
    }

    tokenStorage.clearToken();

    try {
      await ensureToken();
      return await loadHolidays(selectedDate);
    } catch (retryError) {
      if (isNotFoundError(retryError)) {
        return [];
      }

      throw new Error(AUTH_ERROR_MESSAGE);
    }
  }
};

export const useHolidayData = (selectedDate?: Date | null): HolidayDataState => {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await loadHolidaysWithRetry(selectedDate);
      setHolidays(response);
    } catch (err) {
      if (isNotFoundError(err)) {
        setHolidays([]);
        return;
      }

      if (err instanceof Error && err.message === AUTH_ERROR_MESSAGE) {
        setError(AUTH_ERROR_MESSAGE);
        return;
      }

      setError(LOAD_ERROR_MESSAGE);
    } finally {
      setIsLoading(false);
    }
  }, [selectedDate]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  return {
    holidays,
    isLoading,
    error,
    reload: loadData,
  };
};
