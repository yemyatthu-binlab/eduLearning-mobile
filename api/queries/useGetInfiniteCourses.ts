import { GET_INFINITE_COURSES_QUERY_KEY } from "@/constants/queryKeys";
import { useInfiniteQuery } from "@tanstack/react-query";
import { courseService } from "../services/course.service";
import { IGenericPaginatedResponse } from "../types/common";
import { ICourse } from "../types/courses";

const limit = 5;

const useGetInfiniteCourses = ({ userId }: { userId: string }) => {
  return useInfiniteQuery<IGenericPaginatedResponse<ICourse>>({
    queryKey: [GET_INFINITE_COURSES_QUERY_KEY],
    queryFn: async ({ pageParam }) =>
      courseService.all({ userId, pageParam: pageParam as number, limit }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const currentPage = lastPage.pagination.page;
      const totalPages = lastPage.pagination.totalPages;

      if (lastPage.data.length === 0 || currentPage >= totalPages) {
        return undefined;
      }

      return currentPage + 1;
    },
  });
};

export default useGetInfiniteCourses;
