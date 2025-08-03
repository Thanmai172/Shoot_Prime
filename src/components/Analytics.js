import React from "react";
import { motion } from "framer-motion";
// Import chart components
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const data = {
  labels: ["January", "February", "March", "April"],
  datasets: [
    {
      label: "Sales",
      data: [120, 190, 90, 140],
      backgroundColor: "rgba(75,192,192,0.5)",
    },
  ],
};

function Analytics() {
  return (
    <section className="analytics">
      <h2>Analytics & Reporting</h2>
      <motion.div
        className="analytics__chart"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        {/* Render a ChartJS Bar chart */}
        <Bar data={data} />
      </motion.div>
      <p>Get deep insights into your business performance.</p>
    </section>
  );
}

export default Analytics;
