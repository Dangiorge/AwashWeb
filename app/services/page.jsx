
import ServiceCardsSection from "../componets/Services/Card";
import Hero from "../componets/Services/Hero";

export default function ServicesPage() {
  return (
    <section className="w-full">
      {/* HERO SECTION */}
      <Hero title="Our Services" subtitle="Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat tempora consequuntur exercitationem reprehenderit, voluptatem harum?" />
      <ServiceCardsSection />
    </section>
  );
}
