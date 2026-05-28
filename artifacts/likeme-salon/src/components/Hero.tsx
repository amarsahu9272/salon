import { motion } from "framer-motion";
import { Phone, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.png";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(58,42,42,0.65) 0%, rgba(199,149,108,0.4) 50%, rgba(58,42,42,0.55) 100%)",
        }}
      />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{
            background: "rgba(249,200,212,0.7)",
            left: `${10 + i * 11}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 2.5 + i * 0.4,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Glow orb */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(249,200,212,0.18) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <Sparkles size={16} className="text-[#f9c8d4]" />
          <span
            className="text-sm tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Poppins', sans-serif", color: "#f9c8d4" }}
          >
            Premium Beauty Salon · Indore
          </span>
          <Sparkles size={16} className="text-[#f9c8d4]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Enhance Your Beauty
          <br />
          <span
            className="italic"
            style={{ color: "#f9c8d4" }}
          >
            with Confidence
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-white/85"
          style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}
        >
          Premium beauty care, personalized salon services, and a luxurious
          experience tailored just for you. Discover your most radiant self.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            data-testid="button-book-appointment"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo("contact")}
            className="flex items-center gap-2 px-8 py-4 rounded-full text-white font-medium text-base shadow-lg"
            style={{
              background: "linear-gradient(135deg, #c7956c, #e8a882)",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            <Calendar size={18} />
            Book Appointment
          </motion.button>

          <motion.a
            data-testid="link-call-now"
            href="tel:09893918862"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-4 rounded-full font-medium text-base border-2 border-white/70 text-white hover:bg-white/15 transition-colors"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <Phone size={18} />
            Call Now: 09893918862
          </motion.a>
        </motion.div>

        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 inline-flex items-center gap-3 px-5 py-2.5 rounded-full"
          style={{
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.25)",
          }}
        >
          <div className="flex text-yellow-400 text-sm">{"★".repeat(5)}</div>
          <span className="text-sm text-white/90" style={{ fontFamily: "'Poppins', sans-serif" }}>
            46 Five-Star Reviews
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-white"
            animate={{ opacity: [1, 0, 1], y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
