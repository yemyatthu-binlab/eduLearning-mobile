import { GET_SCREEN_BY_ID_QUERY_KEY } from "@/constants/queryKeys";
import { useQuery } from "@tanstack/react-query";
import { screenService } from "../services/screen.service";
import { IGenericResponse } from "../types/common";
import { IScreen } from "../types/modules";

const useGetScreenById = ({ id }: { id: string }) => {
  return useQuery<IGenericResponse<IScreen>, Error>({
    queryKey: [GET_SCREEN_BY_ID_QUERY_KEY, id],
    queryFn: () => screenService.findByID(id),
    enabled: !!id,
  });
};

export default useGetScreenById;
