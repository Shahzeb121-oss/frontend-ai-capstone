import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import type { FieldError } from "react-hook-form";

type BaseFieldProps = {
  id: string;
  label: string;
  error?: FieldError;
  hint?: string;
  required?: boolean;
};

type InputFieldProps = BaseFieldProps & {
  type?: "text" | "email" | "url";
  inputProps: InputHTMLAttributes<HTMLInputElement>;
};

type TextareaFieldProps = BaseFieldProps & {
  textareaProps: TextareaHTMLAttributes<HTMLTextAreaElement>;
};

type SelectFieldProps = BaseFieldProps & {
  options: Array<{ value: string; label: string }>;
  selectProps: SelectHTMLAttributes<HTMLSelectElement>;
};

type CheckboxFieldProps = {
  id: string;
  label: ReactNode;
  description?: string;
  error?: FieldError;
  inputProps: InputHTMLAttributes<HTMLInputElement>;
};

const inputClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70";

const errorInputClassName =
  "border-red-400 focus:border-red-500 focus:ring-red-500/20";

function FieldErrorMessage({
  id,
  error,
}: {
  id: string;
  error?: FieldError;
}) {
  if (!error?.message) {
    return null;
  }

  return (
    <p id={id} className="mt-1 text-sm text-red-600" role="alert">
      {error.message}
    </p>
  );
}

function FieldLabel({
  id,
  label,
  required,
}: {
  id: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={id} className="block text-sm font-medium text-slate-700">
      {label}
      {required ? (
        <span className="sr-only"> (required)</span>
      ) : (
        <span className="text-slate-500"> (optional)</span>
      )}
    </label>
  );
}

export function TextField({
  id,
  label,
  error,
  hint,
  required = false,
  type = "text",
  inputProps,
}: InputFieldProps) {
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy =
    [error ? errorId : undefined, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      {hint ? (
        <p id={hintId} className="mt-1 text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
      <input
        id={id}
        type={type}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={describedBy}
        className={`${inputClassName} mt-1 ${error ? errorInputClassName : ""}`}
        {...inputProps}
      />
      <FieldErrorMessage id={errorId} error={error} />
    </div>
  );
}

export function TextareaField({
  id,
  label,
  error,
  hint,
  required = false,
  textareaProps,
}: TextareaFieldProps) {
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy =
    [error ? errorId : undefined, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      {hint ? (
        <p id={hintId} className="mt-1 text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
      <textarea
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={describedBy}
        className={`${inputClassName} mt-1 resize-y ${error ? errorInputClassName : ""}`}
        {...textareaProps}
      />
      <FieldErrorMessage id={errorId} error={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  error,
  required = false,
  options,
  selectProps,
}: SelectFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <select
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        className={`${inputClassName} mt-1 ${error ? errorInputClassName : ""}`}
        {...selectProps}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <FieldErrorMessage id={errorId} error={error} />
    </div>
  );
}

export function CheckboxField({
  id,
  label,
  description,
  error,
  inputProps,
}: CheckboxFieldProps) {
  const errorId = `${id}-error`;
  const descriptionId = description ? `${id}-description` : undefined;
  const describedBy =
    [descriptionId, error ? errorId : undefined].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? "true" : "false"}
          aria-describedby={describedBy}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-70"
          {...inputProps}
        />
        <div>
          <label htmlFor={id} className="text-sm font-medium text-slate-700">
            {label}
          </label>
          {description ? (
            <p id={descriptionId} className="mt-1 text-sm text-slate-500">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      <FieldErrorMessage id={errorId} error={error} />
    </div>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`${title.replace(/\s+/g, "-").toLowerCase()}-heading`}>
      <div className="mb-4">
        <h2
          id={`${title.replace(/\s+/g, "-").toLowerCase()}-heading`}
          className="text-sm font-semibold uppercase tracking-wide text-slate-900"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        ) : null}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
