import axios from "axios";
import { ApiError } from "@/lib/api";

export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (error instanceof ApiError) {
    return error.message || fallback;
  }

  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (data && typeof data === "object") {
      const record = data as Record<string, unknown>;
      const message = record.message ?? record.title ?? record.detail;

      if (typeof message === "string" && message.trim()) {
        return message;
      }
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

export function getValidationErrors(error: unknown): Record<string, string> {
  if (!(error instanceof ApiError)) return {};

  const validation = error.validation;

  if (!validation || typeof validation !== "object") return {};

  const result: Record<string, string> = {};

  for (const [field, value] of Object.entries(
    validation as Record<string, unknown>,
  )) {
    if (typeof value === "string") {
      result[field] = value;
    } else if (Array.isArray(value)) {
      const firstString = value.find((item) => typeof item === "string");
      if (typeof firstString === "string") result[field] = firstString;
    }
  }

  return result;
}
