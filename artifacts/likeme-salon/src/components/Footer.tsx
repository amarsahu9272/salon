import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

const quickLinks = ["Home", "About", "Services", "Why Us", "Testimonials", "Gallery", "Contact"];
const serviceLinks = ["Hair Styling", "Bridal Makeup", "Facial & Cleanup", "Hair Coloring", "Manicure & Pedicure", "Skin Treatment"];

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase().replace(/ /g, "-"))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "linear-gradient(160deg, #2d1f1f 0%, #3a2a2a 100%)" }}>
      {/* Gradient top border */}
      <div className="h-[3px]" style={{ background: "linear-gradient(90deg, #c7956c, #e8b4b8, #c7956c)" }} />

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h2
                className="text-3xl font-bold text-white"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                LikeMe
              </h2>
              <p className="text-xs tracking-[0.3em] uppercase" style={{ color: "#c7956c", fontFamily: "'Poppins', sans-serif" }}>
                Beauty Salon
              </p>
            </div>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}
            >
              Where beauty meets confidence. Premium salon services tailored for every woman in Indore.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              <motion.a
                href="#"
                data-testid="link-footer-instagram"
                whileHover={{ scale: 1.15 }}
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(199,149,108,0.2)", color: "#c7956c" }}
                aria-label="Instagram"
              >
                <SiInstagram size={16} />
              </motion.a>
              <motion.a
                href="https://wa.me/919893918862"
                data-testid="link-footer-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15 }}
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(37,211,102,0.2)", color: "#25D366" }}
                aria-label="WhatsApp"
              >
                <SiWhatsapp size={16} />
              </motion.a>
              <motion.a
                href="tel:09893918862"
                data-testid="link-footer-phone"
                whileHover={{ scale: 1.15 }}
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(199,149,108,0.2)", color: "#c7956c" }}
                aria-label="Phone"
              >
                <Phone size={16} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-sm font-semibold text-white mb-5 tracking-wider uppercase"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-sm transition-colors hover:text-primary text-left"
                    style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-sm font-semibold text-white mb-5 tracking-wider uppercase"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo("services")}
                    className="text-sm transition-colors hover:text-primary text-left"
                    style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-sm font-semibold text-white mb-5 tracking-wider uppercase"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Contact Us
            </h3>
            <div className="space-y-4">
              <a
                href="tel:09893918862"
                className="flex items-center gap-3 group"
              >
                <Phone size={16} style={{ color: "#c7956c", flexShrink: 0 }} />
                <span
                  className="text-sm group-hover:text-primary transition-colors"
                  style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}
                >
                  09893918862
                </span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} style={{ color: "#c7956c", flexShrink: 0, marginTop: 2 }} />
                <span
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.55)", fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}
                >
                  136, near Aurbindo Hospital,<br />
                  Divya Vihar Colony, Jakhya,<br />
                  Indore, MP 453555
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.35)", fontFamily: "'Poppins', sans-serif" }}
        >
          <p>© 2025 LikeMe Beauty Salon. All rights reserved.</p>
          <p>Designed with love for beautiful results.</p>
        </div>
      </div>
    </footer>
  );
}
