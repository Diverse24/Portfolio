import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-r from-indigo-50 to-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-4xl font-extrabold mb-6 text-indigo-700"
        >
          About Me
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-lg leading-relaxed text-gray-700 max-w-3xl mx-auto"
        >
          I am <span className="font-semibold">Divyansh Gupta</span>, a B.Tech IT Engineering student at
          <span className="font-semibold"> MMMUT, Gorakhpur (2022-2026)</span>. Passionate about Web Development,
          Data Analytics, Artificial Intelligence, Cyber Security, and Machine Learning. I enjoy
          building real-world projects and exploring emerging technologies.
        </motion.p>
      </div>
    </section>
  );
};

export default About;
