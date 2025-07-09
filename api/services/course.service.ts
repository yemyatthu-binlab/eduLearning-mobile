import httpClient from "../client/httpclient";
import { courses_api } from "../config/endpoint";
import { IGenericPaginatedResponse } from "../types/common";
import { ICourse } from "../types/courses";

export const courseService = {
  all: async ({
    pageParam = 1,
    limit = 10,
  }: {
    pageParam?: number;
    limit?: number;
  }) => {
    const response = await httpClient.get<IGenericPaginatedResponse<ICourse>>(
      `${courses_api}`,
      {
        params: { page: pageParam, limit },
      }
    );
    return response.data;
  },
};
