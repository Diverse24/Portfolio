import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Web Development Intern",
    company: "Octanet Pvt. Ltd.",
    time: "June 2025 - July 2025",
    details: [
      "Built responsive and user-friendly websites.",
      "Worked with React, backend integration, and APIs.",
      "Performance optimization and debugging."
    ]
  },
  {
    role: "Data Analytics Intern",
    company: "Unified Mentor Pvt. Ltd.",
    time: "Aug 2025 - Nov 2025",
    details: [
      "Data preprocessing, visualization (Python, Pandas, Matplotlib, Seaborn).",
      "Built dashboards for decision-making."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-center mb-12 text-indigo-700"
        >
          Experience
        </motion.h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-bold text-indigo-600">{exp.role}</h3>
              <p className="text-gray-600">{exp.company} | {exp.time}</p>
              <ul className="list-disc list-inside mt-2 text-gray-700">
                {exp.details.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
