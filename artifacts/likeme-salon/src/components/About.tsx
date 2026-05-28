import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Heart, Shield, Star } from "lucide-react";
import aboutImg from "@/assets/about-beautician.png";

const stats = [
  { icon: Heart, label: "Happy Clients", value: 46, suffix: "+" },
  { icon: Star, label: "Star Rating", value: 5, suffix: "★" },
  { icon: Award, label: "Services", value: 11, suffix: "+" },
  { icon: Shield, label: "Satisfaction", value: 100, suffix: "%" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(to / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, to);
      setCount(start);
      if (start >= to) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);

  return (
    <span ref={ref} className="text-3xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#c7956c" }}>
      {count}{suffix}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-4" style={{ background: "#fdf6f0" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Image */}
          <motion.div variants={itemVariants} className="relative">
            <div
              className="absolute -top-4 -left-4 w-full h-full rounded-2xl"
              style={{ background: "linear-gradient(135deg, #f9c8d4, #c7956c)", opacity: 0.25 }}
            />
            <img
              src={aboutImg}
              alt="Professional beautician at LikeMe Beauty Salon"
              className="relative z-10 w-full h-[480px] object-cover rounded-2xl shadow-xl"
            />
            <motion.div
              className="absolute -bottom-6 -right-6 z-20 px-5 py-4 rounded-xl shadow-lg text-center"
              style={{ background: "linear-gradient(135deg, #c7956c, #e8a882)" }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="text-white text-2xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>5★</div>
              <div className="text-white/90 text-xs" style={{ fontFamily: "'Poppins', sans-serif" }}>All Reviews</div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <div>
            <motion.span
              variants={itemVariants}
              className="text-xs tracking-[0.3em] uppercase font-medium"
              style={{ color: "#c7956c", fontFamily: "'Poppins', sans-serif" }}
            >
              About Us
            </motion.span>
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mt-2 mb-6 leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}
            >
              Welcome to LikeMe
              <br />
              <span className="italic" style={{ color: "#c7956c" }}>Beauty Salon</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-base leading-relaxed mb-4 text-foreground/75" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}>
              At LikeMe Beauty Salon, we believe every woman deserves to feel beautiful, confident, and pampered. Our team of skilled professionals is dedicated to delivering premium beauty services tailored to your unique needs.
            </motion.p>
            <motion.p variants={itemVariants} className="text-base leading-relaxed mb-8 text-foreground/75" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}>
              We maintain the highest standards of hygiene, use only premium beauty products, and create a warm, welcoming environment where you can relax and rejuvenate. Located in the heart of Indore, we are your trusted partner in beauty.
            </motion.p>

            {/* Features */}
            <motion.div variants={containerVariants} className="grid grid-cols-2 gap-3 mb-10">
              {["Skilled Professionals", "Premium Products", "Hygienic Environment", "Personalized Care"].map((feat) => (
                <motion.div
                  key={feat}
                  variants={itemVariants}
                  className="flex items-center gap-2"
                >
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs text-white flex-shrink-0" style={{ background: "#c7956c" }}>✓</span>
                  <span className="text-sm text-foreground/80" style={{ fontFamily: "'Poppins', sans-serif" }}>{feat}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div variants={containerVariants} className="grid grid-cols-4 gap-4">
              {stats.map(({ icon: Icon, label, value, suffix }) => (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  className="text-center p-3 rounded-xl"
                  style={{ background: "rgba(199,149,108,0.1)" }}
                >
                  <Icon size={18} className="mx-auto mb-1" style={{ color: "#c7956c" }} />
                  <CountUp to={value} suffix={suffix} />
                  <p className="text-xs mt-1 text-foreground/60" style={{ fontFamily: "'Poppins', sans-serif" }}>{label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
