import { cn } from "@/lib/utils";

const inputBase =
  "h-12 w-full rounded-[2px] border bg-white px-3.5 text-sm text-ink transition-colors placeholder:text-muted/50 focus:outline-none focus:ring-1";

function stateClass(hasError) {
  return hasError
    ? "border-red-600 focus:border-red-600 focus:ring-red-600/30"
    : "border-forest/20 focus:border-forest focus:ring-forest/25";
}

export function Field({ id, label, required, error, hint, className, children }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[0.8rem] font-semibold text-forest">
        {label}
        {required && (
          <span className="ml-1 text-gold-deep" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="text-xs leading-snug text-muted">{hint}</p>}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({ id, error, className, ...props }) {
  return (
    <input
      id={id}
      aria-invalid={error ? "true" : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      className={cn(inputBase, stateClass(Boolean(error)), className)}
      {...props}
    />
  );
}

export function Textarea({ id, error, className, ...props }) {
  return (
    <textarea
      id={id}
      aria-invalid={error ? "true" : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      className={cn(
        "min-h-32 w-full rounded-[2px] border bg-white px-3.5 py-3 text-sm text-ink transition-colors placeholder:text-muted/50 focus:outline-none focus:ring-1",
        stateClass(Boolean(error)),
        className,
      )}
      {...props}
    />
  );
}

export function Select({ id, error, className, children, ...props }) {
  return (
    <div className="relative">
      <select
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          inputBase,
          stateClass(Boolean(error)),
          "appearance-none pr-10",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
      >
        <path
          d="m6 9 6 6 6-6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}