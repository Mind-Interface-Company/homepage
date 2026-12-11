import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { CONTACT_EMAIL, DEPOSIT, KIT_NAME } from "../../kit";
import { markPaid, stripe } from "../../lib/reservations";

export const metadata: Metadata = {
  title: `Reserved — ${KIT_NAME} retrofit kit`,
  robots: { index: false },
};
export const dynamic = "force-dynamic";

const steps = [
  { t: "Confirmation email", d: "Stripe sends your receipt now. We'll email you within two working days to say hello and arrange the next step." },
  { t: "In-person assessment", d: "We meet you in person to look at the chair and joystick, and check the kit fits. If it can't, you get your deposit back in full." },
  { t: "Pay the balance", d: "When your kit is ready to ship, we send an invoice for the rest. Your deposit stays refundable until then." },
  { t: "Fitting and setup", d: "We fit the kit, run the short setup that learns your signals, and show you and your carer how to take over at any time." },
];

export default async function ReservedPage({ searchParams }: { searchParams: { session_id?: string } }) {
  let state: "paid" | "processing" | "unknown" = "unknown";
  let email = "";
  const id = searchParams.session_id;
  if (id && /^cs_[A-Za-z0-9_]+$/.test(id)) {
    try {
      const session = await stripe().checkout.sessions.retrieve(id);
      email = session.customer_details?.email || session.customer_email || "";
      if (session.payment_status === "paid") {
        state = "paid";
        // Normally the webhook records the payment; this covers the case where it hasn't arrived yet.
        await markPaid(session).catch((err) => console.error("markPaid from return page failed:", err));
      } else if (session.status === "complete") {
        state = "processing";
      }
    } catch (err) {
      console.error("Could not look up checkout session:", err);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-[760px] flex-col gap-10 px-5 pb-20 pt-12 md:px-8 md:pt-16">
        <div className="flex flex-col gap-3">
          <p className="inline-flex items-center gap-2 font-mono text-[13px] text-muted">
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
            {KIT_NAME} founding batch
          </p>
          {state === "paid" && (
            <>
              <h1 className="text-[40px] font-bold leading-[44px] tracking-[-0.025em]">Your kit is reserved</h1>
              <p className="text-[17px] leading-[27px]">
                Thank you. We&apos;ve received your {DEPOSIT} deposit{email ? <> and sent a receipt to <strong>{email}</strong></> : null}. It&apos;s fully
                refundable until your kit ships.
              </p>
            </>
          )}
          {state === "processing" && (
            <>
              <h1 className="text-[40px] font-bold leading-[44px] tracking-[-0.025em]">Your payment is processing</h1>
              <p className="text-[17px] leading-[27px]">
                Your bank is still confirming the payment. You&apos;ll get a receipt by email as soon as it goes through, and your kit is reserved from then.
              </p>
            </>
          )}
          {state === "unknown" && (
            <>
              <h1 className="text-[40px] font-bold leading-[44px] tracking-[-0.025em]">We couldn&apos;t find that payment</h1>
              <p className="text-[17px] leading-[27px]">
                If you&apos;ve paid, your receipt email from Stripe is your confirmation. Otherwise you can{" "}
                <Link href="/retrofitkit#reserve" className="link">reserve here</Link>, or email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="link">{CONTACT_EMAIL}</a>.
              </p>
            </>
          )}
        </div>

        {state !== "unknown" && (
          <section className="flex flex-col gap-4">
            <h2 className="text-[22px] font-bold leading-7">What happens next</h2>
            <ol className="flex flex-col">
              {steps.map((s, i) => (
                <li key={s.t} className="grid grid-cols-[32px_1fr] gap-3 border-t border-line py-4">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink font-mono text-[13px] text-white">{i + 1}</span>
                  <span className="flex flex-col gap-1">
                    <span className="font-bold">{s.t}</span>
                    <span className="text-[15px] leading-6 text-muted">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="text-[15px] leading-6 text-muted">
              Questions, or changed your mind? Email <a href={`mailto:${CONTACT_EMAIL}`} className="link">{CONTACT_EMAIL}</a>. See our{" "}
              <Link href="/refunds" className="link">refund policy</Link>.
            </p>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
