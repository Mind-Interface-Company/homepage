import type { Metadata } from "next";
import Link from "next/link";
import EarlyAccessForm from "./EarlyAccessForm";

export const metadata: Metadata = {
  title: "Early access",
  description:
    "Sign up to try Mind Interface as a patient or caregiver, or to work with us as a clinician, researcher or investor.",
};

export default function EarlyAccessPage() {
  return (
    <section className="page grid gap-12 py-16 md:grid-cols-[1fr_1.2fr] md:gap-20 md:py-24">
      <div>
        <h1 className="text-display">Help us build it.</h1>
        <p className="mt-6 max-w-md text-body-l text-muted">
          We are opening pilots in Singapore with people living with ALS and muscular
          dystrophy, their families and their care teams. Tell us who you are and we will be in
          touch.
        </p>
        <p className="mt-6 max-w-md text-muted">
          Prefer email? Write to{" "}
          <a href="mailto:jackie@mindinterface.co" className="underline underline-offset-4">
            jackie@mindinterface.co
          </a>
          . Read how we handle your details in our{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            privacy note
          </Link>
          .
        </p>
      </div>
      <EarlyAccessForm />
    </section>
  );
}
