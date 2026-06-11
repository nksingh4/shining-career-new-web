import { MainLayout } from "@/components/layout/MainLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { motion } from "framer-motion";
import { Target, Eye, ShieldCheck, Award } from "lucide-react";

export default function About() {
  return (
    <MainLayout>
      <section className="bg-primary py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/gallery-1.png')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">About Shining Career</h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            We are India's premier educational consultancy, dedicated to bridging the gap between aspiring students and world-class educational institutions.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-5/12 relative"
            >
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl transform rotate-3"></div>
              <img src="/images/founder.png" alt="N.K. Singh - Founder" className="relative rounded-2xl shadow-xl w-full object-cover" />
              <div className="absolute -bottom-6 -right-6 bg-accent text-primary px-8 py-4 rounded-xl shadow-lg font-bold text-lg font-serif">
                Founder & Director
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-7/12"
            >
              <SectionHeading title="Message from the Founder" subtitle="Leadership" centered={false} />
              
              <div className="prose prose-lg text-gray-600">
                <p className="text-xl font-medium text-gray-800 italic border-l-4 border-accent pl-6 mb-8">
                  "Education is not just about securing a degree; it's about shaping a future. At Shining Career, we take the responsibility of your child's career as our own."
                </p>
                <p>
                  Dear Students and Parents,
                </p>
                <p>
                  Welcome to Shining Career. When I started this organization over a decade ago, I noticed a significant gap in the education sector. Thousands of brilliant students were missing out on opportunities in top colleges simply due to lack of proper guidance and awareness about the admission processes.
                </p>
                <p>
                  Our mission has always been simple: absolute transparency and genuine guidance. We don't just act as agents; we act as mentors. Whether it's choosing the right engineering branch, navigating the complex medical counselling, or finding the best management institute within your budget — we stand by you at every step.
                </p>
                <p>
                  We have built a network of 100+ prestigious institutions across India to ensure our students get nothing but the best. Your trust is our greatest asset.
                </p>
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <h4 className="font-serif font-bold text-2xl text-primary">N.K. Singh</h4>
                  <p className="text-gray-500">Founder, Shining Career Consultancy</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              <Target className="w-12 h-12 text-primary mb-6 relative z-10" />
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4 relative z-10">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed relative z-10">
                To provide honest, reliable, and expert educational counselling to students, helping them secure admissions in reputed institutions that align with their career aspirations and financial capabilities.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-primary p-10 rounded-3xl shadow-lg relative overflow-hidden group text-white"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              <Eye className="w-12 h-12 text-accent mb-6 relative z-10" />
              <h3 className="text-2xl font-serif font-bold mb-4 relative z-10">Our Vision</h3>
              <p className="text-white/80 leading-relaxed relative z-10">
                To be India's most trusted and student-centric educational consultancy, recognized globally for ethical practices, excellence in career guidance, and student success.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Our Core Values" subtitle="What Drives Us" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6 text-primary">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold font-serif mb-3">Integrity</h4>
              <p className="text-gray-600">We maintain 100% transparency in our admission processes. No hidden facts, no false promises.</p>
            </div>
            
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6 text-primary">
                <Target className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold font-serif mb-3">Student-Centric</h4>
              <p className="text-gray-600">Every piece of advice is tailored to the student's unique profile, aptitude, and long-term goals.</p>
            </div>

            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6 text-primary">
                <Award className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold font-serif mb-3">Excellence</h4>
              <p className="text-gray-600">We partner only with accredited, highly-ranked institutions to ensure quality education.</p>
            </div>
          </div>
        </div>
      </section>

    </MainLayout>
  );
}