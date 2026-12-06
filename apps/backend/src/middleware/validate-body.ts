import type { RequestHandler } from "express";
import { z } from "zod";
import { AppError } from "../lib/app-error";

export function validateBody<TSchema extends z.ZodType>(
  schema: TSchema,
): RequestHandler<
  Record<string, string>,
  unknown,
  z.output<TSchema>
> {
  return (request, _response, next) => {
    const result = schema.safeParse(request.body);

    if (!result.success) {
      next(
        new AppError(
          422,
          "VALIDATION_ERROR",
          "Request validation failed.",
          result.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        ),
      );
      return;
    }

    request.body = result.data;
    next();
  };
}
