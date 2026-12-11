import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../components/LegalPage";
import { BATCH_SIZE, CONTACT_EMAIL, DEPOSIT, EEG_ADDON, KIT_NAME, PRICE } from "../kit";

export const metadata: Metadata = { title: "Terms — Mind Interface Company" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of sale" updated="12 December 2026">
      <p>
        These terms apply when you reserve a {KIT_NAME} retrofit kit on mindinterface.co. Please read them with our{" "}
        <Link href="/refunds">refund policy</Link>.
      </p>

      <h2>Who we are</h2>
      <p>
        Tiger and Wolf Pte Ltd, a company registered in Singapore and trading as Mind Interface Company (&quot;we&quot;, &quot;us&quot;). You can reach
        us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>What you are paying for</h2>
      <p>
        The {DEPOSIT} deposit holds one of {BATCH_SIZE} founding-batch {KIT_NAME} kits at the founding price of {PRICE}, or {PRICE} plus {EEG_ADDON} with
        mind control. The deposit is part of that price, not an extra charge. Paying it reserves a kit for you. It is not yet a contract to buy the kit.
      </p>
      <p>Payments are processed by Stripe and will appear on your statement as MIND INTERFACE COMPANY. We don&apos;t see or store your card details.</p>

      <h2>A product in development</h2>
      <p>
        {KIT_NAME} is still being developed. The specifications on our website are targets and may change before shipping, and we can&apos;t yet promise
        a delivery date. If we make a change that matters to you, such as to the price, what&apos;s included or how it works, we will tell you and you can
        cancel for a full refund.
      </p>

      <h2>Assessment, balance and delivery</h2>
      <ul>
        <li>Before your kit ships, we meet you in person to check that it fits your powered wheelchair. If it can&apos;t be fitted, we refund your deposit in full.</li>
        <li>When your kit is ready, we invoice you for the balance. If you don&apos;t pay it within 30 days of the invoice, we may cancel your reservation and refund your deposit.</li>
        <li>We currently deliver and fit kits in Singapore only.</li>
        <li>The kit becomes yours when you have paid in full and it has been delivered to you.</li>
      </ul>

      <h2>Cancelling</h2>
      <p>
        You can cancel at any time before your kit ships and get your deposit back in full, as set out in our <Link href="/refunds">refund policy</Link>.
        We may cancel a reservation, for example if we can&apos;t make or deliver the kit, and if we do we refund your deposit in full.
      </p>

      <h2>Using {KIT_NAME} safely</h2>
      <p>
        {KIT_NAME} is a consumer product. It is not a medical device and is not intended to diagnose, treat or prevent any condition. Its sensors help it
        slow and stop for obstacles, but they can&apos;t detect everything, so the person using it, or someone with them, should stay aware of their
        surroundings and be ready to take over with the joystick or stop button. We will show you how during setup.
      </p>

      <h2>Our responsibility</h2>
      <p>
        If we don&apos;t deliver your kit, the most we are responsible for under these terms is refunding what you have paid us. Nothing in these terms
        limits your rights under Singapore law or our responsibility for anything that can&apos;t legally be limited.
      </p>

      <h2>Your information</h2>
      <p>
        We use the details you give us only to handle your reservation, assessment and delivery, and to keep you updated about your kit. We don&apos;t sell
        them. Ask us at any time to see or delete what we hold about you.
      </p>

      <h2>Changes and law</h2>
      <p>
        We may update these terms. The version on this page when you paid your deposit applies to your reservation. These terms are governed by the laws of
        Singapore.
      </p>
    </LegalPage>
  );
}
