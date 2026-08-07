"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Category = { value: string; label: string };

type ContactFormProps = {
  categories: Category[];
  initialCategory?: string;
  initialAudience?: string;
};

const audiences = [
  { value: "individual", label: "Individual / Family" },
  { value: "school", label: "School" },
  { value: "employer", label: "Employer" },
];

export function ContactForm({
  categories,
  initialCategory,
  initialAudience,
}: ContactFormProps) {
  const validCategory = useMemo(
    () =>
      categories.some((item) => item.value === initialCategory)
        ? initialCategory
        : categories[0]?.value ?? "",
    [categories, initialCategory]
  );
  const validAudience = useMemo(
    () =>
      audiences.some((item) => item.value === initialAudience)
        ? initialAudience
        : "individual",
    [initialAudience]
  );

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-brand-green/20 bg-brand-green-tint px-5 py-6 text-brand-ink">
        <p className="font-semibold">Enquiry noted for this demo build.</p>
        <p className="mt-2 text-sm text-brand-grey">
          Backend submission, DPDP consent logging, and spam controls will be wired in the next integration pass.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name">
          <input
            required
            name="name"
            className={inputClass}
            placeholder="Your name"
          />
        </Field>
        <Field label="Phone">
          <input
            required
            name="phone"
            type="tel"
            className={inputClass}
            placeholder="Mobile number"
          />
        </Field>
      </div>

      <Field label="Email">
        <input
          required
          name="email"
          type="email"
          className={inputClass}
          placeholder="you@example.com"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="I am a">
          <select
            name="audience"
            defaultValue={validAudience}
            className={inputClass}
            required
          >
            {audiences.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Related to">
          <select
            name="category"
            defaultValue={validCategory}
            className={inputClass}
            required
          >
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="How can we help?">
        <textarea
          required
          name="message"
          rows={5}
          className={cn(inputClass, "resize-y")}
          placeholder="Share a short note about what you need"
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-brand-grey">
        <input
          required
          type="checkbox"
          name="consent"
          className="mt-1 size-4 rounded border-brand-line text-brand-purple focus:ring-brand-purple"
        />
        <span>
          I consent to Wish2Care contacting me about this enquiry. Submissions
          will be handled under a published privacy policy and DPDP aligned process.
        </span>
      </label>

      <button type="submit" className={cn(buttonVariants(), "w-full sm:w-auto")}>
        Submit enquiry
      </button>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-brand-ink">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-sm text-brand-ink outline-none transition-shadow focus:ring-2 focus:ring-brand-purple/30";
