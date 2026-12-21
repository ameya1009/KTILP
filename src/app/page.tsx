import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Courses from "@/components/Courses";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[--color-light-bg] text-[--color-brand-text] overflow-x-clip">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Hero />
        <Benefits />
        <Courses />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
