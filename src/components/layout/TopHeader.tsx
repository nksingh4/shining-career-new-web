import { Mail, Phone, Clock, Linkedin } from "lucide-react";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";

export function TopHeader() {
  return (
    <div className="bg-primary text-white py-2 w-full">
      <div className="container mx-auto px-3 md:px-6 text-xs lg:text-sm font-medium">

        {/* Mobile layout: stacked */}
        <div className="flex flex-col gap-1.5 sm:hidden">
          <div className="flex items-center justify-between gap-2">
            <a href="tel:+917004103200" className="flex items-center gap-1 hover:text-accent transition-colors min-w-0">
              <Phone className="w-3 h-3 text-accent shrink-0" />
              <span className="truncate">+91 70041 03200</span>
            </a>
            <a href="mailto:info@shiningcareeredu.in" className="flex items-center gap-1 hover:text-accent transition-colors min-w-0">
              <Mail className="w-3 h-3 text-accent shrink-0" />
              <span className="truncate">info@shiningcareeredu.in</span>
            </a>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-accent shrink-0" />
              <span>Mon–Sat: 10AM – 6PM</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-white/60 text-[10px]">Follow:</span>
              <a href="#" aria-label="Facebook" className="hover:text-accent transition-colors"><SiFacebook className="w-3 h-3" /></a>
              <a href="#" aria-label="Instagram" className="hover:text-accent transition-colors"><SiInstagram className="w-3 h-3" /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-accent transition-colors"><Linkedin className="w-3 h-3" /></a>
              <a href="#" aria-label="YouTube" className="hover:text-accent transition-colors"><SiYoutube className="w-3 h-3" /></a>
            </div>
          </div>
        </div>

        {/* Desktop layout: single row */}
        <div className="hidden sm:flex items-center justify-between">
          <div className="flex items-center gap-4 lg:gap-6 flex-wrap">
            <a href="tel:+917004103200" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="w-3.5 h-3.5 text-accent" />
              <span>+91 70041 03200</span>
            </a>
            <a href="tel:+919122865961" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="w-3.5 h-3.5 text-accent" />
              <span>+91 91228 65961</span>
            </a>
            <a href="mailto:info@shiningcareeredu.in" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Mail className="w-3.5 h-3.5 text-accent" />
              <span>info@shiningcareeredu.in</span>
            </a>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span>Mon – Sat: 10:00 AM – 6:00 PM</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/70">Follow Us:</span>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="hover:text-accent transition-colors"><SiFacebook className="w-3.5 h-3.5" /></a>
              <a href="#" aria-label="Instagram" className="hover:text-accent transition-colors"><SiInstagram className="w-3.5 h-3.5" /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-accent transition-colors"><Linkedin className="w-3.5 h-3.5" /></a>
              <a href="#" aria-label="YouTube" className="hover:text-accent transition-colors"><SiYoutube className="w-3.5 h-3.5" /></a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
