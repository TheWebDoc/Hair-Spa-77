import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Layout({ children }: { children: ReactNode }) {
  const [path] = useLocation();
  // Netlify serves pages with a trailing slash (/booking/).
  const location = path.replace(/(.)\/$/, "$1");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (location === href) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col w-full selection:bg-secondary selection:text-white">
      <SEO />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent ${
          isScrolled 
            ? "bg-background/95 backdrop-blur-md border-border/50 py-3 shadow-sm" 
            : "bg-background/80 backdrop-blur-sm py-5"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" onClick={() => handleNavClick("/")} className="flex items-center gap-2 group outline-none">
            <span className="font-serif text-2xl tracking-wide font-medium text-primary group-hover:text-secondary transition-colors duration-300">
              HAIR SPA SALON TORONTO
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-sm tracking-widest uppercase transition-colors duration-300 hover:text-secondary ${
                  location === link.href ? "text-secondary font-medium" : "text-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/booking" className="ml-4">
              <Button className="rounded-none bg-secondary hover:bg-secondary/90 text-white tracking-widest uppercase text-xs px-6 py-5">
                Book Appointment
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground hover:text-secondary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-background z-40 md:hidden transition-transform duration-500 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } pt-24`}
      >
        <nav className="flex flex-col px-8 gap-6 pt-12">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`text-2xl font-serif transition-colors ${
                location === link.href ? "text-secondary" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-8">
            <Link href="/booking" className="block w-full">
              <Button className="w-full rounded-none bg-secondary hover:bg-secondary/90 text-white tracking-widest uppercase text-sm py-6">
                Book Appointment
              </Button>
            </Link>
          </div>
        </nav>
      </div>

      <main className="flex-1 w-full">{children}</main>

      {/* Sticky mobile Book bar */}
      {location !== "/booking" && !mobileMenuOpen && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-background/95 backdrop-blur-md border-t border-border/60">
          <Link href="/booking" className="block w-full">
            <Button className="w-full rounded-none bg-secondary hover:bg-secondary/90 text-white tracking-widest uppercase text-sm py-6">
              Book Appointment
            </Button>
          </Link>
        </div>
      )}

      <footer className="bg-secondary text-white pt-20 pb-10 mt-auto">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
            {/* Brand + contact */}
            <div className="lg:col-span-4">
              <span className="font-serif text-2xl tracking-wide font-medium mb-5 block text-white">
                HAIR SPA SALON TORONTO
              </span>
              <p className="text-white/75 text-sm leading-relaxed mb-4 max-w-xs">
                A calm, grounded salon in Toronto's Cabbagetown where craft and care come first.
              </p>
              <div className="flex items-center gap-3 mb-6">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-16 rounded-full bg-[linear-gradient(90deg,#e40303,#ff8c00,#ffed00,#008026,#24408e,#732982)]"
                ></span>
                <span className="text-[11px] uppercase tracking-widest text-white/70">Everyone Welcome</span>
              </div>
              <ul className="text-sm text-white/80 space-y-2">
                <li>
                  <a href="tel:+16479955467" className="hover:text-white transition-colors">
                    (647) 995-5467
                  </a>
                </li>
                <li>
                  <a href="mailto:hairspa77@gmail.com" className="hover:text-white transition-colors">
                    hairspa77@gmail.com
                  </a>
                </li>
                <li className="pt-3">
                  <Link href="/booking" className="inline-block font-medium text-white underline underline-offset-4 hover:text-white/80 transition-colors">
                    Book Online
                  </Link>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="lg:col-span-3">
              <h4 className="font-serif text-lg mb-5 text-white">Hours</h4>
              <ul className="text-sm text-white/80 space-y-2.5">
                <li className="flex justify-between gap-4"><span>Mon</span> <span>Closed</span></li>
                <li className="flex justify-between gap-4"><span>Tue</span> <span>10 AM – 6 PM</span></li>
                <li className="flex justify-between gap-4"><span>Wed</span> <span>By Appt Only</span></li>
                <li className="flex justify-between gap-4"><span>Thu – Sat</span> <span>10 AM – 6 PM</span></li>
                <li className="flex justify-between gap-4"><span>Sun</span> <span>11 AM – 3 PM</span></li>
              </ul>
            </div>

            {/* Location + map */}
            <div className="lg:col-span-5">
              <h4 className="font-serif text-lg mb-5 text-white">Visit Us</h4>
              <address className="not-italic text-sm text-white/80 mb-4">
                200A Carlton St, Toronto ON, M5A 2L1 (Cabbagetown)
              </address>
              <div className="rounded-lg overflow-hidden border border-white/20">
                <iframe
                  title="Map showing Hair Spa Salon Toronto at 200A Carlton St, Toronto"
                  src="https://www.google.com/maps?q=200A%20Carlton%20St%2C%20Toronto%2C%20ON%20M5A%202L1&output=embed"
                  width="100%"
                  height="200"
                  style={{ border: 0, display: "block" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=200A%20Carlton%20St%2C%20Toronto%2C%20ON%20M5A%202L1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sm text-white underline underline-offset-4 hover:text-white/80 transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/20 text-center md:text-left text-xs text-white/60">
            <p>&copy; {new Date().getFullYear()} Hair Spa Salon Toronto. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
