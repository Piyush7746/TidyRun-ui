import { Card, Photo } from '@/components/ui';

/** Photo + name + description at the top of the configure step. */
export function ServiceIntroCard({ service }) {
    return (
        <Card className="flex items-center gap-4 overflow-hidden">
            <Photo src={service.image} alt="" className="h-24 w-[84px] flex-none md:h-28 md:w-[120px]" sizes="120px" />
            <div className="flex flex-col gap-1 py-3 pr-4">
                <h2 className="font-display text-xl font-bold md:text-2xl">{service.name}</h2>
                <p className="text-sm text-mute">{service.description}</p>
            </div>
        </Card>
    );
}
