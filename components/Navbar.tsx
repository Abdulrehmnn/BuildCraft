"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { name: "Home", id: "home", path: "/" },
  { name: "About", id: "about", path: "/about" },
  { name: "Services", id: "services", path: "/services" },
  { name: "Projects", id: "projects", path: "/projects" },
  { name: "Testimonials", id: "testimonials", path: "/testimonials" },
  { name: "Contact", id: "contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      if (pathname === "/") {
        const sectionIds = links.map((l) => l.id);
        const scrollPos = window.scrollY + 160;
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
              setActiveSection(id);
              break;
            }
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: (typeof links)[0]
  ) => {
    setOpen(false);

    if (pathname === "/") {
      const element = document.getElementById(link.id);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth" });
        setActiveSection(link.id);
      }
    }
  };

  const navStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    padding: "14px 0",
    backgroundColor: scrolled || pathname !== "/" || open ? "#0B0F17" : "transparent",
    transition: "background-color 0.45s ease",
  };

  return (
    <header style={navStyle}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, links[0])}
          className="flex items-center gap-2 sm:gap-3 group shrink-0"
        >
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-[#E5A22E] font-bold text-black text-base sm:text-lg shadow-md group-hover:scale-105 transition-transform">
            BC
          </div>
          <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
            <span className="text-white">Build</span>
            <span className="text-[#E5A22E]">Craft</span>
          </div>
        </Link>

        {/* Desktop Nav — lg+ so laptop/tablet don't overflow */}
        <nav className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {links.map((link) => {
            const isActive =
              pathname === "/"
                ? activeSection === link.id
                : pathname === link.path;

            return (
              <Link
                key={link.name}
                href={link.path}
                onClick={(e) => handleNavClick(e, link)}
                className={`group relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? "text-[#E5A22E]"
                    : "text-gray-300 hover:text-[#E5A22E]"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-1/2 h-[2px] w-2/3 -translate-x-1/2 bg-[#E5A22E] transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-4 xl:gap-6 lg:flex">
          <a
            href="tel:+15552345678"
            className="hidden xl:flex items-center gap-2 text-sm font-medium text-gray-300 transition-colors hover:text-[#E5A22E]"
          >
            <Phone size={16} className="text-[#E5A22E]" />
            <span>+1 (555) 234-5678</span>
          </a>
          <Link
            href="/contact"
            onClick={(e) => handleNavClick(e, links[5])}
            className="rounded-md bg-[#E5A22E] px-4 xl:px-5 py-2.5 text-sm font-bold text-black transition-all duration-500 ease-out hover:-translate-y-1 hover:brightness-110 hover:shadow-[inset_0_0_25px_8px_rgba(0,0,0,0.3),0_8px_20px_-2px_rgba(229,162,46,0.5)] active:scale-95 whitespace-nowrap"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile / Tablet Hamburger */}
        <button
          className="rounded-lg p-2 text-gray-300 hover:bg-white/10 hover:text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          style={{ backgroundColor: "#0B0F17" }}
          className="px-4 sm:px-6 py-6 lg:hidden border-t border-white/10 max-h-[calc(100vh-72px)] overflow-y-auto"
        >
          <nav className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive =
                pathname === "/"
                  ? activeSection === link.id
                  : pathname === link.path;

              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-white/5 text-[#E5A22E]"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-4">
              <a
                href="tel:+15552345678"
                className="flex items-center gap-2 px-3 text-sm font-medium text-gray-300"
              >
                <Phone size={16} className="text-[#E5A22E]" />
                +1 (555) 234-5678
              </a>
              <Link
                href="/contact"
                onClick={(e) => handleNavClick(e, links[5])}
                className="rounded-md bg-[#E5A22E] px-5 py-3 text-sm font-bold text-black transition-all duration-500 ease-out hover:brightness-110 active:scale-95 text-center"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
