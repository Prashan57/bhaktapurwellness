import { z } from "zod";

/** Select options for the facility interest used by the contact form. */
export const CONTACT_INTERESTS = [
  "Gym & Personal Training",
  "Zumba Classes",
  "Combined wellness package",
  "All facilities (full tour)",
  "Kickboxing Classes",
  "Sauna / Steam / Heated Pool",
  "Locker Membership",
  "VIP Special Packages",
  "Pro Boxing",
  "Heated Pool",
  "Spa",
  "Cafeteria",
  "Restaurant",
] as const;

/** Validation rules for every contact-form field. */
export const contactFormSchema = z.object({
  name: z.string().trim().min(7, "Full name must be at least 7 characters."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => value.replace(/\D/g, "").length >= 10,
      "Please enter a valid phone number (at least 10 digits).",
    ),
  interest: z
    .enum(CONTACT_INTERESTS, { error: "Please select a facility." })
    .default(CONTACT_INTERESTS[0]),
  message: z.string().trim().min(3, "Message must be at least 3 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** Flattened per-field error messages keyed by form field name. */
export type ContactFieldErrors = Partial<
  Record<keyof ContactFormValues, string>
>;

export function getContactFieldErrors(
  issues: z.ZodIssue[],
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof ContactFormValues] = issue.message;
    }
  }
  return errors;
}
