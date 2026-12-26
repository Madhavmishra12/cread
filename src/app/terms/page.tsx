import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <LegalPage title="Terms of use" updated="December 2026">
      <p>By using this website you agree to the following terms.</p>
      <h2>Our role</h2>
      <p>
        This website is operated by Credad Capital. Credad Capital is a loan facilitation business, not a lender. We help
        you explore loan options and support you through the application process.
      </p>
      <h2>No guarantee of approval or rates</h2>
      <p>
        No loan approval or rate is guaranteed. Loan eligibility, sanction and disbursement are subject to the respective
        lender’s policies and decisions.
      </p>
      <h2>Calculators and information</h2>
      <ul>
        <li>Calculator results are illustrative only. Actual rates and charges depend on lender approval.</li>
        <li>Information on this website is general in nature and does not constitute financial advice.</li>
        <li>Document lists are indicative; lenders may ask for additional documents.</li>
      </ul>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a> or by calling{" "}
        <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.
      </p>
    </LegalPage>
  );
}
