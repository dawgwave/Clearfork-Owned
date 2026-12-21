import type { ComponentProps } from "react";
import { SMS_CONSENT_TEXT } from "@/lib/sms-consent";

type Props = Omit<ComponentProps<"input">, "type"> & {
  id: string;
  error?: string;
};

/** Required SMS opt-in checkbox. Pass react-hook-form `register(...)` spread or `checked`/`onChange`. */
export function SmsConsentCheckbox({ id, error, className, ...inputProps }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={
            className ??
            "mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-input accent-[var(--primary,#0073E6)]"
          }
          {...inputProps}
        />
        <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-muted-foreground">
          {SMS_CONSENT_TEXT}
        </label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
