import Hero from "@/components/Hero";
import ChristmasEventSection from "@/components/ChristmasEventSection";
import Courses from "@/components/Courses";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ChristmasEventSection />
      <Courses />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
