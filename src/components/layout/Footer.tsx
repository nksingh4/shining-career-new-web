import { Link } from "wouter";
import { Mail, MapPin, Phone, ArrowRight, Linkedin } from "lucide-react";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";

const MAPS_URL = "https://www.google.com/maps/search/Patel+Chowk,+Forbesganj,+Araria,+Bihar+854381,+India";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-16 pb-8 w-full">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Shining Career Logo" className="h-14 w-14 object-contain" />
              <div>
                <span className="font-serif font-bold text-xl text-white block leading-tight">Shining Career</span>
                <span className="text-white/60 text-xs uppercase tracking-widest">Education Consultancy</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              Guiding Students Towards a Brighter Future. We provide expert counselling and admission guidance for top colleges across India.
            </p>
            <div className="flex gap-3 pt-1">
              <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <SiFacebook className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <SiInstagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                <SiYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-1 bg-accent rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/about" },
                { name: "Our Courses", path: "/courses" },
                { name: "Partner Colleges", path: "/colleges" },
                { name: "Scholarships", path: "/scholarship" },
                { name: "Registration", path: "/registration" },
                { name: "Gallery", path: "/gallery" },
              ].map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="text-primary-foreground/80 hover:text-accent transition-colors flex items-center gap-2 text-sm group">
                    <ArrowRight className="w-3 h-3 text-accent opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Courses */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-1 bg-accent rounded-full"></span>
              Top Courses
            </h3>
            <ul className="space-y-3">
              {[
                "B.Tech & Diploma Engg.",
                "B.Sc Nursing & GNM",
                "MBA & PGDM",
                "B.Pharma & D.Pharm",
                "BCA & MCA",
                "B.Ed & D.El.Ed",
              ].map((course, idx) => (
                <li key={idx} className="text-primary-foreground/80 text-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/30 shrink-0"></div>
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-4 h-1 bg-accent rounded-full"></span>
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-primary-foreground/80 text-sm">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                  Patel Chowk, Forbesganj,<br />Araria, Bihar – 854381, India
                </a>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/80 text-sm">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+917004103200" className="hover:text-accent transition-colors">+91 70041 03200</a>
                  <a href="tel:+919122865961" className="hover:text-accent transition-colors">+91 91228 65961</a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/80 text-sm">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:info@shiningcareeredu.in" className="hover:text-accent transition-colors break-all">
                  info@shiningcareeredu.in
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm text-center md:text-left">
            &copy; {currentYear} Shining Career Educational Consultancy. All rights reserved.
          </p>
          <p className="text-primary-foreground/40 text-xs text-center">
            "Guiding Students Towards a Brighter Future."
          </p>
        </div>
      </div>
    </footer>
  );
}
