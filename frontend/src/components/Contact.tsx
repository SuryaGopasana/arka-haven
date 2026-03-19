import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Thank you! We'll get back to you shortly.");
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">Start Your Journey</h2>
          <p className="text-muted-foreground mt-4">
            Book a free consultation and take the first step towards your sustainable dream home.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-10 max-w-5xl mx-auto">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background rounded-2xl p-8 shadow-sm space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium text-foreground">Full Name *</label>
                <input
                  required
                  type="text"
                  className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Email *</label>
                <input
                  required
                  type="email"
                  className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium text-foreground">Phone Number *</label>
                <input
                  required
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Budget Range</label>
                <select className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select budget</option>
                  <option>₹40-60 Lakhs</option>
                  <option>₹60-80 Lakhs</option>
                  <option>₹80 Lakhs - 1 Crore</option>
                  <option>₹1 Crore and above</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Interested Package</label>
              <select className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="">Select package</option>
                <option>Terra - ₹1,779/sq.ft.</option>
                <option>Solara - ₹1,999/sq.ft.</option>
                <option>Aether - ₹2,399/sq.ft.</option>
                <option>Custom Package</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Message</label>
              <textarea
                rows={4}
                className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                placeholder="Tell us about your dream home..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium py-3.5 rounded-lg hover:bg-maroon-dark transition-colors disabled:opacity-60"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Book Free Consultation"}
            </button>
          </motion.form>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-background rounded-2xl p-6 shadow-sm">
              <h3 className="font-display font-semibold text-foreground mb-2">Prefer to Chat?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Connect with us instantly on WhatsApp for quick queries.
              </p>
              <a
                href="https://wa.me/919999999999?text=Hi!%20I'm%20interested%20in%20Arkaa%20Scapes%20eco-luxury%20construction."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-medium px-5 py-2.5 rounded-lg text-sm hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>

            <div className="bg-background rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-display font-semibold text-foreground">Contact Details</h3>
              <div className="flex items-start gap-3 text-sm">
                <Phone size={16} className="text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">+91 XXXXX XXXXX</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Mail size={16} className="text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">info@arkaascapes.com</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">Bangalore, Karnataka, India</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
