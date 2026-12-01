import type { ApiErrorDetail, ApiMeta, ApiResponse } from "../contracts/apiResponses";
import { GeneralMessage } from "../constants/messages";

export const successResponse = <T>(
  data: T,
  message: string = GeneralMessage.SUCCESS,
  meta?: ApiMeta
): ApiResponse<T> => ({
  success: true,
  message,
  data,
  errors: null,
  ...(meta ? { meta } : {}),
});

export const failureResponse = (
  message: string,
  code: string,
  errors: ApiErrorDetail[] | null = null
) => ({
  success: false as const,
  message,
  data: null,
  errors,
  code,
});

export const responseMessage = (data: unknown): string => {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string"
  ) {
    return data.message;
  }

  return GeneralMessage.SUCCESS;
};
