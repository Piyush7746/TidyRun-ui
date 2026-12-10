import { SectionHeader } from '@/components/ui';
import { ServiceShortcutCard } from './ServiceShortcutCard';

export function ServiceShortcuts({ services }) {
    return (
        <section className="flex flex-col gap-3">
            <SectionHeader title="Book a service" />
            <div className="grid gap-3 sm:grid-cols-3">
                {services.map((s) => <ServiceShortcutCard key={s.key} service={s} />)}
            </div>
        </section>
    );
}
