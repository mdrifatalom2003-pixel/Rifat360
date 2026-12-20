import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
  { label: "Blog", href: "/blog", isRoute: true },
];

const CALENDAR_URL = "https://cal.com/rifat-alom-2003/30-min";

function BrandLogo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:scale-105"
      >
        <path
          d="M6 7C6 5.89543 6.89543 5 8 5H20.5C26.299 5 30 8.5 30 13.5C30 17.5 27.6 20.5 23.6 21.6L30.5 31H23.2L17.2 22.3H12.2V31H6V7ZM12.2 10.4V17.1H19.6C22.4 17.1 24 15.7 24 13.7C24 11.7 22.4 10.4 19.6 10.4H12.2Z"
          fill="#00A3FF"
        />
      </svg>
      <span className="text-xl font-body font-bold tracking-tight text-foreground">
        Rifat360
      </span>
    </Link>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const activeHrefRef = useRef("#home");
  const lockScrollSpyUntilRef = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  const updateActiveHref = (href: string) => {
    activeHrefRef.current = href;
    setActiveHref(href);
  };

  useEffect(() => {
    if (location.pathname === "/blog" || location.pathname.startsWith("/blog/")) {
      updateActiveHref("/blog");
      return;
    }
    if (location.pathname === "/portfolio") {
      updateActiveHref("#portfolio");
      return;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (Date.now() < lockScrollSpyUntilRef.current) {
        return;
      }

      if (window.scrollY < 120) {
        updateActiveHref("#home");
        return;
      }

      const sections = navItems
        .filter((item) => !item.isRoute)
        .map((item) => ({
          href: item.href,
          el: document.querySelector(item.href),
        }))
        .filter((s) => s.el);

      const scrollPos = window.scrollY + 140;
      let matched = "#home";
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i].el as HTMLElement;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= scrollPos) {
          matched = sections[i].href;
          break;
        }
      }

      // Keep #about or #services active if they share the same vertical band
      if (
        (matched === "#services" || matched === "#about") &&
        (activeHrefRef.current === "#about" || activeHrefRef.current === "#services")
      ) {
        const aboutEl = document.querySelector("#about") as HTMLElement | null;
        const servicesEl = document.querySelector("#services") as HTMLElement | null;
        if (aboutEl && servicesEl) {
          const diff = Math.abs(
            aboutEl.getBoundingClientRect().top - servicesEl.getBoundingClientRect().top
          );
          if (diff < 120) {
            return;
          }
        }
      }

      updateActiveHref(matched);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    lockScrollSpyUntilRef.current = Date.now() + 700;
    updateActiveHref(href);
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/") {
      e.preventDefault();
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`sticky top-0 z-50 bg-white dark:bg-background border-b border-[#E3EEF8] dark:border-border transition-shadow duration-300 ${
        isScrolled ? "shadow-soft" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center flex-1">
            <ul className="flex items-center gap-7 lg:gap-8">
              {navItems.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.label}>
                    {item.isRoute ? (
                      <Link
                        to={item.href}
                        onClick={() => setActiveHref(item.href)}
                        className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-[#00A3FF]"
                            : "text-foreground/75 hover:text-foreground"
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#00A3FF]" />
                        )}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => handleHashClick(e, item.href)}
                        className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-[#00A3FF]"
                            : "text-foreground/75 hover:text-foreground"
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#00A3FF]" />
                        )}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Theme Toggle + CTA Pill */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a
              href={CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#00A3FF] hover:bg-[#0090E0] text-white px-5 py-2.5 text-sm font-medium shadow-md shadow-[#00A3FF]/20 hover:shadow-lg hover:shadow-[#00A3FF]/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              Let&apos;s Talk
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-foreground rounded-lg hover:bg-secondary transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="md:hidden bg-background/95 backdrop-blur-md border-t border-border"
        >
          <nav className="max-w-7xl mx-auto px-6 py-6">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.label}>
                    {item.isRoute ? (
                      <Link
                        to={item.href}
                        onClick={() => {
                          setActiveHref(item.href);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`block text-base font-medium transition-colors ${
                          isActive
                            ? "text-[#00A3FF]"
                            : "text-foreground hover:text-[#00A3FF]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => handleHashClick(e, item.href)}
                        className={`block text-base font-medium transition-colors ${
                          isActive
                            ? "text-[#00A3FF]"
                            : "text-foreground hover:text-[#00A3FF]"
                        }`}
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                );
              })}
              <li className="pt-3">
                <a
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00A3FF] hover:bg-[#0090E0] text-white px-5 py-3 text-sm font-medium shadow-md shadow-[#00A3FF]/20 transition-all"
                >
                  Let&apos;s Talk
                  <ArrowRight size={15} />
                </a>
              </li>
            </ul>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
