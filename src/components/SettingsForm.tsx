import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckboxField,
  FormSection,
  SelectField,
  TextareaField,
  TextField,
} from "./FormField";
import {
  defaultSettingsValues,
  LANGUAGE_LABELS,
  LANGUAGES,
  saveSettings,
  settingsSchema,
  THEME_LABELS,
  THEMES,
  type SettingsFormValues,
} from "../schemas/settingsSchema";

export function SettingsForm() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaultSettingsValues,
    mode: "onBlur",
  });

  const accountActivityEmails = watch("accountActivityEmails");
  const bioValue = watch("bio") ?? "";

  const onSubmit = handleSubmit(async (values) => {
    setSubmitStatus("idle");

    try {
      await saveSettings(values);
      reset(values);
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
    }
  });

  const handleReset = () => {
    reset(defaultSettingsValues);
    setSubmitStatus("idle");
  };

  const accountActivityRegistration = register("accountActivityEmails");

  return (
    <div className="mx-auto w-full max-w-2xl">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage your profile, preferences, and notification settings.
        </p>
      </header>

      <form
        noValidate
        onSubmit={onSubmit}
        className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        aria-busy={isSubmitting}
      >
        <FormSection
          title="Profile"
          description="Update how others see you on the platform."
        >
          <TextField
            id="displayName"
            label="Display name"
            required
            error={errors.displayName}
            inputProps={{
              ...register("displayName"),
              autoComplete: "name",
              disabled: isSubmitting,
              required: true,
            }}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id="email"
              label="Email"
              required
              type="email"
              error={errors.email}
              inputProps={{
                ...register("email"),
                autoComplete: "email",
                disabled: isSubmitting,
                required: true,
              }}
            />

            <TextField
              id="username"
              label="Username"
              required
              error={errors.username}
              hint="Letters, numbers, and underscores only."
              inputProps={{
                ...register("username"),
                autoComplete: "username",
                disabled: isSubmitting,
                required: true,
              }}
            />
          </div>

          <TextareaField
            id="bio"
            label="Bio"
            error={errors.bio}
            hint={`${bioValue.length}/160 characters`}
            textareaProps={{
              ...register("bio"),
              rows: 4,
              maxLength: 160,
              disabled: isSubmitting,
            }}
          />

          <TextField
            id="website"
            label="Website"
            type="url"
            error={errors.website}
            hint="Must start with https://"
            inputProps={{
              ...register("website"),
              autoComplete: "url",
              inputMode: "url",
              placeholder: "https://example.com",
              disabled: isSubmitting,
            }}
          />
        </FormSection>

        <FormSection
          title="Preferences"
          description="Choose how the app looks and which language you prefer."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              id="theme"
              label="Theme"
              required
              options={THEMES.map((theme) => ({
                value: theme,
                label: THEME_LABELS[theme],
              }))}
              error={errors.theme}
              selectProps={{
                ...register("theme"),
                disabled: isSubmitting,
              }}
            />

            <SelectField
              id="language"
              label="Language"
              required
              options={LANGUAGES.map((language) => ({
                value: language,
                label: LANGUAGE_LABELS[language],
              }))}
              error={errors.language}
              selectProps={{
                ...register("language"),
                disabled: isSubmitting,
              }}
            />
          </div>
        </FormSection>

        <FormSection
          title="Notifications"
          description="Control which emails you receive from us."
        >
          <CheckboxField
            id="accountActivityEmails"
            label="Account activity emails"
            description="Receive emails about sign-ins, password changes, and security alerts."
            inputProps={{
              ...accountActivityRegistration,
              onChange: (event) => {
                void accountActivityRegistration.onChange(event);
                if (!event.target.checked) {
                  setValue("marketingEmails", false, {
                    shouldDirty: true,
                    shouldValidate: true,
                  });
                }
              },
              disabled: isSubmitting,
            }}
          />

          <CheckboxField
            id="marketingEmails"
            label="Marketing emails"
            description={
              accountActivityEmails
                ? "Receive product updates, tips, and promotional offers."
                : "Enable account activity emails first to receive marketing emails."
            }
            error={errors.marketingEmails}
            inputProps={{
              ...register("marketingEmails"),
              disabled: isSubmitting || !accountActivityEmails,
            }}
          />
        </FormSection>

        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="min-h-6"
        >
          {submitStatus === "success" ? (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              Your settings were saved successfully.
            </p>
          ) : null}
          {submitStatus === "error" ? (
            <p className="rounded-xl border border-red-400 bg-red-50 p-4 text-sm text-red-600">
              Something went wrong while saving your settings. Please try again.
            </p>
          ) : null}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSubmitting}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Saving…" : "Save settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
