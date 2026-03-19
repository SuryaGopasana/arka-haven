import { motion } from "framer-motion";
import { ArrowRight, Leaf, Shield, Clock } from "lucide-react";
import heroImage from "@/assets/hero-home.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span className="inline-flex items-center gap-2 bg-secondary text-muted-foreground text-sm font-medium px-4 py-2 rounded-full">
            <Leaf size={16} className="text-accent" />
            Eco-Luxury Construction
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-foreground">
            Building Tomorrow's{" "}
            <span className="text-primary italic">Legacy,</span>
            <br />
            Today
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            We are a new-age construction firm in Bangalore, dedicated to crafting premium,
            eco-conscious residences that blend timeless design with modern sustainability.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium px-7 py-3.5 rounded-lg hover:bg-maroon-dark transition-colors"
            >
              Book Free Consultation <ArrowRight size={18} />
            </a>
            <a
              href="#packages"
              className="inline-flex items-center gap-2 border border-border text-foreground font-medium px-7 py-3.5 rounded-lg hover:bg-secondary transition-colors"
            >
              View Packages
            </a>
          </div>

          <div className="border-t border-border pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Leaf, title: "100% Eco-Friendly", sub: "Sustainable Materials" },
              { icon: Shield, title: "10 Year Warranty", sub: "Structural Guarantee" },
              { icon: Clock, title: "On-Time Delivery", sub: "Committed Timelines" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={heroImage}
              alt="Modern eco-luxury home with pool and green roof"
              className="w-full h-[450px] lg:h-[550px] object-cover"
              loading="eager"
            />
            {/* Price badge */}
            <div className="absolute bottom-6 left-6 bg-background/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <p className="text-2xl font-display font-bold text-primary">₹1,779+</p>
              <p className="text-sm text-muted-foreground">Starting per Sq.Ft.</p>
            </div>
          </div>
          {/* Decorative accent */}
          <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-accent/30 rounded-xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
