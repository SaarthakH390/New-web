import { z } from "zod";

export const PROJECT_SUBJECT_OPTIONS = [
  "Brand Identity Design",
  "Logo Design",
  "Packaging Design",
  "Poster Design",
  "General Inquiry / Collaboration",
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(3, "Please enter your email address.")
    .max(180, "Email address is too long.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(2, "Please select or enter a subject / project type.")
    .max(140, "Subject must be 140 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a brief note about your project (at least 15 characters).")
    .max(3000, "Message must be 3000 characters or fewer."),
  // Honeypot field — legitimate users leave this empty
  companyWebsite: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function sanitizePlainText(input: string): string {
  const withoutControlChars = Array.from(input)
    .filter((char) => {
      const code = char.charCodeAt(0);
      return code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127);
    })
    .join("");

  return withoutControlChars
    .replace(/[<>]/g, (ch) => (ch === "<" ? "&lt;" : "&gt;"))
    .trim();
}
