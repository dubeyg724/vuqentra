"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_ITEMS } from "./nav-links";
import { Container } from "@/components/ui/container";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // Derived active item based on current route and scroll section
  const activeItem =
    pathname.startsWith("/work")
      ? "Work"
      : pathname === "/solutions"
      ? "Solutions"
      : pathname === "/services"
      ? "Services"
      : pathname === "/about"
      ? "About"
      : pathname === "/"
      ? activeSection
      : null;

  // Track scroll position for navbar styling and active section on homepage
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      if (pathname === "/" && window.scrollY < 300) {
        setActiveSection(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Section observer for homepage in-page anchor links
  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes("products")) {
        setActiveSection("Products");
      } else if (hash.includes("process")) {
        setActiveSection("Process");
      } else if (hash.includes("contact")) {
        setActiveSection("Contact");
      }
    };

    // Defer initial hash check outside synchronous effect execution
    const rId = requestAnimationFrame(checkHash);
    window.addEventListener("hashchange", checkHash);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === "products") {
              setActiveSection("Products");
            } else if (entry.target.id === "process") {
              setActiveSection("Process");
            } else if (entry.target.id === "contact") {
              setActiveSection("Contact");
            }
          }
        });
      },
      { rootMargin: "-30% 0px -40% 0px", threshold: 0.1 }
    );

    const processEl = document.getElementById("process");
    const productsEl = document.getElementById("products");
    const contactEl = document.getElementById("contact");

    if (productsEl) observer.observe(productsEl);
    if (processEl) observer.observe(processEl);
    if (contactEl) observer.observe(contactEl);

    return () => {
      cancelAnimationFrame(rId);
      window.removeEventListener("hashchange", checkHash);
      observer.disconnect();
    };
  }, [pathname]);

  const handleNavClick = (label: string) => {
    if (label === "Products" || label === "Process" || label === "Contact") {
      setActiveSection(label);
    } else {
      setActiveSection(null);
    }
  };

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Handle escape key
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
        className={`sticky top-0 z-50 transition-all duration-300 w-full ${
          isScrolled
            ? "hp-nav-header backdrop-blur-md shadow-xs"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <Container size="wide">
          <div className="flex items-center justify-between h-20 sm:h-24">
            {/* Left: Wordmark in Editorial Serif */}
            <div className="flex items-center">
              <Link
                href="/"
                onClick={() => setActiveSection(null)}
                className="group flex items-baseline gap-1.5 no-underline text-espresso-ink focus-visible:outline-none"
                aria-label="Vuqentra Home"
              >
                <span className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-espresso-ink transition-colors group-hover-terracotta">
                  Vuqentra
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full bg-terracotta-accent opacity-90 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Right: Menubar & Accessible Terracotta CTA Pill */}
            <div className="hidden md:flex items-center gap-7 lg:gap-10">
              <nav
                className="flex items-center gap-6 lg:gap-8"
                aria-label="Main Navigation"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeItem === item.label;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => handleNavClick(item.label)}
                      className={`relative text-xs font-mono tracking-[0.16em] uppercase transition-colors duration-200 no-underline py-1.5 ${
                        isActive
                          ? "text-terracotta-accessible font-semibold"
                          : "text-espresso-ink opacity-80 hover:opacity-100 hover-terracotta"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="activeNavIndicator"
                          className="absolute left-0 right-0 -bottom-1 h-[2px] bg-terracotta-accessible rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-full btn-terracotta font-mono text-xs font-semibold tracking-wider uppercase shadow-sm hover:shadow-md no-underline shrink-0"
              >
                Let&apos;s Talk
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="md:hidden flex items-center gap-2.5">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-4 py-2 rounded-full btn-terracotta font-mono text-xs font-semibold tracking-wider uppercase no-underline"
              >
                Let&apos;s Talk
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-full text-espresso-ink hover-terracotta bg-paper transition-colors border border-ink-subtle"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-terracotta-accessible" />
                ) : (
                  <Menu className="w-5 h-5 text-espresso-ink" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 bg-ivory backdrop-blur-xl border-t border-ink-subtle md:hidden flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="space-y-6 pt-4">
              <div className="px-2">
                <span className="text-[11px] font-mono font-semibold tracking-[0.25em] text-terracotta-accessible uppercase block mb-3">
                  Navigation
                </span>
                <nav className="flex flex-col space-y-1">
                  {NAV_ITEMS.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index, duration: 0.2 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => {
                          handleNavClick(item.label);
                          setMobileMenuOpen(false);
                        }}
                        className={`group flex items-center justify-between py-3 px-3 rounded-xl text-lg font-serif tracking-wide transition-colors no-underline ${
                          activeItem === item.label
                            ? "text-terracotta-accessible bg-sand font-semibold"
                            : "text-espresso-ink hover-terracotta hover-bg-sand"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 text-terracotta-accessible transition-opacity" />
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Status Indicator */}
              <div className="px-3 pt-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sand border border-ink-subtle text-xs font-mono text-espresso-ink">
                  <span className="w-2 h-2 rounded-full bg-terracotta-accent" />
                  <span>Accepting New Projects</span>
                </div>
              </div>
            </div>

            {/* Mobile Footer CTA */}
            <div className="border-t border-ink-subtle pt-6 pb-4 space-y-4">
              <Link
                href="/#contact"
                className="w-full inline-flex items-center justify-center py-3.5 rounded-full btn-terracotta font-mono text-xs font-semibold tracking-wider uppercase shadow-md no-underline"
                onClick={() => setMobileMenuOpen(false)}
              >
                Let&apos;s Talk
              </Link>
              <div className="text-center text-xs font-mono text-ink-muted tracking-wider uppercase">
                Digital Product Engineering Studio
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
