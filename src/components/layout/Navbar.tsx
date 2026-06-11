import { Link, useLocation } from "wouter";
import { Menu, X, PhoneCall } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Courses", path: "/courses" },
  { name: "Colleges", path: "/colleges" },
  { name: "Scholarship", path: "/scholarship" },
  { name: "Registration", path: "/registration" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-2"
          : "bg-white/95 backdrop-blur-md py-3 border-b border-gray-100"
      }`}
    >
      <div className="container mx-auto px-3 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <img
              src="/images/logo.png"
              alt="Shining Career Logo"
              className="h-12 w-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg md:text-2xl text-primary leading-none tracking-tight">
                Shining Career
              </span>
              <span className="text-[9px] md:text-xs text-muted-foreground font-medium uppercase tracking-widest mt-0.5">
                Education Consultancy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`px-2.5 py-2 rounded-md text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap ${
                  location === link.path
                    ? "text-primary bg-primary/5"
                    : "text-gray-600 hover:text-primary hover:bg-gray-50"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <Link href="/registration">
              <Button className="bg-accent text-primary hover:bg-accent/90 font-bold px-5 shadow-sm">
                Apply Now
              </Button>
            </Link>
          </div>

          {/* Mobile: Call button + hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a href="tel:+917004103200">
              <Button size="icon" variant="outline" className="rounded-full w-9 h-9 border-primary text-primary shrink-0">
                <PhoneCall className="w-4 h-4" />
              </Button>
            </a>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-700 shrink-0"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-gray-100 pb-4 animate-in slide-in-from-top-4 fade-in duration-200">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`px-4 py-3 rounded-md text-base font-medium ${
                    location === link.path
                      ? "text-primary bg-primary/5 border-l-4 border-primary"
                      : "text-gray-600 hover:text-primary hover:bg-gray-50 border-l-4 border-transparent"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-3 px-4">
                <Link href="/registration" className="w-full">
                  <Button className="w-full bg-accent text-primary hover:bg-accent/90 font-bold">
                    Apply Now
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
