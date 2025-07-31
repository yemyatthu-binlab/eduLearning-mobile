import { formatApiPath } from "@/utils/helper";
import httpClient from "../client/httpclient";
import { modules_api } from "../config/endpoint";
import { IGenericPaginatedResponse } from "../types/common";
import { IModule } from "../types/modules";

export const moduleService = {
  all: async ({
    pageParam = 1,
    limit = 10,
    courseId,
  }: {
    pageParam?: number;
    limit?: number;
    courseId: string;
  }) => {
    const response = await httpClient.get<IGenericPaginatedResponse<IModule>>(
      formatApiPath(modules_api),
      {
        params: { courseId, page: pageParam, limit },
      }
    );
    return response.data;
  },
};
