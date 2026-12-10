import { H2 } from '@/components/ui';

/** Marketing-page section: big heading + content. */
export function PageSection({ title, children }) {
    return (
        <section className="flex flex-col gap-4">
            <H2 className="md:text-[28px]">{title}</H2>
            {children}
        </section>
    );
}
