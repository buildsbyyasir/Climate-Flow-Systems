import { LegalView, legalMeta } from '@/components/LegalView';

export const metadata = legalMeta('terms');
export default function Page() { return <LegalView slug="terms" />; }
