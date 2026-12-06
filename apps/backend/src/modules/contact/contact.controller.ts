import type { RequestHandler } from "express";
import type { ContactService } from "./contact.service";
import type { ContactSubmission } from "./contact.types";

export function createContactController(
  contactService: ContactService,
): RequestHandler<Record<string, string>, unknown, ContactSubmission> {
  return async (request, response, next) => {
    try {
      await contactService.submit(request.body);
      response.status(202).json({
        data: {
          message: "Your inquiry has been submitted.",
        },
      });
    } catch (error) {
      next(error);
    }
  };
}
