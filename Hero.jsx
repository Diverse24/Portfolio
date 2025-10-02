import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white relative overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-pink-500 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center relative z-10"
      >
        <h1 className="text-6xl font-extrabold mb-4 tracking-wide drop-shadow-lg">
          Hi, I'm <span className="text-yellow-300">Divyansh Gupta</span>
        </h1>
        <p className="text-xl font-light opacity-90">
          B.Tech IT Student • Full Stack Developer • Data Analyst
        </p>

        {/* Buttons Section */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4">
          <a
            href="https://github.com/Diverse24"
            className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition transform"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/divyansh-gupta-0ab55b258"
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-yellow-400 text-white font-semibold rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition transform"
          >
            LinkedIn
          </a>
          {/* Resume Download Button */}
          <a
            href="/divresume.pdf"
            download="Divyansh_Gupta_Resume.pdf"
            className="px-6 py-3 bg-gradient-to-r from-green-400 to-teal-500 text-white font-semibold rounded-xl shadow-lg hover:scale-110 hover:shadow-2xl transition transform"
          >
            Download Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
