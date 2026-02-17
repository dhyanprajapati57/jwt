import { getToken } from "../utils/token";

export const useAuth = () => {
  const token = getToken();

  return {
    isAuthenticated: !!token,
  };
};
