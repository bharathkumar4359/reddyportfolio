import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: "Financial Statement Analysis",
    description: "Analyzed balance sheet and profit & loss statements of a company. Calculated financial ratios (liquidity, profitability, solvency) and prepared a report evaluating the company's financial performance.",
    tags: ["Excel", "Financial Analysis", "Ratio Analysis"],
    github: null
  },
  {
    title: "Stock Market Simulation",
    description: "A simulated stock trading platform where a user starts with virtual capital, invests across stocks of varying volatility, and tracks portfolio growth in real time — used to explore market behavior, risk, and investment decision-making.",
    tags: ["Finance", "Simulation", "Web App"],
    github: "https://github.com/stockmarkat/stockmarket-simulation"
  },
  {
    title: "Online Course Registration System",
    description: "A web-based system (HTML, CSS, JS, PHP) that lets students register for courses online, with an admin side to manage courses and enrollments — built to understand database-driven web applications.",
    tags: ["Web Development", "PHP", "MySQL"],
    github: "https://github.com/nikhilkeshava/online-course-registration-"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My <span className="text-emerald-500">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 rounded-2xl overflow-hidden flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] border border-gray-700"
            >
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <FiExternalLink size={24} />
                  </div>
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-gray-400 hover:text-emerald-500 transition-colors"
                      title="View on GitHub"
                    >
                      <FiGithub size={24} />
                    </a>
                  )}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 hover:text-emerald-500 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tIndex) => (
                    <span 
                      key={tIndex} 
                      className="text-xs font-medium font-mono text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
