export interface IPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IGenericPaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: IPagination;
}

export interface IGenericResponse<T> {
  success: boolean;
  data: T;
}
