import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import About from "@/components/about";
import Education from "@/components/education";
import Leadership from "@/components/leadership";
import Skills from "@/components/skills";
import CME from "@/components/cme";
import FuturePlans from "@/components/future-plans";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="bg-dark-bg text-text-primary font-inter">
      <Navigation />
      <Hero />
      <About />
      <Education />
      <Leadership />
      <Skills />
      <CME />
      <FuturePlans />
      <Contact />
      <Footer />
    </div>
  );
}
