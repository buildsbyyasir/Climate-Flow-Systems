import { LegalView, legalMeta } from '@/components/LegalView';
import { ContactForm } from '@/components/PageFeedback';

export const metadata = legalMeta('contact');
export default function Page() {
  return (
    <LegalView slug="contact">
      <section aria-labelledby="form-h" className="contact-box">
        <h2 id="form-h">Send a message</h2>
        <ContactForm />
      </section>
    </LegalView>
  );
}
