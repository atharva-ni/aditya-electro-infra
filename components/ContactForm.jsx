"use client";

import { useRef, useState } from "react";
import { businesses } from "@/lib/data";

const EMPTY = { name: "", company: "", email: "", phone: "", service: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [serverMsg, setServerMsg] = useState("");
  const summaryRef = useRef(null);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  function validate() {
    const e = {};
    if (!values.name.trim()) e.name = "Enter your name so we know who to reply to.";
    if (!values.email.trim()) e.email = "Enter an email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email address is missing an @ or a domain.";
    if (!values.phone.trim()) e.phone = "Enter a phone number we can reach you on.";
    if (!values.message.trim()) e.message = "Tell us what you need - even one line helps.";
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);

    if (Object.keys(e).length) {
      // Move focus to the summary so a screen reader announces every problem at once.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setState("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We could not send that just now.");
      setState("sent");
      setValues(EMPTY);
    } catch (err) {
      setState("error");
      setServerMsg(err.message);
    }
  }

  const invalid = Object.entries(errors).filter(([, v]) => v);

  // `.field` handles its own invalid state off aria-invalid, so there is no
  // second source of truth for whether a control is in error.
  const field = "field";

  if (state === "sent") {
    return (
      <div className="border border-rule p-8 lg:p-10">
        <span className="label">Enquiry received</span>
        <h2 className="t-h3 mt-4">Thank you. We reply within one working day.</h2>
        <p className="t-body mt-5 max-w-[46ch]">
          If it is urgent, call the office line rather than waiting on email.
        </p>
        <button type="button" onClick={() => setState("idle")} className="btn btn-quiet mt-8">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-rule p-6 sm:p-8 lg:p-10"
    >
      <span className="label">Enquiry</span>
      <h2 className="t-h3 mt-4">Tell us what you need.</h2>
      <p className="t-body-sm mt-3">We reply within one working day.</p>

      {/* Error summary - focusable, links to each bad field (WCAG) */}
      {invalid.length > 0 && (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          className="mt-7 border-l-2 border-danger bg-danger-50 py-4 pl-5 pr-4"
        >
          <p className="t-body-sm font-medium text-danger">
            There {invalid.length === 1 ? "is 1 problem" : `are ${invalid.length} problems`} with this form
          </p>
          <ul className="mt-2 space-y-1">
            {invalid.map(([k, v]) => (
              <li key={k}>
                <a href={`#${k}`} className="field-error underline hover:no-underline">
                  {v}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="field-label mb-2">
              Your name <span className="text-danger">*</span>
            </label>
            <input
              id="name" name="name" type="text" value={values.name} onChange={set("name")}
              placeholder="Full name" autoComplete="name"
              aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined}
              className={`${field}`}
            />
            {errors.name && <p id="name-err" className="field-error mt-2">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="company" className="field-label mb-2">
              Company
            </label>
            <input
              id="company" name="company" type="text" value={values.company} onChange={set("company")}
              placeholder="Organisation name" autoComplete="organization"
              className={`${field}`}
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="field-label mb-2">
              Email <span className="text-danger">*</span>
            </label>
            <input
              id="email" name="email" type="email" value={values.email} onChange={set("email")}
              placeholder="you@company.com" autoComplete="email"
              aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined}
              className={`${field}`}
            />
            {errors.email && <p id="email-err" className="field-error mt-2">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="field-label mb-2">
              Phone <span className="text-danger">*</span>
            </label>
            <input
              id="phone" name="phone" type="tel" value={values.phone} onChange={set("phone")}
              placeholder="+91 00000 00000" autoComplete="tel"
              aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined}
              className={`${field}`}
            />
            {errors.phone && <p id="phone-err" className="field-error mt-2">{errors.phone}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="service" className="field-label mb-2">
            What do you need?
          </label>
          <select id="service" name="service" value={values.service} onChange={set("service")} className={`${field}`}>
            <option value="">Select a discipline</option>
            {businesses.map((b) => (
              <option key={b.slug} value={b.name}>{b.name}</option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="field-label mb-2">
            Project details <span className="text-danger">*</span>
          </label>
          <textarea
            id="message" name="message" rows={5} value={values.message} onChange={set("message")}
            placeholder="Location, scope, approximate load or capacity, and your target timeline."
            aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : "message-hint"}
            className={`${field} resize-y`}
          />
          {errors.message ? (
            <p id="message-err" className="field-error mt-2">{errors.message}</p>
          ) : (
            <p id="message-hint" className="field-note mt-2">
              A load list or single-line diagram speeds things up, but is not required.
            </p>
          )}
        </div>
      </div>

      {state === "error" && (
        <div
          role="alert"
          className="t-body-sm mt-7 border-l-2 border-danger bg-danger-50 py-4 pl-5 pr-4 text-danger"
        >
          {serverMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="btn btn-primary mt-8 w-full disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>

      <p className="field-note mt-4">
        By sending this you agree to be contacted about your requirement. We do not share
        your details with anyone.
      </p>
    </form>
  );
}
