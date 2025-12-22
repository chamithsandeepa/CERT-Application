import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import OurServices from "@/components/Services";
import OurStory from "@/components/OurStory";
import CallToAction from "@/components/CallToAction";
import ContactSupport from "@/components/ContactSupport";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <section id="who-we-are">
        <WhoWeAre />
      </section>
      <section id="services">
        <OurServices />
      </section>
      <section id="story">
        <OurStory />
      </section>
      <section id="join">
        <CallToAction />
      </section>
      <section id="contact">
        <ContactSupport />
      </section>
      <Footer />
    </main>
  );
}
