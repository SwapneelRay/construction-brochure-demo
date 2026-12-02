import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services & Products",
};

const offerings = [
  {
    name: "Fleet hire",
    detail:
      "Tracked excavators, wheeled loaders, telehandlers, rollers, and generators — staged and delivered on your schedule.",
  },
  {
    name: "Equipment supply",
    detail:
      "New and certified pre-owned units for contractors building out permanent fleets, with options for extended support.",
  },
  {
    name: "Attachments & tooling",
    detail:
      "Breakers, grapples, augers, forks, and specialty buckets matched to carrier weight and hydraulic flow.",
  },
  {
    name: "Field maintenance",
    detail:
      "Scheduled service, emergency call-outs, and swap programs so a down machine does not idle a whole crew.",
  },
];

const classes = [
  { label: "Compact & mid excavators", range: "3.5–25 t" },
  { label: "Telehandlers", range: "2.5–5.5 t capacity" },
  { label: "Soil & asphalt rollers", range: "Site & road" },
  { label: "Power & lighting", range: "Towable units" },
];

export default function ServicesPage() {
  return (
    <div className="relative pt-28">
      <div className="absolute inset-0 section-wash" aria-hidden />
      <div className="absolute inset-0 texture-grain" aria-hidden />

      <section className="relative mx-auto max-w-6xl px-5 pb-12 md:px-8">
        <p className="text-xs tracking-[0.28em] text-amber uppercase">Services &amp; products</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl tracking-wide text-bone uppercase md:text-6xl">
          Machines, attachments, and backup when the ground fights back.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
          Overview of what Forge &amp; Form would put on a real yard — hire,
          supply, tooling, and the people who keep them turning.
        </p>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {offerings.map((item) => (
            <article
              key={item.name}
              className="border border-white/10 bg-ink/40 p-6 transition duration-300 hover:border-amber/50 md:p-8"
            >
              <h2 className="font-display text-2xl tracking-wide text-bone uppercase">
                {item.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative border-y border-white/10 bg-steel/70">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-3xl tracking-wide text-bone uppercase">
            Core machine classes
          </h2>
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {classes.map((row) => (
              <li
                key={row.label}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-bone">{row.label}</span>
                <span className="font-display tracking-[0.12em] text-amber uppercase">
                  {row.range}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center justify-center border border-amber px-6 py-3.5 font-display text-sm tracking-[0.16em] text-amber uppercase transition hover:bg-amber hover:text-ink"
          >
            Ask about availability
          </Link>
        </div>
      </section>
    </div>
  );
}
