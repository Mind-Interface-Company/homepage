import Link from "next/link";
import HeroVideo from "./components/HeroVideo";
import StageChart from "./components/StageChart";
import SystemDiagram from "./components/SystemDiagram";

const progress = [
  {
    when: "Dec 2026",
    what: "An open EEG amplifier chip, smaller than a grain of sand",
    detail: "161 × 226 microns, designed with Tiny Tapeout. Every transistor is public.",
    figure: "Simulated",
  },
  {
    when: "Dec 2026",
    what: "Open EEG boards rebuilt with parts you can buy today",
    detail: "A tenth of the price of today's retail boards. First batch on its way.",
    figure: "~US$500",
  },
  {
    when: "Oct 2026",
    what: "A cursor steered left and right by imagined movement",
    detail: "Decoded live on dry electrodes, outside a lab.",
    figure: "73%",
    href: "https://www.linkedin.com/posts/jackietanyen_what-does-one-do-on-a-saturday-night-work-activity-7519799445538983936-rbqn",
  },
  {
    when: "Sep 2026",
    what: "A rover driven by looking at flickering targets",
    detail: "Four electrodes, a two-second window, no training for the user. First of 39 teams.",
    figure: "94%",
    href: "https://jackietanyen.com/apps/neuromech",
  },
  {
    when: "May 2026",
    what: "A robot arm painting on stage, guided by brain signals",
    detail: "Live at AI Engineer Singapore with Tesseract.art, then at SuperAI.",
    figure: "Live",
    href: "https://digiconasia.net/news/brain-controlled-art-and-bci-the-future-of-creativity-and-accessibility",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="page grid items-center gap-10 pb-16 pt-10 md:grid-cols-[1fr_1.1fr] md:gap-16 md:pb-24 md:pt-16">
        <div>
          <h1 className="text-display">Thought to text and motion</h1>
          <p className="mt-6 text-[1.75rem] leading-9 tracking-[-0.01em] text-muted">Still in control</p>
          <Link href="/early-access" className="btn-primary mt-10">
            Register interest
          </Link>
        </div>
        <HeroVideo />
      </section>

      {/* One method that lasts */}
      <section className="border-t border-line">
        <div className="page grid gap-12 py-16 md:grid-cols-[1fr_1.4fr] md:items-center md:py-24">
          <div>
            <h2 className="text-h1">One method that lasts.</h2>
            <p className="mt-6 max-w-md text-body-l text-muted">
              ALS takes movement in stages, and each tool stops working along the way. Every loss
              means a new device, a new assessment and time without a voice. Brain signals are
              the one input the disease leaves alone.
            </p>
            <Link href="/technology" className="btn-quiet mt-4">
              How it works
            </Link>
          </div>
          <StageChart />
        </div>
      </section>

      {/* Works with what you own */}
      <section className="border-t border-line bg-raised">
        <div className="page py-16 md:py-24">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <h2 className="text-h1">It runs the equipment you already own.</h2>
            <p className="max-w-lg text-body-l text-muted">
              To a call bell, a speech device or a power wheelchair, Mind Interface looks like
              the switch that is already plugged in. Nothing to replace, nothing to relearn.
            </p>
          </div>
          <div className="mt-12 [&_.bg-raised]:bg-surface">
            <SystemDiagram />
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="border-t border-line">
        <div className="page py-16 md:py-24">
          <h2 className="text-h1">What we have shown so far.</h2>
          <ol className="mt-10 border-t border-line-strong">
            {progress.map((p) => (
              <li
                key={p.what}
                className="grid gap-x-8 gap-y-1 border-b border-line py-6 md:grid-cols-[7rem_1fr_11rem] md:items-baseline"
              >
                <span className="font-mono text-data text-muted">{p.when}</span>
                <div>
                  <h3 className="text-h2">
                    {p.href ? (
                      <a href={p.href} className="underline decoration-line underline-offset-4 hover:decoration-ink">
                        {p.what}
                      </a>
                    ) : (
                      p.what
                    )}
                  </h3>
                  <p className="mt-1 max-w-2xl text-muted">{p.detail}</p>
                </div>
                <span className="font-mono text-[1.625rem] leading-none tracking-[-0.03em] md:text-right">
                  {p.figure}
                </span>
              </li>
            ))}
            <li className="grid gap-x-8 gap-y-1 py-6 md:grid-cols-[7rem_1fr_11rem] md:items-baseline">
              <span className="font-mono text-data text-accent-ink">2027</span>
              <div>
                <h3 className="text-h2">A brain-controlled wheelchair</h3>
                <p className="mt-1 max-w-2xl text-muted">
                  The Muscular Dystrophy Association Singapore asked us to build it. We are
                  building it with its members.
                </p>
              </div>
              <span className="font-mono text-[1.625rem] leading-none tracking-[-0.03em] md:text-right">Next</span>
            </li>
          </ol>
        </div>
      </section>

      {/* Routes */}
      <section className="border-t border-line">
        <div className="page grid gap-4 py-16 md:grid-cols-3 md:py-24">
          <div className="rounded-md bg-inverse p-8 text-ink-inverse md:col-span-2 md:row-span-2 md:p-12">
            <h2 className="text-h1">Living with ALS, MND or muscular dystrophy?</h2>
            <p className="mt-4 max-w-xl text-body-l text-muted-inverse">
              We build this with the people who will use it. Tell us about you, or the person
              you care for, and we will come to you.
            </p>
            <Link href="/early-access" className="btn mt-8 border-ink-inverse text-ink-inverse hover:bg-inverse-raised">
              Register interest
            </Link>
          </div>
          <div className="rounded-md bg-raised p-8">
            <h2 className="text-h2">Clinicians and therapists</h2>
            <p className="mt-2 text-muted">Run a pilot with your patients.</p>
            <a href="mailto:jackie@mindinterface.co?subject=Clinical%20pilot" className="btn-quiet mt-2">
              Talk to us
            </a>
          </div>
          <div className="rounded-md bg-raised p-8">
            <h2 className="text-h2">Researchers and builders</h2>
            <p className="mt-2 text-muted">Open boards and an open chip are coming.</p>
            <a href="mailto:jackie@mindinterface.co?subject=Open%20hardware" className="btn-quiet mt-2">
              Get first access
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
