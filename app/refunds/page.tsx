import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../components/LegalPage";
import { CONTACT_EMAIL, DEPOSIT, KIT_NAME } from "../kit";

export const metadata: Metadata = { title: "Refund policy — Mind Interface Company" };

export default function RefundsPage() {
  return (
    <LegalPage title="Refund policy" updated="12 December 2026">
      <p>
        This policy covers the {DEPOSIT} deposit for the {KIT_NAME} founding batch. It is part of our <Link href="/terms">terms of sale</Link>.
      </p>
      <h2>Your deposit is refundable until your kit ships</h2>
      <p>
        You can ask for your deposit back at any time before your kit ships, for any reason. Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}?subject=D-1%20deposit%20refund`}>{CONTACT_EMAIL}</a> from the address you reserved with, and we
        will refund the full {DEPOSIT}. You don&apos;t need to give a reason.
      </p>
      <h2>When we refund you without being asked</h2>
      <ul>
        <li>The in-person assessment finds that {KIT_NAME} can&apos;t be fitted to your chair.</li>
        <li>We cancel the founding batch or can&apos;t deliver your kit.</li>
        <li>We make a change to the price or what&apos;s included that you don&apos;t accept.</li>
      </ul>
      <h2>How and when you get it</h2>
      <p>
        We refund to the card or account you paid with. We start refunds within 5 working days of your request. Your bank may take a further 5 to
        10 working days to show it.
      </p>
      <h2>After your kit ships</h2>
      <p>
        Once you have paid the balance and your kit has shipped, the deposit is part of the price you paid. We will set out the terms for returns and
        support in writing before you pay the balance. This doesn&apos;t affect your rights under Singapore law.
      </p>
      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Tiger and Wolf Pte Ltd, trading as Mind Interface Company, Singapore.
      </p>
    </LegalPage>
  );
}
