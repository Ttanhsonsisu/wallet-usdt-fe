import axiosClient from "../config/axiosClient";
import { authRoute } from "../routes";

export const authService = {
  login: (data: { email: string; password: string }) =>
    axiosClient.post(authRoute.login, data),

  register: (data: { name: string; email: string; password: string }) =>
    axiosClient.post(authRoute.register, data),

  getProfile: () => axiosClient.get(authRoute.profile),
};
