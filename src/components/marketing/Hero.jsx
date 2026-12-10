import { H1, Photo } from '@/components/ui';

/** Two-column hero: optional eyebrow chip, title, body, actions | photo. */
export function Hero({ eyebrow, title, body, actions, image, imageAlt, titleClassName, imageClassName = 'md:h-[400px]' }) {
    return (
        <section className="flex flex-wrap items-center gap-8">
            <div className="flex flex-[1_1_380px] flex-col gap-[18px]">
                {eyebrow && <span className="self-start rounded-full bg-accent-soft px-3 py-1.5 text-[13px] font-semibold text-accent-dark">{eyebrow}</span>}
                <H1 className={titleClassName}>{title}</H1>
                <p className="max-w-[460px] text-[17px] leading-normal text-mute text-pretty">{body}</p>
                {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
            </div>
            <Photo src={image} alt={imageAlt} priority className={`h-60 flex-[1_1_360px] rounded-[20px] ${imageClassName}`} sizes="(max-width: 768px) 100vw, 520px" />
        </section>
    );
}
