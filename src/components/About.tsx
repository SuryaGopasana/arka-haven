import { motion } from "framer-motion";
import { Leaf, Award, Users, Eye } from "lucide-react";

const values = [
  { icon: Leaf, title: "Sustainability First", desc: "Every decision prioritizes environmental responsibility." },
  { icon: Award, title: "Uncompromising Quality", desc: "Premium materials and expert craftsmanship." },
  { icon: Users, title: "Client Partnership", desc: "Your vision guides our execution." },
  { icon: Eye, title: "Transparent Process", desc: "No hidden costs, honest communication." },
];

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">About Us</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">
              Born from a Passion for Green Building
            </h2>
            <p className="text-muted-foreground mt-6 leading-relaxed">
              We're a young, ambitious firm driven by a bold vision — to redefine what eco-luxury means in residential construction. Fresh perspectives meet proven expertise.
            </p>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              We launched <strong className="text-foreground">Arkaa Scapes</strong> with a singular mission: to prove that ultra-luxury homes and environmental responsibility are not mutually exclusive, but perfectly compatible.
            </p>
            <p className="text-muted-foreground mt-4 leading-relaxed font-medium">
              We are currently constructing our flagship project — a showcase of everything we stand for.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-secondary rounded-xl p-5"
              >
                <v.icon size={24} className="text-primary mb-3" />
                <h4 className="font-display font-semibold text-foreground">{v.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
