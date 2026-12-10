import { Button, NumberedCardGrid } from "@/components/ui";
import { Hero } from "@/components/marketing/Hero";
import { PageSection } from "@/components/marketing/PageSection";
import { ServiceGridSection } from "@/components/catalog/ServiceGridSection";
import { HOW_IT_WORKS, IMAGES } from "@/constants";

// Landing page. Signed-in visitors are sent to /dashboard by proxy.js.
export default function Home() {
  return (
    <div className="flex flex-col gap-11">
      <Hero
        eyebrow="Now serving St. John's, NL"
        title="Home & auto care, booked in 60 seconds."
        body="Deep cleaning, car detailing and dump runs. See your exact price — tax included — before you book, and we'll remind you when it's time again."
        image={IMAGES.hero}
        imageAlt="A freshly cleaned kitchen"
        actions={<>
          <Button href="/services" size="lg">Get an instant quote</Button>
          <Button href="/signup" size="lg" variant="secondary">Create account</Button>
        </>}
      />
      <PageSection title="Three services, one booking"><ServiceGridSection /></PageSection>
      <PageSection title="How it works"><NumberedCardGrid items={HOW_IT_WORKS} /></PageSection>
    </div>
  );
}
