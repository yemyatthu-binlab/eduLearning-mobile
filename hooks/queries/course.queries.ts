import { courseService } from "@/api/services/course.service";
import { useQuery } from "@tanstack/react-query";

export const useGetCourseProgress = ({
  enabled,
  courseId,
  userId,
}: {
  enabled: boolean;
  courseId: string;
  userId: string;
}) => {
  return useQuery({
    queryKey: ["courseProgress", courseId, userId],
    queryFn: () => courseService.getCourseProgress({ userId, courseId }),
    enabled: enabled,
    retry: 1,
    gcTime: Infinity,
  });
};
