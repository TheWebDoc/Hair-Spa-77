import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/services", label: "Treatments" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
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

  return (
    <div className="min-h-[100dvh] flex flex-col w-full selection:bg-secondary selection:text-white">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent ${
          isScrolled 
            ? "bg-background/95 backdrop-blur-md border-border/50 py-3 shadow-sm" 
            : "bg-background/80 backdrop-blur-sm py-5"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group outline-none">
            <span className="font-serif text-2xl tracking-wide font-medium text-primary group-hover:text-secondary transition-colors duration-300">
              HAIR SPA 77
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-widest uppercase transition-colors duration-300 hover:text-secondary ${
                  location === link.href ? "text-secondary font-medium" : "text-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/booking" className="ml-4">
              <Button className="rounded-none bg-secondary hover:bg-primary text-white tracking-widest uppercase text-xs px-6 py-5">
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
              className={`text-2xl font-serif transition-colors ${
                location === link.href ? "text-secondary" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-8">
            <Link href="/booking" className="block w-full">
              <Button className="w-full rounded-none bg-secondary hover:bg-primary text-white tracking-widest uppercase text-sm py-6">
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
            <Button className="w-full rounded-none bg-secondary hover:bg-primary text-white tracking-widest uppercase text-sm py-6">
              Book Appointment
            </Button>
          </Link>
        </div>
      )}

      <footer className="bg-secondary text-white py-20 mt-auto">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <span className="font-serif text-2xl tracking-wide font-medium mb-6 block text-white">
              HAIR SPA 77
            </span>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              A calm, sensorial retreat in Toronto's Cabbagetown where craft and care come first. Specializing in healthy, organic, restorative hair treatments.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Contact</h4>
            <address className="not-italic text-sm text-white/80 space-y-3">
              <p>200A Carlton St</p>
              <p>Toronto ON, M5A 2L1</p>
              <p className="pt-2">Cell: 647-995-5467</p>
              <p>Work: 647-438-8115</p>
              <p className="pt-2">
                <a href="mailto:hairspa77@gmail.com" className="hover:text-primary transition-colors">hairspa77@gmail.com</a>
              </p>
            </address>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Hours</h4>
            <ul className="text-sm text-white/80 space-y-3">
              <li className="flex justify-between"><span>Mon</span> <span>Closed</span></li>
              <li className="flex justify-between"><span>Tue</span> <span>10 AM – 6 PM</span></li>
              <li className="flex justify-between"><span>Wed</span> <span>By Appointment Only</span></li>
              <li className="flex justify-between"><span>Thu - Sat</span> <span>10 AM – 6 PM</span></li>
              <li className="flex justify-between"><span>Sun</span> <span>11 AM – 3 PM</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Connect</h4>
            <ul className="text-sm text-white/80 space-y-3">
              <li>
                <a href="mailto:hairspa77@gmail.com" className="hover:text-primary transition-colors">
                  Email Us
                </a>
              </li>
              <li className="pt-4">
                <Link href="/booking" className="font-semibold text-white hover:text-primary transition-colors underline underline-offset-4">
                  Book Online
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/20 text-center md:text-left text-xs text-white/70">
          <p>&copy; {new Date().getFullYear()} Hair Spa 77. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
