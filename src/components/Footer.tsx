import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative mt-auto border-t border-white/10 bg-steel">
      <div className="absolute inset-0 texture-grain" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-xl tracking-[0.08em] text-bone uppercase">
            Forge &amp; Form Equipment
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ash">
            Heavy equipment supply, fleet hire, and site-ready tooling for
            contractors who build under deadline.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.22em] text-amber uppercase">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-mist">
            <li>
              <Link href="/services" className="hover:text-bone">
                Services &amp; products
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-bone">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-bone">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-bone">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.22em] text-amber uppercase">Yard</p>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            4800 Industrial Spur
            <br />
            Port Meridian, CA 94802
            <br />
            +1 (510) 555-0148
          </p>
        </div>
      </div>
      <div className="relative border-t border-white/10 px-5 py-5 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-ash md:flex-row md:items-center md:justify-between">
          <p>© 2026 Forge &amp; Form Equipment — fiction brand.</p>
          <p className="rounded-sm border border-amber/30 bg-amber/10 px-2 py-1 text-amber">
            Concept demo for portfolio use — not a real company or client site.
          </p>
        </div>
      </div>
    </footer>
  );
}
