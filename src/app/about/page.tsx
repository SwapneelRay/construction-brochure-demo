import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
};

const principles = [
  {
    title: "Inspect before it rolls",
    copy: "Every unit leaves the yard with a checklist signed by a tech who works the same machines on site.",
  },
  {
    title: "Match machine to ground",
    copy: "We size fleet and attachments to soil, span, and cycle time — not a catalogue default.",
  },
  {
    title: "Keep the shift moving",
    copy: "When something downs, we swap, patch, or stage a standby so your crew is not left watching steel cool.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative pt-28">
      <div className="absolute inset-0 section-wash" aria-hidden />
      <div className="absolute inset-0 texture-grain" aria-hidden />

      <section className="relative mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <p className="text-xs tracking-[0.28em] text-amber uppercase">About</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl tracking-wide text-bone uppercase md:text-6xl">
          A yard built around contractors, not catalogues.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
          Forge &amp; Form Equipment is a fiction brand created for this brochure
          concept. In the story we tell here, we grew from a regional hire yard
          into a supply partner for mid-rise, civil, and industrial sites that
          need machines on time and tooling that fits the work.
        </p>
      </section>

      <section className="relative border-y border-white/10 bg-steel/80">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <div>
            <h2 className="font-display text-3xl tracking-wide text-bone uppercase">
              How we work
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ash md:text-base">
              Dispatch, maintenance, and sales sit in one loop. That means the
              person quoting your excavator knows what is available this week,
              what is due back from another site, and which attachment bay is
              stocked.
            </p>
          </div>
          <div className="space-y-8">
            {principles.map((item) => (
              <div key={item.title} className="border-l-2 border-amber pl-5">
                <h3 className="font-display text-xl tracking-wide text-bone uppercase">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl tracking-wide text-bone uppercase">
              Ready for a walkthrough of the fleet?
            </h2>
            <p className="mt-3 max-w-xl text-sm text-ash">
              Tell us the class of machine, the site window, and we will outline
              options — demo form only on this concept site.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-amber px-6 py-3.5 font-display text-sm tracking-[0.16em] text-ink uppercase transition hover:bg-amber-hot"
          >
            Contact the yard
          </Link>
        </div>
      </section>
    </div>
  );
}
