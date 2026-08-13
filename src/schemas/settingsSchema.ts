import { z } from "zod";

export const THEMES = ["light", "dark", "system"] as const;
export const LANGUAGES = ["en", "es", "fr", "de"] as const;

export const LANGUAGE_LABELS: Record<(typeof LANGUAGES)[number], string> = {
  en: "English",
  es: "Spanish",
  fr: "French",
  de: "German",
};

export const THEME_LABELS: Record<(typeof THEMES)[number], string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};

const optionalHttpsUrl = z
  .string()
  .trim()
  .refine((value) => value === "" || /^https:\/\/.+/i.test(value), {
    message: "Website must be a valid HTTPS URL",
  });

export const settingsSchema = z
  .object({
    displayName: z
      .string()
      .trim()
      .min(2, "Display name must be at least 2 characters")
      .max(50, "Display name must be at most 50 characters"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Enter a valid email address"),
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must be at most 20 characters")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username may only contain letters, numbers, and underscores",
      ),
    bio: z
      .string()
      .max(160, "Bio must be at most 160 characters"),
    website: optionalHttpsUrl,
    theme: z.enum(THEMES),
    language: z.enum(LANGUAGES),
    accountActivityEmails: z.boolean(),
    marketingEmails: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.marketingEmails && !data.accountActivityEmails) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Marketing emails require account activity notifications to be enabled",
        path: ["marketingEmails"],
      });
    }
  });

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const defaultSettingsValues: SettingsFormValues = {
  displayName: "",
  email: "",
  username: "",
  bio: "",
  website: "",
  theme: "system",
  language: "en",
  accountActivityEmails: true,
  marketingEmails: false,
};

export async function saveSettings(
  values: SettingsFormValues,
): Promise<SettingsFormValues> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return values;
}
