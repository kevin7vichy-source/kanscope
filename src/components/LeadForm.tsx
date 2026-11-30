"use client";

import { useActionState, useEffect, useMemo, useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { planValues, serviceValues, timeSlotValues, type Locale, type ServiceValue } from "@/lib/i18n";
import { planServices } from "@/lib/form-params";
import { submitPublicForm, type FormState } from "@/lib/forms/submit";

type Variant = "home" | "contact" | "visit";

type Props = {
  dict: Dictionary;
  variant: Variant;
  locale: Locale;
  sourcePage: string;
  initialServices?: ServiceValue[];
  initialInterest?: string;
};

type Errors = {
  services?: string;
  name?: string;
  email?: string;
  phone?: string;
};

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const initialState: FormState = { ok: false };
const staticPreview = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

export function LeadForm({
  dict,
  variant,
  locale,
  sourcePage,
  initialServices = [],
  initialInterest = "",
}: Props) {
  const form = dict.form;
  const [services, setServices] = useState<ServiceValue[]>(initialServices);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(initialInterest);
  const [message, setMessage] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [previewError, setPreviewError] = useState("");
  const [state, action, pending] = useActionState(submitPublicForm, initialState);

  const options = useMemo(() => serviceValues, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromService = params
      .get("service")
      ?.split(",")
      .map((item) => item.trim())
      .filter((item): item is ServiceValue => (serviceValues as readonly string[]).includes(item));
    const planRaw = params.get("plan");
    const plan = planRaw && (planValues as readonly string[]).includes(planRaw)
      ? (planRaw as (typeof planValues)[number])
      : null;
    const fromPlan: ServiceValue[] = plan ? planServices[plan] : [];
    if (fromService && fromService.length > 0) {
      setServices(fromService);
    } else if (fromPlan.length > 0 && initialServices.length === 0) {
      setServices(fromPlan);
    }
    if (plan && !initialInterest) {
      setInterest(dict.pricingPage.plans[plan].name);
    }
  }, [dict, initialInterest, initialServices.length]);

  function toggle(value: ServiceValue) {
    setServices((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
  }

  function reset() {
    setErrors({});
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setDate("");
    setTimeSlot("");
    setInterest(initialInterest);
    setServices(initialServices);
    window.location.reload();
  }

  function mapServerErrors(server: FormState["errors"]): Errors {
    if (!server) return {};
    return {
      services: server.services ? form.errorService : undefined,
      name: server.name ? form.errorName : undefined,
      email: server.email ? form.errorEmail : undefined,
      phone: server.phone ? form.errorPhone : undefined,
    };
  }

  const id = variant;
  const showInterest = variant !== "home";
  const showVisitFields = variant === "visit";
  const clientOrServerErrors = Object.keys(errors).length > 0 ? errors : mapServerErrors(state.errors);

  if (state.ok && !staticPreview) {
    return (
      <div className="form-success" role="status">
        <h3>{form.successTitle}</h3>
        <p>{form.successBody}</p>
        <button type="button" className="btn btn-ghost" onClick={reset}>
          {form.sendAnother}
        </button>
      </div>
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const next: Errors = {};
    if (services.length === 0) next.services = form.errorService;
    if (!name.trim()) next.name = form.errorName;
    if (!validEmail(email.trim())) next.email = form.errorEmail;
    if (!phone.trim()) next.phone = form.errorPhone;
    setErrors(next);
    if (Object.keys(next).length > 0) {
      event.preventDefault();
      return;
    }
    if (staticPreview) {
      event.preventDefault();
      setPreviewError(form.unavailable);
    }
  }

  return (
    <form className="contact-form" action={staticPreview ? undefined : action} onSubmit={onSubmit} noValidate>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="variant" value={variant} />
      <input type="hidden" name="sourcePage" value={sourcePage} />
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <p className="field-label" id={`${id}-service-type-label`}>
          {form.serviceType}
        </p>
        <div className="chips" role="group" aria-labelledby={`${id}-service-type-label`}>
          {options.map((value) => (
            <label key={value}>
              <input
                type="checkbox"
                name="service"
                value={value}
                checked={services.includes(value)}
                onChange={() => toggle(value)}
              />
              <span>{form.services[value]}</span>
            </label>
          ))}
        </div>
        {clientOrServerErrors.services ? <p className="field-error">{clientOrServerErrors.services}</p> : null}
      </div>

      <div className="row-2">
        <div className="field">
          <label htmlFor={`${id}-name`}>{form.name}</label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(clientOrServerErrors.name)}
          />
          {clientOrServerErrors.name ? <p className="field-error">{clientOrServerErrors.name}</p> : null}
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`}>{form.email}</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(clientOrServerErrors.email)}
          />
          {clientOrServerErrors.email ? <p className="field-error">{clientOrServerErrors.email}</p> : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${id}-phone`}>{form.phone}</label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          aria-invalid={Boolean(clientOrServerErrors.phone)}
        />
        {clientOrServerErrors.phone ? <p className="field-error">{clientOrServerErrors.phone}</p> : null}
      </div>

      {showInterest ? (
        <div className="field">
          <label htmlFor={`${id}-interest`}>{form.interest}</label>
          <input
            id={`${id}-interest`}
            name="interest"
            type="text"
            value={interest}
            onChange={(event) => setInterest(event.target.value)}
            placeholder={form.interestPlaceholder}
          />
        </div>
      ) : null}

      {showVisitFields ? (
        <div className="row-2">
          <div className="field">
            <label htmlFor={`${id}-date`}>{form.date}</label>
            <input id={`${id}-date`} name="date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor={`${id}-slot`}>{form.timeSlot}</label>
            <select id={`${id}-slot`} name="timeSlot" value={timeSlot} onChange={(event) => setTimeSlot(event.target.value)}>
              <option value="">{form.timeSlotPlaceholder}</option>
              {timeSlotValues.map((slot) => (
                <option key={slot} value={slot}>
                  {form.timeSlots[slot]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      <div className="field">
        <label htmlFor={`${id}-message`}>{form.message}</label>
        <textarea id={`${id}-message`} name="message" rows={4} value={message} onChange={(event) => setMessage(event.target.value)} />
      </div>

      {previewError || state.message ? <p className="field-error">{previewError || state.message}</p> : null}

      <div className="form-actions">
        <button className="btn btn-solid btn-lg" type="submit" disabled={pending}>
          {form.submit}
        </button>
        <p className="form-note">{staticPreview ? form.unavailable : form.note}</p>
      </div>
    </form>
  );
}
