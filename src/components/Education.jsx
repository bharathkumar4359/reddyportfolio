import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationList = [
  {
    institution: "Sanjay Gandhi Government Degree College",
    degree: "Bachelor of Commerce, Honours (Computer Applications)",
    location: "Andhra Pradesh, India",
    year: "2023–2026",
    score: null
  },
  {
    institution: "AP Model School & Junior College",
    degree: "Intermediate (CEC)",
    location: "Andhra Pradesh, India",
    year: "2021–2023",
    score: "77%"
  },
  {
    institution: "AP Model School & Junior College",
    degree: "SSC (10th Class)",
    location: "Andhra Pradesh, India",
    year: "2020–2021",
    score: "90%"
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My <span className="text-emerald-500">Education</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gray-700"></div>

          <div className="space-y-12">
            {educationList.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative md:pl-24"
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-[1.125rem] top-1.5 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-gray-900 justify-center items-center">
                  <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                </div>

                <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-emerald-500/50 transition-colors shadow-lg group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-emerald-500 md:hidden">
                        <FaGraduationCap size={24} />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-emerald-500 transition-colors">
                        {edu.degree}
                      </h3>
                    </div>
                    <span className="inline-block px-4 py-1 bg-gray-900 text-emerald-400 text-sm font-medium rounded-full mt-3 md:mt-0 border border-gray-700 w-fit">
                      {edu.year}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-medium text-gray-300 mb-2">{edu.institution}</h4>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                    <p>{edu.location}</p>
                    {edu.score && (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                        <p className="font-semibold text-gray-300">Score: <span className="text-emerald-400">{edu.score}</span></p>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
