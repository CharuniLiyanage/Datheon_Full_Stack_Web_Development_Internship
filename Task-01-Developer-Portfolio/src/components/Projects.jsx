import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  X,
  Code2,
  Globe,
  Smartphone,
  PlayCircle,
  ExternalLink,
  Layers,
  FileText,
} from "lucide-react";

const projects = [
  {
    title: "SkillLink",
    category: "Mobile Applications & Admin Web",
    status: "Completed & Deployed",
    statusType: "completed",
    description:
      "A personal software development project featuring separate customer and provider mobile applications and a React admin dashboard. Connects customers with trusted local service providers.",
    technologies: ["Flutter", "React", "Spring Boot", "MySQL"],
    image: "images/skilllink.png",
    links: [
      {
        label: "Mobile Application",
        url: "https://github.com/SkillLink-Mobile-Application/SkillLink/releases/tag/v1.0.0",
      },
      {
        label: "Admin Web Application",
        url: "https://skilllink-admin-web.vercel.app",
      },
      {
        label: "GitHub",
        url: "https://github.com/SkillLink-Mobile-Application/SkillLink",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/gnF9zkyQ",
      },
    ],
  },
  {
    title: "CODEVERSE",
    category: "AI-Powered Full-Stack Web Application",
    status: "Ongoing",
    statusType: "ongoing",
    description:
      "A personal full-stack development project focused on creating an AI-powered programming learning platform. Designed to help learners explore programming courses, understand code through AI-powered explanations, practice in interactive coding environments, and track their learning progress. Includes secure authentication and personalized learning dashboards.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "MongoDB",
      "REST APIs",
      "JWT",
      "Google OAuth",
    ],
    image: "images/codeverse.png",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/codeverse-learning/",
      },
    ],
  },
  {
    title: "Government Hospital Appointment Booking System",
    category: "Web Application",
    status: "Completed",
    statusType: "completed",
    description:
      "A personal project developed to improve my software development skills. A web-based system designed to help users manage and book appointments at government hospitals.",
    technologies: ["HTML", "CSS", "JavaScript", "Python"],
    image: "images/hospital-booking.png",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/Government-Hospital-Appointment-Booking-System",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/gesG2mGb",
      },
    ],
  },
  {
    title: "SolarIQ",
    category: "Final Year Group Project",
    status: "Ongoing",
    statusType: "ongoing",
    description:
      "A final-year university group project focused on developing a smart solar energy management system with solar planning, cost estimation, and real-time energy monitoring.",
    technologies: [
      "React",
      "Flutter",
      "Spring Boot",
      "PostgreSQL",
      "ESP32",
      "MQTT",
    ],
    image: "images/solariq.png",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/SolarIQ-Project-Team/",
      },
    ],
  },
  {
    title: "HEC Awareness and Alert Application",
    category: "Desktop Application | University OOP Group Project",
    status: "Group Project",
    statusType: "group",
    description:
      "A university group project developed as a desktop application to support human-elephant conflict awareness through map-based alerts, electric fence updates, incident reporting, and injured elephant reporting.",
    technologies: ["Java Swing", "SQL", "Spring Boot"],
    image: "images/hec.png",
    links: [
      {
        label: "Frontend Repository",
        url: "https://github.com/Pasindu2025/OOP_Group_Project",
      },
      {
        label: "Backend Repository",
        url: "https://github.com/Pasindu2025/elephant-backend",
      },
      {
        label: "LinkedIn Images",
        url: "https://lnkd.in/p/gQes8TeQ",
      },
    ],
  },
  {
    title: "Learning Management System (LMS)",
    category: "Web Application",
    status: "Group Project",
    statusType: "group",
    description:
      "A university group project focused on developing a web-based Learning Management System using HTML, CSS, and JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "images/lms.png",
    links: [
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/gYMe5aVa",
      },
    ],
  },
  {
    title: "Royal Invites",
    category: "Wedding Invitation Maker",
    status: "Completed",
    statusType: "completed",
    description:
      "A personal web development project for creating personalized digital wedding invitations with downloadable PNG and PDF designs.",
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "JavaScript",
      "Tailwind CSS",
    ],
    image: "images/royal-invites.png",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/Royal-Invites",
      },
      {
        label: "Live Demo",
        url: "https://royalinvites.infinityfreeapp.com/",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/gy3bGk2z",
      },
    ],
  },
  {
    title: "Restaurant App",
    category: "Frontend Web Application",
    status: "Completed",
    statusType: "completed",
    description:
      "A personal frontend development project built with React and JavaScript to explore responsive web design and modern user interfaces.",
    technologies: ["React", "JavaScript", "CSS"],
    image: "images/restaurant.png",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/restaurant-app",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/g4YrrWJG",
      },
    ],
  },
  {
    title: "University GPA Calculator",
    category: "Web Application",
    status: "Completed",
    statusType: "completed",
    description:
      "A personal project developed to improve my programming and problem-solving skills. Helps university students calculate their academic GPA.",
    technologies: ["HTML", "CSS", "JavaScript", "Python"],
    image: "images/gpa-calculator.png",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/CharuniLiyanage/University-GPA-Calculator",
      },
      {
        label: "LinkedIn Video Demo",
        url: "https://lnkd.in/p/greR4F9E",
      },
    ],
  },
];

function getLinkIcon(label) {
  const text = label.toLowerCase();

  if (text.includes("mobile")) return Smartphone;

  if (text.includes("video")) return PlayCircle;

  if (
    text.includes("github") ||
    text.includes("repository")
  ) {
    return Code2;
  }

  if (
    text.includes("web") ||
    text.includes("live")
  ) {
    return Globe;
  }

  return ExternalLink;
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      closeButtonRef.current?.focus();
    }
  }, [selectedProject]);

  const openModal = (project, event) => {
    triggerRef.current = event.currentTarget;
    setSelectedProject(project);
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleModalClose = () => {
    setSelectedProject(null);
    triggerRef.current?.focus();
  };

  return (
    <section
      className="section projects-section"
      id="projects"
    >
      <div className="container">
        <div className="section-heading">
          <p className="section-subtitle">
            MY RECENT WORK
          </p>

          <h2>
            Featured <span className="accent">Projects</span>
          </h2>

          <p className="projects-intro">
            A selection of projects I've developed while learning
            and exploring software development.
          </p>
        </div>

        {/* Project cards */}

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.title}
            >
              <button
                type="button"
                className="project-image project-image-trigger"
                onClick={(event) => openModal(project, event)}
                aria-label={`View details of ${project.title}`}
                aria-haspopup="dialog"
              >
                <img
                  src={`${import.meta.env.BASE_URL}${project.image}`}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="image-placeholder">
                  {project.title}
                </div>

                <span
                  className={`project-status status-${project.statusType}`}
                >
                  {project.status}
                </span>

                <span className="project-image-overlay">
                  <span>
                    View Project Details
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </button>

              <div className="project-details">
                <p className="project-category">
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.links.map((link) => (
                    <a
                      key={`${link.label}-${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label} <span>↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
</div>

      {/* Project details modal */}

      <dialog
        ref={dialogRef}
        className="project-modal modern-project-modal"
        aria-labelledby="project-modal-title"
        onClose={handleModalClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeModal();
          }
        }}
      >
        {selectedProject && (
          <div
            className="project-modal-content"
            key={selectedProject.title}
          >
            {/* Modal header */}

            <div className="modern-modal-header">
              <div>
                <p className="modal-eyebrow">
                  PROJECT DETAILS
                </p>

                <h2 id="project-modal-title">
                  {selectedProject.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="modern-modal-close"
                onClick={closeModal}
                aria-label="Close project details"
              >
                <X size={22} />
              </button>
            </div>

            {/* Project screenshot */}

            <div className="project-modal-image">
              <img
                src={`${import.meta.env.BASE_URL}${selectedProject.image}`}
                alt={`${selectedProject.title} screenshot`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="modern-modal-body">
              {/* Category and status */}

              <div className="modal-project-meta">
                <p className="project-category">
                  {selectedProject.category}
                </p>

                <span
                  className={`modal-status status-${selectedProject.statusType}`}
                >
                  {selectedProject.status}
                </span>
              </div>

              {/* Project overview */}

              <div className="modern-modal-section">
                <h3>
                  <FileText size={19} />
                  About the Project
                </h3>

                <p>{selectedProject.description}</p>
              </div>

              {/* Technology stack */}

              <div className="modern-modal-section">
                <h3>
                  <Layers size={19} />
                  Technology Stack
                </h3>

                <div className="project-tags modal-tech-tags">
                  {selectedProject.technologies.map(
                    (technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Project links */}

              {selectedProject.links.length > 0 && (
                <div className="modern-modal-section">
                  <h3>
                    <ExternalLink size={19} />
                    Explore the Project
                  </h3>

                  <div className="modern-modal-links">
                    {selectedProject.links.map((link) => {
                      const LinkIcon = getLinkIcon(link.label);

                      return (
                        <a
                          key={`${link.label}-${link.url}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="modal-link-card"
                        >
                          <span className="modal-link-icon">
                            <LinkIcon size={20} />
                          </span>

                          <span className="modal-link-label">
                            {link.label}
                          </span>

                          <ArrowUpRight
                            size={17}
                            className="modal-link-arrow"
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default Projects;