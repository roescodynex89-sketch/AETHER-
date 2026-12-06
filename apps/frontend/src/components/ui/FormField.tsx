import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

const BASE_CONTROL_CLASSES =
  "w-full rounded bg-surface border border-border-subtle text-on-surface font-body text-body-sm px-3.5 py-2.5 outline-none transition-colors duration-state-change ease-state-change placeholder:text-on-surface-muted/70 focus:border-primary focus:ring-1 focus:ring-primary";

interface FieldWrapperProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function FieldWrapper({ id, label, error, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-body text-label-lg text-on-surface">
        {label}
      </label>
      {children}
      {error ? (
        <span
          id={`${id}-error`}
          role="alert"
          className="font-body text-body-sm text-error"
        >
          {error}
        </span>
      ) : null}
    </div>
  );
}

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export function TextInput({
  id,
  label,
  error,
  className = "",
  ...rest
}: TextInputProps) {
  return (
    <FieldWrapper id={id} label={label} error={error}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${BASE_CONTROL_CLASSES} ${error ? "border-error" : ""} ${className}`.trim()}
        {...rest}
      />
    </FieldWrapper>
  );
}

interface SelectOption {
  value: string;
  label: string;
}

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  label: string;
  options: readonly SelectOption[];
  error?: string;
}

export function SelectInput({
  id,
  label,
  options,
  error,
  className = "",
  ...rest
}: SelectInputProps) {
  return (
    <FieldWrapper id={id} label={label} error={error}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${BASE_CONTROL_CLASSES} ${error ? "border-error" : ""} ${className}`.trim()}
        {...rest}
      >
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-surface text-on-surface"
          >
            {opt.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

interface TextareaInputProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  error?: string;
}

export function TextareaInput({
  id,
  label,
  error,
  className = "",
  ...rest
}: TextareaInputProps) {
  return (
    <FieldWrapper id={id} label={label} error={error}>
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${BASE_CONTROL_CLASSES} ${error ? "border-error" : ""} ${className}`.trim()}
        {...rest}
      />
    </FieldWrapper>
  );
}
