import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import D1Explainer3D from "../components/D1Explainer3D";
import ReserveForm from "../components/ReserveForm";
import FitCheckForm from "../components/FitCheckForm";
import D1NavSim from "../components/D1NavSim";
import { BATCH_SIZE, DEPOSIT, EEG_ADDON, KIT_NAME, PRICE } from "../kit";
import { unitsLeft } from "../lib/reservations";

export const metadata: Metadata = {
  title: `${KIT_NAME} retrofit kit — Mind Interface Company`,
  description: `Hands-free drive for anything with a joystick. Founding batch ${PRICE}, fully refundable until it ships.`,
  openGraph: {
    title: `${KIT_NAME}: hands-free drive for anything with a joystick`,
    description: `Founding batch of ${BATCH_SIZE}. Reserve with a ${DEPOSIT} deposit, fully refundable until it ships.`,
  },
};

const safety = [
  { title: "Obstacle braking", text: "Slows for people and objects, stops short of walls." },
  { title: "Drop detection", text: "Spots kerbs, steps and edges ahead and won't drive off them." },
  { title: "Stop button", text: "A physical button cuts drive instantly." },
  { title: "Joystick override", text: "You or a companion can take over by hand at any time." },
];

const forUser = [
  { title: "Go where you want, when you want", text: "No waiting for someone to push or steer. Drive yourself, room to room and out the door." },
  { title: "It learns your home", text: "Its lidar maps the rooms as you move around. Then pick where you want to go and it drives you there." },
  { title: "You stay in charge", text: "Change your mind, stop, or take over with your own signals at any point." },
];

const forCarer = [
  { title: "Time back in your day", text: "They can get to the bedroom or the garden on their own while you cook, work or rest." },
  { title: "Peace of mind from the next room", text: "D-1 slows and stops for people, objects and edges, whatever it's told to do." },
  { title: "Take over any time", text: "Grab the joystick or press the stop button and D-1 stops driving at once." },
  { title: "On and off in minutes", text: "It clamps on with no tools and no rewiring. Take it off and the chair works as before." },
];

const specs: [string, string][] = [
  ["Control", `Armband control (included) or mind control (+${EEG_ADDON})`],
  ["Commands", "Forward, left, right, stop"],
  ["Sensing", "Lidar, cameras, ultrasound"],
  ["Compatible with", "Any powered wheelchair, confirmed at an in-person assessment"],
  ["Installation", "Clamp-on, about 10 minutes"],
  ["Power", "Runs off the wheelchair's own battery, with very little draw"],
  ["Weight", "Under 1.5 kg, all parts"],
  ["In the box", "Armband and its charger, joystick actuator, sensing module"],
];

const faqs = [
  {
    q: "Will it fit mine?",
    a: "It's designed to work with any powered wheelchair. Send us a photo of your joystick with the fit check above, and we'll confirm the fit at an in-person assessment before your kit ships. If it turns out not to fit, you get a full refund.",
  },
  {
    q: "I'm a carer. How involved do I need to be?",
    a: "Mostly at the start. We help you fit the kit and run a short setup that learns their signals, and it runs off the wheelchair's own battery, so there's nothing extra to plug in. After that you only step in if you want to: grab the joystick or press the stop button and D-1 stops driving at once.",
  },
  {
    q: "Armband or mind control?",
    a: `Armband control is quicker to learn if you can make small muscle movements, and comes with the kit. Mind control needs no movement and is a ${EEG_ADDON} add-on. You can add it later.`,
  },
  {
    q: "Can I get a refund?",
    a: `Yes. The ${DEPOSIT} deposit holds one of the ${BATCH_SIZE} founding-batch kits. Ask for it back any time before your kit ships and you get all of it.`,
  },
  {
    q: "Why is the founding batch cheaper?",
    a: `The first ${BATCH_SIZE} owners help us shape the product, so we're pricing it close to what it costs us to build. Later batches will cost more.`,
  },
  { q: "Where do you ship?", a: "Singapore for now. If you're elsewhere, reserve or get in touch anyway: we'll add regions where there's demand." },
];

function Feature({ title, text, video, alt, reverse = false }: { title: string; text: string; video: string; alt: string; reverse?: boolean }) {
  return (
    <div className={`flex flex-col gap-6 md:items-center md:gap-16 ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}>
      <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-line md:max-w-[440px] md:flex-[1_1_440px]">
        <video
          src={`${video}.mp4`}
          poster={`${video}.jpg`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-2.5 md:flex-[1_1_340px]">
        <h3 className="text-[22px] font-bold leading-[28px] tracking-[-0.01em] md:text-2xl">{title}</h3>
        <p className="text-base leading-[26px] text-muted">{text}</p>
      </div>
    </div>
  );
}

// Re-check the number of founding-batch kits left at most once a minute.
export const revalidate = 60;

export default async function RetrofitKitPage() {
  const left = await unitsLeft();
  return (
    <>
      <SiteHeader showContact={false} />

      {/* Sticky sub-nav */}
      <div className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="mx-auto flex max-w-site items-center gap-4 px-5 py-1 md:px-8">
          <span className="text-[15px] font-bold">{KIT_NAME}</span>
          <nav aria-label="On this page" className="-mr-5 flex flex-1 overflow-x-auto md:mr-0 md:justify-end">
            {[
              ["#overview", "Overview"],
              ["#at-home", "At home"],
              ["#in-3d", "In 3D"],
              ["#safety", "Safety"],
              ["#specs", "Specs"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-11 shrink-0 items-center px-2.5 text-sm text-muted">
                {label}
              </a>
            ))}
          </nav>
          <a href="#reserve" className="hidden min-h-10 items-center rounded-full bg-accent px-[18px] text-sm font-bold text-ink md:inline-flex">
            Reserve
          </a>
        </div>
      </div>

      <main className="pb-24 md:pb-0">
        {/* Hero */}
        <section id="overview" className="mx-auto flex max-w-site flex-col gap-8 px-5 pb-16 pt-6 md:flex-row md:items-center md:gap-14 md:px-8 md:pb-[72px] md:pt-10">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-raised md:min-w-0 md:max-w-[480px] md:flex-[1_1_480px]">
            <video
              src="/d1-hero-v5.mp4"
              poster="/d1-hero-v5.jpg"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Concept video: a person drives a powered chair fitted with D-1, using the headband and the armband, from the living room out to the garden"
              className="h-full w-full object-cover object-[center_40%]"
            />
          </div>
          <div className="flex flex-col items-start gap-5 md:flex-[1_1_360px]">
            <h1 className="text-[44px] font-bold leading-none tracking-[-0.03em] md:text-[56px]">{KIT_NAME}</h1>
            <p className="text-[19px] leading-7">Hands-free drive for anything with a joystick.</p>
            <div className="flex flex-col gap-0.5">
              <div className="text-[26px] font-bold tracking-[-0.01em]">{PRICE}</div>
              <p className="text-[15px] leading-[22px] text-muted">
                Founding batch price, first {BATCH_SIZE} units only. <strong className="text-ink">{left} left.</strong>{" "}
                Includes armband control; mind control +{EEG_ADDON}.
              </p>
              <p className="text-[15px] leading-[22px] text-muted">Reserve with a {DEPOSIT} deposit. Pay the rest before your kit ships.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href="#reserve" className="btn-primary w-full sm:w-auto">Reserve for {DEPOSIT}</a>
              <a href="#fit" className="btn-outline w-full sm:w-auto">Check if it fits</a>
            </div>
            <ul className="flex w-full flex-col gap-2 border-t border-line pt-4 text-[15px]">
              <li>Deposit fully refundable until your kit ships</li>
              <li>Fits any powered wheelchair, no tools or rewiring</li>
            </ul>
            <p className="text-[13px] text-muted">{KIT_NAME} is not a medical device.¹</p>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-raised">
          <div className="mx-auto flex max-w-site flex-col gap-12 px-5 py-16 md:gap-14 md:px-8 md:py-[72px]">
            <div className="flex max-w-[640px] flex-col gap-3">
              <h2 className="h2">Your joystick, without your hands</h2>
              <p className="text-[17px] leading-[27px]">
                Three parts work together: a band that reads your signals, an actuator that moves the joystick, and sensors that watch the way ahead.
              </p>
            </div>
            <Feature
              title="Steer with a small movement"
              text="The armband in the box reads small muscle movements in your forearm and turns them into forward, left, right and stop. A short setup learns your signals."
              video="/d1-loop-armband"
              alt="Close-up of the D-1 armband on a wrist"
            />
            <Feature
              title="Or with your mind"
              text={`If you can't move at all, add mind control: a headband that reads brain signals and needs no movement. It's a ${EEG_ADDON} add-on, and you can add it later.`}
              video="/d1-loop-headband"
              alt="Close-up of a man in a wheelchair wearing the mind-control headband"
              reverse
            />
            <Feature
              title="Clips on. Nothing rewired."
              text="The actuator clamps over the joystick you already have and moves it for you. Take it off and the joystick works exactly as before."
              video="/d1-loop-retrofit"
              alt="Animation: a wheelchair joystick before and after the D-1 actuator is fitted. The actuator is in development."
            />
          </div>
        </section>

        {/* Independence and carers */}
        <section id="at-home" className="scroll-mt-28 border-t border-line">
          <div className="mx-auto flex max-w-site flex-col gap-12 px-5 py-16 md:px-8 md:py-[72px]">
            <div className="flex max-w-[680px] flex-col gap-3">
              <h2 className="h2">More freedom for them. More time for you.</h2>
              <p className="text-[17px] leading-[27px]">
                {KIT_NAME} lets the person in the chair get around on their own, and gives the people who help them time and peace of mind.
              </p>
            </div>
            <div className="grid gap-10 md:grid-cols-2 md:gap-14">
              {[
                ["For the person in the chair", forUser],
                ["For the people who help", forCarer],
              ].map(([heading, items]) => (
                <div key={heading as string} className="flex flex-col gap-5">
                  <h3 className="inline-flex items-center gap-2 text-[15px] font-bold uppercase tracking-[0.06em] text-muted">
                    <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                    {heading as string}
                  </h3>
                  {(items as { title: string; text: string }[]).map((b) => (
                    <div key={b.title} className="flex flex-col gap-1 border-t border-line pt-4">
                      <div className="text-[19px] font-bold leading-6">{b.title}</div>
                      <p className="text-base leading-[26px] text-muted">{b.text}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex max-w-[680px] flex-col gap-2">
                <h3 className="text-[22px] font-bold leading-[28px] tracking-[-0.01em] md:text-2xl">Watch it get around a flat</h3>
                <p className="text-base leading-[26px] text-muted">
                  The lidar maps the rooms as it goes. Send it somewhere, then get in its way: it slows, stops, and waits or finds a way around.
                </p>
              </div>
              <D1NavSim />
            </div>
          </div>
        </section>

        {/* Safety */}
        <section id="in-3d" className="scroll-mt-28 border-t border-line">
          <div className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-[72px]">
            <h2 className="h2">See how it fits</h2>
            <p className="mt-3 max-w-[620px] text-base leading-[26px] text-muted">
              Three clip-on parts and a headband on a 3D scan of a real powered chair. Drag to turn it, pick a part, or run a safety case.
            </p>
          </div>
          <div className="mx-auto max-w-[1280px] md:px-0">
            <D1Explainer3D />
          </div>
        </section>

        <section id="safety" className="mx-auto flex max-w-site flex-col gap-8 px-5 py-16 md:flex-row md:gap-14 md:px-8 md:py-[72px]">
          <div className="flex flex-col gap-3 md:flex-[1_1_380px]">
            <h2 className="h2">It brakes before you hit something</h2>
            <p className="text-[17px] leading-[27px]">
              Lidar, cameras and ultrasound check every command before it reaches the joystick. If the path isn&apos;t clear, the kit slows or stops, whatever the band asked for.
            </p>
            <div className="mt-4 aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-xl bg-line">
              <video
                src="/d1-loop-safety.mp4"
                poster="/d1-loop-safety.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Safety simulation: D-1 scans the path with lidar, cameras and ultrasound, then stops before a step"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 md:flex-[1_1_520px]">
            {safety.map((s) => (
              <div key={s.title} className="border-t border-ink py-4">
                <div className="text-base font-bold">{s.title}</div>
                <div className="mt-1 text-[15px] leading-6 text-muted">{s.text}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Specs */}
        <section id="specs" className="border-t border-line">
          <div className="mx-auto flex max-w-site flex-col gap-8 px-5 py-16 md:flex-row md:gap-14 md:px-8 md:py-[72px]">
            <div className="flex flex-col gap-3 md:flex-[1_1_280px]">
              <h2 className="h2">Specs</h2>
              <p className="text-[15px] leading-6 text-muted">Target specifications. They may change before shipping.²</p>
            </div>
            <div className="min-w-0 md:flex-[2_1_560px]">
              <table className="w-full border-collapse text-[15px] leading-[22px]">
                <tbody>
                  {specs.map(([k, v], i) => (
                    <tr key={k} className={`border-t border-line ${i === specs.length - 1 ? "border-b" : ""}`}>
                      <th scope="row" className="w-[38%] py-3.5 pr-4 text-left align-top font-bold">{k}</th>
                      <td className="py-3.5">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-raised">
          <div className="mx-auto flex max-w-site flex-col gap-8 px-5 py-16 md:flex-row md:gap-14 md:px-8 md:py-[72px]">
            <h2 className="h2 md:flex-[1_1_280px]">FAQ</h2>
            <div className="min-w-0 border-b border-grey-300 md:flex-[2_1_560px]">
              {faqs.map((f) => (
                <details key={f.q} className="group border-t border-grey-300 py-1">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="text-2xl font-normal transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mb-4 text-base leading-[26px] text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Fit check */}
        <section id="fit" className="scroll-mt-28 mx-auto flex max-w-site flex-col gap-8 px-5 pt-16 md:flex-row md:gap-14 md:px-8 md:pt-[72px]">
          <div className="flex flex-col gap-3 md:flex-[1_1_380px]">
            <h2 className="h2">Will it fit your chair?</h2>
            <p className="text-[17px] leading-[27px]">Send us a photo of your joystick. We&apos;ll tell you if {KIT_NAME} fits, usually within a day.</p>
            <p className="text-[15px] leading-6 text-muted">Free, and you don&apos;t need to reserve first.</p>
          </div>
          <div className="min-w-0 md:flex-[1_1_480px]">
            <FitCheckForm />
          </div>
        </section>

        {/* Reserve */}
        <section id="reserve" className="mx-auto flex max-w-site flex-col gap-8 px-5 py-16 md:flex-row md:gap-14 md:px-8 md:py-[72px]">
          <div className="flex flex-col gap-3 md:flex-[1_1_380px]">
            <h2 className="h2">Reserve a founding-batch kit</h2>
            <p className="inline-flex items-center gap-2 text-[17px] font-bold">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
              {left} of {BATCH_SIZE} left
            </p>
            <p className="text-[17px] leading-[27px]">A {DEPOSIT} deposit holds your kit. Pay the rest of the {PRICE} (+{EEG_ADDON} with mind control) before it ships.</p>
            <p className="text-[15px] leading-6 text-muted">
              Changed your mind? Ask any time before your kit ships and we refund your deposit in full.{" "}
              <Link href="/refunds" className="link">Refund policy</Link>
            </p>
          </div>
          <div className="min-w-0 md:flex-[1_1_480px]">
            {left > 0 ? (
              <ReserveForm />
            ) : (
              <div className="flex flex-col gap-2 rounded-xl bg-raised p-6">
                <div className="text-[22px] font-bold">The founding batch is fully reserved</div>
                <p className="text-base leading-[26px]">
                  Email <a className="link" href="mailto:jackie@mindinterface.co?subject=D-1%20waitlist">jackie@mindinterface.co</a> to join the waitlist for the next batch.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Notes */}
        <section className="mx-auto max-w-site px-5 pb-12 md:px-8">
          <ol className="flex list-decimal flex-col gap-1.5 border-t border-line pl-[18px] pt-6 text-[13px] leading-5 text-muted">
            <li>{KIT_NAME} is a consumer product. It is not a medical device and is not intended to diagnose, treat or prevent any condition.</li>
            <li>
              {KIT_NAME} is in development. Specifications and timing may change before shipping. Founding batch price {PRICE} (mind control +{EEG_ADDON}),
              limited to {BATCH_SIZE} units, reserved with a {DEPOSIT} deposit.
            </li>
            <li>Your deposit is fully refundable on request until your kit ships.</li>
          </ol>
        </section>
      </main>

      {/* Mobile reserve bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-5 py-3 md:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm leading-5">
            <div className="font-bold">{KIT_NAME} · {DEPOSIT} deposit</div>
            <div className="text-muted">{left} of {BATCH_SIZE} left</div>
          </div>
          <a href="#reserve" className="btn-primary">Reserve</a>
        </div>
      </div>

      <SiteFooter />
    </>
  );
}

