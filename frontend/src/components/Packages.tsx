import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const packages = [
  {
    tier: "Essential Sustainable",
    name: "Terra",
    price: "₹1,779",
    features: [
      "2D & 3D Floor Plans",
      "Structural Drawings (IS Codes)",
      "10'0\" Ceiling Height",
      "A1 Gold/Kamadhenu Steel",
      "Solid Concrete Blocks",
      "Rainwater Harvesting",
      "Anti-Termite Treatment",
      "CCTV/EV Charging Provision",
      "VR & AR Tour",
    ],
    highlighted: false,
  },
  {
    tier: "Balanced Premium",
    name: "Solara",
    price: "₹1,999",
    features: [
      "2D & 3D Floor Plans",
      "Structural Drawings (IS Codes)",
      "10'6\" Ceiling Height",
      "JSW Neo Steel/Indus",
      "Solid Concrete Blocks",
      "Rainwater Harvesting",
      "Anti-Termite Treatment",
      "CCTV/EV Charging Provision",
      "VR & AR Tour",
    ],
    highlighted: true,
  },
  {
    tier: "Ultimate Luxury",
    name: "Aether",
    price: "₹2,399",
    features: [
      "2D & 3D Floor Plans",
      "Structural Drawings (IS Codes)",
      "11'0\" Ceiling Height",
      "TATA Steel",
      "Hydraulic Pressed Blocks",
      "Rainwater Harvesting",
      "Anti-Termite Treatment",
      "CCTV/EV Charging Provision",
      "VR & AR Tour",
    ],
    highlighted: false,
  },
];

const Packages = () => {
  return (
    <section id="packages" className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Choose Your Package</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">Turnkey Packages</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Transparent pricing with comprehensive specifications. Every package includes our commitment to sustainable, eco-friendly construction.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl p-6 border transition-shadow ${
                pkg.highlighted
                  ? "bg-primary text-primary-foreground border-primary shadow-xl scale-[1.03]"
                  : "bg-background border-border shadow-sm hover:shadow-md"
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  <Star size={12} /> Most Chosen
                </div>
              )}

              <p className={`text-xs font-semibold uppercase tracking-wider ${pkg.highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {pkg.tier}
              </p>
              <h3 className="font-display text-2xl font-bold mt-1">{pkg.name}</h3>
              <p className="mt-3">
                <span className="text-3xl font-bold">{pkg.price}</span>
                <span className={`text-sm ${pkg.highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>/Sq.Ft.</span>
              </p>

              <ul className="mt-6 space-y-3">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check size={16} className={`shrink-0 mt-0.5 ${pkg.highlighted ? "text-accent" : "text-accent"}`} />
                    <span className={pkg.highlighted ? "text-primary-foreground/90" : "text-foreground"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 block text-center py-3 rounded-lg font-medium transition-colors ${
                  pkg.highlighted
                    ? "bg-background text-primary hover:bg-cream-dark"
                    : "bg-primary text-primary-foreground hover:bg-maroon-dark"
                }`}
              >
                Enquire Now
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          * All prices are inclusive of GST. Custom packages available on request.
        </p>
      </div>
    </section>
  );
};

export default Packages;
