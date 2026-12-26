import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy-policy" } };

export default function Page() {
  return (
    <LegalPage title="Privacy policy" updated="December 2026">
      <p>This policy explains how Credad Capital handles information you share with us through this website.</p>
      <h2>Information you enter on this website</h2>
      <p>
        This website does not store enquiry form details on a server. When you use the consultation form, your name,
        mobile number, loan requirement and loan amount are placed into a message that opens in WhatsApp or your email
        app. Nothing is sent until you choose to send that message.
      </p>
      <h2>How we use your information</h2>
      <p>
        If you continue to WhatsApp or email, your entered details are shared with Credad Capital for responding to your
        enquiry and discussing your financing requirements.
      </p>
      <h2>Calculators</h2>
      <p>The loan calculators run entirely in your browser. The values you enter are not sent to us.</p>
      <h2>Third-party services</h2>
      <p>
        Messages you send through WhatsApp or email are also subject to the privacy policies of those services.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy questions, contact <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
