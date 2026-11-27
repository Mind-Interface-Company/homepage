import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Mind Interface Company collects through this website and how we use it.",
};

export default function PrivacyPage() {
  return (
    <article className="page max-w-3xl py-16 md:py-24">
      <h1 className="text-h1">Privacy</h1>
      <div className="mt-8 grid gap-6 text-body-l">
        <p>
          This website collects personal information only when you sign up for early access.
          The form asks for your email address and how you would like to be involved. Your name
          and a short note are optional.
        </p>
        <p>
          We use this information only to contact you about early access, pilots and
          partnerships. We do not sell it or share it for marketing.
        </p>
        <p>
          Sign-ups are stored privately with our hosting provider and only our team can read
          them.
        </p>
        <p>
          To see, correct or delete what we hold about you, email{" "}
          <a href="mailto:jackie@mindinterface.co" className="underline underline-offset-4">
            jackie@mindinterface.co
          </a>
          .
        </p>
      </div>
    </article>
  );
}
