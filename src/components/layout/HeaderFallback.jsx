import { Logo } from './Logo';

/** Static header shown while the real (URL-aware) header streams in. */
export function HeaderFallback() {
    return (
        <header className="no-print sticky top-0 z-30 border-b border-line bg-white">
            <div className="mx-auto flex min-h-14 max-w-[1180px] items-center px-4 py-3 md:px-7 md:py-3.5">
                <Logo />
            </div>
        </header>
    );
}
