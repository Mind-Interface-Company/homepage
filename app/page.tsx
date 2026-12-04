import Link from "next/link";
import HeroVideo from "./components/HeroVideo";
import Film from "./components/Film";
import HeadScene from "./components/three/HeadScene";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="page grid items-center gap-10 pb-16 pt-10 md:grid-cols-[1fr_1.1fr] md:gap-16 md:pb-20 md:pt-16">
        <div>
          <h1 className="text-display">Thought to text and motion</h1>
          <p className="mt-6 text-[1.75rem] leading-9 tracking-[-0.01em] text-muted">Still in control</p>
          <Link href="/early-access" className="btn-primary mt-10">
            Register interest
          </Link>
        </div>
        <HeroVideo />
      </section>

      {/* Kai Ming */}
      <section className="border-t border-line">
        <div className="page grid gap-10 py-16 md:grid-cols-[1.5fr_1fr] md:gap-14 md:py-24">
          <Film
            id="82kYwre3HnM"
            title="She lost the ability to paint. Then a robot read her brain"
            poster="/images/kai-ming-stage.jpg"
            alt="Kai Ming on stage at AI Engineer Singapore in her wheelchair, beside a robot arm at an easel"
          />
          <div>
            <h2 className="text-h1">Kai Ming painted again</h2>
            <div className="mt-6 grid gap-4 text-body-l">
              <p>
                Kai Ming Ng grew up painting with her sister and her grandfather. Ehlers-Danlos
                syndrome slowly took the dexterity from her hands, and holding a brush became too
                hard.
              </p>
              <p>
                In April, at AI Engineer Singapore, she sat on stage at Victoria Concert Hall wearing an EEG
                headband. A robot arm built by Justin Baird at Tesseract.art held the brush. Our
                job was the part in between: reading her attention and turning it into strokes.
              </p>
              <p>She finished the canvas with a heart.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sofia */}
      <section className="bg-raised">
        <div className="page grid gap-6 py-14 md:grid-cols-[1fr_2fr] md:gap-14 md:py-16">
          <h2 className="text-h2">Then Sofia</h2>
          <p className="max-w-2xl text-body-l">
            Sofia is a child with H-ABC, a rare condition that takes away much of the movement
            you need to paint. In October she made a picture with her focus and her blinks, read
            by a Neeuro headband, using the same robot arm. Her face lit up the whole time.
          </p>
        </div>
      </section>

      {/* The maze */}
      <section className="page py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <h2 className="text-display">Maze today, FPS tomorrow</h2>
          <div className="grid gap-5 text-body-l">
            <p>
              A member of the Muscular Dystrophy Association Singapore told us what he really
              wants from this technology. He wants to play Call of Duty, and Rust.
            </p>
            <p>
              In September our team won a hackathon by driving a rover with nothing but a look:
              four flickering targets on a screen, an EEG headset, and the right one picked 94%
              of the time from a two-second glance. A few days later we went back to see him. A
              rover seemed like the wrong thing to bring, so we threw together a maze.
            </p>
            <p>
              It was embarrassingly simple. He steered a cursor through it with his eyes and his
              brain, and nothing else.
            </p>
            <p className="text-muted">
              A maze is a long way from a first-person shooter. We are working up to it.
            </p>
          </div>
        </div>
      </section>

      {/* How it reads you */}
      <section className="border-t border-line">
        <div className="page py-16 md:py-20">
          <HeadScene />
        </div>
      </section>

      {/* Wheelchair */}
      <section className="border-t border-line">
        <div className="page grid gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:gap-16 md:py-24">
          <div>
            <h2 className="text-h1">Next, a wheelchair</h2>
            <p className="mt-6 max-w-xl text-body-l">
              MDAS asked us for one thing: a wheelchair its members can drive without their
              hands. We are building it with them for 2027. You pick a direction by imagining
              it. The chair’s own sensors watch for obstacles, and it stops unless told to move.
            </p>
          </div>
          <blockquote className="self-end border-l-0">
            <p className="text-h2">
              “I considered my demo to be a half flop (as all demos are wont to be), [but] there
              was a palpable sense of wonder and excitement in the air.”
            </p>
            <footer className="mt-3 text-muted">Jackie, after our first show-and-tell at MDAS</footer>
          </blockquote>
        </div>
      </section>

      {/* Register */}
      <section className="bg-raised">
        <div className="page flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <p className="max-w-2xl text-h2">
            If you live with ALS, MND or muscular dystrophy in Singapore, or care for someone who
            does, tell us a little about yourself and we will be in touch.
          </p>
          <Link href="/early-access" className="btn-secondary shrink-0 bg-surface">
            Register interest
          </Link>
        </div>
      </section>
    </>
  );
}
