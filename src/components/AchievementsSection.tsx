import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Trophy, Award, ExternalLink, CheckCircle } from "lucide-react";

const certifications = [
  {
    name: "Create a Financial Statement using Microsoft Excel",
    issuer: "Coursera",
    date: "Jun 2025",
    credentialId: "0JT0SW97CEPU",
    link: "https://www.coursera.org/account/accomplishments/verify/0JT0SW97CEPU",
    skills: [
      "Profit & Loss Management",
      "Financial Accounting",
      "Financial Reporting",
      "Data Entry",
      "Microsoft Excel",
      "Financial Statements",
      "Financial Data",
      "Balance Sheets",
      "Excel Formulas"
    ],
    description: "Understand the components and variations of a Financial Statement."
  },
  {
    name: "Project Management Foundations",
    issuer: "LinkedIn",
    date: "Jun 2025",
    credentialId: "",
    link: "https://www.linkedin.com/learning/certificates/5abf5ad2b22a7bfab9881a35072099ad19fad8587c0a3aee58e2df1915996e43",
    skills: ["Project Management"],
    description: "Project management is a set of techniques that anyone can apply to achieve goals and make projects more successful. Project management can be used to guide small, simple projects as well as complex enterprise-wide initiatives."
  },
  {
    name: "GE Aerospace - Explore Human Resources Job Simulation",
    issuer: "Forage",
    date: "Feb 2025",
    credentialId: "PGwykJ6JBezh7iRPq",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ay2tsYxaTif7Nt6z7/bAPubTkawzGexc6TT_ay2tsYxaTif7Nt6z7_AKQ2eJ8LNXBsBSETy_1739635155329_completion_certificate.pdf",
    skills: [
      "Communication",
      "Recruiting",
      "Candidate Selection",
      "Onboarding",
      "Interviewing",
      "Interpersonal Skills",
      "Teamwork"
    ],
    description: "Completed a job simulation involving using key HR tools and skills to help improve the HR systems at GE Aerospace. Provided constructive feedback to a team member to help them develop and improve their performance. Implemented the Lean Methodology by applying it to a simple everyday routine or process. Prepared recommendations to managers in terms of which employees should receive pay rises or adjustments based on compa-ratios and established pay ranges."
  }
];

export function AchievementsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-indigo-950 to-pink-950">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundImage: [
              "radial-gradient(circle at 0% 0%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)",
              "radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.2) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.2) 0%, transparent 50%)",
              "radial-gradient(circle at 0% 0%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: Math.random() * 0.5 + 0.2
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-white mb-4">Achievements</h2>
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mx-auto rounded-full"
            animate={{ scaleX: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <p className="text-lg text-purple-100 mt-6 max-w-2xl mx-auto">
            Continuous learning and professional development through certifications and training
          </p>
        </motion.div>

        {/* Certifications Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-12">
            <Trophy className="w-8 h-8 text-amber-400" />
            <h3 className="text-3xl text-white">Certifications</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="group relative h-full"
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity"
                />

                <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 hover:border-white/40 overflow-hidden h-full transition-all">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-indigo-500/20 p-6 border-b border-white/10">
                    <div className="flex items-start justify-between mb-3">
                      <motion.div
                        className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-xl flex items-center justify-center"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Award className="w-6 h-6 text-white" />
                      </motion.div>
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                    <h4 className="text-lg text-white mb-2 line-clamp-2">{cert.name}</h4>
                    <p className="text-purple-200 text-sm mb-1">{cert.issuer}</p>
                    <p className="text-purple-300 text-xs">{cert.date}</p>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {cert.description && (
                      <p className="text-sm text-purple-100 mb-4 line-clamp-3">{cert.description}</p>
                    )}

                    {cert.credentialId && (
                      <div className="mb-4 p-3 bg-white/5 rounded-lg">
                        <p className="text-xs text-purple-200">Credential ID</p>
                        <p className="text-sm text-white">{cert.credentialId}</p>
                      </div>
                    )}

                    {/* Skills */}
                    <div className="mb-4">
                      <p className="text-xs text-purple-200 mb-2">Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.slice(0, 4).map((skill, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.3, delay: 0.5 + index * 0.1 + idx * 0.03 }}
                            whileHover={{ scale: 1.1 }}
                            className="px-2 py-1 bg-white/10 rounded-full text-xs text-purple-100"
                          >
                            {skill}
                          </motion.span>
                        ))}
                        {cert.skills.length > 4 && (
                          <span className="px-2 py-1 bg-white/10 rounded-full text-xs text-purple-100">
                            +{cert.skills.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Link */}
                    <motion.a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-2 text-sm text-pink-300 hover:text-pink-200 transition-colors group/link"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </motion.a>
                  </div>

                  {/* Bottom accent */}
                  <motion.div
                    className="h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
