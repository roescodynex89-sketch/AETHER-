import type { ErrorRequestHandler } from "express";
import { AppError } from "../lib/app-error";

function isMalformedJson(error: unknown): boolean {
  return error instanceof SyntaxError && Reflect.get(error, "status") === 400;
}

function isPayloadTooLarge(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    Reflect.get(error, "type") === "entity.too.large"
  );
}

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (isMalformedJson(error)) {
    response.status(400).json({
      error: {
        code: "MALFORMED_JSON",
        message: "Request body must be valid JSON.",
      },
    });
    return;
  }

  if (isPayloadTooLarge(error)) {
    response.status(413).json({
      error: {
        code: "PAYLOAD_TOO_LARGE",
        message: "Request body must not exceed 16 KiB.",
      },
    });
    return;
  }

  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      error: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
      },
    });
    return;
  }

  console.error(
    JSON.stringify({
      level: "error",
      event: "unhandled_request_error",
      errorName: error instanceof Error ? error.name : "UnknownError",
    }),
  );

  response.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected error occurred.",
    },
  });
};
