import { ContactCta } from "@/components/contact-cta";
import { ExpertiseList } from "@/components/expertise-list";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { LatestPosts } from "@/components/latest-posts";
import { Section } from "@/components/section";
import { Testimonials } from "@/components/testimonials";
import { ToolkitList } from "@/components/toolkit-list";
import { WorkCarousel } from "@/components/work-carousel";
import { site } from "@/data/site";
import { projects } from "@/data/projects";

// Isi beranda. Dipakai juga oleh /work, /services, /toolkit, dan /contact.
export function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <WorkCarousel projects={projects} />
      <ExpertiseList />
      <Section id="approach" label="How I work">
        <p className="hero-lead">{site.approach[0]}</p>
        <p className="mt-5">{site.approach[1]}</p>
      </Section>
      <Testimonials />
      <LatestPosts />
      <ToolkitList />
      <ContactCta />
    </>
  );
}
