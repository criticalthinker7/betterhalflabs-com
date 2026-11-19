import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CircleAlert, Info } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  EMAIL_MAX_LENGTH,
  EMPTY_INTEREST,
  GREENSCENE,
  INTEREST_FORM_MODE,
  NAME_MAX_LENGTH,
  NOTE_MAX_LENGTH,
  PROVINCES_AND_TERRITORIES,
  ROLES,
  hasErrors,
  validateInterest,
  type InterestErrors,
  type InterestField,
  type InterestValues,
} from "@/lib/greenscene";

const FIELD_ORDER: InterestField[] = ["email", "name", "role", "province", "note"];

const selectClass =
  "flex h-10 w-full appearance-none rounded-md border border-input bg-background px-3 py-2 pr-9 text-base text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive md:text-sm";

const inputClass =
  "h-10 bg-background focus-visible:ring-2 aria-[invalid=true]:border-destructive";

function FieldLabel({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="flex items-baseline gap-2 text-sm font-medium text-foreground">
      {children}
      <span className="text-xs font-normal text-muted-foreground">
        {optional ? "Optional" : "Required"}
      </span>
    </label>
  );
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-1.5 text-sm text-destructive">
      <CircleAlert className="h-4 w-4 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

export function InterestForm() {
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
  const [values, setValues] = useState<InterestValues>(EMPTY_INTEREST);
  const [errors, setErrors] = useState<InterestErrors>({});
  const [checkedInPreview, setCheckedInPreview] = useState(false);
  const fieldRefs = useRef<Partial<Record<InterestField, HTMLElement | null>>>({});
  const isPreview = INTEREST_FORM_MODE === "preview";

  const update = <K extends keyof InterestValues>(field: K, value: InterestValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setCheckedInPreview(false);
    if (field in errors) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field as InterestField];
        return next;
      });
    }
  };

  const describedBy = (field: InterestField, hint?: string) =>
    [hint, errors[field] ? id(`${field}-error`) : undefined].filter(Boolean).join(" ") || undefined;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateInterest(values);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      setCheckedInPreview(false);
      const first = FIELD_ORDER.find((field) => nextErrors[field]);
      if (first) fieldRefs.current[first]?.focus();
      return;
    }

    // Preview mode: nothing is sent, stored or emailed — the visitor is told so.
    setCheckedInPreview(true);
  };

  const noteLength = values.note.length;

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-xl sm:p-8">
      {isPreview && (
        <div
          className="flex gap-3 rounded-md border border-eco/40 bg-eco-deep/15 p-4 text-sm text-foreground"
          role="note"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-eco" aria-hidden />
          <p>
            <span className="font-semibold">Preview only.</span> This form is not collecting
            submissions yet. Nothing you enter will be sent or saved.
          </p>
        </div>
      )}

      <form noValidate onSubmit={onSubmit} className="mt-6 space-y-5" aria-label={`Register interest in ${GREENSCENE.name}`}>
        <div className="space-y-2">
          <FieldLabel htmlFor={id("email")}>Email address</FieldLabel>
          <Input
            id={id("email")}
            ref={(node) => {
              fieldRefs.current.email = node;
            }}
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={EMAIL_MAX_LENGTH}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={inputClass}
          />
          <FieldError id={id("email-error")} message={errors.email} />
        </div>

        <div className="space-y-2">
          <FieldLabel htmlFor={id("name")} optional>
            Name
          </FieldLabel>
          <Input
            id={id("name")}
            ref={(node) => {
              fieldRefs.current.name = node;
            }}
            autoComplete="name"
            maxLength={NAME_MAX_LENGTH + 20}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={inputClass}
          />
          <FieldError id={id("name-error")} message={errors.name} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <FieldLabel htmlFor={id("role")} optional>
              Role
            </FieldLabel>
            <div className="relative">
              <select
                id={id("role")}
                ref={(node) => {
                  fieldRefs.current.role = node;
                }}
                value={values.role}
                onChange={(event) => update("role", event.target.value)}
                aria-invalid={errors.role ? true : undefined}
                aria-describedby={describedBy("role")}
                className={selectClass}
              >
                <option value="">Choose a role</option>
                {ROLES.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
            <FieldError id={id("role-error")} message={errors.role} />
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor={id("province")} optional>
              Province or territory
            </FieldLabel>
            <div className="relative">
              <select
                id={id("province")}
                ref={(node) => {
                  fieldRefs.current.province = node;
                }}
                value={values.province}
                onChange={(event) => update("province", event.target.value)}
                aria-invalid={errors.province ? true : undefined}
                aria-describedby={describedBy("province")}
                className={selectClass}
              >
                <option value="">Choose one</option>
                {PROVINCES_AND_TERRITORIES.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
            <FieldError id={id("province-error")} message={errors.province} />
          </div>
        </div>

        <div className="space-y-2">
          <FieldLabel htmlFor={id("note")} optional>
            Short note
          </FieldLabel>
          <p id={id("note-hint")} className="text-sm text-muted-foreground">
            Tell us where you work. Please avoid confidential project or personal information.
          </p>
          <Textarea
            id={id("note")}
            ref={(node) => {
              fieldRefs.current.note = node;
            }}
            rows={4}
            value={values.note}
            onChange={(event) => update("note", event.target.value)}
            aria-invalid={errors.note ? true : undefined}
            aria-describedby={describedBy("note", `${id("note-hint")} ${id("note-count")}`)}
            className="bg-background focus-visible:ring-2 aria-[invalid=true]:border-destructive"
          />
          <div className="flex items-start justify-between gap-4">
            <FieldError id={id("note-error")} message={errors.note} />
            <p
              id={id("note-count")}
              className={`ml-auto shrink-0 text-xs ${
                noteLength > NOTE_MAX_LENGTH ? "text-destructive" : "text-muted-foreground"
              }`}
            >
              {noteLength}/{NOTE_MAX_LENGTH}
            </p>
          </div>
        </div>

        {/* Honeypot: hidden from people and assistive tech; automated scripts tend to fill it. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={id("website")}>Leave this field empty</label>
          <input
            id={id("website")}
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          We will use these details to respond to your interest in {GREENSCENE.name}. Please do
          not include scripts, private production details or sensitive personal information.
        </p>

        <div className="flex items-start gap-3 rounded-md border border-border p-4">
          <Checkbox
            id={id("marketing")}
            checked={values.marketingOptIn}
            onCheckedChange={(checked) => update("marketingOptIn", checked === true)}
            className="mt-0.5 h-5 w-5 border-muted-foreground focus-visible:ring-2"
          />
          <label htmlFor={id("marketing")} className="text-sm leading-relaxed text-foreground">
            I would also like to receive {GREENSCENE.name} product updates from BetterHalf Labs. I
            can unsubscribe at any time.
            <span className="ml-1 text-xs text-muted-foreground">Optional</span>
          </label>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:w-auto"
        >
          Register interest
        </button>

        <div aria-live="polite" role="status">
          {checkedInPreview && (
            <div className="flex gap-3 rounded-md border border-eco/40 bg-eco-deep/15 p-4 text-sm text-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-eco" aria-hidden />
              <p>
                Your details look complete, but this form is in preview — nothing was sent or
                saved. Please check back when registration opens.
              </p>
            </div>
          )}
        </div>
      </form>

      <div className="mt-8 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
        <p>
          Operated by BetterHalf Labs · 108 College Street, Suite W754, Toronto, ON M5G 0C6 ·{" "}
          <a
            href="mailto:contact@betterhalfilms.com"
            className="underline underline-offset-2 transition-colors hover:text-foreground"
          >
            contact@betterhalfilms.com
          </a>
        </p>
        {isPreview && (
          <p className="mt-2">A privacy notice will be available before registration opens.</p>
        )}
      </div>
    </div>
  );
}

function SelectChevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
