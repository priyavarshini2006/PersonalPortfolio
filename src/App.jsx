import { useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  ArrowUpRight,
  Code2,
  Sparkles,
  GraduationCap,
  BriefcaseBusiness,
  Trophy,
  Menu,
  X,
  Terminal,
  Heart,
  Globe,
  Cpu,
  ExternalLink,
} from "lucide-react";

const skills = [
  { name: "HTML", level: "Advanced" },
  { name: "CSS", level: "Advanced" },
  { name: "JavaScript", level: "Intermediate" },
  { name: "React", level: "Learning" },
  { name: "Python", level: "Intermediate" },
  { name: "Java", level: "Intermediate" },
  { name: "MongoDB", level: "Intermediate" },
  { name: "MySQL", level: "Intermediate" },
  { name: "Flask", level: "Learning" },
  { name: "Git & GitHub", level: "Intermediate" },
];

const projects = [
  {
    number: "01",
    title: "SmartSched",
    category: "Cloud Computing & DevOps",
    description:
      "A smart job scheduling system designed to manage and allocate tasks efficiently using scheduling algorithms.",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS"],
    icon: Cpu,
  },
  {
    number: "02",
    title: "Driver Drowsiness Detection",
    category: "Mini Project",
    description:
      "A project focused on detecting driver drowsiness and helping improve road safety through an intelligent monitoring system.",
    technologies: ["Python", "Machine Learning", "Computer Vision"],
    icon: Terminal,
  },
  {
    number: "03",
    title: "Queen of Chillis",
    category: "Web Development",
    description:
      "A responsive restaurant website developed during my web development internship.",
    technologies: ["HTML", "CSS", "Responsive Design"],
    icon: Globe,
  },
];

const certifications = [
  {
    title: "Cisco Cybersecurity Essentials",
    organization: "Cisco Networking Academy",
    detail: "70 Hours",
  },
  {
    title: "MongoDB Courses",
    organization: "MongoDB",
    detail: "5 Courses Completed",
  },
];

const experiences = [
  {
    role: "Web Development Intern",
    company: "Lamda Tech Softics",
    duration: "15 Days",
    description:
      "Worked on responsive website development using HTML and CSS and developed a restaurant website named Queen of Chillis.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Contact",
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo" onClick={closeMenu}>
            <span className="logo-bracket">&lt;</span>
            Varshini
            <span className="logo-bracket">/&gt;</span>
          </a>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={closeMenu}
              >
                {link}
              </a>
            ))}
          </nav>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero section-container" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Priya <span>Varshini</span>
          </h1>

          <h2>
            Computer Science <br />
            Engineering Student
          </h2>

          <p className="hero-description">
            Passionate about technology, web development and creating
            meaningful digital experiences. Always curious to learn,
            explore and build something new.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <Github size={20} />
            </a>

            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
              <Linkedin size={20} />
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <Instagram size={20} />
            </a>

            <a href="mailto:yourmail@example.com">
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="profile-card">
            <div className="profile-circle">P</div>

            <h3>Priya Varshini</h3>
            <p>Developer in Progress ✨</p>

            <div className="profile-divider"></div>

            <div className="profile-info">
              <span>
                <Code2 size={16} /> Web Developer
              </span>
              <span>
                <GraduationCap size={16} /> CSE Student
              </span>
              <span>
                <Sparkles size={16} /> Lifelong Learner
              </span>
            </div>
          </div>

          <div className="floating-icon icon-one">
            <Code2 size={25} />
          </div>

          <div className="floating-icon icon-two">
            <Sparkles size={25} />
          </div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section-container" id="about">
        <div className="section-heading">
          <span>GET TO KNOW ME</span>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>
              Turning curiosity into <span>creativity.</span>
            </h3>

            <p>
              I'm Priya Varshini, a Computer Science Engineering
              student who enjoys exploring technology and developing
              creative solutions.
            </p>

            <p>
              I have an interest in web development, programming and
              learning new technologies. I enjoy transforming ideas
              into practical projects and continuously improving my
              technical skills.
            </p>

            <p>
              My goal is to become a skilled software developer and
              contribute to innovative projects.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <GraduationCap size={25} />
              <h3>3rd Year</h3>
              <p>CSE Student</p>
            </div>

            <div className="stat-card">
              <Code2 size={25} />
              <h3>10+</h3>
              <p>Technical Skills</p>
            </div>

            <div className="stat-card">
              <Trophy size={25} />
              <h3>1st Prize</h3>
              <p>VAP Project</p>
            </div>

            <div className="stat-card">
              <Heart size={25} />
              <h3>Always</h3>
              <p>Learning & Growing</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills section-container" id="skills">
        <div className="section-heading">
          <span>WHAT I KNOW</span>
          <h2>My Skills</h2>
        </div>

        <p className="section-description">
          Technologies and tools I have explored during my learning journey.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Code2 size={22} />
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects section-container" id="projects">
        <div className="section-heading">
          <span>MY RECENT WORK</span>
          <h2>Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="project-top">
                  <span>{project.number}</span>
                  <Icon size={28} />
                </div>

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="technology-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-bottom">
                  <span>Project Details</span>
                  <ExternalLink size={18} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section className="experience section-container" id="experience">
        <div className="section-heading">
          <span>MY JOURNEY</span>
          <h2>Experience & Achievements</h2>
        </div>

        <div className="experience-grid">
          <div className="experience-column">
            <h3 className="sub-heading">
              <BriefcaseBusiness size={22} />
              Experience
            </h3>

            {experiences.map((item) => (
              <div className="experience-card" key={item.role}>
                <span className="experience-duration">
                  {item.duration}
                </span>

                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

          <div className="experience-column">
            <h3 className="sub-heading">
              <Trophy size={22} />
              Certifications
            </h3>

            {certifications.map((item) => (
              <div className="experience-card" key={item.title}>
                <span className="experience-duration">
                  {item.detail}
                </span>

                <h3>{item.title}</h3>
                <h4>{item.organization}</h4>
              </div>
            ))}

            <div className="experience-card">
              <span className="experience-duration">Achievement</span>
              <h3>VAP 1st Prize</h3>
              <h4>Malpractice Detecting System</h4>
              <p>Recognized for project work and innovation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact section-container" id="contact">
        <div className="section-heading">
          <span>LET'S CONNECT</span>
          <h2>Get In Touch</h2>
        </div>

        <div className="contact-card">
          <Sparkles size={35} />

          <h3>Have an idea or opportunity?</h3>

          <p>
            I'm always open to connecting, learning and exploring
            exciting opportunities. Feel free to reach out!
          </p>

          <a
            href="mailto:yourmail@example.com"
            className="primary-button"
          >
            <Mail size={18} /> Say Hello
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Designed & Built with <Heart size={15} /> by Priya Varshini
        </p>

        <p>© 2026 All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;