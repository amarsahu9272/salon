import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Scissors, Droplets, Palette, Crown, PartyPopper, Sparkles, Leaf, Hand, Flower, Eye, Gift } from "lucide-react";

const services = [
  { icon: Scissors, name: "Hair Styling", desc: "Expert cuts, blowouts, and styling for every occasion." },
  { icon: Droplets, name: "Hair Spa", desc: "Deep conditioning and nourishing treatments for lustrous hair." },
  { icon: Palette, name: "Hair Coloring", desc: "Vibrant color, highlights, and balayage by trained artists." },
  { icon: Crown, name: "Bridal Makeup", desc: "Flawless bridal looks to make your special day unforgettable." },
  { icon: PartyPopper, name: "Party Makeup", desc: "Glamorous makeup looks for every celebration and event." },
  { icon: Sparkles, name: "Facial & Cleanup", desc: "Rejuvenating facials to cleanse, hydrate, and glow your skin." },
  { icon: Leaf, name: "Skin Treatment", desc: "Advanced treatments for healthier, radiant-looking skin." },
  { icon: Hand, name: "Manicure & Pedicure", desc: "Luxurious nail care to keep your hands and feet beautiful." },
  { icon: Flower, name: "Waxing", desc: "Smooth, long-lasting hair removal with gentle wax formulas." },
  { icon: Eye, name: "Threading", desc: "Precise threading for perfectly shaped brows and upper lip." },
  { icon: Gift, name: "Beauty Packages", desc: "Curated combo packages for a complete beauty transformation." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 px-4" style={{ background: "linear-gradient(180deg, #fdf6f0 0%, #fff5f8 100%)" }}>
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
            style={{ color: "#c7956c", fontFamily: "'Poppins', sans-serif" }}
          >
            What We Offer
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mt-2"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}
          >
            Our Premium Services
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
          {services.map(({ icon: Icon, name, desc }) => (
            <motion.div
              key={name}
              variants={cardVariants}
              className="group relative p-6 rounded-2xl bg-white cursor-default"
              style={{ boxShadow: "0 2px 20px rgba(199,149,108,0.08)", border: "1px solid rgba(249,200,212,0.4)" }}
              whileHover={{
                y: -6,
                boxShadow: "0 12px 40px rgba(199,149,108,0.2)",
                borderColor: "rgba(199,149,108,0.6)",
              }}
              transition={{ duration: 0.25 }}
              data-testid={`card-service-${name.toLowerCase().replace(/ /g, "-")}`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300"
                style={{ background: "rgba(249,200,212,0.3)" }}
              >
                <Icon
                  size={22}
                  className="transition-colors duration-300 group-hover:text-white"
                  style={{ color: "#c7956c" }}
                />
              </div>

              {/* Hover icon background */}
              <motion.div
                className="absolute top-6 left-6 w-12 h-12 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, #c7956c, #e8b4b8)", zIndex: -1 }}
              />

              <h3
                className="text-lg font-semibold mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}
              >
                {name}
              </h3>
              <p
                className="text-sm text-foreground/65 leading-relaxed"
                style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}
              >
                {desc}
              </p>

              {/* Rose gold bottom line on hover */}
              <motion.div
                className="absolute bottom-0 left-0 h-[3px] rounded-b-2xl"
                style={{ background: "linear-gradient(90deg, #c7956c, #e8b4b8)" }}
                initial={{ width: "0%" }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
