import { z } from "zod";

import { emailSchema, nameSchema, passwordSchema } from "./validation";

export const signupSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  password: passwordSchema,
});

export type SignupFormData = z.infer<typeof signupSchema>;

export const signupDefaultValues: SignupFormData = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};
