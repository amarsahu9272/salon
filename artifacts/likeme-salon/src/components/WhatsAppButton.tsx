import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";

export default function WhatsAppButton() {
  return (
    <motion.a
      data-testid="link-whatsapp"
      href="https://wa.me/919893918862"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white"
      style={{ background: "#25D366" }}
      aria-label="Chat on WhatsApp"
    >
      <SiWhatsapp size={28} />
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ border: "2px solid #25D366" }}
        animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.a>
  );
}
