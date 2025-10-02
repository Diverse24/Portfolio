import React from "react";
import { motion } from "framer-motion";

const Skills = () => {
  const skills = ["React.js", "Tailwind CSS", "Node.js", "Python", "SQL", "Git/GitHub"];

  return (
    <section id="skills" className="py-20 px-6 max-w-5xl mx-auto bg-white dark:bg-gray-900">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold text-indigo-800 dark:text-indigo-300 mb-6">
          Skills
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="px-4 py-3 rounded-lg bg-indigo-100 dark:bg-gray-800 text-indigo-700 dark:text-indigo-300 font-medium shadow hover:scale-105 transition-transform"
            >
              {skill}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
