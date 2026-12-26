import SmoothScroll from "../components/SmoothScroll";
import SplashScreen from "../components/SplashScreen";
import ParallaxBackdrop from "../components/ParallaxBackdrop";
import ScrollProgress from "../components/ScrollProgress";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Certificates from "../components/Certificates";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <SplashScreen />
      <main className="min-h-screen relative">
        <ParallaxBackdrop />
        <ScrollProgress />
        <Navbar />
        <Hero />
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-28 md:space-y-36 pb-28">
          <About />
          <Experience />
          <Education />
          <Certificates />
          <Skills />
          <Contact />
        </div>
        <Footer />
      </main>
    </SmoothScroll>
  );
}