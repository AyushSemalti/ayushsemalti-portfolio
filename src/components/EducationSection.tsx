import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap, BookOpen, Award } from "lucide-react";

export function EducationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    "Business Economics",
    "Account Management",
    "Financial Modeling",
    "Business Analytics",
    "Strategic Planning",
    "Data Analysis",
    "Management Principles",
    "Financial Accounting",
    "Marketing Management",
    "Operations Management",
    "Human Resource Management",
    "Business Communication"
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full"
            style={{
              background: `radial-gradient(circle, ${
                i % 2 === 0 ? 'rgba(168, 85, 247, 0.1)' : 'rgba(236, 72, 153, 0.1)'
              } 0%, transparent 70%)`,
              left: `${i * 25}%`,
              top: `${i * 20}%`
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0]
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">Education</h2>
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mx-auto rounded-full"
            animate={{ scaleX: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ 
              y: -10,
              transition: { duration: 0.3 }
            }}
            className="group relative"
          >
            {/* Glow effect */}
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity"
            />

            <div className="relative bg-white rounded-2xl shadow-2xl border-2 border-slate-200 group-hover:border-purple-300 overflow-hidden transition-all">
              {/* Header with Gradient */}
              <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 p-8 text-white">
                <div className="flex items-start gap-6">
                  <motion.div
                    className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <GraduationCap className="w-10 h-10 text-white" />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="text-3xl mb-3">Bachelor of Business Administration - BBA</h3>
                    <p className="text-xl text-purple-100 mb-2">Business Administration and Management, General</p>
                    <p className="text-lg text-purple-100 mb-4">Guru Gobind Singh Indraprastha University</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">
                        Sep 2023 - Aug 2026
                      </span>
                      <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">
                        Grade: A
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Skills & Coursework */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-6">
                    <BookOpen className="w-6 h-6 text-purple-600" />
                    <h4 className="text-xl text-slate-900">Skills & Coursework</h4>
                  </div>
                  <div className="grid md:grid-cols-3 gap-3">
                    {skills.map((skill, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3, delay: 0.4 + idx * 0.03 }}
                        whileHover={{ scale: 1.05, x: 5 }}
                        className="flex items-center gap-2 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100 hover:border-purple-300 transition-all"
                      >
                        <motion.div
                          className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500"
                          whileHover={{ scale: 1.5 }}
                        />
                        <span className="text-sm text-slate-700">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Academic Excellence Note */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="mt-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200"
                >
                  <div className="flex items-start gap-3">
                    <Award className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                    <div>
                      <h5 className="text-slate-900 mb-2">Academic Focus</h5>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Pursuing comprehensive education in business administration with emphasis on analytics, 
                        financial management, and strategic decision-making. Actively engaged in practical 
                        applications through projects and industry exposure.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Accent */}
              <motion.div
                className="h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
