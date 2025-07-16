import api from "@/lib/axios";
import { formatApiPath } from "@/utils/helper";

export const loginUser = async (credentials: {
  username: string;
  password?: string;
}): Promise<EduLearning.LoginResponse> => {
  const { data } = await api.post<EduLearning.LoginResponse>(
    formatApiPath("user/login", { useAppPrefix: false }),
    credentials
  );
  return data;
};

export const verifyToken =
  async (): Promise<EduLearning.VerifyTokenResponse> => {
    const { data } = await api.get<EduLearning.VerifyTokenResponse>(
      formatApiPath("user/verify-token")
    );
    return data;
  };
