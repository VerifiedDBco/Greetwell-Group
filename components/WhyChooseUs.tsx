import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, ShieldCheck, FileText, Clock, Package, HeartHandshake } from 'lucide-react';

const reasons = [
  {
    icon: UserCheck,
    title: "Importer-First Approach",
    desc: "We design our processes around importer needs, documentation clarity, and long-term supply planning."
  },
  {
    icon: ShieldCheck,
    title: "Certified Quality Control",
    desc: "Every batch is checked, tested and aligned with international safety and quality standards (APEDA, ISO)."
  },
  {
    icon: FileText,
    title: "Transparent Processes",
    desc: "No hidden surprises – from pricing to logistics, everything is shared upfront."
  },
  {
    icon: Clock,
    title: "Consistent Supply",
    desc: "Structured planning to avoid stock-outs and delays, ensuring you never run out of inventory."
  },
  {
    icon: Package,
    title: "Custom Packaging",
    desc: "We support brand-conscious importers with flexible private labeling and bulk packaging solutions."
  },
  {
    icon: HeartHandshake,
    title: "End-to-End Support",
    desc: "From enquiry to shipment tracking, our dedicated team stays connected at each step."
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-gw-dark text-white relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gw-green/20 skew-x-12 transform translate-x-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
          <span className="text-gw-gold font-bold tracking-widest uppercase text-sm">Why GreetWell Group?</span>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mt-2">
            Why Global Importers <br/> Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:bg-white/10 transition-colors group"
            >
              <div className="w-14 h-14 bg-gw-green rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-gw-gold">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;