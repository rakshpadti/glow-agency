import Hero from "../components/Hero";
import ClientLogos from "../components/ClientLogos";
import ServiceCards from "../components/ServiceCards";
import CaseStudies from "./CaseStudies";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <ServiceCards />
      <CaseStudies />
      <Testimonials />
      <CTA />
    </>
  );
}