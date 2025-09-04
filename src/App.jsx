import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
  <div className="bg-white text-black font-sans dark:bg-gray-950 dark:text-white transition-colors duration-300">

      <Header />
      <ThemeToggle />

      <main>
        <section id="home" className="scroll-mt-24">
          <Hero />
        </section>
        <section id="about" className="scroll-mt-24">
          <About />
        </section>
        <section id="services" className="scroll-mt-24">
          <Services />
        </section>
        <section id="testimonials" className="scroll-mt-24">
          <Testimonials />
        </section>
        <section id="contact" className="scroll-mt-24">
          <Contact />
        </section>
      </main>
      <BackToTop />
      <Footer />
    </div>
  );
}
