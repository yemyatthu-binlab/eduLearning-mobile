import api from "@/lib/axios";

export const loginUser = async (credentials: {
  username: string;
  password?: string;
}): Promise<EduLearning.LoginResponse> => {
  const { data } = await api.post<EduLearning.LoginResponse>(
    "/user/login",
    credentials
  );
  return data;
};

export const verifyToken = async (): Promise<EduLearning.VerifyTokenResponse> => {
  const { data } = await api.get<EduLearning.VerifyTokenResponse>(
    "/user/verify-token"
  );
  return data;
};
