import type {
    ReactNode,
    InputHTMLAttributes,
  } from "react";
  
  interface FormFieldProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    id: string;
    error?: string;
    fullWidth?: boolean;
    children?: ReactNode;
  }
  
  export default function FormField({
    label,
    id,
    error,
    fullWidth = false,
    children,
    required,
    className,
    ...props
  }: FormFieldProps) {
    return (
      <div
        className={[
          "rw-form-field",
          fullWidth ? "rw-field-full" : "",
          className || "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <label htmlFor={id}>
          {label}
  
          {required && (
            <span aria-hidden="true"> *</span>
          )}
        </label>
  
        {children || (
          <input
            {...props}
            id={id}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={
              error ? `${id}-error` : undefined
            }
          />
        )}
  
        {error && (
          <p
            id={`${id}-error`}
            className="rw-form-error"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }