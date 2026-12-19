
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [role, setRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const roles = [
    "CSE Student",
    "AI & ML Enthusiast",
    "Web Developer",
    "Tech Learner"
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = deleting ? 60 : 120;

    const timer = setTimeout(() => {
      if (!deleting) {
        setRole(currentRole.substring(0, role.length + 1));

        if (role.length === currentRole.length) {
          setTimeout(() => setDeleting(true), 1000);
        }
      } else {
        setRole(currentRole.substring(0, role.length - 1));

        if (role.length === 0) {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [role, deleting, roleIndex]);

  const skills = [
    "Python",
    "Java",
    "SQL",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "AI & ML",
    "MongoDB",
    "GitHub"
  ];

  const projects = [
    {
      number: "01",
      title: "Lung Cancer Prediction",
      description:
        "A deep learning application to classify lung CT images into Benign, Malignant and Normal categories.",
      technologies: "Python | VGG16 | Streamlit"
    },
    {
      number: "02",
      title: "To-Do List Application",
      description:
        "A task management application that allows users to create, view, update and delete tasks.",
      technologies: "React | Node.js | Express | MongoDB"
    },
    {
      number: "03",
      title: "Fire Detection System",
      description:
        "An AI-based system that detects fire using image classification techniques.",
      technologies: "Python | CNN | Streamlit"
    }
  ];

  const certificates = [
    {
      title: "Introduction to Modern AI",
      organization: "Cisco"
    },
    {
      title: "AI Analyze Customer Reviews",
      organization: "Cisco"
    },
    {
      title: "AI and Vector Search",
      organization: "IBM / MongoDB"
    }
  ];

  return (
    <div className="portfolio">

      {/* NAVBAR */}

      <header className="navbar">
        <a href="#home" className="logo">SS<span>.</span></a>

        <nav>
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#qualifications">Qualifications</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact Me</a>
        </nav>
      </header>

      {/* HOME */}

      <section className="hero" id="home">

        <div className="social-sidebar">
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" title="LinkedIn">in</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" title="GitHub">⌘</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" title="Instagram">◎</a>
        </div>

        <div className="hero-content">
          <p className="small-heading">HELLO, WELCOME TO MY PORTFOLIO</p>

          <h1>Hi, I'm <span>Sivasankari</span></h1>

          <h2>
            I am an <span className="typing">{role}</span>
            <span className="cursor">|</span>
          </h2>

          <p className="hero-description">
            Algorithms enthusiast and self learner, interested in
            Artificial Intelligence, Machine Learning and Web Development.
            I believe in continuous learning and building useful projects.
          </p>

          <a href="#contact" className="primary-btn">
            Contact Me <span>➤</span>
          </a>

          <div className="scroll-down">
            <span>↓</span> Scroll Down
          </div>
        </div>

        <div className="hero-profile">
          <div className="profile-shape">
            <div className="profile-text">SS</div>
          </div>
          <p>SS | Developer</p>
        </div>

      </section>

      {/* ABOUT */}

      <section className="section" id="about">
        <div className="section-heading">
          <p>MY INTRODUCTION</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">
          <div className="about-logo">
            <span>SS</span>
          </div>

          <div className="about-info">
            <h3>I'm Sivasankari</h3>
            <p>
              I am currently pursuing my third year of B.E. Computer
              Science and Engineering at Kamaraj College of Engineering
              and Technology. I have basic knowledge of Python, Java,
              SQL and web development. I am interested in Artificial
              Intelligence and Machine Learning. I enjoy learning
              new technologies and improving my programming,
              communication and problem-solving skills.
            </p>

            <a href="/resume.pdf" download className="primary-btn">
              Download Resume ↓
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section className="section alternate" id="skills">
        <div className="section-heading">
          <p>MY TECHNICAL LEVEL</p>
          <h2>My <span>Skills</span></h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-item" key={index}>
              <span className="skill-dot"></span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* QUALIFICATIONS */}

      <section className="section" id="qualifications">
        <div className="section-heading">
          <p>MY EDUCATION</p>
          <h2>My <span>Qualifications</span></h2>
        </div>

        <div className="timeline">

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>B.E. Computer Science and Engineering</h3>
              <p>Kamaraj College of Engineering and Technology</p>
              <span>2024 – Present | Third Year</span>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>Higher Secondary Education</h3>
              <p>S.B.K Girls Higher Secondary School</p>
              <span>HSC | 81%</span>
            </div>
          </div>

        </div>
      </section>

      {/* PROJECTS */}

      <section className="section alternate" id="projects">
        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>My <span>Projects</span></h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <span className="project-number">{project.number}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">{project.technologies}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}

      <section className="section" id="certificates">
        <div className="section-heading">
          <p>MY ACHIEVEMENTS</p>
          <h2>My <span>Certificates</span></h2>
        </div>

        <div className="certificate-grid">
          {certificates.map((certificate, index) => (
            <div className="certificate-card" key={index}>
              <div className="certificate-icon">✧</div>
              <h3>{certificate.title}</h3>
              <p>{certificate.organization}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section className="section alternate" id="contact">
        <div className="section-heading">
          <p>GET IN TOUCH</p>
          <h2>Contact <span>Me</span></h2>
        </div>

        <div className="contact-box">
          <div className="contact-logo">SS</div>

          <h3>Let's Work Together!</h3>
          <p>
            I am always interested in learning, collaborating and
            exploring new opportunities. Feel free to contact me.
          </p>

          <a href="mailto:YOUR_EMAIL@gmail.com" className="primary-btn">
            Send Me an Email ➤
          </a>

          <div className="contact-links">
            <a href="https://github.com/YOUR_USERNAME"
               target="_blank" rel="noreferrer">GitHub ↗</a>

            <a href="https://www.linkedin.com/in/YOUR_USERNAME/"
               target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer>
        <a href="#home" className="logo">SS<span>.</span></a>
        <p>Designed & Developed by Sivasankari</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
