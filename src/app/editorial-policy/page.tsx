import { LegalView, legalMeta } from '@/components/LegalView';

export const metadata = legalMeta('editorial-policy');
export default function Page() { return <LegalView slug="editorial-policy" />; }
