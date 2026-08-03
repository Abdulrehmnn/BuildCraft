import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="bg-[#0B0F17] text-white min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Services />
        <WhyChooseUs />
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
