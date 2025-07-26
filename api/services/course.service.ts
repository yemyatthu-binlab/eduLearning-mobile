import api from "@/lib/axios";
import { formatApiPath } from "@/utils/helper";
import httpClient from "../client/httpclient";
import { courses_api } from "../config/endpoint";
import { IGenericPaginatedResponse, IGenericResponse } from "../types/common";
import { ICourse, TrackProgressParams } from "../types/courses";

export const courseService = {
  all: async ({
    pageParam = 1,
    limit = 10,
    userId,
  }: {
    pageParam?: number;
    limit?: number;
    userId: string;
  }) => {
    const response = await httpClient.get<IGenericPaginatedResponse<ICourse>>(
      formatApiPath(`${courses_api}`),
      {
        params: { userId, page: pageParam, limit },
      }
    );
    return response.data;
  },
  trackCourseProgress: async ({ userId, payload }: TrackProgressParams) => {
    const { data } = await api.post<{
      data: { moduleProgress: number; courseProgress: number };
      success: boolean;
    }>(formatApiPath(`/progress/${userId}/track`), payload);
    return data;
  },
  getCourseProgress: async ({
    userId,
    courseId,
  }: {
    userId: string;
    courseId: string;
  }) => {
    const { data } = await api.get<
      IGenericResponse<EduLearning.CourseProgress>
    >(formatApiPath(`/progress/${userId}/course/${courseId}`));
    return data.data;
  },
};
