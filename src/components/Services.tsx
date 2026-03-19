import { motion } from "framer-motion";
import { Home, Paintbrush, TreePine, Building2 } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Premium Eco-Luxury Homes",
    desc: "We bring your personalized dream home to life with sustainable materials and premium finishes that stand the test of time.",
  },
  {
    icon: Paintbrush,
    title: "Sustainable Custom Builds",
    desc: "Tailored to your specific lifestyle needs with eco-conscious design principles and cutting-edge green technology.",
  },
  {
    icon: TreePine,
    title: "Green Home Consulting",
    desc: "Expert advice on energy efficiency, sustainable materials, and eco-friendly practices for your dream home.",
  },
  {
    icon: Building2,
    title: "Rental + Residential",
    desc: "Create beautiful spaces for tenants while maximizing your investment returns with sustainable construction.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">What We Offer</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">Our Services</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            From concept to completion, we deliver eco-conscious construction solutions that exceed expectations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <s.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
