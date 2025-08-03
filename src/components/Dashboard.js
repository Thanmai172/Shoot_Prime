import React from "react";
import { motion } from "framer-motion";

const KPIs = [
  { label: "Active Enquiries", value: 0 },
  { label: "Approved Orders", value: 0 },
  { label: "Pending Payments", value: 0 },
  { label: "Orders Fulfilled", value: 0 },
];

function Dashboard() {
  return (
    <section className="dashboard">
      <h2>Dashboard Overview</h2>
      <div className="dashboard__kpis">
        {KPIs.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            className="kpi-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
          >
            <strong>{kpi.value}</strong>
            <span>{kpi.label}</span>
          </motion.div>
        ))}
      </div>
      {/* Additional dashboard widgets below */}
    </section>
  );
}

export default Dashboard;

// End of Dashboard.js
