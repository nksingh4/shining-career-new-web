import { MainLayout } from "@/components/layout/MainLayout";
import { HeroSlider } from "@/components/home/HeroSlider";
import { StatsCounter } from "@/components/home/StatsCounter";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TestimonialsSlider } from "@/components/testimonials/TestimonialsSlider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, GraduationCap, Building2, BadgePercent, Users, ArrowRight, PlayCircle } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Registration Successful",
        description: "Our counsellor will contact you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  const services = [
    { icon: GraduationCap, title: "Career Counselling", desc: "Expert guidance to choose the right career path based on aptitude and interests." },
    { icon: Building2, title: "Admission Guidance", desc: "End-to-end support for admission in top-tier colleges and universities across India." },
    { icon: BadgePercent, title: "Scholarship Support", desc: "Assistance in applying for government and private scholarships." },
    { icon: Users, title: "Education Loan", desc: "Tie-ups with leading banks for hassle-free education loan processing." }
  ];

  return (
    <MainLayout>
      <HeroSlider />
      <StatsCounter />

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/20 rounded-3xl transform -rotate-3"></div>
                <img src="/images/hero-counsellor.png" alt="Expert Counsellor" className="relative rounded-2xl shadow-xl w-full object-cover h-[500px]" />
                <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center font-bold text-2xl">
                      10+
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 leading-tight">Years of<br />Excellence</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <SectionHeading title="Why Shining Career is the Right Choice for You?" subtitle="About Us" centered={false} />
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We understand that choosing the right college is one of the most critical decisions in a student's life. Our expert team ensures you get admitted to the best institutions that match your profile.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Direct Admission Guidance in Top Colleges",
                  "100% Transparent & Ethical Process",
                  "Expert Counsellors with Decades of Experience",
                  "Post-Admission Support & Mentorship"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-800 font-medium">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <Link href="/about">
                <Button className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-full font-bold">
                  Know More About Us <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Our Premium Services" subtitle="What We Offer" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 hover:bg-primary hover:text-white transition-all duration-300 group border border-gray-100 hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-serif mb-4 group-hover:text-white text-gray-900">{service.title}</h3>
                <p className="text-gray-600 group-hover:text-white/80 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Registration & Video Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/gallery-3.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            {/* Video Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="text-white mb-8">
                <SectionHeading title="Watch Our Success Stories" subtitle="Discover" centered={false} light={true} />
                <p className="text-white/80 text-lg">Hear directly from our students how Shining Career transformed their educational journey and helped them secure admissions in their dream colleges.</p>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-black group cursor-pointer border-4 border-white/10">
                <img src="/images/gallery-5.png" alt="Video Thumbnail" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-primary transform group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-10 h-10 ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold font-serif text-gray-900">Get Free Expert Counselling</h3>
                <p className="text-gray-500 mt-2">Fill details below and we will contact you</p>
              </div>

              <form onSubmit={handleQuickSubmit} className="space-y-5">
                <div>
                  <Input required placeholder="Your Full Name" className="h-12 bg-gray-50 border-gray-200" />
                </div>
                <div>
                  <Input required type="tel" placeholder="Mobile Number" className="h-12 bg-gray-50 border-gray-200" />
                </div>
                <div>
                  <Input required type="email" placeholder="Email Address" className="h-12 bg-gray-50 border-gray-200" />
                </div>
                <div>
                  <Input placeholder="Interested Course (e.g. B.Tech, MBBS)" className="h-12 bg-gray-50 border-gray-200" />
                </div>
                <Button type="submit" disabled={isSubmitting} className="w-full h-14 bg-accent hover:bg-accent/90 text-primary font-bold text-lg rounded-xl shadow-lg mt-4">
                  {isSubmitting ? "Submitting..." : "Apply Now"}
                </Button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="What Our Students Say" subtitle="Testimonials" />
          <TestimonialsSlider />
        </div>
      </section>

    </MainLayout>
  );
}