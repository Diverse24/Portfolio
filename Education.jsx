import React from "react";
import { motion } from "framer-motion";

const education = [
  { degree: "B.Tech (IT Engineering)", year: "2022-2026", place: "MMMUT, Gorakhpur", score: "6.92/10.0" },
  { degree: "Class XII (CBSE)", year: "2021", place: "Nalanda Shikshan Sansthan", score: "91.60%" },
  { degree: "Class X (CBSE)", year: "2019", place: "Nalanda Shikshan Sansthan", score: "87.60%" }
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-4xl font-extrabold text-center mb-12 text-indigo-700"
        >
          Education
        </motion.h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
              className="bg-white/80 backdrop-blur-lg shadow-lg p-6 rounded-xl hover:scale-105 transition transform"
            >
              <h3 className="text-xl font-bold text-indigo-600">{edu.degree}</h3>
              <p className="text-gray-600">{edu.place} | {edu.year}</p>
              <p className="mt-2 font-medium">Score: {edu.score}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
