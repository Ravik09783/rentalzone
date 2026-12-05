"use client";

import { useId, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button, Field, Input, Select, Textarea, toWhatsApp } from "@/components/ui";
import { EVENT_TYPES, buildWhatsAppMessage } from "@/lib/enquiries";
import { submitEnquiry } from "@/app/(site)/actions";

// The enquiry form. Validates on the client, saves through the submitEnquiry
// server action and falls back to WhatsApp when saving fails.

const EMPTY = { name: "", phone: "", email: "", event_type: "", event_date: "", venue: "", message: "", website: "" };
const ORDER = ["name", "phone", "email", "event_type", "event_date", "venue", "message"];

function validate(values, t) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = t.nameError || "Please enter your name.";
  if (values.phone.replace(/\D/g, "").length < 10) errors.phone = t.phoneError || "Enter a valid 10-digit mobile number.";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = t.emailError || "That email address doesn't look right.";
  if (!values.message.trim()) errors.message = t.messageError || "Tell us briefly what you need.";
  return errors;
}

export default function ContactForm({ title, submitLabel, labels = {}, whatsapp }) {
  const t = labels;
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | success | error
  const [failure, setFailure] = useState("");
  const [pending, startTransition] = useTransition();

  const set = (key) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const payload = () => ({
    name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    event_type: values.event_type,
    event_date: values.event_date,
    venue: values.venue.trim(),
    message: values.message.trim(),
    website: values.website,
    source: "contact",
  });

  const onSubmit = (e) => {
    e.preventDefault();
    const next = validate(values, t);
    setErrors(next);
    const firstInvalid = ORDER.find((k) => next[k]);
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }
    setStatus("idle");
    setFailure("");
    startTransition(async () => {
      try {
        const result = await submitEnquiry(payload());
        if (result?.ok) {
          setStatus("success");
        } else {
          setFailure(result?.error || "We couldn't save your message right now.");
          setStatus("error");
        }
      } catch {
        setFailure("We couldn't reach the server. Please try again or send it on WhatsApp.");
        setStatus("error");
      }
    });
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setFailure("");
    setStatus("idle");
  };

  const whatsappHref = whatsapp ? toWhatsApp(whatsapp, buildWhatsAppMessage(payload())) : "";
  const optional = t.optionalLabel ? <span className="ml-1.5 text-xs font-normal text-ink-400">({t.optionalLabel})</span> : null;

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        aria-live="polite"
        className="flex min-h-[28rem] flex-col items-center justify-center text-center"
      >
        <span className="mb-5 inline-flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h3 className="text-2xl text-ink-950">{t.successTitle || "Thanks, we have your message"}</h3>
        {t.successText && <p className="mt-3 max-w-md text-base leading-relaxed text-ink-500">{t.successText}</p>}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button type="button" variant="outline" size="lg" onClick={reset}>
            {t.sendAnotherLabel || "Send another message"}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      {title && <h2 className="text-2xl text-ink-950 sm:text-3xl">{title}</h2>}
      {t.intro && <p className="mt-2 text-sm text-ink-500">{t.intro}</p>}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label={t.nameLabel || "Your name"} htmlFor={`${id}-name`} required error={errors.name}>
          <Input id={`${id}-name`} name="name" autoComplete="name" placeholder={t.namePlaceholder} value={values.name} onChange={set("name")} invalid={!!errors.name} maxLength={80} />
        </Field>
        <Field label={t.phoneLabel || "Phone"} htmlFor={`${id}-phone`} required error={errors.phone} help={t.phoneHelp}>
          <Input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t.phonePlaceholder}
            value={values.phone}
            onChange={set("phone")}
            invalid={!!errors.phone}
            maxLength={20}
          />
        </Field>
        <Field
          label={
            <>
              {t.emailLabel || "Email"}
              {optional}
            </>
          }
          htmlFor={`${id}-email`}
          error={errors.email}
        >
          <Input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder={t.emailPlaceholder} value={values.email} onChange={set("email")} invalid={!!errors.email} maxLength={120} />
        </Field>
        <Field
          label={
            <>
              {t.eventTypeLabel || "Event type"}
              {optional}
            </>
          }
          htmlFor={`${id}-event_type`}
        >
          <Select id={`${id}-event_type`} name="event_type" value={values.event_type} onChange={set("event_type")}>
            <option value="">{t.eventTypePlaceholder || "Choose an event type"}</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </Field>
        <Field
          label={
            <>
              {t.dateLabel || "Event date"}
              {optional}
            </>
          }
          htmlFor={`${id}-event_date`}
        >
          <Input id={`${id}-event_date`} name="event_date" type="date" value={values.event_date} onChange={set("event_date")} className="appearance-none" />
        </Field>
        <Field
          label={
            <>
              {t.venueLabel || "Venue"}
              {optional}
            </>
          }
          htmlFor={`${id}-venue`}
        >
          <Input id={`${id}-venue`} name="venue" autoComplete="off" placeholder={t.venuePlaceholder} value={values.venue} onChange={set("venue")} maxLength={160} />
        </Field>
        <Field label={t.messageLabel || "What do you need?"} htmlFor={`${id}-message`} required error={errors.message} className="sm:col-span-2">
          <Textarea id={`${id}-message`} name="message" rows={5} placeholder={t.messagePlaceholder} value={values.message} onChange={set("message")} invalid={!!errors.message} maxLength={2000} />
        </Field>
      </div>

      {/* Honeypot: real visitors never see or fill this. */}
      <div className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>

      <AnimatePresence initial={false}>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div role="alert" className="mt-6 rounded-2xl border border-red-100 bg-red-50 p-4 sm:p-5">
              <div className="flex gap-3">
                <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-red-800">{t.errorTitle || "Your message did not go through"}</p>
                  <p className="mt-1 text-sm text-red-700">{failure}</p>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    {whatsappHref && (
                      <Button href={whatsappHref} variant="whatsapp" size="md" icon={<FaWhatsapp />} className="w-full sm:w-auto">
                        {t.errorWhatsappLabel || "Send it on WhatsApp instead"}
                      </Button>
                    )}
                    <Button type="button" variant="outline" size="md" onClick={() => setStatus("idle")} className="w-full sm:w-auto">
                      {t.retryLabel || "Try again"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" loading={pending} iconRight={<Send />} className="w-full sm:w-auto sm:min-w-48">
          {submitLabel || "Send message"}
        </Button>
        {t.privacyNote && <p className="text-xs leading-relaxed text-ink-500 sm:max-w-xs sm:text-right">{t.privacyNote}</p>}
      </div>
    </form>
  );
}
