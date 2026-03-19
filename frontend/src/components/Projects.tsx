import { motion } from "framer-motion";
import { MapPin, Ruler, Package, Check } from "lucide-react";
import flagshipImg from "@/assets/project-flagship.jpg";

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Our Work</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">Projects</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img src={flagshipImg} alt="Flagship Eco-Luxury Residence" className="w-full h-72 object-cover" loading="lazy" />
              <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                In Progress
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-bold text-foreground">Flagship Eco-Luxury Residence</h3>
            <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin size={14} /> Bangalore</span>
              <span className="flex items-center gap-1"><Ruler size={14} /> 3,500 Sq.Ft.</span>
              <span className="flex items-center gap-1"><Package size={14} /> Aether Package</span>
            </div>

            <div className="mt-6">
              <h4 className="font-display font-semibold text-foreground">Coming Soon</h4>
              <p className="text-sm text-muted-foreground mt-2">
                Our portfolio is growing! We're currently working on our flagship project — a stunning eco-luxury residence that showcases everything Arkaa Scapes stands for.
              </p>
              <ul className="mt-4 space-y-2">
                {[
                  "100% sustainable materials and construction practices",
                  "Solar panel integration and rainwater harvesting",
                  "Premium finishes with low-VOC paints and materials",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                    <Check size={16} className="text-accent shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className="inline-block mt-6 bg-primary text-primary-foreground font-medium px-6 py-3 rounded-lg hover:bg-maroon-dark transition-colors"
            >
              Be Our Next Project
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
