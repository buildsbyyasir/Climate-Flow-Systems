import { LegalView, legalMeta } from '@/components/LegalView';

export const metadata = legalMeta('contact');
export default function Page() { return <LegalView slug="contact" />; }
