import { LegalView, legalMeta } from '@/components/LegalView';

export const metadata = legalMeta('privacy-policy');
export default function Page() { return <LegalView slug="privacy-policy" />; }
