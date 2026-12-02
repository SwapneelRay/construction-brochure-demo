import Link from "next/link";

const highlights = [
  {
    title: "Fleet that shows up ready",
    copy: "Excavators, telehandlers, and compactors staged, inspected, and delivered to your gate.",
  },
  {
    title: "Attachments that earn their keep",
    copy: "Buckets, breakers, grapples, and specialty tooling matched to the machine and the ground.",
  },
  {
    title: "Support that keeps steel moving",
    copy: "Field techs, swap-outs, and maintenance windows planned around your pour schedule.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 hero-wash hero-pan" aria-hidden />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(105deg, rgba(12,14,16,0.92) 0%, rgba(12,14,16,0.55) 42%, rgba(12,14,16,0.25) 100%), repeating-linear-gradient(90deg, transparent 0 48px, rgba(255,255,255,0.025) 48px 49px), repeating-linear-gradient(0deg, transparent 0 48px, rgba(255,255,255,0.02) 48px 49px)",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 texture-grain" aria-hidden />
        <div
          className="hero-glow pointer-events-none absolute -right-24 top-1/4 h-[42rem] w-[42rem] rounded-full bg-amber/20 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-32">
          <p className="animate-rise font-display text-4xl tracking-[0.06em] text-bone uppercase sm:text-5xl md:text-7xl lg:text-8xl">
            Forge &amp; Form
            <span className="mt-1 block text-2xl tracking-[0.28em] text-amber sm:text-3xl md:text-4xl">
              Equipment
            </span>
          </p>
          <h1 className="animate-rise-delay-1 mt-6 max-w-2xl font-display text-3xl leading-none tracking-wide text-bone uppercase md:text-5xl">
            Built for the yard that never waits.
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-mist md:text-lg">
            Industrial fleet hire and equipment supply for contractors who
            measure progress in lifts, loads, and daylight left.
          </p>
          <div className="animate-rise-delay-3 mt-9 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center bg-amber px-6 py-3.5 font-display text-sm tracking-[0.16em] text-ink uppercase transition hover:bg-amber-hot"
            >
              View fleet &amp; services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-bone/35 px-6 py-3.5 font-display text-sm tracking-[0.16em] text-bone uppercase transition hover:border-amber hover:text-amber"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="relative section-wash py-20 md:py-28">
        <div className="absolute inset-0 texture-grain" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <p className="text-xs tracking-[0.28em] text-amber uppercase">Why yards call us</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl tracking-wide text-bone uppercase md:text-4xl">
            Steel, timing, and people who know both.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {highlights.map((item) => (
              <div key={item.title} className="border-t border-amber/40 pt-5">
                <h3 className="font-display text-xl tracking-wide text-bone uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ash">{item.copy}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="font-display text-sm tracking-[0.16em] text-amber uppercase underline-offset-4 hover:underline"
            >
              See recent projects →
            </Link>
            <Link
              href="/about"
              className="font-display text-sm tracking-[0.16em] text-mist uppercase underline-offset-4 hover:text-bone hover:underline"
            >
              Our story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
