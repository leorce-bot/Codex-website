"use client";

import { FormEvent, useId, useMemo, useState } from "react";
import type { TranslationKey } from "@/lib/i18n";
import { useI18n } from "@/components/LanguageProvider";

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  productRequirement: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormState, TranslationKey>>;

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  productRequirement: "",
  message: "",
  website: ""
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s().-]{6,24}$/;

function validate(values: FormState) {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "form.enterName";
  }

  if (!values.email.trim()) {
    errors.email = "form.enterEmail";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "form.validEmail";
  }

  if (!values.phone.trim()) {
    errors.phone = "form.enterPhone";
  } else if (!phonePattern.test(values.phone.trim())) {
    errors.phone = "form.phoneFormat";
  }

  return errors;
}

export default function InquiryForm() {
  const { t } = useI18n();
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const requiredComplete = useMemo(
    () => Boolean(values.name.trim() && values.email.trim() && values.phone.trim()),
    [values.email, values.name, values.phone]
  );

  function updateField(field: keyof FormState, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "idle") {
      setStatus("idle");
      setStatusMessage("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setStatusMessage(t("form.completeRequired"));
      return;
    }

    setStatus("submitting");
    setStatusMessage(t("form.submitting"));

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Submission failed.");
      }

      setStatus("success");
      setStatusMessage(t("form.success"));
      setValues(initialState);
    } catch (error) {
      setStatus("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Submission failed. Please email harvey@paurak.com directly."
      );
    }
  }

  return (
    <form className="b2b-inquiry-form" onSubmit={handleSubmit} noValidate>
      <input
        aria-hidden="true"
        className="inquiry-honeypot"
        name="website"
        tabIndex={-1}
        value={values.website}
        onChange={(event) => updateField("website", event.target.value)}
      />

      <Field
        error={errors.name}
        label={t("form.name")}
        required
        hint={t("form.required")}
        placeholder={t("form.placeholder.fullName")}
        value={values.name}
        onChange={(value) => updateField("name", value)}
      />
      <Field
        error={errors.email}
        label={t("form.email")}
        required
        hint={t("form.required")}
        placeholder={t("form.placeholder.email")}
        type="email"
        value={values.email}
        onChange={(value) => updateField("email", value)}
      />
      <Field
        error={errors.phone}
        label={t("form.phone")}
        required
        hint={t("form.phoneHint")}
        placeholder={t("form.placeholder.phone")}
        type="tel"
        value={values.phone}
        onChange={(value) => updateField("phone", value)}
      />
      <Field
        label={t("form.company")}
        optionalText={t("form.optional")}
        placeholder={t("form.placeholder.company")}
        value={values.company}
        onChange={(value) => updateField("company", value)}
      />
      <Field
        label={t("form.countryRegion")}
        optionalText={t("form.optional")}
        placeholder={t("form.placeholder.country")}
        value={values.country}
        onChange={(value) => updateField("country", value)}
      />
      <Field
        label={t("form.productRequirement")}
        optionalText={t("form.optional")}
        placeholder={t("form.placeholder.products")}
        value={values.productRequirement}
        onChange={(value) => updateField("productRequirement", value)}
      />

      <label className="inquiry-field full-field">
        <span>
          {t("form.message")}
          <small>{t("form.optional")}</small>
        </span>
        <textarea
          name="message"
          placeholder={t("form.placeholder.message")}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
        />
      </label>

      <div className="inquiry-footer full-field">
        <div className={`inquiry-status ${status}`} role="status" aria-live="polite">
          {statusMessage || (requiredComplete ? t("form.ready") : t("form.requiredStatus"))}
        </div>
        <button disabled={status === "submitting"} type="submit">
          {status === "submitting" ? t("form.submitting") : t("cta.submitInquiry")}
        </button>
      </div>
    </form>
  );
}

function Field({
  error,
  hint = "Optional",
  label,
  onChange,
  optionalText = "Optional",
  placeholder,
  required = false,
  type = "text",
  value
}: {
  error?: TranslationKey;
  hint?: string;
  label: string;
  onChange: (value: string) => void;
  optionalText?: string;
  placeholder: string;
  required?: boolean;
  type?: string;
  value: string;
}) {
  const { t } = useI18n();
  const generatedId = useId();
  const id = generatedId.replace(/:/g, "-");

  return (
    <label className={`inquiry-field ${error ? "has-error" : ""}`} htmlFor={id}>
      <span>
        {label}
        <small>{required ? hint : optionalText}</small>
      </span>
      <input
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={Boolean(error)}
        id={id}
        name={id}
        placeholder={placeholder}
        required={required}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <em id={`${id}-error`}>{t(error)}</em> : null}
    </label>
  );
}
