import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  FRONTEND_URL: z.string().url(),
  RESEND_API_KEY: z.string().trim().min(1).optional(),
  ADMIN_EMAIL: z.string().trim().email().optional(),
  EMAIL_FROM: z.string().trim().email().optional(),
});

export type Environment = z.infer<typeof envSchema>;

export function getEnvironment(
  source: NodeJS.ProcessEnv = process.env,
): Environment {
  return envSchema.parse(source);
}
