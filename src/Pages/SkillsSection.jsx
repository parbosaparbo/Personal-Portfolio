import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "C++"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "Framer Motion"],
  },
  {
    title: "Backend & Tools",
    skills: ["Node.js", "Express", "PostgreSQL", "Git", "Docker"],
  },
  {
    title: "Currently Learning",
    skills: ["System Design", "AWS", "GraphQL", "Rust"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding h-screen bg-gray-950 text-white py-15 px-30 md:px-20 lg:px-40 xl:px-50">
    <div className="max-w-5xl mx-auto py-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.06 }}
      >
        <p className="font-display text-center text-cyan-400 text-sm mb-2 tracking-wider">
          {"// skills"}
        </p>
        <h2 className="font-display text-center text-3xl md:text-4xl font-bold mb-12">
          Tech <span className="text-gradient-to-r from-cyan-300 to-cyan-600">Stack</span>
        </h2>

        <div className="grid sm:grid-cols-2 gap-10">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-10 rounded-lg bg-card border hover:border-glow-border transition-all duration-300"
            >
              <h3 className="font-display text-sm font-semibold text-cyan-400 mb-4">{`{ ${cat.title} }`}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-md bg-gray-700 "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default SkillsSection;
