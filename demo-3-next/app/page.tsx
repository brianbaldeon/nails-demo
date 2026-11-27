import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Services } from "@/components/site/services";
import { Featured } from "@/components/site/featured";
import { Gallery } from "@/components/site/gallery";
import { Courses } from "@/components/site/courses";
import { Team, Testimonials } from "@/components/site/team-testimonials";
import { Faq, Contact } from "@/components/site/faq-contact";
import { Footer, WhatsAppFloat } from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Featured />
        <Gallery />
        <Courses />
        <Team />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
