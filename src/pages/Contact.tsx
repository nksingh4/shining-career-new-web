import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { MainLayout } from "@/components/layout/MainLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MapPin, Phone, Mail, Clock, Linkedin } from "lucide-react";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";

const MAPS_URL = "https://www.google.com/maps/search/Patel+Chowk,+Forbesganj,+Araria,+Bihar+854381,+India";
const MAPS_EMBED = "https://maps.google.com/maps?q=Forbesganj,+Araria,+Bihar+854381,+India&output=embed";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully",
        description: "Our team will contact you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <MainLayout>
      {/* Page Header */}
      <section className="bg-primary pt-20 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/hero-campus.png')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Contact Us</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Get in touch with our expert counsellors today. We're here to help you make the right career choices.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <SectionHeading title="Get In Touch" subtitle="Contact Info" centered={false} />
                <p className="text-gray-600 mt-4 text-lg">
                  Have questions about college admissions, scholarships, or career guidance? Our team of experts is ready to assist you.
                </p>
              </div>

              <div className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Office Address</h3>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-primary transition-colors"
                    >
                      Patel Chowk, Forbesganj,<br />Araria, Bihar – 854381, India
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Phone Numbers</h3>
                    <div className="flex flex-col gap-1">
                      <a href="tel:+917004103200" className="text-gray-600 hover:text-primary transition-colors">+91 70041 03200</a>
                      <a href="tel:+919122865961" className="text-gray-600 hover:text-primary transition-colors">+91 91228 65961</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Email Address</h3>
                    <a href="mailto:info@shiningcareeredu.in" className="text-gray-600 hover:text-primary transition-colors break-all">
                      info@shiningcareeredu.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Working Hours</h3>
                    <p className="text-gray-600">Monday – Saturday: 10:00 AM – 6:00 PM<br />Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-4">Follow Us on Social Media</h3>
                <div className="flex gap-4">
                  <a href="#" aria-label="Facebook" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-accent hover:text-primary transition-colors shadow-sm">
                    <SiFacebook className="w-5 h-5" />
                  </a>
                  <a href="#" aria-label="Instagram" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-accent hover:text-primary transition-colors shadow-sm">
                    <SiInstagram className="w-5 h-5" />
                  </a>
                  <a href="#" aria-label="LinkedIn" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-accent hover:text-primary transition-colors shadow-sm">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" aria-label="YouTube" className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-accent hover:text-primary transition-colors shadow-sm">
                    <SiYoutube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Full Name *</label>
                    <Input required placeholder="Your Full Name" className="bg-gray-50 border-gray-200 focus:bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Mobile Number *</label>
                    <Input required type="tel" placeholder="+91 XXXXX XXXXX" className="bg-gray-50 border-gray-200 focus:bg-white" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email Address *</label>
                  <Input required type="email" placeholder="your@email.com" className="bg-gray-50 border-gray-200 focus:bg-white" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Interested Course</label>
                  <Input placeholder="e.g. B.Tech, MBBS, MBA" className="bg-gray-50 border-gray-200 focus:bg-white" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Your Message *</label>
                  <Textarea required placeholder="How can we help you?" className="min-h-[120px] bg-gray-50 border-gray-200 focus:bg-white resize-none" />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg font-bold">
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-gray-200 relative">
        <iframe
          src={MAPS_EMBED}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0"
          title="Shining Career Office Location"
        ></iframe>
      </section>

    </MainLayout>
  );
}
