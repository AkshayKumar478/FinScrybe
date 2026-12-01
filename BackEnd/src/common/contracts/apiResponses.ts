export interface ApiErrorDetail {
  field?: string;
  message: string;
}

export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

export type ApiSuccess<T> = {
  success: true;
  message: string;
  data: T;
  errors: null;
  meta?: ApiMeta;
};

export type ApiFailure = {
  success: false;
  message: string;
  data: null;
  errors: ApiErrorDetail[] | null;
  code: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;
