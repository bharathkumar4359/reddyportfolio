import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';
import profileImage from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left"
        >
          <p className="text-emerald-500 font-medium mb-2 text-lg">Hello, I'm</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Reddy Prasad
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6 h-10">
            A{' '}
            <span className="text-emerald-500">
              <Typewriter
                words={['B.Com Student', 'Finance & GST Intern', 'Aspiring Accountant']}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h2>
          
          <p className="text-gray-400 mb-8 leading-relaxed max-w-lg">
            Motivated B.Com (Honours – Computer Applications) student with practical knowledge of accounting, GST, and financial record management. Currently pursuing a Tally & GST internship with hands-on experience in bookkeeping and tax documentation. Seeking an entry-level opportunity to apply financial and computer application skills and grow in the accounting field.
          </p>

          <div className="flex space-x-4">
            <a href="#contact" className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-medium transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
              Contact Me
            </a>
            <a href="#projects" className="px-6 py-3 border border-emerald-500 text-emerald-500 hover:bg-emerald-500/10 rounded-full font-medium transition-all">
              View Work
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 flex justify-center"
        >
          <Tilt 
            tiltMaxAngleX={10} 
            tiltMaxAngleY={10} 
            scale={1.05} 
            transitionSpeed={2500}
            className="w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-emerald-500 to-gray-800 shadow-[0_0_40px_rgba(16,185,129,0.2)]"
          >
            <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center overflow-hidden border-4 border-gray-900">
              {/* Profile Image */}
              <img 
                src={profileImage}
                alt="Reddy Prasad" 
                className="w-full h-full object-cover" 
              />
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
