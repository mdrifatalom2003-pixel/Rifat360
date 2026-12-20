import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#about", active: false },
  { label: "Services", href: "#services", active: false },
  { label: "Portfolio", href: "#work", active: false },
  { label: "Insights", href: "#blog", active: false },
  { label: "Contact", href: "#contact", active: false },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 bg-white/85 backdrop-blur-md transition-shadow duration-300 ${
        isScrolled ? "shadow-[0_8px_30px_rgba(2,132,199,0.10)]" : ""
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-6 lg:px-10">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Rifat360 home">
          <svg viewBox="0 0 44 44" className="h-9 w-9" aria-hidden="true">
            <defs>
              <linearGradient id="rifat360-logo" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#00A3FF" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <path fill="url(#rifat360-logo)" d="M7 38V6h14.5a10 10 0 0 1 4.6 18.8L37 38h-9.2l-9.3-11.4H15V38H7Zm8-18h6.2a4.6 4.6 0 0 0 0-9.2H15V20Z" />
          </svg>
          <span className="text-[22px] font-bold tracking-tight text-slate-950">
            Rifat360
          </span>
        </a>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          <ul className="flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`relative pb-1.5 text-[15px] font-medium transition-colors ${
                    item.active
                      ? "text-[#00A3FF] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-[#00A3FF]"
                      : "text-slate-800 hover:text-[#00A3FF]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="https://cal.com/rifat-alom-2003/30-min"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#00A3FF] to-[#38BDF8] px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(0,163,255,0.35)] transition-transform hover:-translate-y-0.5 lg:inline-flex"
        >
          Let&apos;s Talk
          <ArrowRight size={17} />
        </a>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-950 lg:hidden"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-sky-100 bg-white lg:hidden"
        >
          <nav className="mx-auto max-w-[1280px] px-6 py-5" aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
                      item.active ? "text-[#00A3FF]" : "text-slate-800"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="https://cal.com/rifat-alom-2003/30-min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00A3FF] to-[#38BDF8] px-6 py-3 font-semibold text-white"
                >
                  Let&apos;s Talk
                  <ArrowRight size={17} />
                </a>
              </li>
            </ul>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
