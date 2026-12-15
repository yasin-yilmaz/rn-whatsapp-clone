import { z } from "zod";

export const nameSchema = z
  .string()
  .min(2, "At least 2 characters")
  .regex(/^[a-zA-Z\s]+$/, "Only letters and spaces are allowed");

export const emailSchema = z.email("Please enter a valid email");

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters");
