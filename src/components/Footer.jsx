import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="container mx-auto px-6 flex flex-col items-center justify-center">
        <a href="#home" className="text-xl font-bold text-white mb-4">
          Reddy<span className="text-emerald-500">.</span>
        </a>
        <p className="text-gray-500 text-sm text-center">
          &copy; {currentYear} Reddy Prasad. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
