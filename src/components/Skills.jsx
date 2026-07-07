import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Accounting Software",
    skills: ["Tally ERP"]
  },
  {
    title: "Financial Skills",
    skills: ["GST Calculation", "Invoice Preparation", "Bookkeeping", "Ledger Maintenance", "Financial Statement Analysis"]
  },
  {
    title: "Computer Applications",
    skills: ["MS Excel", "MS Word", "MS PowerPoint", "HTML/CSS (Basic Web Technologies)"]
  },
  {
    title: "Soft Skills",
    skills: ["Communication", "Teamwork", "Time Management"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My <span className="text-emerald-500">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 rounded-2xl p-6 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-shadow border border-gray-700 hover:border-emerald-500/30"
            >
              <h3 className="text-xl font-semibold text-emerald-500 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIndex) => (
                  <span 
                    key={sIndex}
                    className="px-3 py-1.5 bg-gray-700/50 text-gray-300 text-sm rounded-lg border border-gray-600 hover:border-emerald-500 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
