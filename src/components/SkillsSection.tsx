import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { TrendingUp, Users, Calculator } from "lucide-react";

const skillDomains = [
  {
    title: "Financial",
    icon: TrendingUp,
    gradient: "from-pink-500 via-purple-500 to-indigo-500",
    skills: [
      "Financial Modeling",
      "Financial Accounting",
      "Financial Reporting",
      "Profit & Loss Management",
      "Balance Sheets",
      "Financial Statements",
      "Financial Data Analysis",
      "Excel Formulas"
    ]
  },
  {
    title: "Human Resource & Market",
    icon: Users,
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    skills: [
      "Communication",
      "Recruiting",
      "Candidate Selection",
      "Onboarding",
      "Interviewing",
      "Interpersonal Skills",
      "Teamwork",
      "Effective Presentation"
    ]
  },
  {
    title: "Accountancy & Taxation",
    icon: Calculator,
    gradient: "from-purple-500 via-pink-500 to-indigo-500",
    skills: [
      "Account Management",
      "Business Economics",
      "Data Entry",
      "Microsoft Excel",
      "Project Management",
      "Business Administration",
      "Management Analytics",
      "Strategic Planning"
    ]
  }
];

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 rounded-full"
            style={{
              background: `radial-gradient(circle, ${
                i === 0 ? 'rgba(236, 72, 153, 0.1)' : 
                i === 1 ? 'rgba(168, 85, 247, 0.1)' : 
                'rgba(99, 102, 241, 0.1)'
              } 0%, transparent 70%)`,
              left: `${i * 40}%`,
              top: `${i * 30}%`
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 10 + i * 2,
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
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">Expertise</h2>
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mx-auto rounded-full"
            animate={{ scaleX: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            Comprehensive skill set across finance, human resources, and business management
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillDomains.map((domain, domainIndex) => {
            const Icon = domain.icon;
            return (
              <motion.div
                key={domainIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: domainIndex * 0.2 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                {/* Glow effect on hover */}
                <motion.div
                  className={`absolute -inset-1 bg-gradient-to-r ${domain.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity`}
                />
                
                <div className="relative bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden h-full">
                  {/* Header with gradient */}
                  <div className={`bg-gradient-to-r ${domain.gradient} p-6 text-white`}>
                    <motion.div
                      className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl">{domain.title}</h3>
                  </div>

                  {/* Skills List */}
                  <div className="p-6">
                    <div className="space-y-3">
                      {domain.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{ 
                            duration: 0.4, 
                            delay: domainIndex * 0.2 + skillIndex * 0.05 
                          }}
                          whileHover={{ x: 5 }}
                          className="flex items-center gap-3 group/skill"
                        >
                          <motion.div
                            className={`w-2 h-2 rounded-full bg-gradient-to-r ${domain.gradient}`}
                            whileHover={{ scale: 1.5 }}
                          />
                          <span className="text-slate-700 group-hover/skill:text-slate-900 transition-colors">
                            {skill}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom accent */}
                  <motion.div
                    className={`h-1 bg-gradient-to-r ${domain.gradient}`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: domainIndex * 0.2 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
