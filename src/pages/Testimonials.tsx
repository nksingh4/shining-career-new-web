import { MainLayout } from "@/components/layout/MainLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TestimonialsSlider, testimonials } from "@/components/testimonials/TestimonialsSlider";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <MainLayout>
      <section className="bg-primary pt-20 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/gallery-2.png')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Student Success Stories</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Read what our students and parents have to say about their experience with Shining Career.
          </p>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Recent Reviews" />
          <TestimonialsSlider />
        </div>
      </section>

      {/* Grid of more testimonials */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Duplicating the testimonials array just to fill out the grid for the demo */}
            {[...testimonials, ...testimonials].map((testimonial, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative">
                <Quote className="w-8 h-8 text-primary/10 absolute top-8 right-8" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-gray-700 italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary font-serif shrink-0">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 font-serif text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-primary font-medium">{testimonial.course}</p>
                    <p className="text-xs text-gray-500">{testimonial.college}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}