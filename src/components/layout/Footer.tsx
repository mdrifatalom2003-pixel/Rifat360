import { Link, useLocation, useNavigate } from "react-router-dom";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
  { label: "Blog", href: "/blog", isRoute: true },
];

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/rifatalom/",
    label: "LinkedIn",
  },
  { icon: Twitter, href: "https://x.com/rifatalom_", label: "X" },
  {
    icon: Github,
    href: "https://github.com/mdrifatalom2003-pixel",
    label: "GitHub",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/rifatalom_official/",
    label: "Instagram",
  },
];

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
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
    <footer className="border-t border-[#E3EEF8] dark:border-border bg-background py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Brand + Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link to="/" className="flex items-center gap-2.5 group">
              <svg
                width="26"
                height="26"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M6 7C6 5.89543 6.89543 5 8 5H20.5C26.299 5 30 8.5 30 13.5C30 17.5 27.6 20.5 23.6 21.6L30.5 31H23.2L17.2 22.3H12.2V31H6V7ZM12.2 10.4V17.1H19.6C22.4 17.1 24 15.7 24 13.7C24 11.7 22.4 10.4 19.6 10.4H12.2Z"
                  fill="#00A3FF"
                />
              </svg>
              <span className="text-lg font-body font-bold tracking-tight text-foreground">
                Rifat360
              </span>
            </Link>
            <p className="text-xs sm:text-sm font-body text-muted-foreground">
              © 2026 Rifat360. All rights reserved.
            </p>
          </div>

          {/* Center: Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-[#00A3FF] transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleHashClick(e, link.href)}
                  className="text-sm font-medium text-muted-foreground hover:text-[#00A3FF] transition-colors"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Right: Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-lg border border-[#E3EEF8] dark:border-border bg-card flex items-center justify-center text-foreground/80 hover:text-[#00A3FF] hover:border-[#00A3FF]/40 transition-all duration-200"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
