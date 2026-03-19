import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What factors affect house construction costs in Bangalore?",
    a: "House construction costs depend on factors like plot size, design complexity, materials used, labor charges, and permits. Arkaa Scapes provides transparent pricing and a detailed cost breakdown to help you plan your budget effectively.",
  },
  {
    q: "What makes Arkaa Scapes different from other construction companies?",
    a: "We specialize exclusively in eco-luxury construction, combining premium finishes with sustainable practices. We offer transparent pricing, real-time project tracking, and a 10-year structural warranty on all our projects.",
  },
  {
    q: "Can I customize my home design with eco-friendly features?",
    a: "Absolutely! We offer fully customizable designs that incorporate sustainable features like solar panel integration, rainwater harvesting, enhanced thermal insulation, and low-VOC materials.",
  },
  {
    q: "What sustainable materials do you use in construction?",
    a: "We use eco-friendly materials including fly ash bricks, AAC blocks, low-embodied carbon structural materials, sustainable wood alternatives, low-VOC paints, and recycled content in finishes.",
  },
  {
    q: "How long does it take to build an eco-luxury home?",
    a: "Construction timelines typically range from 10-14 months depending on the size and complexity of your project. We commit to on-time delivery without compromising on quality or sustainability standards.",
  },
  {
    q: "What warranty do you provide on construction?",
    a: "All Arkaa Scapes homes come with a 10-year structural warranty. We also ensure all materials and fittings carry their respective manufacturer warranties.",
  },
];

const FAQ = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-accent">Got Questions?</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-3">Frequently Asked Questions</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-secondary rounded-xl border-none px-5">
                <AccordionTrigger className="font-display text-left font-semibold text-foreground hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
