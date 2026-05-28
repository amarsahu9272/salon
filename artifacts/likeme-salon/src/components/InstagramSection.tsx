import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SiInstagram } from "react-icons/si";
import insta1 from "@/assets/insta-1.png";
import insta2 from "@/assets/insta-2.png";

// Instagram placeholder tiles using gradient swatches
const gradientTiles = [
  "linear-gradient(135deg, #f9c8d4, #c7956c)",
  "linear-gradient(135deg, #e8b4b8, #f9c8d4)",
  "linear-gradient(135deg, #c7956c, #e8d0b0)",
  "linear-gradient(135deg, #f7e0d0, #e8b4b8)",
];

export default function InstagramSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="instagram" className="py-24 px-4" style={{ background: "#fdf6f0" }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4" style={{ background: "linear-gradient(135deg, #c7956c, #e8b4b8)" }}>
            <SiInstagram size={26} className="text-white" />
          </div>
          <span className="block text-xs tracking-[0.3em] uppercase font-medium mb-2" style={{ color: "#c7956c", fontFamily: "'Poppins', sans-serif" }}>
            Follow Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}>
            Follow Us on Instagram
          </h2>
          <p className="mt-3 text-foreground/65 text-sm" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}>
            Stay updated with our latest looks, offers, and transformations.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10"
        >
          {[insta1, insta2, ...gradientTiles].slice(0, 6).map((src, i) => (
            <motion.div
              key={i}
              className="group relative overflow-hidden rounded-xl"
              style={{ aspectRatio: "1/1" }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.25 }}
            >
              {typeof src === "string" && src.startsWith("linear-gradient") ? (
                <div className="w-full h-full" style={{ background: src }} />
              ) : (
                <img src={src as string} alt={`Instagram post ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              )}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ background: "rgba(199,149,108,0.5)" }}
              >
                <SiInstagram size={28} className="text-white" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center"
        >
          <p className="text-lg font-semibold mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}>
            @likeme_beauty_salon
          </p>
          <p className="text-xs text-foreground/50 mb-5" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Update this handle when your Instagram profile is ready
          </p>
          <motion.a
            data-testid="link-instagram"
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-medium text-sm"
            style={{ background: "linear-gradient(135deg, #c7956c, #e8b4b8)", fontFamily: "'Poppins', sans-serif" }}
          >
            <SiInstagram size={16} />
            Follow on Instagram
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
