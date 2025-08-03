import { motion } from "framer-motion";
import React from "react";

const fadeInUp = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function AnimationWrapper({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={fadeInUp}
    >
      {children}
    </motion.div>
  );
}
