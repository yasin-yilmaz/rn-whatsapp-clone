import { z } from "zod";

import { emailSchema, nameSchema } from "./validation";

export const settingsSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  about: z
    .string()
    .min(3, "Min 3 charcters")
    .max(255, "Max 255 chracters")
    .optional(),
  photoURL: z.string().optional().nullable(),
});

export type SettingsFormData = z.infer<typeof settingsSchema>;
