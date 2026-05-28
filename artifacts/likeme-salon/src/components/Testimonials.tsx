import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    name: "Priya Sharma",
    date: "March 2025",
    review: "Absolutely loved my experience at LikeMe! The bridal makeup they did for my sister's wedding was stunning. Every guest was asking who did the makeup. Highly recommend!",
    service: "Bridal Makeup",
  },
  {
    name: "Neha Patel",
    date: "April 2025",
    review: "The hair spa treatment was incredible. My hair feels so soft and healthy now. The staff is so warm and professional. This is my go-to salon in Indore!",
    service: "Hair Spa",
  },
  {
    name: "Divya Joshi",
    date: "February 2025",
    review: "I came in for a facial and left feeling like a completely new person. The environment is so clean and calm. Will definitely be back every month!",
    service: "Facial & Cleanup",
  },
  {
    name: "Ananya Verma",
    date: "May 2025",
    review: "Best hair color I have ever gotten! The colorist understood exactly what I wanted and delivered perfectly. The rose gold balayage looks exactly like my reference photo!",
    service: "Hair Coloring",
  },
  {
    name: "Ritu Malhotra",
    date: "January 2025",
    review: "I tried the manicure and pedicure combo and it was a royal experience. The nail art is so creative and the products they use are top quality.",
    service: "Manicure & Pedicure",
  },
  {
    name: "Kavya Singh",
    date: "April 2025",
    review: "Got party makeup done for my birthday celebration and I looked like a dream! The makeup lasted all night and so many compliments. Thank you LikeMe!",
    service: "Party Makeup",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 }, [
    Autoplay({ delay: 3500, stopOnInteraction: false }),
  ]);

  return (
    <section id="testimonials" className="py-24 px-4" style={{ background: "#fdf6f0" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: "#c7956c", fontFamily: "'Poppins', sans-serif" }}>
            Client Love
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}>
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16" style={{ background: "#c7956c" }} />
            <span style={{ color: "#c7956c" }}>✦</span>
            <div className="h-px w-16" style={{ background: "#c7956c" }} />
          </div>
        </motion.div>

        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex justify-center mb-12"
        >
          <div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
            style={{ background: "linear-gradient(135deg, #c7956c, #e8a882)" }}
          >
            <span className="text-yellow-200 text-lg">{"★".repeat(5)}</span>
            <span className="text-white font-semibold text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
              46 Reviews — All 5 Stars
            </span>
          </div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="overflow-hidden"
          ref={emblaRef}
        >
          <div className="flex gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex-none w-full sm:w-[48%] lg:w-[32%] p-7 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.85)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(249,200,212,0.5)",
                  boxShadow: "0 4px 24px rgba(199,149,108,0.1)",
                }}
                data-testid={`card-testimonial-${i}`}
              >
                <div className="text-yellow-400 text-base mb-4">{"★".repeat(5)}</div>
                <p
                  className="text-sm leading-relaxed mb-5 italic"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: "#5a4040", fontSize: "1rem" }}
                >
                  "{t.review}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm" style={{ fontFamily: "'Poppins', sans-serif", color: "#3a2a2a" }}>{t.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#c7956c", fontFamily: "'Poppins', sans-serif" }}>{t.service}</p>
                  </div>
                  <span className="text-xs" style={{ color: "#a08070", fontFamily: "'Poppins', sans-serif" }}>{t.date}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
