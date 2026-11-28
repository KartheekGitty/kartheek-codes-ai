import { motion } from "framer-motion";
import { ExternalLink, Github, Calendar } from "lucide-react";

const projects = [
  {
    title: "Agri-Trek: Precision Clustering of Aerial Objects",
    date: "May 2025",
    description:
      "Developed a full-stack web application to streamline land registration and help farmers access government schemes efficiently. Designed a responsive and user-friendly frontend and improved accessibility for farmers to manage land records and government support services.",
    tech: ["HTML", "CSS", "JavaScript", "React.js", "PHP", "MySQL"],
    github: "https://github.com/KartheekGitty/HTMLproject/blob/main/agri-trek.zip",
  },
  {
    title: "Gmail Productivity Analyzer",
    date: "October 2025 – December 2025",
    description:
      "Built a full-stack analytics dashboard that measures email and meeting productivity using Google OAuth 2.0, the Gmail API, and Google Calendar API. Its Node.js and Express.js backend provides 13 REST endpoints for authentication, synchronization, and analytics, with MongoDB storing email and event data. Features include priority email detection, search, meeting attendance tracking, productivity scoring, dark and light themes, and Chart.js views of 7-day email frequency and meeting hours.",
    tech: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "Chart.js", "Google OAuth 2.0", "Gmail API", "Google Calendar API"],
    github: "https://github.com/KartheekGitty/Gmail-Productivity-Analyzer",
  },
  {
    title: "Port Mate: Portfolio Builder for Developers",
    date: "April 2026 – May 2026",
    description:
      "Built a responsive portfolio platform with a React.js frontend and Laravel REST API backend. Six API endpoints and four MySQL tables manage portfolios, sections, projects, and skills, including proficiency levels; project showcases support images, GitHub links, and live demos. Deployed on Vercel, the site measured 2.12 s Largest Contentful Paint and 0.00 Cumulative Layout Shift in Chrome DevTools.",
    tech: ["React.js", "Laravel", "PHP", "JavaScript", "CSS", "MySQL"],
    github: "https://github.com/KartheekGitty/PortMate",
    live: "https://portmate.vercel.app",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="bg-muted/40">
    <div className="section-container">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="section-title">My <span className="gradient-text">Projects</span></h2>
        <p className="section-subtitle">Things I've built</p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              className="glass-card overflow-hidden group hover-lift"
            >
              <div className="h-2 bg-gradient-to-r from-primary to-accent" />
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <Calendar size={14} />
                  {project.date}
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">{project.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-1 text-xs rounded bg-secondary text-secondary-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:underline"
                  >
                    <Github size={16} /> View on GitHub <ExternalLink size={12} />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-accent font-medium hover:underline"
                    >
                      Live Demo <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-sm text-muted-foreground text-center italic"
        >
          Together, these projects demonstrate experience building REST APIs, integrating third-party services and authentication, working with SQL and NoSQL databases, and developing responsive frontends.
        </motion.p>
      </motion.div>
    </div>
  </section>
);

export default ProjectsSection;
