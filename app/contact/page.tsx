import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="bg-[#0B0F17] text-white min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Contact />
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
