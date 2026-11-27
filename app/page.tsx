import Image from "next/image";
import Link from "next/link";
import EEGField from "./components/EEGField";
import Trace from "./components/Trace";

const alternatives = [
  { name: "Eye tracking", gap: "Fades as the disease progresses." },
  { name: "Switches", gap: "Slow, and need a working muscle." },
  { name: "Implants", gap: "Need brain surgery." },
];

const roadmap = [
  {
    when: "Today",
    what: "Assistive control",
    detail: "Brain-signal commands for people who have lost hand control: select on screen, steer a device.",
  },
  {
    when: "Next",
    what: "Imagined speech",
    detail: "A small vocabulary of imagined words, decoded on our own headset. In research now.",
  },
  {
    when: "Later",
    what: "The mind as a keyboard",
    detail: "Hands-free input for any device, for anyone.",
  },
];

const faqs = [
  {
    q: "Does it involve surgery?",
    a: "No. The headset rests on the head and reads brain activity through the scalp. Nothing is implanted.",
  },
  {
    q: "Can it read my thoughts?",
    a: "No. It responds only to things you deliberately do, like looking at an option on screen or imagining a movement. It cannot read private thoughts.",
  },
  {
    q: "Can I use it now?",
    a: "Not yet. We are running user trials with the Muscular Dystrophy Association Singapore. Join early access and we will contact you when pilots open.",
  },
  {
    q: "Who is it for first?",
    a: "People with ALS, muscular dystrophy and similar conditions who are losing hand control or speech, and the people who care for them.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: the name, one headline, one sentence, one orange action, the product */}
      <section className="page grid items-center gap-10 pb-16 pt-12 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pb-24 md:pt-20">
        <div>
          <h1 className="text-display">Control and communicate with your mind.</h1>
          <p className="mt-6 max-w-xl text-body-l text-muted">
            We build a non-invasive EEG headset and decoder that turn brain signals into
            commands for everyday technology. No surgery. Starting with ALS.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/early-access" className="btn-primary">
              Join early access
            </Link>
            <Link href="/technology" className="btn-quiet">
              How it works
            </Link>
          </div>
        </div>
        <EEGField className="aspect-[4/3] rounded-md md:aspect-[5/4]">
          {/* The orange disc stands in for the product until a product photo exists */}
          <div
            className="absolute -right-[12%] top-1/2 aspect-square w-[72%] -translate-y-1/2 rounded-full bg-accent"
            role="img"
            aria-label="The Mind Interface headset, shown as an orange disc"
          />
        </EEGField>
      </section>

      {/* The problem: half-bleed photo, claim on the other half */}
      <section className="grid border-t border-line md:grid-cols-2">
        <div className="relative min-h-[360px] md:min-h-[640px]">
          <Image
            src="/images/mdas-visit.jpg"
            alt="Jackie with members of the Muscular Dystrophy Association Singapore during user research"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="photo object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-4 py-16 sm:px-8 md:px-12 lg:px-16">
          <h2 className="text-h1">ALS takes the hands first, then the voice.</h2>
          <p className="mt-6 max-w-lg text-body-l text-muted">
            People with ALS and muscular dystrophy keep a clear mind while their muscles fail.
            The tools they rely on fail with them.
          </p>
          <dl className="mt-10 max-w-lg">
            {alternatives.map((a) => (
              <div key={a.name} className="grid grid-cols-[9rem_1fr] gap-4 border-t border-line py-4">
                <dt className="font-bold">{a.name}</dt>
                <dd className="text-muted">{a.gap}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[9rem_1fr] gap-4 border-t border-line-strong py-4">
              <dt className="font-bold">Mind Interface</dt>
              <dd>No surgery. No movement needed.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Works today */}
      <section className="section border-t border-line">
        <div className="page grid gap-12 md:grid-cols-[1fr_1.15fr] md:items-center">
          <div>
            <h2 className="text-h1">It works today: brain signals in, commands out.</h2>
            <div className="mt-8 grid gap-6">
              <div>
                <h3 className="text-h2">Look to select</h3>
                <p className="mt-2 max-w-md text-muted">
                  Options on screen flicker at different rates. Look at the one you want and
                  the headset picks up that rhythm in your visual cortex.
                </p>
              </div>
              <div>
                <h3 className="text-h2">Imagine to steer</h3>
                <p className="mt-2 max-w-md text-muted">
                  Imagine moving your left or right hand. The decoder turns that intention into
                  a direction, with no muscle movement at all.
                </p>
              </div>
            </div>
            <Link href="/technology" className="btn-secondary mt-10">
              Read about the technology
            </Link>
          </div>
          <Trace decoded="Left" />
        </div>
      </section>

      {/* Photo band: the live demo */}
      <section className="bg-inverse text-ink-inverse">
        <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
          <Image
            src="/images/demo-stage.jpg"
            alt="Live demo on stage at AI Engineer Singapore: a robot arm painting a canvas, controlled by brain signals from a user in a wheelchair"
            fill
            sizes="100vw"
            className="photo object-cover"
          />
        </div>
        <div className="page grid gap-6 py-12 md:grid-cols-[1fr_1fr] md:py-16">
          <h2 className="text-h1">Shown live on stage at AI Engineer Singapore.</h2>
          <p className="text-body-l text-muted-inverse">
            A robot arm painted on canvas, steered only by brain signals. Next, with the
            Muscular Dystrophy Association Singapore, we are piloting a brain-controlled
            wheelchair.
          </p>
        </div>
      </section>

      {/* Roadmap */}
      <section className="section">
        <div className="page">
          <h2 className="max-w-3xl text-h1">Start with ALS. End with everyone.</h2>
          <dl className="mt-12">
            {roadmap.map((r) => (
              <div
                key={r.when}
                className="grid gap-2 border-t border-line py-6 md:grid-cols-[10rem_18rem_1fr] md:gap-8"
              >
                <dt className="text-muted">{r.when}</dt>
                <dd className="text-h2">{r.what}</dd>
                <dd className="max-w-xl text-muted">{r.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Paths for each audience */}
      <section className="section border-t border-line">
        <div className="page grid gap-12 md:grid-cols-[1fr_2fr]">
          <h2 className="text-h1">Where you come in.</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-md bg-raised p-8 md:col-span-2">
              <h3 className="text-h2">People living with ALS, and their families</h3>
              <p className="mt-3 max-w-xl text-muted">
                Our first users help shape the product. Tell us about your situation and we will
                contact you when pilots open.
              </p>
              <Link href="/early-access" className="btn-quiet mt-4">
                Sign up for early access
              </Link>
            </div>
            <div>
              <h3 className="text-h2">Clinicians and researchers</h3>
              <p className="mt-3 text-muted">
                We are looking for care organisations and hospitals to run trials with.
              </p>
              <a href="mailto:jackie@mindinterface.co?subject=Clinical%20partnership" className="btn-quiet mt-2">
                Discuss a pilot
              </a>
            </div>
            <div>
              <h3 className="text-h2">Investors and partners</h3>
              <p className="mt-3 text-muted">
                We own our decoder software, EEG dataset and headset design.
              </p>
              <Link href="/team" className="btn-quiet mt-2">
                Meet the team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-line">
        <div className="page grid gap-12 md:grid-cols-[1fr_2fr]">
          <h2 className="text-h1">Questions people ask.</h2>
          <div>
            {faqs.map((f) => (
              <details key={f.q} className="group border-t border-line">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 text-h2 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-body-l text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
