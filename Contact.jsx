import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-4xl font-extrabold mb-6"
        >
          Contact Me
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-lg mb-6 opacity-90"
        >
          Let’s connect! Reach out for collaborations or just a friendly chat.
        </motion.p>
        <p className="font-semibold">📞 +91 6391117366</p>
        <p className="font-semibold">📧 dg7050786@gmail.com</p>
      </div>
    </section>
  );
};

export default Contact;
