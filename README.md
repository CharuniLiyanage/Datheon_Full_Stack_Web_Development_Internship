# Datheon – Full Stack Web Development Internship

This repository contains the projects developed as part of the Datheon Full Stack Web Development Internship, demonstrating practical skills in modern web development, responsive UI design, application logic, and deployment.

## Internship Details

- **Organization:** Datheon
- **Program:** Full Stack Web Development Internship
- **Duration:** 4 Weeks
- **Start Date:** December 2, 2026
- **Deadline:** December 30, 2026
- **Batch:** 01 – Sri Lanka

## Projects

| Task | Project | Status |
|---|---|---|
| Task 01 | Developer Portfolio | Completed & Deployed |
| Task 02 | TaskFlow – Dynamic Task Manager | Completed & Deployed |
| Task 03 | SkyCast – Weather Forecast Application | Planned |

## Live Demos

| Project | Live Demo |
|---|---|
| Developer Portfolio | [View Live Portfolio](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/) |
| TaskFlow | [Launch TaskFlow](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/taskflow/) |
| SkyCast | Coming Soon |

---

## Task 01 – Developer Portfolio

An enhanced version of my personal developer portfolio showcasing technical skills, projects, education, certifications, and professional experience.

### Features

- Responsive and mobile-friendly design
- Dark and light theme switching
- Persistent theme preferences
- Interactive project detail modals
- Smooth scrolling navigation
- Mobile hamburger menu
- Typing and scroll reveal animations
- Professional project showcase
- GitHub Pages deployment

### Technologies

- React
- Vite
- JavaScript
- CSS3
- Lucide React

### Project Links

- [View Source Code](./Task-01-Developer-Portfolio)
- [Project Documentation](./Task-01-Developer-Portfolio/README.md)
- [Live Demo](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/)

### Run Locally

```bash
cd Task-01-Developer-Portfolio
npm install
npm run dev
```

---

## Task 02 – TaskFlow: Dynamic Task Manager

**Organize. Focus. Achieve.**

TaskFlow is a modern and responsive productivity application designed to help users organize daily activities, manage deadlines, prioritize tasks, and track productivity through an interactive dashboard.

### Features

- Create, read, update, and delete tasks
- Mark tasks as completed or pending
- Organize tasks into Personal, University, Work, and Other categories
- Assign Low, Medium, and High priority levels
- Set due dates and identify overdue tasks
- Search tasks by title and description
- Filter tasks by status, category, and priority
- Sort tasks by creation date, due date, priority, and alphabetical order
- Overview, All Tasks, Today, Upcoming, and Completed views
- Interactive productivity dashboard
- Task completion statistics and progress tracking
- Light and dark theme switching
- Persistent task and theme storage using localStorage
- Smooth animations and transitions
- Responsive desktop, tablet, and mobile layouts
- Keyboard-accessible dialogs
- Delete confirmation dialogs
- Custom application branding and favicon
- GitHub Pages deployment

### Technologies

- React
- Vite
- JavaScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Browser localStorage
- GitHub Actions
- GitHub Pages

### Application Architecture

TaskFlow follows a modular, component-based frontend architecture with reusable components, custom React hooks, utility functions, and centralized application state.

The application does not require a backend server or an external database. Task data and theme preferences are stored locally in the user's browser.

### Testing and Validation

- ESLint code quality checks passed
- Production build completed successfully
- Functional testing completed
- Keyboard accessibility testing completed
- Responsive design testing completed
- Dependency audit reported zero known vulnerabilities at the time of testing
- Live deployment testing completed

### Project Links

- [View Source Code](./Task-02-TaskFlow)
- [Project Documentation](./Task-02-TaskFlow/README.md)
- [Live Demo](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/taskflow/)

### Run Locally

```bash
cd Task-02-TaskFlow
npm install
npm run dev
```

---

## Task 03 – SkyCast: Weather Forecast Application

SkyCast is a planned responsive weather forecast application designed to provide current weather information and multi-day forecasts for cities worldwide.

### Planned Features

- Global city search
- Current weather conditions
- Temperature and weather condition icons
- Humidity information
- Wind speed information
- Atmospheric pressure
- Five-day weather forecast
- Weather API integration
- Loading indicators and error handling
- Responsive user interface

### Development Status

Development planned.

---

## Repository Structure

```text
Datheon_Full_Stack_Web_Development_Internship/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── Task-01-Developer-Portfolio/
├── Task-02-TaskFlow/
├── .gitignore
└── README.md
```

The SkyCast project directory will be added during Task 03 development.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship.git
```

```bash
cd Datheon_Full_Stack_Web_Development_Internship
```

Navigate to the relevant project directory, install its dependencies, and start the development server.

## Code Quality

Each developed project can be checked using:

```bash
npm run lint
```

Create a production build using:

```bash
npm run build
```

Check dependencies for known security vulnerabilities:

```bash
npm audit
```

## Deployment

The completed projects are hosted using GitHub Pages.

GitHub Actions is used to automate the build and deployment process. Each application is maintained in a separate project directory within this repository and deployed to an independent URL path.

| Project | Deployment Path | Status |
|---|---|---|
| Developer Portfolio | `/portfolio/` | Live |
| TaskFlow | `/taskflow/` | Live |
| SkyCast | `/skycast/` | Planned |

### Automated Deployment Workflow

1. Checkout the GitHub repository.
2. Configure the Node.js environment.
3. Install project dependencies.
4. Generate production builds.
5. Prepare the deployment directory.
6. Upload the deployment artifact.
7. Deploy applications to GitHub Pages.

The deployment workflow runs automatically whenever changes are pushed to the main branch. Manual deployment is also supported through GitHub Actions.

## Learning Outcomes

- Modern frontend application development
- Responsive and mobile-first UI design
- Component-based application architecture
- React state management and custom hooks
- Browser-based data persistence
- CRUD application development
- Search, filtering, and sorting functionality
- Task management and productivity tracking
- UI animations and accessibility improvements
- Application branding and metadata configuration
- Functional and responsive testing
- Dependency security auditing
- Git and GitHub version control
- Automated deployment using GitHub Actions and GitHub Pages
- Technical documentation and project organization

## Author

**Charuni Hansika**

Computer Science Undergraduate  
University of Ruh