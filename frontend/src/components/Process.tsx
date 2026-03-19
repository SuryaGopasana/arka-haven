import { motion } from "framer-motion";
import blueprintsImg from "@/assets/process-blueprints.jpg";
import interiorImg from "@/assets/interior.jpg";

const steps = [
  { num: "01", title: "Consult & Conceptualize", desc: "Free consultation to align on your vision, budget, and sustainability goals." },
  { num: "02", title: "Sustainable Design", desc: "Our architects create eco-conscious floor plans and 3D elevations." },
  { num: "03", title: "Material Curation", desc: "We help you select premium, green materials for your home." },
  { num: "04", title: "Transparent Construction", desc: "Real-time updates on your project's progress with complete transparency." },
  { num: "05", title: "Quality & Eco-Audit", desc: "Rigorous checks for sustainability standards and craftsmanship excellence." },
  { num: "06", title: "Handover & Harmony", desc: "Move into your beautiful new home backed by our 10-year warranty." },
];

const Process = () => {
  return (
    <section id="process" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">How We Work</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">Our Process</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            From your first consultation to the moment you step into your new home, we ensure a seamless, transparent, and stress-free journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_2fr_1fr] gap-10 items-start">
          {/* Left image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <img src={blueprintsImg} alt="Architectural blueprints" className="rounded-2xl shadow-lg w-full h-80 object-cover" loading="lazy" />
            <p className="font-display text-lg text-center mt-4 text-muted-foreground italic">Your Dream, Our Blueprint</p>
          </motion.div>

          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 items-start bg-background rounded-xl p-5 shadow-sm"
              >
                <span className="text-xs font-bold text-accent uppercase tracking-wider shrink-0 pt-1">
                  Step {step.num}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <img src={interiorImg} alt="Modern sustainable home interior" className="rounded-2xl shadow-lg w-full h-80 object-cover" loading="lazy" />
            <div className="mt-4 text-center">
              <p className="text-3xl font-display font-bold text-primary">4+</p>
              <p className="text-sm text-muted-foreground">Years of Expertise</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Process;
