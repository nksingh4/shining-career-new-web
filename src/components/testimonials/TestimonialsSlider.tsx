import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote } from "lucide-react";

export const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    course: "B.Tech Computer Science",
    college: "Galgotias University",
    quote: "Shining Career made my engineering admission process so smooth. Unhone mujhe best options suggest kiye jo mere rank ke according the. Really thankful to N.K. Singh sir!",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Patel",
    course: "MBBS",
    college: "Subharti Medical College",
    quote: "Getting into a good medical college was a dream. The counsellors here are highly professional and guided me through the entire NEET counselling process.",
    rating: 5
  },
  {
    id: 3,
    name: "Amit Kumar",
    course: "MBA",
    college: "Amity University",
    quote: "Mujhe aisi consultancy ki talash thi jo genuine ho. Shining Career is completely trustworthy. They also helped me understand the scholarship options available.",
    rating: 5
  },
  {
    id: 4,
    name: "Sneha Reddy",
    course: "B.Sc Nursing",
    college: "Sharda University",
    quote: "Excellent service! They don't just secure your admission but ensure you are placed in a college that matches your career goals and budget perfectly.",
    rating: 5
  }
];

export function TestimonialsSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", breakpoints: { '(min-width: 768px)': { slidesToScroll: 2 }, '(min-width: 1024px)': { slidesToScroll: 3 } } },
    [Autoplay({ delay: 5000, stopOnMouseEnter: true })]
  );
  
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden py-4" ref={emblaRef}>
        <div className="flex -ml-4">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col relative group hover:shadow-md transition-shadow">
                <Quote className="w-12 h-12 text-primary/10 absolute top-6 right-6" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-gray-700 italic flex-grow mb-8 relative z-10 leading-relaxed text-lg">
                  "{testimonial.quote}"
                </p>
                
                <div className="mt-auto border-t border-gray-100 pt-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary font-serif text-xl shrink-0">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 font-serif">{testimonial.name}</h4>
                    <p className="text-sm text-primary font-medium">{testimonial.course}</p>
                    <p className="text-xs text-gray-500 mt-1">{testimonial.college}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-center gap-2 mt-8">
        {[...Array(Math.max(1, emblaApi ? emblaApi.scrollSnapList().length : 0))].map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              selectedIndex === index ? "bg-primary" : "bg-gray-300"
            }`}
            onClick={() => emblaApi && emblaApi.scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}