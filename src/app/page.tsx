import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import ChurchSolutions from "@/components/sections/ChurchSolutions";
import About from "@/components/sections/About";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Services />
      <Portfolio />
      <ChurchSolutions />
      <About />
      <Footer />
    </main>
  );
}
