import { MainLayout } from "@/components/layout/MainLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, FileText, Landmark, Users } from "lucide-react";

export default function Scholarship() {
  return (
    <MainLayout>
      <section className="bg-primary pt-20 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/hero-scholarship.png')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">Scholarship Support</h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-3xl mx-auto">
            Financial constraints shouldn't hinder your dreams. We guide you to secure up to 100% scholarships based on merit and category.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-accent hover:shadow-md transition-all group"
            >
              <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <Landmark className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold font-serif text-gray-900 mb-3">Government Schemes</h3>
              <p className="text-gray-600">
                Complete assistance for UP Scholarship, Bihar Scholarship, Bihar Student Credit Card (BSCC), and Central Govt minority schemes.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-accent hover:shadow-md transition-all group"
            >
              <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <FileText className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold font-serif text-gray-900 mb-3">Merit-Based</h3>
              <p className="text-gray-600">
                Special fee waivers for students with high percentages in 10th/12th boards or excellent ranks in JEE, NEET, and CUET.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-accent hover:shadow-md transition-all group"
            >
              <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <Users className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold font-serif text-gray-900 mb-3">Special Categories</h3>
              <p className="text-gray-600">
                Additional grants for Girl Child, Defense Personnel Wards, Single Parents, and Economically Weaker Sections (EWS).
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center max-w-6xl mx-auto">
            <div className="lg:w-1/2">
              <img src="/images/hero-scholarship.png" alt="Scholarship Celebration" className="rounded-2xl shadow-xl w-full" />
            </div>
            
            <div className="lg:w-1/2">
              <SectionHeading title="How We Help With Scholarships" centered={false} />
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Applying for scholarships can be a complex process. Many students miss out simply because they don't know the deadlines or lack proper documentation. Our dedicated scholarship desk handles everything for you.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Identifying eligible scholarship schemes based on your profile",
                  "Assistance in preparing required documents (Income, Domicile, Caste certificates)",
                  "Step-by-step form filling support on government portals",
                  "Follow-up and tracking of scholarship status until disbursement",
                  "Negotiating direct college fee waivers based on academic merit"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-800 font-medium">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/registration">
                <Button className="bg-accent hover:bg-accent/90 text-primary font-bold px-8 h-12 rounded-full">
                  Check Your Scholarship Eligibility
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </MainLayout>
  );
}