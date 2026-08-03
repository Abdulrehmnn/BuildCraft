import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  return (
    <main className="bg-[#0B0F17] text-white min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Portfolio />
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
