import Link from 'next/link';
import { MODE } from '@/lib/site';

/**
 * The primary call to action. Its label follows ENGAGEMENT.accepting (see MODE
 * in site.ts), so every button on the site changes with the flag at once.
 */
export default function Cta() {
  return (
    <Link href="/contact/" className="pg-btn">
      {MODE.cta}
    </Link>
  );
}
