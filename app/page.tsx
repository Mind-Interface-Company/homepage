import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import EegTraces from "./components/EegTraces";
import { BATCH_SIZE, DEPOSIT, KIT_NAME, PRICE, UNITS_LEFT } from "./kit";

const updates = [
  { date: "Dec 2026", text: `${KIT_NAME} founding batch opens for reservations`, href: "/retrofitkit" },
  { date: "Dec 2026", text: "Accepted into the NVIDIA Inception programme", href: "#" },
  { date: "May 2026", text: "Live EEG demo at AI Engineer Singapore", href: "#" },
];

export default function HomePage() {
  return (
    <>
      <Link href="/retrofitkit" className="block bg-ink px-4 py-2.5 text-center text-sm text-raised">
        {KIT_NAME} founding batch: {UNITS_LEFT} of {BATCH_SIZE} left. Reserve for {DEPOSIT} →
      </Link>
      <SiteHeader />

      <main>
        <section className="mx-auto flex max-w-site flex-wrap items-end gap-x-16 gap-y-6 px-5 pb-8 pt-12 md:px-8 md:pb-10 md:pt-[72px]">
          <h1 className="min-w-0 flex-[1_1_520px] text-[44px] font-bold leading-none tracking-[-0.03em] md:text-[64px]">
            Thought to text and action.
          </h1>
          <div className="flex flex-[1_1_340px] flex-col items-start gap-5">
            <p className="text-lg leading-7">
              Non-invasive brain and muscle interfaces that let you control everyday technology without using your hands.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/retrofitkit" className="btn-primary">Meet the {KIT_NAME} retrofit kit</Link>
              <Link href="#demos" className="link px-3">Watch the demos</Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-site px-5 md:px-8">
          {/* TODO: replace with a muted, looping <video> of the kit in use */}
          <div role="img" aria-label="Video placeholder" className="placeholder-media aspect-[4/3] md:aspect-[16/7]">
            [Hero video: 10–15 s loop of D1 in use]
          </div>
        </div>

        <section className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <div className="flex flex-wrap items-center gap-8 border-t border-line pt-10">
            <div role="img" aria-label="Product photo placeholder" className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-raised sm:w-[280px]">
              <span className="block h-24 w-24 rounded-full bg-accent" />
            </div>
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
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
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em]">Research</h2>
              <p className="max-w-[540px] text-base leading-[26px]">
                We&apos;re working towards a headset that turns imagined words into text, for people who can no longer speak or
                move. We build our own EEG hardware and decoders and work with patient groups, clinicians and Nanyang
                Technological University.
              </p>
              <a href={`mailto:jackie@mindinterface.co?subject=Research`} className="link">Work with us on research</a>
            </div>
            <div className="min-w-0 flex-[1_1_320px]">
              <EegTraces />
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
