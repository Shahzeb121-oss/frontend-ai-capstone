import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

interface FormFieldProps {
  label: string;
  id: string;
  error?: string;
  hint?: string;
}

interface FormInputProps
  extends FormFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {}

interface FormTextareaProps
  extends FormFieldProps,
    Omit<InputHTMLAttributes<HTMLTextAreaElement>, "id"> {
  rows?: number;
}

interface FormSelectProps
  extends FormFieldProps,
    Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  options: { value: string; label: string }[];
}

const fieldClasses =
  "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50";

const errorClasses =
  "border-red-400 focus:border-red-500 focus:ring-red-500/20";

function FieldWrapper({
  label,
  id,
  error,
  hint,
  children,
}: FormFieldProps & { children: ReactNode }) {
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={hintId} className="mt-1 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function FormInput({
  label,
  id,
  error,
  hint,
  className = "",
  ...props
}: FormInputProps) {
  return (
    <FieldWrapper label={label} id={id} error={error} hint={hint}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        className={`${fieldClasses} ${error ? errorClasses : ""} ${className}`}
        {...props}
      />
    </FieldWrapper>
  );
}

export function FormTextarea({
  label,
  id,
  error,
  hint,
  rows = 3,
  className = "",
  ...props
}: FormTextareaProps) {
  return (
    <FieldWrapper label={label} id={id} error={error} hint={hint}>
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        className={`${fieldClasses} resize-y ${error ? errorClasses : ""} ${className}`}
        {...props}
      />
    </FieldWrapper>
  );
}

export function FormSelect({
  label,
  id,
  error,
  hint,
  options,
  className = "",
  ...props
}: FormSelectProps) {
  return (
    <FieldWrapper label={label} id={id} error={error} hint={hint}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        className={`${fieldClasses} ${error ? errorClasses : ""} ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

export function FormCheckbox({
  label,
  id,
  error,
  hint,
  ...props
}: FormFieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, "id">) {
  return (
    <FieldWrapper label="" id={id} error={error} hint={hint}>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error ? `${id}-error` : hint ? `${id}-hint` : undefined
          }
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          {...props}
        />
        <label htmlFor={id} className="text-sm text-slate-700">
          {label}
        </label>
      </div>
    </FieldWrapper>
  );
}
