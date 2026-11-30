"use client";

import type { FormEvent } from "react";
import type { LeadFormProps } from "@/components/lead-form-types";
import { serviceValues, timeSlotValues } from "@/lib/i18n";

const unavailable = {
  "zh-HK":
    "這是 GitHub Pages 靜態測試預覽。此表單不能提交，也不會寫入收件箱。請在本機連上 PostgreSQL 後使用完整網站。",
  sc: "这是 GitHub Pages 静态测试预览。此表单不能提交，也不会写入收件箱。请在本机连上 PostgreSQL 后使用完整网站。",
  en: "This is a static GitHub Pages test preview. This form cannot be submitted and is not stored in an inbox. Run the full site locally with PostgreSQL to use it.",
} as const;

/** Visible form chrome for the static preview. Submission is disabled. */
export function LeadFormStatic({ dict, variant, locale }: LeadFormProps) {
  const form = dict.form;
  const showInterest = variant !== "home";
  const showVisitFields = variant === "visit";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <p className="field-error" role="status">
        {unavailable[locale]}
      </p>
      <fieldset disabled>
        <div className="field">
          <p className="field-label">{form.serviceType}</p>
          <div className="chips">
            {serviceValues.map((value) => (
              <label key={value}>
                <input type="checkbox" name="service" value={value} disabled />
                <span>{form.services[value]}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="row-2">
          <div className="field">
            <label htmlFor={`${variant}-name`}>{form.name}</label>
            <input id={`${variant}-name`} name="name" type="text" autoComplete="name" disabled />
          </div>
          <div className="field">
            <label htmlFor={`${variant}-email`}>{form.email}</label>
            <input id={`${variant}-email`} name="email" type="email" autoComplete="email" disabled />
          </div>
        </div>
        <div className="field">
          <label htmlFor={`${variant}-phone`}>{form.phone}</label>
          <input id={`${variant}-phone`} name="phone" type="tel" autoComplete="tel" disabled />
        </div>
        {showInterest ? (
          <div className="field">
            <label htmlFor={`${variant}-interest`}>{form.interest}</label>
            <input id={`${variant}-interest`} name="interest" type="text" disabled placeholder={form.interestPlaceholder} />
          </div>
        ) : null}
        {showVisitFields ? (
          <div className="row-2">
            <div className="field">
              <label htmlFor={`${variant}-date`}>{form.date}</label>
              <input id={`${variant}-date`} name="date" type="date" disabled />
            </div>
            <div className="field">
              <label htmlFor={`${variant}-slot`}>{form.timeSlot}</label>
              <select id={`${variant}-slot`} name="timeSlot" disabled defaultValue="">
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
          <label htmlFor={`${variant}-message`}>{form.message}</label>
          <textarea id={`${variant}-message`} name="message" rows={4} disabled />
        </div>
      </fieldset>
      <div className="form-actions">
        <button className="btn btn-solid btn-lg" type="button" disabled>
          {form.submit}
        </button>
        <p className="form-note">{unavailable[locale]}</p>
      </div>
    </form>
  );
}
