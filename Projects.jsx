import React from "react";
import { motion } from "framer-motion";

const projects = [
  { name: "Portfolio Website", desc: "Personal portfolio website built using React and Tailwind CSS." },
  { name: "Amazon Clone", desc: "E-commerce clone project showcasing frontend development skills." },
  { name: "Hospital Management System", desc: "A web-based system to manage hospital operations." }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-indigo-100 to-pink-100">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-center mb-12 text-indigo-700"
        >
          Projects
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-bold text-indigo-600 mb-2">{project.name}</h3>
              <p className="text-gray-700">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
