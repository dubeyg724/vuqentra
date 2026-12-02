"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NAV_ITEMS } from "./nav-links";
import { Container } from "@/components/ui/container";
import { VuqentraLogo } from "@/components/ui/vuqentra-logo";
import { EDITORIAL_EASE } from "@/components/ui/reveal";

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const activeItem =
    pathname.startsWith("/work")
      ? "Work"
      : pathname === "/services"
      ? "Services"
      : pathname === "/about"
      ? "About"
      : pathname === "/"
      ? activeSection
      : null;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
      if (pathname === "/" && window.scrollY < 260) {
        setActiveSection(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes("products")) {
        setActiveSection("Products");
      } else if (hash.includes("contact")) {
        setActiveSection("Contact");
      }
    };

    const rId = requestAnimationFrame(checkHash);
    window.addEventListener("hashchange", checkHash);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === "products") {
              setActiveSection("Products");
            } else if (entry.target.id === "contact") {
              setActiveSection("Contact");
            }
          }
        });
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0.1 }
    );

    const productsEl = document.getElementById("products");
    const contactEl = document.getElementById("contact");

    if (productsEl) observer.observe(productsEl);
    if (contactEl) observer.observe(contactEl);

    return () => {
      cancelAnimationFrame(rId);
      window.removeEventListener("hashchange", checkHash);
      observer.disconnect();
    };
  }, [pathname]);

  const handleNavClick = (label: string) => {
    if (label === "Products" || label === "Contact") {
      setActiveSection(label);
    } else {
      setActiveSection(null);
    }
  };

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[rgba(26,23,21,0.1)] shadow-[0_4px_20px_-6px_rgba(26,23,21,0.06)]"
            : "bg-[#FBF8F3]/90 backdrop-blur-xs border-b border-[rgba(26,23,21,0.06)]"
        }`}
      >
        <Container size="wide">
          <div className="grid grid-cols-2 md:grid-cols-12 items-center h-[74px] sm:h-[82px]">
            {/* Left: Brand Mark + Serif Wordmark */}
            <div className="md:col-span-3 flex items-center">
              <Link
                href="/"
                onClick={() => setActiveSection(null)}
                className="group inline-flex items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B34A24] rounded-md"
                aria-label="Vuqentra Home"
              >
                <VuqentraLogo variant="light" />
              </Link>
            </div>

            {/* Center: Clean Horizontal Editorial Links */}
            <nav
              className="hidden md:flex md:col-span-6 items-center justify-center gap-7 lg:gap-9"
              aria-label="Main Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeItem === item.label;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => handleNavClick(item.label)}
                    className={`relative text-[14px] font-sans font-medium transition-colors duration-200 no-underline py-1.5 ${
                      isActive
                        ? "text-[#B34A24]"
                        : "text-[#1A1715]/80 hover:text-[#B34A24]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                          duration: shouldReduceMotion ? 0 : undefined,
                        }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C85A32] rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Primary Terracotta CTA */}
            <div className="hidden md:flex md:col-span-3 items-center justify-end">
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#B34A24] text-white font-sans text-[13px] font-semibold shadow-xs transition-all duration-200 no-underline hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24]"
              >
                <span>Discuss a project</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="md:hidden flex items-center justify-end gap-2.5">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-xl bg-[#C85A32] hover:bg-[#B34A24] text-white font-sans text-xs font-semibold no-underline"
              >
                <span>Discuss</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-xl text-[#1A1715] bg-[#F8F4EC] border border-[rgba(26,23,21,0.1)] hover:border-[#C85A32] transition-colors cursor-pointer"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-[#B34A24]" />
                ) : (
                  <Menu className="w-5 h-5 text-[#1A1715]" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 top-[74px] bottom-0 z-40 bg-[#FBF8F3] border-t border-[rgba(26,23,21,0.1)] md:hidden flex flex-col justify-between p-6 overflow-y-auto"
          >
          <div className="space-y-6 pt-3">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B34A24] uppercase block mb-3 px-2">
                Navigation
              </span>
              <nav className="flex flex-col space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => {
                      handleNavClick(item.label);
                      setMobileMenuOpen(false);
                    }}
                    className={`group flex items-center justify-between py-3 px-3 rounded-xl text-xl font-serif transition-colors no-underline ${
                      activeItem === item.label
                        ? "text-[#B34A24] bg-[#F5EFE6] font-medium"
                        : "text-[#1A1715] hover:text-[#B34A24] hover:bg-[#F5EFE6]/70"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 text-[#B34A24]" />
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div className="border-t border-[rgba(26,23,21,0.1)] pt-5 pb-3 space-y-3">
            <Link
              href="/#contact"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#C85A32] hover:bg-[#B34A24] text-white font-sans text-sm font-semibold shadow-sm no-underline"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Discuss a project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="text-center text-xs text-[#5C544D]">
              Digital Product &amp; Software Studio
            </div>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
