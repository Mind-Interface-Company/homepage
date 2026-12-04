import Link from "next/link";
import HeroVideo from "./components/HeroVideo";
import HeadScene from "./components/three/HeadScene";
import DevicesScene from "./components/three/DevicesScene";

const ladder = [
  { when: "Today", what: "A cursor. A rover. A robot arm that paints.", proof: "73% live · 94% in 2 s" },
  { when: "2027", what: "A wheelchair steered by thought.", proof: "With MDAS" },
  { when: "Then", what: "Words, straight from the mind." },
  { when: "One day", what: "Any device. Anyone." },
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

      {/* Statement */}
      <section className="bg-inverse text-ink-inverse">
        <div className="page py-24 md:py-36">
          <p className="max-w-5xl text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[0.98] tracking-[-0.03em]">
            The mind is still there.
            <br />
            <span className="text-muted-inverse">Let thought be the controller.</span>
          </p>
        </div>
      </section>

      {/* The headset */}
      <section className="page py-16 md:py-24">
        <HeadScene />
      </section>

      {/* What it runs */}
      <section className="bg-raised">
        <div className="page py-16 md:py-24">
          <h2 className="text-display">Think it. It happens.</h2>
          <div className="mt-10 md:mt-14">
            <DevicesScene />
          </div>
        </div>
      </section>

      {/* Where this goes */}
      <section className="page py-16 md:py-28">
        <h2 className="text-display">Maze today, FPS tomorrow.</h2>
        <ol className="mt-12 md:mt-16">
          {ladder.map((r, i) => (
            <li
              key={r.when}
              className="grid gap-x-10 gap-y-1 border-t border-line py-6 md:grid-cols-[9rem_1fr_auto] md:items-baseline md:py-8"
            >
              <span className={`font-mono text-data ${i === 0 ? "text-accent-ink" : "text-muted"}`}>{r.when}</span>
              <span
                className={`text-[clamp(1.5rem,3.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] ${i > 1 ? "text-muted" : ""}`}
              >
                {r.what}
              </span>
              {r.proof && <span className="font-mono text-data text-muted">{r.proof}</span>}
            </li>
          ))}
        </ol>
      </section>

      {/* Close */}
      <section className="bg-inverse text-ink-inverse">
        <div className="page py-24 md:py-36">
          <p className="max-w-5xl text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[0.98] tracking-[-0.03em]">
            One day, they’ll just think and be heard.
          </p>
          <Link href="/early-access" className="btn-primary mt-12">
            Register interest
          </Link>
        </div>
      </section>
    </>
  );
}
