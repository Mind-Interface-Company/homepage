import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import EegTraces from "./components/EegTraces";
import { DEPOSIT, KIT_NAME, PRICE } from "./kit";

const updates = [
  { date: "Dec 2026", text: `${KIT_NAME} founding batch opens for reservations`, href: "/retrofitkit" },
  { date: "Dec 2026", text: "Accepted into the NVIDIA Inception programme", href: "#" },
  { date: "May 2026", text: "Live EEG demo at AI Engineer Singapore", href: "#" },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="mx-auto flex max-w-site flex-col gap-10 px-5 pt-10 md:flex-row md:items-center md:gap-16 md:px-8 md:pt-14">
          <div className="flex min-w-0 flex-col items-start gap-5 md:flex-[1_1_480px]">
            <h1 className="text-[44px] font-bold leading-none tracking-[-0.03em] md:text-[64px]">
              Thought to text and action.
            </h1>
            <p className="max-w-[520px] text-lg leading-7">
              We build non-invasive brain–computer interfaces so people can communicate and control technology by thinking. No surgery.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="#demos" className="btn-primary">Watch the demos</Link>
              <Link href="#vision" className="link px-3">What we&apos;re building</Link>
            </div>
          </div>
          <div className="relative w-full min-w-0 md:max-w-[440px] md:flex-[0_1_440px]">
            <video
              src="/hero.mp4"
              poster="/hero-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Jackie moving a cursor left and right to targets by imagining movement, wearing a 16-channel EEG headset"
              className="block aspect-[4/5] w-full rounded-xl bg-raised object-cover"
            />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-sm bg-ink px-2.5 py-1.5 text-[13px] leading-[18px] text-raised">
              <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-accent" />
              Live, unedited
            </span>
          </div>
        </section>


        <section id="vision" className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <h2 className="h2 mb-6 max-w-[720px]">Your brain already knows what you want to say and do. We&apos;re building the interface.</h2>
          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {[
              ["Thought to text", "Decoding imagined words from brain signals, so people who can no longer speak can communicate again."],
              ["Thought to action", "Decoding imagined movement to control wheelchairs, robots and computers without using your hands."],
            ].map(([title, text]) => (
              <div key={title} className="flex flex-col gap-2 border-t border-ink py-5">
                <h3 className="text-[22px] font-bold tracking-[-0.01em]">{title}</h3>
                <p className="text-base leading-[26px] text-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="demos" className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <h2 className="mb-6 text-[28px] font-bold leading-[34px] tracking-[-0.015em]">See it working</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <a href="#" className="flex flex-col gap-2.5 md:col-span-2">
              <div role="img" aria-label="Video thumbnail placeholder" className="aspect-video rounded-xl bg-raised" />
              <div className="text-[17px] font-bold">Painting with a robot arm, live at AI Engineer Singapore</div>
              <div className="text-sm text-muted">May 2026 · real-time EEG</div>
            </a>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-1 md:gap-6">
              <a href="#" className="flex flex-col gap-2">
                <div role="img" aria-label="Video thumbnail placeholder" className="aspect-video rounded-xl bg-raised" />
                <div className="text-base font-bold">Moving a cursor by imagining left and right</div>
              </a>
              <a href="#" className="flex flex-col gap-2">
                <div role="img" aria-label="Video thumbnail placeholder" className="aspect-video rounded-xl bg-raised" />
                <div className="text-base font-bold">[Next demo: first hands-free drive]</div>
              </a>
            </div>
          </div>
        </section>

        <section id="research" className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <div className="flex flex-wrap items-center gap-x-12 gap-y-8 rounded-xl bg-raised p-6 md:p-10">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col items-start gap-3">
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em]">How it works</h2>
              <p className="max-w-[540px] text-base leading-[26px]">
                A headset reads brain signals through the scalp, so nothing is implanted. We build our own EEG hardware and
                decoders, and work with patient groups, clinicians and Nanyang Technological University.
              </p>
              <a href={`mailto:jackie@mindinterface.co?subject=Research`} className="link">Work with us on research</a>
            </div>
            <div className="min-w-0 flex-[1_1_320px]">
              <EegTraces />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <div className="flex flex-wrap items-center gap-8 border-t border-line pt-10">
            <div role="img" aria-label="Product photo placeholder" className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-raised sm:w-[280px]">
              <span className="block h-24 w-24 rounded-full bg-accent" />
            </div>
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
              <div className="text-sm text-muted">Our first product</div>
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em]">{KIT_NAME} retrofit kit</h2>
              <p className="max-w-[520px] text-base leading-[26px] text-muted">
                Clips over the joystick of a powered chair, scooter or robot. Steer with muscle or brain signals, with sensors that brake for you.
              </p>
            </div>
            <div className="flex flex-[0_1_260px] flex-col items-start gap-1">
              <div className="text-base">
                <strong>{PRICE}</strong> founding batch price · {DEPOSIT} refundable deposit
              </div>
              <div className="flex gap-4">
                <Link href="/retrofitkit#reserve" className="link font-bold">Reserve</Link>
                <Link href="/retrofitkit" className="link">Learn more</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="updates" className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <h2 className="mb-4 text-[28px] font-bold leading-[34px] tracking-[-0.015em]">Updates</h2>
          <div className="border-b border-line">
            {updates.map((u) => (
              <Link key={u.text} href={u.href} className="grid grid-cols-1 gap-1 border-t border-line py-4 text-base sm:grid-cols-[120px_1fr] sm:gap-4">
                <span className="text-sm text-muted sm:text-base">{u.date}</span>
                <span>{u.text}</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="company" className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3">
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em]">Made in Singapore</h2>
              <p className="max-w-[520px] text-base leading-[26px]">
                A small team of engineers and designers. We test everything with the people who will use it, and we&apos;re hiring.
              </p>
              <a href="mailto:jackie@mindinterface.co?subject=Careers" className="link self-start">Careers</a>
            </div>
            <div role="img" aria-label="Team photo placeholder" className="placeholder-media aspect-[3/2] min-w-0 flex-[1_1_380px]">
              [Team photo]
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
