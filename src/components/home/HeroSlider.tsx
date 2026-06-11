import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/images/hero-campus.png",
    title: "Turn Your Dream College Into Reality",
    subtitle: "Acche college mein admission ka sapna hai, lekin samajh nahi aa raha kahaan se shuru karein?",
  },
  {
    id: 2,
    image: "/images/hero-counsellor.png",
    title: "Expert Counselling & Admission Guidance",
    subtitle: "Navigate the complex admission process with our experienced career advisors.",
  },
  {
    id: 3,
    image: "/images/hero-scholarship.png",
    title: "Scholarship & EMI Support Available",
    subtitle: "Financial constraints shouldn't stop your education. Explore our funding assistance programs.",
  },
];

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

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
    <div className="relative overflow-hidden w-full h-[85vh] min-h-[600px] max-h-[900px] bg-primary group" ref={emblaRef}>
      <div className="flex w-full h-full">
        {slides.map((slide, index) => (
          <div key={slide.id} className="relative flex-[0_0_100%] min-w-0 w-full h-full">
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear"
              style={{ 
                backgroundImage: `url(${slide.image})`,
                transform: selectedIndex === index ? 'scale(1.05)' : 'scale(1)'
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
              <div className="absolute inset-0 bg-black/20"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full container mx-auto px-4 md:px-6 flex flex-col justify-center">
              <div className="max-w-3xl animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-300">
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent font-bold tracking-wider uppercase text-sm mb-6 border border-accent/30 backdrop-blur-sm">
                  Shining Career Consultancy
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6 drop-shadow-md">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-10 max-w-2xl font-medium drop-shadow-sm border-l-4 border-accent pl-4">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/registration">
                    <Button size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold px-8 h-14 text-base w-full sm:w-auto shadow-[0_0_20px_rgba(251,191,36,0.3)]">
                      Get Free Counselling
                    </Button>
                  </Link>
                  <Link href="/courses">
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8 h-14 text-base w-full sm:w-auto backdrop-blur-sm">
                      Explore Courses
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Button 
          variant="outline" 
          size="icon" 
          className="w-12 h-12 rounded-full bg-black/30 border-white/20 text-white hover:bg-white hover:text-primary pointer-events-auto backdrop-blur-md"
          onClick={scrollPrev}
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <Button 
          variant="outline" 
          size="icon" 
          className="w-12 h-12 rounded-full bg-black/30 border-white/20 text-white hover:bg-white hover:text-primary pointer-events-auto backdrop-blur-md"
          onClick={scrollNext}
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`transition-all duration-300 rounded-full ${
              selectedIndex === index ? "w-10 h-2 bg-accent" : "w-2 h-2 bg-white/50 hover:bg-white/80"
            }`}
            onClick={() => emblaApi && emblaApi.scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}