import Link from 'next/link';
import { Logo } from './Logo';
import { FOOTER_LINKS } from './navigation';

export function SiteFooter() {
    return (
        <footer className="no-print hidden border-t border-line bg-white md:block">
            <div className="mx-auto flex max-w-[1080px] flex-wrap items-center gap-6 px-7 py-8">
                <Logo />
                <nav className="flex flex-wrap gap-5 text-sm" aria-label="Footer">
                    {FOOTER_LINKS.map(([href, label]) => <Link key={href} href={href} className="text-mute hover:text-ink">{label}</Link>)}
                </nav>
                <span className="flex-1" />
                <span className="text-sm text-mute">St. John&apos;s, NL · (709) 555-0100 · hello@tidyrun.ca</span>
            </div>
        </footer>
    );
}
