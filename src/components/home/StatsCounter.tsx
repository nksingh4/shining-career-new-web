import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItemProps {
  endValue: number;
  label: string;
  suffix?: string;
  duration?: number;
}

function StatItem({ endValue, label, suffix = "", duration = 2 }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / (duration * 1000), 1);
        
        // Easing function: easeOutQuart
        const easeOut = 1 - Math.pow(1 - percentage, 4);
        
        setCount(Math.floor(endValue * easeOut));

        if (progress < duration * 1000) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(endValue);
        }
      };

      animationFrame = requestAnimationFrame(animate);

      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, endValue, duration]);

  return (
    <div ref={ref} className="text-center p-6 bg-white rounded-2xl shadow-xl shadow-primary/5 border border-primary/5">
      <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2 flex items-center justify-center">
        {count}{suffix}
      </div>
      <div className="text-gray-600 font-medium uppercase tracking-wide text-sm">{label}</div>
    </div>
  );
}

export function StatsCounter() {
  const stats = [
    { endValue: 5000, suffix: "+", label: "Students Guided" },
    { endValue: 100, suffix: "+", label: "Partner Colleges" },
    { endValue: 95, suffix: "%", label: "Admission Success Rate" },
    { endValue: 10, suffix: "+", label: "Years Experience" },
  ];

  return (
    <section className="py-20 relative z-10 -mt-20 bg-transparent px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StatItem 
                endValue={stat.endValue} 
                label={stat.label} 
                suffix={stat.suffix} 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}