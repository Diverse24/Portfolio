import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-6 text-center">
      <p className="font-light">© {new Date().getFullYear()} Divyansh Gupta. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
