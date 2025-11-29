import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Briefcase, ChevronRight, MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Placement Coordinator",
    company: "Don Bosco Institute of Technology, GGSIPU Delhi",
    type: "Full-time",
    period: "Mar 2025 - Present",
    duration: "8 mos",
    location: "New Delhi, Delhi, India · On-site",
    skills: ["Communication", "Effective Presentation", "+5 skills"],
    description: "Leading placement coordination activities and fostering industry connections",
    achievements: []
  },
  {
    role: "Public Relations Officer",
    company: "Business Studies Gurukul",
    type: "Internship",
    period: "Jul 2025 - Sep 2025",
    duration: "3 mos",
    location: "New Delhi, Delhi, India · Hybrid",
    skills: ["Communication", "Recruiting", "Candidate Selection", "Onboarding"],
    description: "",
    achievements: [
      "Developing strong connections with stakeholders to facilitate smooth communication and collaboration",
      "Assisting in the end-to-end recruitment process, including candidate screening, shortlisting, and coordination of interviews",
      "Supporting selection procedures and contributing to strategic hiring initiatives",
      "Managing and organizing candidate databases to ensure accuracy and efficiency in recruitment records",
      "Strengthening interpersonal, communication, and organizational skills essential for public relations and human resource functions"
    ]
  }
];

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundImage: [
              "radial-gradient(circle at 20% 30%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 30%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-900 mb-4">Experience</h2>
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mx-auto rounded-full"
            animate={{ scaleX: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            Professional experience in coordination, public relations, and recruitment
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative h-full"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity"
              />

              <div className="relative bg-white rounded-2xl shadow-xl border-2 border-slate-200 group-hover:border-purple-300 overflow-hidden h-full transition-all">
                {/* Header Gradient */}
                <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 p-6 text-white">
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Briefcase className="w-7 h-7 text-white" />
                    </motion.div>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                      {exp.type}
                    </span>
                  </div>
                  <h3 className="text-2xl mb-2">{exp.role}</h3>
                  <p className="text-purple-100 text-sm mb-3">{exp.company}</p>
                  
                  <div className="flex flex-wrap gap-3 text-xs text-purple-100">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {exp.description && (
                    <p className="text-slate-700 mb-4">{exp.description}</p>
                  )}

                  {exp.achievements.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm text-slate-900 mb-3">Key Responsibilities:</h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                            transition={{ duration: 0.3, delay: index * 0.2 + 0.3 + idx * 0.05 }}
                            whileHover={{ x: 5 }}
                            className="flex items-start gap-2 text-sm text-slate-600"
                          >
                            <ChevronRight className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Skills */}
                  {exp.skills.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.3, delay: index * 0.2 + 0.5 + idx * 0.05 }}
                            whileHover={{ scale: 1.1 }}
                            className="px-3 py-1 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-full text-xs text-slate-700"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Accent */}
                <motion.div
                  className="h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
