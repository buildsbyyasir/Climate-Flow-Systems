import { LegalView, legalMeta } from '@/components/LegalView';

export const metadata = legalMeta('about');
export default function Page() { return <LegalView slug="about" />; }
