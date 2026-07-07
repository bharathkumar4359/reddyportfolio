import React from 'react';
import { motion } from 'framer-motion';
import { MdWorkOutline } from 'react-icons/md';

const experiences = [
  {
    role: "Finance Intern",
    company: "Tally & GST Internship",
    location: "Piler, India",
    date: "March 2026 – Present",
    description: [
      "Assisting in maintaining financial records using Tally software",
      "Preparing GST invoices and supporting tax filing documentation",
      "Recording daily transactions and verifying ledger entries",
      "Supporting senior accountants in bookkeeping and financial reporting"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Internship <span className="text-emerald-500">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gray-800 border-2 border-emerald-500 text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                    <MdWorkOutline size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-emerald-500 font-medium text-lg">{exp.company}</p>
                  </div>
                </div>
                <div className="text-gray-400 mt-2 md:mt-0 text-right">
                  <p className="font-medium bg-gray-800 px-4 py-1 rounded-full inline-block text-sm border border-gray-700">{exp.date}</p>
                  <p className="text-sm mt-1">{exp.location}</p>
                </div>
              </div>
              
              <div className="md:pl-16 mt-6">
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start text-gray-300">
                      <span className="text-emerald-500 mr-3 mt-1.5 text-xs">▹</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
