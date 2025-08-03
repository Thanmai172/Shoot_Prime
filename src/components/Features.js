import React from "react";
import { motion } from "framer-motion";

const features = [
  { label: "Comprehensive Analytics", icon: "📊" },
  { label: "Real-Time Collaboration", icon: "🤝" },
  { label: "Enterprise Security", icon: "🔒" },
  { label: "Responsive Mobile", icon: "📱" },
  { label: "Automation Workflows", icon: "⚡" }
];

function Features() {
  return (
    <section className="features">
      <h2>Features</h2>
      <div className="features__list">
        {features.map((f, i) => (
          <motion.div
            key={f.label}
            className="feature-card"
            initial={{ opacity: 0, x: (i % 2 === 0) ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.17 }}
          >
            <span className="feature-card__icon">{f.icon}</span>
            <span>{f.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Features;

// End of Features.js
