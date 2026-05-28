import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Package, ShieldCheck, BadgeDollarSign, Heart, Star } from "lucide-react";

const features = [
  { icon: Users, title: "Professional Staff", desc: "Trained and certified beauticians with years of expertise." },
  { icon: Package, title: "Premium Products", desc: "We use only trusted, high-quality beauty brands." },
  { icon: ShieldCheck, title: "Hygienic Environment", desc: "Sterilized tools and sanitized spaces every single visit." },
  { icon: BadgeDollarSign, title: "Affordable Pricing", desc: "Luxury salon services at prices that respect your budget." },
  { icon: Heart, title: "Customer Satisfaction", desc: "Your happiness and comfort are always our top priority." },
  { icon: Star, title: "5-Star Rated", desc: "46 glowing five-star reviews from our delighted clients." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why-us"
      className="py-24 px-4"
      style={{ background: "linear-gradient(160deg, #3a2a2a 0%, #5c3d3d 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs tracking-[0.3em] uppercase font-medium"
            style={{ color: "#f9c8d4", fontFamily: "'Poppins', sans-serif" }}
          >
            Our Commitment
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-2 text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Why Choose LikeMe
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16" style={{ background: "#c7956c" }} />
            <span style={{ color: "#c7956c" }}>✦</span>
            <div className="h-px w-16" style={{ background: "#c7956c" }} />
          </div>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="group p-7 rounded-2xl relative overflow-hidden cursor-default"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(249,200,212,0.2)",
                backdropFilter: "blur(10px)",
              }}
              whileHover={{ scale: 1.03, borderColor: "rgba(199,149,108,0.6)" }}
              transition={{ duration: 0.25 }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "rgba(199,149,108,0.2)" }}
              >
                <Icon size={26} style={{ color: "#c7956c" }} />
              </div>
              <h3
                className="text-xl font-semibold text-white mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300, color: "rgba(255,255,255,0.65)" }}
              >
                {desc}
              </p>
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                style={{ background: "radial-gradient(circle at 30% 30%, rgba(199,149,108,0.12) 0%, transparent 70%)" }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
