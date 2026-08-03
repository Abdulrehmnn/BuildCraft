import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Team from "@/components/Team";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="bg-[#0B0F17] text-white min-h-screen">
      <Navbar />
      <div className="pt-20">
        <About />
        <Team />
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
