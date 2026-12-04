import Image from "next/image";
import Link from "next/link";
import HeroVideo from "./components/HeroVideo";
import People from "./components/People";

function Arrow() {
  return (
    <svg viewBox="0 0 14 10" className="h-2.5 w-3.5" aria-hidden="true">
      <path d="M0 5h12M8 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero: headline block and edge-to-edge video */}
      <section className="grid bg-inverse text-ink-inverse md:min-h-[calc(100svh-72px)] md:grid-cols-2">
        <div className="order-2 flex flex-col justify-end px-4 py-12 sm:px-8 md:order-1 md:px-12 md:py-16 lg:pl-[max(3rem,calc((100vw-76rem)/2+3rem))]">
          <h1 className="text-display">Thought to text and motion</h1>
          <p className="mt-5 text-[1.75rem] leading-9 tracking-[-0.01em] text-muted-inverse">Still in control</p>
          <div>
            <Link href="/early-access" className="btn-primary mt-10">
              Register interest <Arrow />
            </Link>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <HeroVideo />
        </div>
      </section>

      {/* Statement */}
      <section className="page grid gap-8 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <h2 className="max-w-md text-h1">Brain–computer interfaces you wear, for people who cannot move or speak</h2>
        <div className="grid max-w-lg gap-4 text-body-l">
          <p>
            Our headset reads brain signals from the scalp and turns them into actions. People
            have used it to paint with a robot arm and to drive a rover, without moving a muscle.
          </p>
          <p>
            We are building it in Singapore with the Muscular Dystrophy Association. Next is a
            wheelchair its members can drive by thought.
          </p>
        </div>
      </section>

      {/* People */}
      <section className="page pb-20 md:pb-28">
        <h2 className="mb-10 text-h1">Meet the first people to use it</h2>
        <People />
      </section>

      {/* Audiences */}
      <section className="page pb-20 md:pb-28">
        <h2 className="mb-10 text-h1">First users wanted</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              href: "/early-access",
              img: "/images/kai-ming-stage.jpg",
              alt: "Kai Ming on stage beside a robot arm at an easel",
              title: "Patients and caregivers",
              link: "Register interest",
            },
            {
              href: "/technology",
              img: "/images/headset.jpg",
              alt: "The 16-electrode EEG headset on a table",
              title: "Clinicians and engineers",
              link: "Explore our technology",
            },
          ].map((t) => (
            <Link key={t.title} href={t.href} className="group block">
              <div className="relative aspect-[3/2] overflow-hidden bg-raised">
                <Image src={t.img} alt={t.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="photo object-cover" />
              </div>
              <h3 className="mt-5 text-h2">{t.title}</h3>
              <p className="mt-2 inline-flex items-center gap-2 group-hover:underline group-hover:underline-offset-4">
                {t.link} <Arrow />
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
