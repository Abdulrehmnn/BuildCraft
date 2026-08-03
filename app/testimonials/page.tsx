import Navbar from "@/components/Navbar";
import Testimonials from "@/components/Testimonials";
import StatsBar from "@/components/StatsBar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function TestimonialsPage() {
  return (
    <main className="bg-[#0B0F17] text-white min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Testimonials />
        <StatsBar />
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
