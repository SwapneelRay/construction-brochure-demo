import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
};

const projects = [
  {
    name: "Harbor Span retrofit",
    sector: "Civil / marine",
    summary:
      "Telehandlers and mid excavators staged for pier deck work across a six-week night shift window.",
  },
  {
    name: "Northridge logistics hall",
    sector: "Industrial build",
    summary:
      "Loader and roller package with breaker attachments for pad prep and utility corridors.",
  },
  {
    name: "Cinderline mid-rise",
    sector: "Commercial",
    summary:
      "Compact fleet for tight urban footprint — material lifts, generators, and lighting towers.",
  },
  {
    name: "Red Mesa quarry feed",
    sector: "Materials",
    summary:
      "Heavy excavator hire with grapples and a standing maintenance cadence for continuous feed.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="relative pt-28">
      <div className="absolute inset-0 section-wash" aria-hidden />
      <div className="absolute inset-0 texture-grain" aria-hidden />

      <section className="relative mx-auto max-w-6xl px-5 pb-12 md:px-8">
        <p className="text-xs tracking-[0.28em] text-amber uppercase">Projects</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl tracking-wide text-bone uppercase md:text-6xl">
          Sites where the fleet earned its keep.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
          Sample case narratives for this concept demo — fictional projects that
          show how the brochure would showcase delivery and support.
        </p>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="grid gap-8">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="grid gap-4 border-t border-white/15 pt-8 md:grid-cols-[auto_1fr_1.2fr] md:items-start md:gap-10"
            >
              <span className="font-display text-3xl text-amber/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-xs tracking-[0.22em] text-ash uppercase">
                  {project.sector}
                </p>
                <h2 className="mt-2 font-display text-2xl tracking-wide text-bone uppercase md:text-3xl">
                  {project.name}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-mist md:pt-6">
                {project.summary}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 border border-white/10 bg-ink/35 p-6 md:p-8">
          <h2 className="font-display text-2xl tracking-wide text-bone uppercase">
            Planning a similar scope?
          </h2>
          <p className="mt-3 max-w-xl text-sm text-ash">
            Share timing and machine class — this demo form will open your mail
            client and log the enquiry locally.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex bg-amber px-6 py-3.5 font-display text-sm tracking-[0.16em] text-ink uppercase transition hover:bg-amber-hot"
          >
            Start an enquiry
          </Link>
        </div>
      </section>
    </div>
  );
}
