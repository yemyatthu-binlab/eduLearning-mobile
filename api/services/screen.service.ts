import { formatApiPath } from "@/utils/helper";
import httpClient from "../client/httpclient";
import { screen_by_id_api } from "../config/endpoint";
import { IGenericResponse } from "../types/common";
import { IScreen } from "../types/modules";

export const screenService = {
  findByID: async (id: string) => {
    const response = await httpClient.get<IGenericResponse<IScreen>>(
      formatApiPath(`${screen_by_id_api}/` + id)
    );
    return response.data;
  },
};
