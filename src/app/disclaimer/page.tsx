import { LegalView, legalMeta } from '@/components/LegalView';

export const metadata = legalMeta('disclaimer');
export default function Page() { return <LegalView slug="disclaimer" />; }
