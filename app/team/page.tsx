import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "../components/PageHeader";

export const metadata: Metadata = {
  title: "Team",
  description: "The people building Mind Interface Company in Singapore.",
};

const people = [
  {
    name: "Jackie Tan Yen",
    role: "Co-founder and CEO",
    photo: "/images/team-jackie.jpg",
    bio: "Jackie is a four-time founder with two exits and holds a PhD in data science and biology from Nanyang Technological University. Jackie was an Associate Professor in NTU's Biomedical Data Science Program from 2020 to 2024 before founding Mind Interface Company.",
  },
  {
    name: "Eason Chow",
    role: "Co-founder, design",
    photo: "/images/team-eason.jpg",
    bio: "Eason designs the headset. Eason was previously at Dyson and has won a Red Dot design award.",
  },
  {
    name: "Prof Guan Cuntai",
    role: "Technical advisor",
    photo: "/images/team-guan.jpg",
    bio: "Prof Guan is an IEEE Fellow and one of the pioneers of brain–computer interface research.",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageHeader
        title="Scientists and designers who build for the person wearing it."
        lead="We are a small team in Singapore, combining brain–computer interface research with consumer hardware design."
      />
      <section className="border-t border-line">
        <ul className="page">
          {people.map((p, i) => (
            <li
              key={p.name}
              className={`grid items-center gap-8 py-12 md:grid-cols-[14rem_1fr] md:gap-16 ${i ? "border-t border-line" : ""}`}
            >
              <div className="relative aspect-square w-40 overflow-hidden rounded-full bg-raised md:w-56">
                <Image src={p.photo} alt={p.name} fill sizes="224px" className="photo object-cover object-top" />
              </div>
              <div>
                <h2 className="text-h1">{p.name}</h2>
                <p className="mt-2 text-body-l text-muted">{p.role}</p>
                <p className="mt-4 max-w-2xl text-body-l">{p.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="border-t border-line bg-raised">
        <div className="page grid gap-6 py-16 md:grid-cols-2 md:py-24">
          <h2 className="text-h1">Our design partner.</h2>
          <p className="text-body-l text-muted">
            The Muscular Dystrophy Association Singapore works with us from the first prototype.
            Its members tell us what they need, test each version and will join our wheelchair
            pilot.
          </p>
        </div>
      </section>
    </>
  );
}
