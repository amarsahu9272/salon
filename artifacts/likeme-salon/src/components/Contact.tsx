import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, MapPin, MessageCircle, Calendar } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const services = [
  "Hair Styling", "Hair Spa", "Hair Coloring", "Bridal Makeup",
  "Party Makeup", "Facial & Cleanup", "Skin Treatment",
  "Manicure & Pedicure", "Waxing", "Threading", "Beauty Packages",
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", service: "", message: "" },
  });

  const onSubmit = (data: FormData) => {
    console.log("Appointment request:", data);
    toast({
      title: "Appointment Request Sent!",
      description: `Thank you ${data.name}! We'll call you back shortly to confirm your ${data.service} appointment.`,
    });
    form.reset();
  };

  return (
    <section id="contact" className="py-24 px-4" style={{ background: "#fdf6f0" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase font-medium" style={{ color: "#c7956c", fontFamily: "'Poppins', sans-serif" }}>
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}>
            Book Your Appointment
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16" style={{ background: "#c7956c" }} />
            <span style={{ color: "#c7956c" }}>✦</span>
            <div className="h-px w-16" style={{ background: "#c7956c" }} />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-8"
            style={{ boxShadow: "0 4px 32px rgba(199,149,108,0.12)", border: "1px solid rgba(249,200,212,0.4)" }}
          >
            <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}>
              Request an Appointment
            </h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#5a4040" }}>Full Name</FormLabel>
                      <FormControl>
                        <Input data-testid="input-name" placeholder="Your name" {...field} className="rounded-xl border-border/60 focus:border-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#5a4040" }}>Phone Number</FormLabel>
                      <FormControl>
                        <Input data-testid="input-phone" placeholder="Your phone number" {...field} className="rounded-xl border-border/60 focus:border-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#5a4040" }}>Service Interested In</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-service" className="rounded-xl border-border/60">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {services.map((s) => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel style={{ fontFamily: "'Poppins', sans-serif", fontSize: "0.8rem", color: "#5a4040" }}>Message (optional)</FormLabel>
                      <FormControl>
                        <Textarea data-testid="input-message" placeholder="Any special requests or notes..." rows={3} {...field} className="rounded-xl border-border/60 resize-none" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <motion.button
                  data-testid="button-submit-appointment"
                  type="submit"
                  className="w-full py-3.5 rounded-full text-white font-medium text-sm flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(135deg, #c7956c, #e8a882)", fontFamily: "'Poppins', sans-serif" }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Calendar size={16} />
                  Book Appointment
                </motion.button>
              </form>
            </Form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-white rounded-2xl p-6" style={{ border: "1px solid rgba(249,200,212,0.4)", boxShadow: "0 2px 16px rgba(199,149,108,0.08)" }}>
              <h3 className="text-xl font-bold mb-5" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#3a2a2a" }}>Contact Information</h3>
              <div className="space-y-4">
                <a
                  href="tel:09893918862"
                  data-testid="link-phone"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(199,149,108,0.15)" }}>
                    <Phone size={18} style={{ color: "#c7956c" }} />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50" style={{ fontFamily: "'Poppins', sans-serif" }}>Call Us</p>
                    <p className="font-medium text-sm group-hover:text-primary transition-colors" style={{ fontFamily: "'Poppins', sans-serif", color: "#3a2a2a" }}>09893918862</p>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(199,149,108,0.15)" }}>
                    <MapPin size={18} style={{ color: "#c7956c" }} />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50" style={{ fontFamily: "'Poppins', sans-serif" }}>Our Location</p>
                    <p className="font-medium text-sm" style={{ fontFamily: "'Poppins', sans-serif", color: "#3a2a2a" }}>
                      136, near Aurbindo Hospital, Divya Vihar Colony,<br />Jakhya, Indore, Madhya Pradesh 453555
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/919893918862"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-whatsapp-contact"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(37,211,102,0.15)" }}>
                    <MessageCircle size={18} style={{ color: "#25D366" }} />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50" style={{ fontFamily: "'Poppins', sans-serif" }}>WhatsApp Us</p>
                    <p className="font-medium text-sm group-hover:text-green-600 transition-colors" style={{ fontFamily: "'Poppins', sans-serif", color: "#3a2a2a" }}>+91 98939 18862</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden flex-1 min-h-[220px]" style={{ border: "1px solid rgba(249,200,212,0.4)" }}>
              <iframe
                title="LikeMe Beauty Salon Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.8!2d75.8577!3d22.6795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQwJzQ2LjIiTiA3NcKwNTEnMjcuNyJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "220px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
