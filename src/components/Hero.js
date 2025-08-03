import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="hero__content"
      >
        <h1>Streamline Your Business with ShootPrime</h1>
        <p>
          Modern technology solutions for teams that demand excellence.
        </p>
        <button className="cta-primary">Get Started</button>
      </motion.div>
    </section>
  );
}

export default Hero;

// End of Hero.js
