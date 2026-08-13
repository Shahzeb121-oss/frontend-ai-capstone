import { z } from "zod";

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
      .max(160, "Bio must be at most 160 characters")
      .optional()
      .or(z.literal("")),
    theme: z.enum(["light", "dark", "system"], {
      required_error: "Please select a theme",
    }),
    language: z.enum(["en", "es", "fr", "de"], {
      required_error: "Please select a language",
    }),
    emailNotifications: z.boolean(),
    marketingEmails: z.boolean(),
    website: z
      .string()
      .trim()
      .url("Enter a valid URL (include https://)")
      .optional()
      .or(z.literal("")),
  })
  .refine(
    (data) => !data.marketingEmails || data.emailNotifications,
    {
      message: "Enable email notifications before opting into marketing emails",
      path: ["marketingEmails"],
    },
  );

export type SettingsFormValues = z.infer<typeof settingsSchema>;

export const defaultSettingsValues: SettingsFormValues = {
  displayName: "",
  email: "",
  username: "",
  bio: "",
  theme: "system",
  language: "en",
  emailNotifications: true,
  marketingEmails: false,
  website: "",
};
