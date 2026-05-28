import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Do you offer bridal makeup packages?",
    a: "Yes! We offer complete bridal makeup packages that include pre-bridal treatments, wedding day makeup, and optional hair styling. Our bridal looks are customized to match your personal style and outfit.",
  },
  {
    q: "Do I need to book an appointment in advance?",
    a: "We strongly recommend booking in advance, especially for bridal services and weekends. Walk-ins are welcome for quick services like threading and eyebrow shaping, subject to availability.",
  },
  {
    q: "What beauty products do you use?",
    a: "We use only premium, internationally recognized beauty brands that are dermatologist-tested and skin-safe. We believe quality products make a huge difference in results and your skin's health.",
  },
  {
    q: "What are your salon timings?",
    a: "We are open seven days a week from 10:00 AM to 8:00 PM. For bridal and special event bookings, we may accommodate early morning appointments on request.",
  },
  {
    q: "How long does a typical service take?",
    a: "It depends on the service. Threading takes about 15-20 minutes. A basic facial takes 45-60 minutes. Hair coloring can take 2-3 hours. Bridal makeup typically requires 3-4 hours. We'll give you a time estimate when you book.",
  },
  {
    q: "Do you offer home services?",
    a: "Currently, we offer all services exclusively at our salon to ensure you get the best experience with our professional setup and hygiene standards. We may offer home services for bridal bookings — please inquire.",
  },
  {
    q: "What is your cancellation policy?",
    a: "We request at least 4 hours notice for cancellations to allow us to accommodate other clients. For bridal packages, a 48-hour notice is required. We understand emergencies happen — please call us as soon as possible.",
  },
  {
    q: "Are your services safe for sensitive skin?",
    a: "Absolutely. We conduct a brief skin consultation before facials, waxing, and treatments to understand your skin type and any sensitivities. We use gentle, hypoallergenic products when needed.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="py-24 px-4" style={{ background: "linear-gradient(180deg, #fff5f8 0%, #fdf6f0 100%)" }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: "#c7956c", fontFamily: "'Poppins', sans-serif" }}>
            Have Questions?
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}>
            Frequently Asked Questions
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16" style={{ background: "#c7956c" }} />
            <span style={{ color: "#c7956c" }}>✦</span>
            <div className="h-px w-16" style={{ background: "#c7956c" }} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl px-5 overflow-hidden"
                style={{
                  background: "white",
                  border: "1px solid rgba(249,200,212,0.5)",
                  boxShadow: "0 2px 12px rgba(199,149,108,0.06)",
                }}
                data-testid={`faq-item-${i}`}
              >
                <AccordionTrigger
                  className="text-left text-sm font-medium py-4 hover:no-underline hover:text-primary"
                  style={{ fontFamily: "'Poppins', sans-serif", color: "#3a2a2a" }}
                >
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent
                  className="text-sm leading-relaxed pb-4"
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300, color: "#5a4040" }}
                >
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
