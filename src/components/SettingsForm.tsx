import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FormCheckbox,
  FormInput,
  FormSelect,
  FormTextarea,
} from "./FormField";
import {
  defaultSettingsValues,
  settingsSchema,
  type SettingsFormValues,
} from "../schemas/settingsSchema";

const themeOptions = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const languageOptions = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
];

export function SettingsForm() {
  const [savedSettings, setSavedSettings] = useState<SettingsFormValues | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettingsValues,
    mode: "onBlur",
  });

  const bioValue = watch("bio") ?? "";

  const onSubmit = async (values: SettingsFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSavedSettings(values);
  };

  const onReset = () => {
    reset(defaultSettingsValues);
    setSavedSettings(null);
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage your profile and application preferences.
        </p>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Profile
          </h2>

          <FormInput
            label="Display name"
            id="displayName"
            placeholder="Jane Doe"
            autoComplete="name"
            error={errors.displayName?.message}
            {...register("displayName")}
          />

          <FormInput
            label="Email"
            id="email"
            type="email"
            placeholder="jane@example.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />

          <FormInput
            label="Username"
            id="username"
            placeholder="jane_doe"
            autoComplete="username"
            hint="Letters, numbers, and underscores only."
            error={errors.username?.message}
            {...register("username")}
          />

          <FormTextarea
            label="Bio"
            id="bio"
            placeholder="Tell us a little about yourself..."
            hint={`${bioValue.length}/160 characters`}
            error={errors.bio?.message}
            {...register("bio")}
          />

          <FormInput
            label="Website"
            id="website"
            type="url"
            placeholder="https://example.com"
            hint="Optional. Include https://"
            error={errors.website?.message}
            {...register("website")}
          />
        </section>

        <section className="space-y-4 border-t border-slate-100 pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Preferences
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormSelect
              label="Theme"
              id="theme"
              options={themeOptions}
              error={errors.theme?.message}
              {...register("theme")}
            />

            <FormSelect
              label="Language"
              id="language"
              options={languageOptions}
              error={errors.language?.message}
              {...register("language")}
            />
          </div>
        </section>

        <section className="space-y-4 border-t border-slate-100 pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Notifications
          </h2>

          <FormCheckbox
            label="Email me about account activity"
            id="emailNotifications"
            error={errors.emailNotifications?.message}
            {...register("emailNotifications")}
          />

          <FormCheckbox
            label="Send me product updates and marketing emails"
            id="marketingEmails"
            error={errors.marketingEmails?.message}
            {...register("marketingEmails")}
          />
        </section>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onReset}
            disabled={isSubmitting || !isDirty}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Saving..." : "Save settings"}
          </button>
        </div>
      </form>

      {savedSettings && (
        <output
          aria-live="polite"
          className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <p className="font-medium">Settings saved successfully.</p>
          <p className="mt-1 text-emerald-700">
            Welcome back, {savedSettings.displayName}! Your preferences have been
            updated.
          </p>
        </output>
      )}
    </div>
  );
}
