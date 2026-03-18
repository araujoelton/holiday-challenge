const TOKEN_KEY = "holiday_challenge_token";

const canUseStorage = () => typeof window !== "undefined";

export const tokenStorage = {
  getToken(): string | null {
    if (!canUseStorage()) {
      return null;
    }

    return window.localStorage.getItem(TOKEN_KEY);
  },

  setToken(token: string): void {
    if (!canUseStorage()) {
      return;
    }

    window.localStorage.setItem(TOKEN_KEY, token);
  },

  clearToken(): void {
    if (!canUseStorage()) {
      return;
    }

    window.localStorage.removeItem(TOKEN_KEY);
  },
};
