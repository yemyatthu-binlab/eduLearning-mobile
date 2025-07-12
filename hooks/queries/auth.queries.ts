import { verifyToken } from "@/api/services/auth.services";
import { useQuery } from "@tanstack/react-query";

export const useVerifyToken = ({ enabled }: { enabled: boolean }) => {
  return useQuery({
    queryKey: ["verify-token"],
    queryFn: verifyToken,
    enabled: enabled,
    retry: 1,
  });
};
