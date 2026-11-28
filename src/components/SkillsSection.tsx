import { motion } from "framer-motion";

const skillCategories = [
  { title: "Languages", skills: ["Java", "JavaScript (ES6+)", "PHP", "C++", "SQL"] },
  { title: "Frontend", skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Vite", "Chart.js", "Responsive Web Design"] },
  { title: "Backend", skills: ["Node.js", "Express.js", "Laravel", "RESTful APIs", "Google OAuth 2.0", "Session-based Authentication"] },
  { title: "Databases", skills: ["MySQL", "MongoDB (Mongoose)", "PostgreSQL"] },
  { title: "Tools/Platforms", skills: ["Git", "GitHub", "Postman", "VS Code", "Chrome DevTools", "Vercel", "Render"] },
  { title: "Core Concepts", skills: ["Data Structures and Algorithms", "Object-Oriented Programming", "DBMS", "REST API Design", "MVC Architecture"] },
  { title: "Soft Skills", skills: ["Communication", "Leadership", "Adaptability", "Problem Solving"] },
];

const SkillsSection = () => (
  <section id="skills" className="bg-background">
    <div className="section-container">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
        <p className="section-subtitle">Technologies I work with</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="glass-card p-6 hover-lift"
            >
              <h3 className="font-heading font-semibold text-foreground mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 btn-hover"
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
