import { courseService } from "@/api/services/course.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useTrackProgress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: courseService.trackCourseProgress,
    retry: 1,
    onSuccess: (data, variables) => {
      const {
        payload: { courseId, moduleId },
      } = variables;
      const queryKey = ["courseProgress", courseId, variables.userId];

      queryClient.setQueryData(
        queryKey,
        (oldData: EduLearning.CourseProgress) => {
          if (!oldData) {
            return oldData;
          }

          console.log("oldData::", oldData);

          const updatedModules = oldData.modules.map((module) => {
            if (module.moduleId === moduleId) {
              return {
                ...module,
                progressPercent: data.data.moduleProgress,
              };
            }
            return module;
          });

          return {
            ...oldData,
            overallProgressPercent: data.data.courseProgress,
            modules: updatedModules,
          };
        }
      );

      queryClient.invalidateQueries({
        queryKey: ["courseProgress", courseId],
      });
    },
    onError: (error) => {
      console.error("Failed to track progress:", error);
    },
  });
};
