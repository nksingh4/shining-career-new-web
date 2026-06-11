import { MainLayout } from "@/components/layout/MainLayout";
import { SectionHeading } from "@/components/common/SectionHeading";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

export default function Gallery() {
  const images = [
    { src: "/images/gallery-1.png", alt: "Campus Tour" },
    { src: "/images/gallery-2.png", alt: "Student Success" },
    { src: "/images/gallery-3.png", alt: "College Life" },
    { src: "/images/gallery-4.png", alt: "Library Studying" },
    { src: "/images/gallery-5.png", alt: "Graduation Ceremony" },
    { src: "/images/gallery-6.png", alt: "Workshop Lab" },
  ];

  return (
    <MainLayout>
      <section className="bg-primary pt-20 pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/gallery-5.png')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Photo Gallery</h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Glimpses of campus life, student success, and the world-class infrastructure of our partner institutions.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-white shadow-sm hover:shadow-xl transition-all cursor-pointer"
              >
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-serif font-bold text-lg">{image.alt}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl text-center">
          <SectionHeading title="Campus Video Tours" subtitle="Videos" />
          
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-black group border-4 border-gray-100">
            {/* Placeholder for YouTube iframe */}
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
              title="Campus Tour Video" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="absolute inset-0 z-10"
            ></iframe>
          </div>
          <p className="text-gray-500 mt-6 text-lg">Watch more campus tours and student reviews on our official YouTube channel.</p>
        </div>
      </section>
    </MainLayout>
  );
}