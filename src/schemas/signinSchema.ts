import { z } from "zod";

import { emailSchema, passwordSchema } from "./validation";

export const signinSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export type signinFormData = z.infer<typeof signinSchema>;

export const singinDefaultValues: signinFormData = {
  email: "",
  password: "",
};
