import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Trace from "../components/Trace";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "How the Mind Interface headset and decoder turn brain signals into commands, what works today, and what we are researching next.",
};

const steps = [
  {
    name: "The headset",
    body: "Dry electrodes rest on the scalp and record brain activity. No gel, no implant and no clinic visit to set it up.",
  },
  {
    name: "The decoder",
    body: "Our software finds the pattern of a deliberate intention, such as looking at an option or imagining a movement, in that signal.",
  },
  {
    name: "The command",
    body: "The intention becomes an action on a screen or a device: a selection, a direction, a word.",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHeader
        title="A headset and a decoder, designed together."
        lead="Most brain–computer interfaces either need surgery or stay in the lab. We build the hardware and the decoding software as one system, so it works outside a lab, on people who need it."
      />

      <section className="border-t border-line">
        <div className="page grid gap-12 py-16 md:grid-cols-[1fr_1.15fr] md:items-start md:py-24">
          <div>
            <h2 className="text-h1">From intention to action.</h2>
            <dl className="mt-10">
              {steps.map((s) => (
                <div key={s.name} className="border-t border-line py-6">
                  <dt className="text-h2">{s.name}</dt>
                  <dd className="mt-2 max-w-md text-muted">{s.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="md:sticky md:top-28">
            <Trace decoded="Select" />
            <p className="mt-4 text-small text-muted">
              Illustration with synthetic signal. Real recordings show the same channels.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-raised">
        <div className="page grid gap-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="text-h1">What works today.</h2>
            <p className="mt-6 max-w-lg text-body-l text-muted">
              Two ways of giving commands are working now and were shown live on stage at AI
              Engineer Singapore.
            </p>
          </div>
          <div className="grid gap-10">
            <div>
              <h3 className="text-h2">Look to select</h3>
              <p className="mt-2 text-muted">
                Each option on screen flickers at its own rate. When you look at one, your visual
                cortex follows that rhythm, and the decoder picks the option you chose. It needs
                steady gaze, not hands.
              </p>
            </div>
            <div>
              <h3 className="text-h2">Imagine to steer</h3>
              <p className="mt-2 text-muted">
                Imagining a left or right hand movement changes activity over the motor cortex,
                even when no muscle moves. The decoder turns it into a direction for a cursor, a
                robot arm or, in our next pilot, a wheelchair.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="page grid gap-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="text-h1">What we are researching.</h2>
            <p className="mt-6 max-w-lg text-body-l text-muted">
              Imagined speech: decoding a small vocabulary of words a person says only in their
              head. It is research today, and we say so. When it is ready, it will run on our own
              headset.
            </p>
          </div>
          <div className="grid content-start gap-8">
            <div className="rounded-md bg-raised p-8">
              <h3 className="text-h2">We own the core</h3>
              <p className="mt-3 text-muted">
                The decoder software, the EEG dataset it learns from, and the headset design are
                ours. Today&apos;s product runs entirely on our own software.
              </p>
            </div>
            <div className="rounded-md bg-inverse p-8 text-ink-inverse">
              <h3 className="text-h2">Built with the people who will use it</h3>
              <p className="mt-3 text-muted-inverse">
                The Muscular Dystrophy Association Singapore is our design partner. Its members
                test each version, and we are planning a brain-controlled wheelchair pilot
                together.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="page flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="text-h2">Want to try it, or test it in your clinic?</h2>
          <Link href="/early-access" className="btn-primary">
            Join early access
          </Link>
        </div>
      </section>
    </>
  );
}
