import ContactForm from "../componets/ContactForm";
import LocationSection from "../componets/Location";
import Hero from "../componets/Services/Hero";

export default function ContactPage() {
  return (
    <main className="py-20 px-4">
      {/* <Hero title="How to Contact us " subtitle="For any question or scejule appointment use or 24/7 contact services and landline number listed bellow"/> */}
      <LocationSection />
      
      <ContactForm />

    </main>
  );
}
