import api from "@/lib/axios";
import { ChangePasswordSchemaType } from "@/schema/profileSchema";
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

type ChangePasswordPayload = ChangePasswordSchemaType & { userId: string };

export const changePassword = async (
  payload: ChangePasswordPayload
): Promise<{ success: boolean; message: string }> => {
  const { data } = await api.post(
    formatApiPath("user/change-password"),
    payload
  );
  return data;
};

export const deleteAccount = async (): Promise<{
  success: boolean;
  message: string;
}> => {
  const { data } = await api.delete(formatApiPath("user/deactivate-user"));
  return data;
};
