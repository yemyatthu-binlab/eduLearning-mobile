import { GET_INFINITE_MODULES_QUERY_KEY } from "@/constants/queryKeys";
import { useInfiniteQuery } from "@tanstack/react-query";
import { moduleService } from "../services/module.service";
import { IGenericPaginatedResponse } from "../types/common";
import { IModule } from "../types/modules";

const limit = 10;

const useGetInfiniteModules = ({ courseId }: { courseId: string }) => {
  return useInfiniteQuery<IGenericPaginatedResponse<IModule>>({
    queryKey: [GET_INFINITE_MODULES_QUERY_KEY, { courseId }],
    queryFn: async ({ pageParam }) =>
      moduleService.all({ courseId, pageParam: pageParam as number, limit }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const currentPage = lastPage.pagination.page;
      const totalPages = lastPage.pagination.totalPages;

      if (lastPage.data.length === 0 || currentPage >= totalPages) {
        return undefined;
      }

      return currentPage + 1;
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
    gcTime: Infinity,
    enabled: !!courseId,
  });
};

export default useGetInfiniteModules;
