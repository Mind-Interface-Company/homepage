import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ContactForm from "./components/ContactForm";
import SignalStrip from "./components/SignalStrip";
import DemoGallery, { type Demo } from "./components/DemoGallery";
import { formatDate, getUpdates } from "./lib/updates";
import { DEPOSIT, KIT_NAME, PRICE } from "./kit";


const demos: Demo[] = [
  {
    src: "/demo-kaiming.mp4",
    poster: "/demo-kaiming.jpg",
    label: "Kai Ming painting with a robot arm guided by an EEG headband",
    title: "Kai Ming paints with a robot arm",
    body: "Kai Ming lives with Ehlers-Danlos syndrome, which makes joints stiff and painful. With Tesseract.art (now Enabling Alliance), we set up a robot arm that paints from Kai Ming's brain activity. A Muse 2 headband reads focus and relaxation to shape the strokes, and blinks and jaw clenches switch brushes.",
    meta: "Tesseract.art studio, Singapore, May 2026. Shown at AI Engineer Singapore 2026.",
  },
  {
    src: "/demo-superai.mp4",
    poster: "/demo-superai.jpg",
    label: "Visitors painting with a robot arm using an EEG headband at SuperAI",
    title: "Visitors paint with their minds at SuperAI",
    body: "We brought the same system to SuperAI so visitors could take turns painting with the robot arm, wearing the Muse 2 headband and watching each other's brain activity turn into brush strokes.",
    meta: "SuperAI 2026, Marina Bay Sands, Singapore, June 2026.",
  },
  {
    src: "/demo-ssvep.mp4",
    poster: "/demo-ssvep.jpg",
    label: "Jackie driving a rover with SSVEP, rover and screen side by side",
    title: "Driving a rover by looking at it",
    body: "The screen shows the rover's live camera feed with a flickering target for each direction. Looking at a target produces a matching rhythm in the visual cortex (SSVEP), which an 8-channel OpenBCI headset picks up and turns into a drive command. Built as NeuroMech for close-quarters operations, so the operator's hands stay free.",
    meta: "Singapore Defense Tech Hackathon, September 2026. Winner of the two-day challenge.",
  },
  {
    src: "/demo-wheelchair.mp4",
    poster: "/demo-wheelchair.jpg",
    label: "Jackie steering a miniature wheelchair with a forehead EEG band",
    title: "Steering a mini wheelchair with focus",
    body: "Wearing a Neeuro SenzeBand 2 on the forehead, Jackie drives a remote-controlled toddler mobility trainer just by concentrating. Built with SalvageGarden for SG Enable's festival.",
    meta: "Enabling Lives Festival, Enabling Village, Singapore, November 2026.",
  },
  {
    src: "/demo-hebbian.mp4",
    poster: "/demo-hebbian.jpg",
    label: "Hands-free teleoperation of two robot arms with a brain–computer interface and Hebbian RUA, with subtitles",
    title: "Hands-free control of two robot arms",
    body: "A headband reads eye movements and blinks, so the operator picks objects and confirms actions without touching anything. AI vision draws boxes around the objects on the table. Three cameras recreate the table in simulation, where the system rehearses how to get the wooden block into the crate, here by passing it in the air from one arm to the other. The moves that work in simulation become skills that Hebbian's Robot Use Agent then runs on the real arms.",
    meta: "Hebbian RUA x Gemini hackathon. Human-in-the-loop, real-to-sim-to-real teleoperation.",
  },
];

export default async function HomePage() {
  const updates = (await getUpdates()).slice(0, 3);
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
          <div className="w-full min-w-0 md:max-w-[440px] md:flex-[0_1_440px]">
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
          <DemoGallery demos={demos} />
        </section>

        <section id="research" className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
            <div className="flex min-w-0 max-w-[620px] flex-[1_1_420px] flex-col items-start gap-3">
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em]">How it works</h2>
              <p className="text-base leading-[26px]">
                A headset reads your brain&rsquo;s electrical activity through the scalp, with nothing implanted. Our
                decoders turn what you imagine, a word or a movement, into text or a command.
              </p>
              <a href="/#contact" className="link">Work with us on research</a>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/headset-photo.jpg"
              alt="A person wearing an orange EEG headset shaped like a helmet, with sensors behind the ear"
              className="block aspect-[3/2] w-full min-w-0 flex-[0_1_440px] rounded-xl bg-raised object-cover"
            />
          </div>
          <SignalStrip />
        </section>

        <section className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <div className="flex flex-wrap items-center gap-8 border-t border-line pt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/d1-concept-v3.jpg"
              alt={`A powered wheelchair fitted with the ${KIT_NAME} kit`}
              className="block aspect-[4/3] w-full rounded-xl bg-raised object-cover object-[center_45%] sm:w-[280px]"
            />
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
              <div className="text-sm text-muted">Our first product</div>
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em]">{KIT_NAME} retrofit kit</h2>
              <p className="max-w-[520px] text-base leading-[26px] text-muted">
                Clips over the joystick of a powered chair, scooter or robot. Steer with muscle or brain signals, with sensors that brake for you.
              </p>
            </div>
            <div className="flex flex-[0_1_260px] flex-col items-start gap-1">
              <div className="text-base">
                <strong>{PRICE}</strong> founding batch price · reserve with a {DEPOSIT} refundable deposit
              </div>
              <div className="flex gap-4">
                <Link href="/retrofitkit#reserve" className="link font-bold">Reserve</Link>
                <Link href="/retrofitkit" className="link">Learn more</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="headgear" className="mt-16 bg-[#07090d] text-white md:mt-20">
          <div className="mx-auto flex max-w-site flex-col gap-8 px-5 py-14 md:px-8 md:py-20">
            <div className="flex max-w-[640px] flex-col gap-3">
              <h2 className="text-[32px] font-bold leading-[38px] tracking-[-0.02em] md:text-[44px] md:leading-[48px]">One headset. Any machine.</h2>
              <p className="text-[17px] leading-[27px] text-white/70">
                The same headset that drives a wheelchair can move a robot arm or a humanoid. Think it, and it moves.
              </p>
            </div>
            <video
              src="/headgear.mp4"
              poster="/headgear.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Concept: a man in an orange EEG headset sits between robot arms and a humanoid robot that respond to his thoughts"
              className="block aspect-video w-full rounded-xl bg-black object-cover"
            />
          </div>
        </section>

        <section id="updates" className="mx-auto max-w-site px-5 pt-16 md:px-8 md:pt-20">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em]">Updates</h2>
            <Link href="/updates" className="link text-base">All updates</Link>
          </div>
          <div className="border-b border-line">
            {updates.map((u) => (
              <Link key={u.slug} href={`/updates/${u.slug}`} className="grid grid-cols-1 gap-1 border-t border-line py-4 text-base sm:grid-cols-[120px_1fr] sm:gap-4">
                <span className="text-sm text-muted sm:text-base">{formatDate(u.date, "short")}</span>
                <span>{u.title}</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-site scroll-mt-20 px-5 pt-16 md:px-8 md:pt-20">
          <div className="flex flex-wrap items-start gap-x-14 gap-y-8">
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3">
              <h2 className="text-[28px] font-bold leading-[34px] tracking-[-0.015em]">Get in touch</h2>
              <p className="max-w-[420px] text-base leading-[26px]">
                Whether you&apos;d like to try it, work with us or invest, tell us a little about yourself and we&apos;ll reply by email.
              </p>
            </div>
            <div className="min-w-0 flex-[1_1_480px]">
              <ContactForm />
            </div>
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
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
