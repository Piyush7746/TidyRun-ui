import { Button, NumberedCardGrid, TagList } from '@/components/ui';
import { Hero } from '@/components/marketing/Hero';
import { PageSection } from '@/components/marketing/PageSection';
import { ABOUT_VALUES, SERVICE_AREAS, IMAGES } from '@/constants';

export const metadata = { title: 'About us' };

export default function AboutPage() {
    return (
        <div className="flex flex-col gap-10">
            <Hero
                title="Local crews. Honest prices."
                titleClassName="md:text-[48px]"
                body="TidyRun started in St. John's with one van and a simple idea: booking home and auto care should be as easy as ordering takeout — with the full price, tax included, before you commit."
                image={IMAGES.team}
                imageAlt="The TidyRun crew"
                imageClassName="md:h-[340px]"
                actions={<Button href="/services" size="lg">Book a service</Button>}
            />
            <PageSection title="What we stand for"><NumberedCardGrid items={ABOUT_VALUES} /></PageSection>
            <PageSection title="Where we work"><TagList items={SERVICE_AREAS} /></PageSection>
        </div>
    );
}
