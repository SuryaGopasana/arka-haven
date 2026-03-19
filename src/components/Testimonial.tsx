import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const Testimonial = () => {
  return (
    <section className="py-24 bg-primary">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary-foreground/60">Client Stories</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mt-3">
            The Journey Begins
          </h2>
          <h3 className="text-xl font-display text-primary-foreground/80 mt-2">
            Our Flagship Project is Underway
          </h3>
          <p className="text-primary-foreground/70 mt-4">
            Our first eco-luxury residence is currently under construction, and we're documenting every step of the journey.
          </p>

          <div className="mt-10 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8">
            <Quote size={32} className="text-accent mx-auto mb-4" />
            <blockquote className="text-lg font-display italic text-primary-foreground leading-relaxed">
              "Working with Arkaa Scapes has been an incredible experience. Their attention to sustainable materials and design details gives us confidence that our home will be both beautiful and environmentally responsible."
            </blockquote>
            <p className="text-primary-foreground/60 mt-4 text-sm">— First Client, Flagship Project</p>
          </div>

          <a
            href="#contact"
            className="inline-block mt-8 bg-background text-primary font-medium px-7 py-3.5 rounded-lg hover:bg-cream-dark transition-colors"
          >
            Start Your Journey
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonial;
