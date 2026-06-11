import { MainLayout } from "@/components/layout/MainLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, GraduationCap } from "lucide-react";

export default function Colleges() {
  const regions = [
    { name: "Delhi NCR", count: "40+" },
    { name: "Uttar Pradesh", count: "35+" },
    { name: "Uttarakhand", count: "20+" },
    { name: "Haryana", count: "15+" },
    { name: "Punjab", count: "10+" }
  ];

  const collegeCategories = [
    {
      title: "Top Engineering Colleges",
      colleges: [
        "Galgotias University, Greater Noida",
        "Amity University, Noida",
        "Sharda University, Greater Noida",
        "GL Bajaj Institute of Technology, Greater Noida",
        "ABES Engineering College, Ghaziabad",
        "KIET Group of Institutions, Ghaziabad",
        "SRM University, Delhi NCR",
        "Shiv Nadar University, Greater Noida"
      ]
    },
    {
      title: "Top Medical & Nursing Colleges",
      colleges: [
        "Subharti Medical College, Meerut",
        "Santosh Medical College, Meerut",
        "School of Nursing Science & Research, Sharda University",
        "Nightingale Institute of Nursing, Noida",
        "Kailash Institute of Nursing, Greater Noida",
        "Saraswathi Institute of Medical Sciences, Hapur"
      ]
    },
    {
      title: "Top Management Institutes",
      colleges: [
        "Jaipuria Institute of Management, Noida",
        "BIMTECH, Noida",
        "IMS Ghaziabad",
        "Amity Business School, Noida",
        "Lloyd Business School, Greater Noida",
        "Accurate Institute of Management, Greater Noida"
      ]
    },
    {
      title: "Top Pharmacy Colleges",
      colleges: [
        "Delhi Institute of Pharmaceutical Sciences",
        "Lloyd Institute of Management & Technology",
        "Kalka Institute of Research and Advanced Studies",
        "Ram-Eesh Institute of Vocational and Technical Education",
        "ITS College of Pharmacy, Ghaziabad"
      ]
    }
  ];

  return (
    <MainLayout>
      <section className="bg-primary pt-20 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/hero-campus.png')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent font-bold tracking-wider uppercase text-sm mb-6 border border-accent/30">
            Network of 100+ Institutions
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">Our Partner Colleges</h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-3xl mx-auto">
            We have official tie-ups with the most prestigious universities and colleges across India to ensure guaranteed admission assistance.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {regions.map((region, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-gray-50 px-6 py-3 rounded-full border border-gray-200">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="font-bold text-gray-900">{region.name}</span>
                <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full ml-1">{region.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {collegeCategories.map((category, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
              >
                <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-serif text-gray-900">{category.title}</h3>
                </div>
                
                <ul className="space-y-4">
                  {category.colleges.map((college, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0"></div>
                      <span className="text-gray-700 font-medium text-lg leading-snug">{college}</span>
                    </li>
                  ))}
                </ul>
                
                {category.colleges.length >= 5 && (
                  <div className="mt-6 pt-4 border-t border-gray-50 text-center">
                    <p className="text-sm text-gray-500 italic">+ many more top institutions...</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Want admission in your dream college?</h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to check seat availability, fee structures, and scholarship options for your preferred institution.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/registration">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-bold px-8 h-14 rounded-full shadow-lg">
                Apply for Admission
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8 h-14 rounded-full">
                Contact Counsellor
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </MainLayout>
  );
}