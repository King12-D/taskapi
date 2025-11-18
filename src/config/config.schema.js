import * as z from "zod";

export const envConfig = z.object({
  JWT_SECRET: z.string().min(64, {
    message: "JWT_SECRET must be at least 64 characters long",
  }),
  MONGO_URI: z.string(),
  PORT: z.coerce.number(),
});
