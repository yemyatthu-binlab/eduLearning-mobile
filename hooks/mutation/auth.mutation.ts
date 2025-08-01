import {
  changePassword,
  deleteAccount,
  loginUser,
} from "@/api/services/auth.services";
import { useMutation } from "@tanstack/react-query";

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: changePassword,
  });
};
export const useDeleteAccount = () => {
  return useMutation({
    mutationFn: deleteAccount,
  });
};
