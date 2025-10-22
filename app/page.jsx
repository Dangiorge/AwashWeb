import Contact from "./componets/Contact";
import Departements from "./componets/Departements";
import DepartmentsSection from "./componets/DepartmentsSection";
import Doctors from "./componets/Doctors";
import DiscoverGallerySection from "./componets/Gallery";
import Hero from "./componets/Hero";
import ServicesMession from "./componets/Missions";
import NewsSection from "./componets/News";
import Packages from "./componets/Packages";
import Qualitys from "./componets/Qualitys";
import Services from "./componets/Services";
import ServicesSection from "./componets/Services2";
import Slider from "./componets/Slider";
import StatsCounterSection from "./componets/StatsCounterSection";
import Testimonials from "./componets/Testimonials";

export default function Home() {
 const images = [
  "/image/gallery/img1.jpg",
  "/image/gallery/img2.jpg",
  "/image/gallery/img3.jpg",
  "/image/gallery/img4.jpg",
  "/image/gallery/img5.jpg",
  "/image/gallery/img6.jpg",
  "/image/gallery/img7.jpg",
  "/image/gallery/img8.jpg",
  "/image/gallery/img9.jpg",
  "/image/gallery/img10.jpg",
  "/image/gallery/img11.jpg",
  "/image/gallery/img12.jpg",
];
  return (
    <>
      <Hero />
      <ServicesMession/>
      <ServicesSection />
      <DepartmentsSection />
      <StatsCounterSection />
      {/* <Doctors /> */}
      <NewsSection />
      
      <Contact />
      <Testimonials />
      <Qualitys />
      <Packages />
      <DiscoverGallerySection />

    </>
  );
}
