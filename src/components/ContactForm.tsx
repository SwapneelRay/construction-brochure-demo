"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "sent";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      company: String(data.get("company") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    // Demo behaviour: log enquiry and offer mailto fallback.
    console.log("[Forge & Form demo enquiry]", payload);

    const subject = encodeURIComponent(
      `Equipment enquiry — ${payload.company || payload.name || "Project"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${payload.name}`,
        `Company: ${payload.company}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        `Interest: ${payload.interest}`,
        "",
        payload.message,
      ].join("\n"),
    );

    window.location.href = `mailto:enquiries@forgeandform.demo?subject=${subject}&body=${body}`;
    setStatus("sent");
    form.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-white/10 bg-ink/50 p-6 backdrop-blur-sm md:p-8"
      noValidate={false}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm text-mist">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            className="mt-2 w-full border border-white/15 bg-steel px-3 py-3 text-bone outline-none transition focus:border-amber"
          />
        </label>
        <label className="block text-sm text-mist">
          Company
          <input
            name="company"
            autoComplete="organization"
            className="mt-2 w-full border border-white/15 bg-steel px-3 py-3 text-bone outline-none transition focus:border-amber"
          />
        </label>
        <label className="block text-sm text-mist">
          Email
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="mt-2 w-full border border-white/15 bg-steel px-3 py-3 text-bone outline-none transition focus:border-amber"
          />
        </label>
        <label className="block text-sm text-mist">
          Phone
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            className="mt-2 w-full border border-white/15 bg-steel px-3 py-3 text-bone outline-none transition focus:border-amber"
          />
        </label>
      </div>

      <label className="mt-5 block text-sm text-mist">
        What do you need?
        <select
          name="interest"
          className="mt-2 w-full border border-white/15 bg-steel px-3 py-3 text-bone outline-none transition focus:border-amber"
          defaultValue="fleet-hire"
        >
          <option value="fleet-hire">Fleet hire</option>
          <option value="equipment-supply">Equipment supply</option>
          <option value="attachments">Attachments &amp; tooling</option>
          <option value="maintenance">Maintenance support</option>
          <option value="other">Other</option>
        </select>
      </label>

      <label className="mt-5 block text-sm text-mist">
        Project notes
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full resize-y border border-white/15 bg-steel px-3 py-3 text-bone outline-none transition focus:border-amber"
          placeholder="Site location, timeline, machine class…"
        />
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center bg-amber px-6 py-3 font-display text-sm tracking-[0.14em] text-ink uppercase transition hover:bg-amber-hot"
        >
          Send enquiry
        </button>
        <p className="text-xs text-ash" aria-live="polite">
          {status === "sent"
            ? "Demo logged to console and opened your mail client."
            : "Demo form — opens mailto and logs to the browser console."}
        </p>
      </div>
    </form>
  );
}
