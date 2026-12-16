import { z } from "zod";

export type FormType = "sign-in" | "sign-up";

export const authFormSchema = (formType: FormType) =>
  z.object({
    email: z.email(),
    fullName:
      formType === "sign-up"
        ? z.string().min(2).max(50)
        : z.string().optional(),
  });
