import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="relative pt-28">
      <div className="absolute inset-0 section-wash" aria-hidden />
      <div className="absolute inset-0 texture-grain" aria-hidden />

      <section className="relative mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-xs tracking-[0.28em] text-amber uppercase">Contact</p>
            <h1 className="mt-3 font-display text-4xl tracking-wide text-bone uppercase md:text-5xl">
              Tell us what the site needs.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-mist">
              This enquiry form is for the concept demo. Submitting opens a
              mailto draft and writes the payload to the browser console — no
              backend or live CRM.
            </p>
            <dl className="mt-10 space-y-5 text-sm">
              <div>
                <dt className="tracking-[0.18em] text-ash uppercase">Yard</dt>
                <dd className="mt-1 text-bone">
                  4800 Industrial Spur
                  <br />
                  Port Meridian, CA 94802
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.18em] text-ash uppercase">Phone</dt>
                <dd className="mt-1 text-bone">+1 (510) 555-0148</dd>
              </div>
              <div>
                <dt className="tracking-[0.18em] text-ash uppercase">Email</dt>
                <dd className="mt-1 text-bone">enquiries@forgeandform.demo</dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
}
