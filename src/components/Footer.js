import React from "react";
import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div>© {new Date().getFullYear()} ShootPrime. All Rights Reserved.</div>
    </motion.footer>
  );
}

export default Footer;

// End of Footer.js
