import { cn } from "@/lib/cn";

// Form controls shared by the public site and the admin. All server-safe.
//
//   <Field label="Phone" help="With country code" error={errors.phone}>
//     <Input name="phone" />
//   </Field>

export const controlClasses = (className, { invalid } = {}) =>
  cn(
    "block w-full rounded-xl border bg-white px-3.5 text-sm text-ink-900 shadow-sm transition",
    "placeholder:text-ink-400 focus:outline-none focus:ring-4",
    "disabled:cursor-not-allowed disabled:bg-ink-50 disabled:text-ink-500",
    invalid
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
      : "border-ink-200 hover:border-ink-300 focus:border-brand-500 focus:ring-brand-500/10",
    className
  );

export function Label({ className, required, children, ...props }) {
  return (
    <label className={cn("mb-1.5 block text-sm font-medium text-ink-800", className)} {...props}>
      {children}
      {required && (
        <span className="ml-0.5 text-brand-600" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export function Input({ className, invalid, size = "md", ...props }) {
  return <input className={controlClasses(cn(size === "sm" ? "h-9" : "h-11", className), { invalid })} aria-invalid={invalid || undefined} {...props} />;
}

export function Textarea({ className, invalid, rows = 4, ...props }) {
  return <textarea rows={rows} className={controlClasses(cn("py-2.5 leading-relaxed", className), { invalid })} aria-invalid={invalid || undefined} {...props} />;
}

export function Select({ className, invalid, size = "md", children, ...props }) {
  return (
    <div className="relative">
      <select
        className={controlClasses(cn(size === "sm" ? "h-9" : "h-11", "appearance-none pr-10", className), { invalid })}
        aria-invalid={invalid || undefined}
        {...props}
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
      </svg>
    </div>
  );
}

export function Checkbox({ className, label, ...props }) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink-800", className)}>
      <input type="checkbox" className="size-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500" {...props} />
      {label}
    </label>
  );
}

export function Field({ label, htmlFor, help, error, required, className, children }) {
  return (
    <div className={className}>
      {label && (
        <Label htmlFor={htmlFor} required={required}>
          {label}
        </Label>
      )}
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : (
        help && <p className="mt-1.5 text-xs text-ink-500">{help}</p>
      )}
    </div>
  );
}
