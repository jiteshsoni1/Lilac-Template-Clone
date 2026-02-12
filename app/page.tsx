import Navbar from "@/landingpage/navbar";
import Hero from "@/landingpage/hero";
import Touch from "@/landingpage/touch";
import Withme from "@/landingpage/withme";
import Intro from "@/landingpage/intro";
import Specialist from "@/landingpage/specialist";
import About from "@/landingpage/about";
import Faq from "@/landingpage/faq";
import Office from "@/landingpage/office";
import Contact from "@/landingpage/contact";
import Footer from "@/landingpage/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Touch />
      <Specialist />
      <Withme />
      <Intro />
      <Faq />
      <About />
      <Office />
      <Contact />
      <Footer />
    </>
  );
}
