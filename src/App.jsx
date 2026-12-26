
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Download,
  ArrowUpRight,
  Code2,
  Sparkles
} from "lucide-react";
import profileImage from "./assets/profile.jpg";
import "./App.css";

function GithubIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.24c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.76.41-1.27.74-1.56-2.57-.29-5.27-1.29-5.27-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18A10.96 10.96 0 0 1 12 6.3c.98 0 1.95.13 2.87.39 2.18-1.49 3.15-1.18 3.15-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.08.79 2.18v3.24c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function App() {
  const skillGroups = [
    {
      title: "Programming",
      items: ["Python", "SQL", "JavaScript", "OOP"]
    },
    {
      title: "Web Development",
      items: ["HTML", "CSS", "React.js", "Django", "REST APIs"]
    },
    {
      title: "Database",
      items: ["MySQL", "Database Design"]
    },
    {
      title: "AI & Machine Learning",
      items: ["Machine Learning", "Deep Learning", "Image Classification", "LLMs"]
    },
    {
      title: "Generative AI",
      items: ["LangChain", "RAG", "Prompt Engineering"]
    },
    {
      title: "Data & Tools",
      items: ["Power BI", "Excel", "Git", "GitHub", "VS Code", "PyCharm"]
    }
  ];

  const projects = [
    {
      number: "01",
      title: "HR-Employee Management System",
      description: "A Django-based web system for managing employee details, departments, leave, and salary approvals.",
      tags: ["Python", "Django", "MySQL", "JavaScript"],
      highlights: ["CRUD operations", "Employee records", "MySQL integration"]
    },
    {
      number: "02",
      title: "AI Chatbot Assistant",
      description: "An intelligent assistant that generates answers from uploaded TCS PDF documents using RAG.",
      tags: ["LangChain", "RAG", "LLMs", "Generative AI"],
      highlights: ["PDF retrieval", "Context-aware answers", "LLM integration"]
    },
    {
      number: "03",
      title: "Diabetes Prediction",
      description: "A machine learning solution that predicts diabetes from patient health-related input features.",
      tags: ["Python", "Machine Learning"],
      highlights: ["Data preprocessing", "Model prediction", "Health analytics"]
    },
    {
      number: "04",
      title: "Nike vs Adidas Detection",
      description: "A deep learning image classification project that identifies Nike and Adidas products.",
      tags: ["Python", "Deep Learning", "Image Classification"],
      highlights: ["Model training", "Image classification", "Brand detection"]
    }
  ];

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">
          Sameer<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Hire Me <ArrowUpRight size={16} />
        </a>
      </nav>

      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="availability">
            <span className="online-dot"></span>
            Available for opportunities
          </div>

          <p className="intro">HELLO, I'M</p>

          <h1>
            Shaik <span>Sameer</span>
          </h1>

          <h2>
            Software Developer
          </h2>

          <h3>
            AI &amp; Machine Learning Enthusiast
          </h3>

          <p className="description">
            Entry-level developer with hands-on experience building web applications,
            machine learning solutions, and Generative AI systems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View Projects <ArrowUpRight size={18} />
            </a>

            <a href="/Sameer_Resume.pdf"
               download
               className="secondary-btn">
              Download Resume <Download size={18} />
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/ShaikSameer59"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Shaik Sameer's GitHub profile"
              title="GitHub"
            >
              <GithubIcon />
            </a>

            <a
              href="https://www.linkedin.com/in/sameer-shaik-584ab239/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Shaik Sameer's LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedinIcon />
            </a>

            <a
              href="mailto:ssameer69982@gmail.com"
              aria-label="Send an email to Shaik Sameer"
              title="Email"
            >
              <Mail />
            </a>

            <a
              href="tel:+917416372468"
              aria-label="Call Shaik Sameer"
              title="Phone"
            >
              <Phone />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="glow-circle">
            <img
              src={profileImage}
              alt="Shaik Sameer"
            />
          </div>

          <motion.div
            className="floating-card"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity
            }}
          >
            <Code2 size={22} />
            <span>Developer</span>
          </motion.div>

          <motion.div
            className="floating-card second-card"
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity
            }}
          >
            <Sparkles size={22} />
            <span>AI Enthusiast</span>
          </motion.div>
        </motion.div>
      </section>

      <section className="stats">
        <div>
          <h2>8.5</h2>
          <p>B.Tech CGPA</p>
        </div>

        <div>
          <h2>4+</h2>
          <p>Projects</p>
        </div>

        <div>
          <h2>2026</h2>
          <p>Graduation</p>
        </div>
      </section>

      <motion.section
        className="section"
        id="about"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <p className="section-kicker">01 / About Me</p>
          <h2>Professional Summary</h2>
        </div>
        <div className="about-grid">
          <p className="section-copy">
            Entry-level Python Full Stack Developer and AI Enthusiast with knowledge
            of Python, Django, React.js, SQL, and MySQL. Familiar with Machine Learning,
            Deep Learning, Generative AI, LLMs, and prompt engineering. Hands-on
            experience developing web applications and AI/ML projects.
          </p>
          <div className="about-focus">
            <span>Python</span>
            <span>Django</span>
            <span>React.js</span>
            <span>Generative AI</span>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="section"
        id="skills"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <p className="section-kicker">02 / Expertise</p>
          <h2>Technical Skills</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.article
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <div className="skill-card-top">
                <span>0{index + 1}</span>
                <Code2 size={20} />
              </div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="section"
        id="projects"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <p className="section-kicker">03 / Selected Work</p>
          <h2>Featured Projects</h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.55 }}
              whileHover={{ y: -8 }}
            >
              <div className="project-number">{project.number}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="section split-section"
        id="experience"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >
        <div className="experience-column">
          <div className="section-heading">
            <p className="section-kicker">04 / Career</p>
            <h2>Experience</h2>
          </div>
          <article className="timeline-card">
            <span className="timeline-date">Internship</span>
            <h3>Python Full Stack &amp; GenAI Intern</h3>
            <p className="timeline-place">Palle Technologies, Bengaluru</p>
            <ul>
              <li>Worked on Python web applications using Django, HTML, CSS, JavaScript, and MySQL.</li>
              <li>Gained practical experience with Generative AI, LLMs, prompt engineering, and AI tools.</li>
            </ul>
          </article>
        </div>

        <div className="education-column">
          <div className="section-heading">
            <p className="section-kicker">05 / Journey</p>
            <h2>Education</h2>
          </div>
          <div className="education-list">
            <article>
              <span>2026</span>
              <div>
                <h3>B.Tech AIML</h3>
                <p>JNTUA - 8.5 CGPA</p>
              </div>
            </article>
            <article>
              <span>2022</span>
              <div>
                <h3>Intermediate MPC</h3>
                <p>944 / 1000</p>
              </div>
            </article>
            <article>
              <span>2020</span>
              <div>
                <h3>SSC</h3>
                <p>591 / 600</p>
              </div>
            </article>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="section certifications-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-heading">
          <p className="section-kicker">06 / Learning</p>
          <h2>Certifications</h2>
        </div>
        <div className="certification-grid">
          <article>
            <Sparkles size={22} />
            <div>
              <h3>Python for Beginners</h3>
              <p>Coursera</p>
            </div>
          </article>
          <article>
            <Sparkles size={22} />
            <div>
              <h3>Full Stack Development</h3>
              <p>Edureka</p>
            </div>
          </article>
          <article>
            <Sparkles size={22} />
            <div>
              <h3>AI for Beginners</h3>
              <p>HP LIFE</p>
            </div>
          </article>
        </div>
      </motion.section>

      <motion.section
        className="section contact-section"
        id="contact"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-kicker">07 / Contact</p>
        <h2>Let&apos;s build something intelligent.</h2>
        <p className="section-copy">
          Open to opportunities in Python development, full-stack engineering,
          machine learning, and Generative AI.
        </p>
        <div className="contact-actions">
          <a className="primary-btn" href="mailto:ssameer69982@gmail.com">
            Send an email <Mail size={18} />
          </a>
          <a className="secondary-btn" href="tel:+917416372468">
            +91 74163 72468 <Phone size={18} />
          </a>
        </div>
      </motion.section>

    </div>
  );
}

export default App;
