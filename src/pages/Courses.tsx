import { MainLayout } from "@/components/layout/MainLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Stethoscope, Laptop, Briefcase, BookOpen, Monitor, Calculator, Palette } from "lucide-react";

const categories = [
  {
    id: "engineering",
    icon: Laptop,
    title: "Engineering",
    description: "Build the future with top-tier technical education.",
    courses: ["B.Tech (Computer Science, Mechanical, Civil, etc.)", "M.Tech", "Polytechnic Diploma", "B.Arch"]
  },
  {
    id: "medical",
    icon: Stethoscope,
    title: "Medical & Healthcare",
    description: "Pursue a noble profession in healthcare and medicine.",
    courses: ["MBBS", "BDS", "B.Sc Nursing", "GNM & ANM", "B.Pharm & D.Pharm", "BPT & Paramedical"]
  },
  {
    id: "management",
    icon: Briefcase,
    title: "Management",
    description: "Develop leadership skills for the corporate world.",
    courses: ["BBA", "MBA", "PGDM", "BMS", "Hotel Management"]
  },
  {
    id: "computer",
    icon: Monitor,
    title: "Computer & IT",
    description: "Master the digital domain with advanced computing courses.",
    courses: ["BCA", "MCA", "B.Sc IT", "Data Science", "Artificial Intelligence"]
  },
  {
    id: "education",
    icon: BookOpen,
    title: "Education & Teaching",
    description: "Shape the next generation as an educator.",
    courses: ["B.Ed", "M.Ed", "D.El.Ed", "B.P.Ed"]
  },
  {
    id: "commerce",
    icon: Calculator,
    title: "Commerce",
    description: "Excel in finance, accounting, and business.",
    courses: ["B.Com", "B.Com (Hons)", "M.Com", "CA Foundation Prep"]
  },
  {
    id: "arts",
    icon: Palette,
    title: "Arts & Humanities",
    description: "Explore literature, social sciences, and creative fields.",
    courses: ["BA", "BA (Hons)", "MA", "Fine Arts", "Journalism & Mass Comm."]
  }
];

export default function Courses() {
  return (
    <MainLayout>
      <section className="bg-primary pt-20 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/gallery-4.png')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Explore Our Courses</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Discover a wide range of undergraduate and postgraduate programs across top universities in India. Let us help you find the perfect fit.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {categories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden flex flex-col h-full"
              >
                <div className="p-8 pb-6 bg-primary/5 flex items-center gap-4">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                    <category.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-serif text-gray-900">{category.title}</h3>
                  </div>
                </div>
                
                <div className="p-8 pt-6 flex-grow flex flex-col">
                  <p className="text-gray-600 mb-6 text-sm">
                    {category.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8 flex-grow">
                    {category.courses.map((course, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-3 text-gray-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"></div>
                        {course}
                      </li>
                    ))}
                  </ul>

                  <Link href="/registration">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white mt-auto">
                      Enquire Now
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto bg-primary text-white rounded-3xl p-10 md:p-14 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full -ml-24 -mb-24"></div>
            
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 relative z-10">Confused about which course to choose?</h2>
            <p className="text-primary-foreground/90 text-lg mb-8 relative z-10">
              Our expert counsellors offer personalized psychometric assessments and career mapping to help you identify your true calling.
            </p>
            <Link href="/registration">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-bold px-8 h-14 text-lg rounded-full shadow-lg relative z-10">
                Book Free Career Counselling
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </MainLayout>
  );
}