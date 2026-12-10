import Link from 'next/link';
import { authHref } from '@/lib/routes';
import { cx } from '@/lib/format';

const TABS = [['signin', 'Sign in'], ['signup', 'Create account']];

/** "Sign in | Create account" switch. Each side is its own page, so these are links. */
export function AuthModeTabs({ mode, next }) {
    return (
        <nav aria-label="Sign in or create account" className="flex rounded-[10px] bg-panel p-1">
            {TABS.map(([key, label]) => (
                <Link
                    key={key}
                    href={authHref(key, next)}
                    replace
                    aria-current={mode === key ? 'page' : undefined}
                    className={cx('flex-1 rounded-lg px-3 py-2 text-center text-sm font-semibold transition', mode === key ? 'bg-white shadow-[0_1px_3px_rgba(0,0,0,.12)]' : 'text-mute hover:text-ink')}
                >
                    {label}
                </Link>
            ))}
        </nav>
    );
}
