# Datheon – Full Stack Web Development Internship

This repository contains the projects developed as part of the Datheon Full Stack Web Development Internship, demonstrating practical skills in modern web development, responsive UI design, REST API integration, application logic, data visualization, performance optimization, and automated deployment.

All three selected internship projects have been successfully developed, tested, and deployed to GitHub Pages. A dedicated showcase landing page provides a central entry point to all three applications.

**[Explore the Internship Project Showcase](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/)**

## Internship Details

- **Organization:** Datheon
- **Program:** Full Stack Web Development Internship
- **Duration:** 4 Weeks
- **Start Date:** December 2, 2026
- **Deadline:** December 30, 2026
- **Batch:** 01 – Sri Lanka
- **Selected Projects:** 3
- **Completed Projects:** 3

## Projects

| Task | Project | Status |
|---|---|---|
| Task 01 | Developer Portfolio | Completed & Deployed |
| Task 02 | TaskFlow – Dynamic Task Manager | Completed & Deployed |
| Task 03 | SkyCast – Weather Forecast Application | Completed & Deployed |

## Live Demos

| Project | Live Demo |
|---|---|
| Internship Showcase | [Explore All Projects](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/) |
| Developer Portfolio | [View Live Portfolio](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/) |
| TaskFlow | [Launch TaskFlow](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/taskflow/) |
| SkyCast | [Launch SkyCast](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/skycast/) |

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
- Browser localStorage
- GitHub Actions
- GitHub Pages

### Application Architecture

The Developer Portfolio follows a component-based frontend architecture with reusable React components for navigation, hero content, project showcases, skills, education, and professional information.

Theme preferences are stored locally in the browser, allowing users to maintain their selected appearance across sessions.

Interactive project modals provide detailed project information without requiring navigation to separate pages.

### Testing and Validation

- ESLint code quality checks passed
- Production build completed successfully
- Theme switching tested
- Theme persistence tested
- Project detail modals tested
- Mobile navigation tested
- Responsive design tested
- Project images and external links verified
- Live deployment testing completed
- Dependency security review completed; zero vulnerabilities reported on December 2, 2026
- Post-update regression testing and redeployment completed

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
- ESLint
- GitHub Actions
- GitHub Pages

### Application Architecture

TaskFlow follows a modular, component-based frontend architecture with reusable components, custom React hooks, utility functions, and centralized application state.

The application does not require a backend server or an external database. Task data and theme preferences are stored locally in the user's browser.

### Application Views

| View | Description |
|---|---|
| Overview | Productivity dashboard with task statistics and progress |
| All Tasks | Manage all created tasks |
| Today | View tasks scheduled for the current day |
| Upcoming | View tasks with upcoming due dates |
| Completed | View completed tasks |

### Testing and Validation

- ESLint code quality checks passed
- Production build completed successfully
- CRUD functionality tested
- Task completion and status management tested
- Search, filtering, and sorting tested
- Due date and overdue task handling tested
- Dashboard statistics tested
- Keyboard accessibility testing completed
- Responsive design testing completed
- localStorage persistence tested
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

**Your sky. Your forecast. Anywhere.**

SkyCast is a modern, responsive weather forecasting application that provides worldwide weather information, detailed forecasts, interactive weather charts, city comparisons, and personalized weather experiences.

The application integrates the Open-Meteo Weather API and Geocoding API to retrieve weather information for cities around the world.

### Features

- Worldwide city search with autocomplete suggestions
- Current weather conditions
- Dynamic weather icons and backgrounds
- Current temperature and feels-like temperature
- Daily maximum and minimum temperatures
- Five-day weather forecast
- 24-hour weather forecast
- Humidity, wind speed, and atmospheric pressure
- UV index and cloud cover information
- Sunrise and sunset information
- Precipitation probability
- Interactive temperature and precipitation charts
- Explore 24 popular cities across six continents
- Continent-based city filtering
- Side-by-side weather comparison between two cities
- Favorite city management
- Recent search history
- Celsius and Fahrenheit temperature switching
- Light and dark theme switching
- Customizable default location
- Persistent user preferences using localStorage
- Weather data refresh functionality
- Loading indicators and error handling
- Responsive desktop, tablet, and mobile layouts
- Smooth animations and transitions
- Custom application branding and favicon
- Route-based lazy loading and code splitting
- Automated GitHub Pages deployment

### Application Pages

| Page | Description |
|---|---|
| Home | Current weather dashboard, forecasts, and weather highlights |
| Forecast | Detailed weather forecasts and interactive charts |
| Explore | Discover and compare weather conditions across worldwide cities |
| Favorites | Save and manage favorite weather locations |
| Settings | Customize themes, temperature units, default locations, and stored data |
| About | Application information, technologies, and developer details |

### Technologies

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Recharts
- Open-Meteo Weather API
- Open-Meteo Geocoding API
- React Context API
- Browser localStorage
- ESLint
- GitHub Actions
- GitHub Pages

### Application Architecture

SkyCast follows a modular, component-based architecture that separates user interface components, global application state, API services, custom hooks, and utility functions.

React Context API manages shared application state, including selected locations, weather information, theme preferences, temperature units, and favorite cities.

Custom React hooks handle asynchronous weather data fetching, browser storage, and temporary caching of multi-city weather information.

The application uses React Router with hash-based navigation for compatibility with GitHub Pages hosting.

SkyCast does not require a backend server, external database, or API key for its selected non-commercial weather API service.

### Performance Optimization

SkyCast implements React Lazy Loading, Suspense, and route-based code splitting to reduce the initial JavaScript bundle size.

| Metric | Before Optimization | After Optimization |
|---|---:|---:|
| Main JavaScript bundle | 1,023.55 kB | 468.67 kB |
| Gzipped main JavaScript bundle | 294.88 kB | 148.65 kB |
| Build time | 1.46 seconds | 1.27 seconds |
| Build warnings | 1 | 0 |
| ESLint errors | 0 | 0 |

The main JavaScript bundle size was reduced by approximately **54.2%**.

Additional pages and their associated dependencies are loaded on demand, reducing the amount of JavaScript required during the initial application load.

### Optimization Techniques

- Route-based code splitting
- React lazy loading
- Suspense loading states
- Debounced city search requests
- Request cancellation using AbortController
- Temporary caching of multi-city weather information
- Reusable React components
- Optimized production builds using Vite

### Testing and Validation

- ESLint code quality checks passed
- Production build completed successfully
- Production build warnings resolved
- Dependency security audit completed
- Production preview testing completed
- Weather API integration tested
- Worldwide city search tested
- Current weather information tested
- Five-day and hourly forecasts tested
- Application navigation tested
- Interactive weather charts tested
- Explore page functionality tested
- Continent filtering tested
- City search and comparison tested
- Favorite city management tested
- Recent search history tested
- Theme and temperature unit switching tested
- Settings and default location tested
- Browser storage persistence tested
- Responsive design tested
- Custom branding and favicon verified
- Browser console verification completed
- GitHub Actions deployment completed
- Live deployment testing completed

### Weather Data Provider

Weather information is provided by [Open-Meteo](https://open-meteo.com/).

The application integrates the following services:

| API | Purpose |
|---|---|
| Open-Meteo Forecast API | Current weather conditions and forecasts |
| Open-Meteo Geocoding API | Worldwide city search and geographic coordinates |

SkyCast is intended for educational and informational purposes. Weather forecasts are estimates and should not replace official severe weather warnings.

### Project Links

- [View Source Code](./Task-03-SkyCast)
- [Project Documentation](./Task-03-SkyCast/README.md)
- [Live Demo](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/skycast/)

### Run Locally

```bash
cd Task-03-SkyCast
npm install
npm run dev
```

No API key or environment variable configuration is required.

### Application Version

- **Version:** 1.0.0
- **Development Status:** Completed
- **Testing Status:** Completed
- **Deployment Status:** Completed & Live
- **Hosting Platform:** GitHub Pages

---

## Internship Project Showcase

The showcase is a standalone landing page that brings all three selected projects together in one place. It is a supplementary website, not an additional internship task.

### Features

- Modern dark theme with project-specific accent colors
- Project preview images and feature summaries
- Direct links to live applications and source code
- Technology stack overview
- Selected project completion statistics
- Internship and developer information
- Responsive navigation and mobile layouts
- Scroll reveal animations and back-to-top navigation
- Reduced-motion support and image fallback handling

### Technologies

- HTML5, CSS3, and vanilla JavaScript
- Lucide icons and Google Fonts
- GitHub Actions and GitHub Pages

### Project Links

- [Showcase Source Code](./showcase)
- [Live Showcase](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/)

### Run Locally

Open `showcase/index.html` in a browser. No npm installation or build step is required for the showcase. Internet access is required for external fonts, icons, and live application links.

---

## Repository Structure

```text
Datheon_Full_Stack_Web_Development_Internship/
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── Task-01-Developer-Portfolio/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
│
├── Task-02-TaskFlow/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
│
├── Task-03-SkyCast/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
│
├── showcase/
│   ├── assets/
│   │   ├── portfolio.png
│   │   ├── taskflow.png
│   │   └── skycast.png
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md
```

Each application is maintained independently with its own source code, dependencies, configuration, and project documentation.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend Framework | React |
| Static Showcase | HTML5, CSS3, Vanilla JavaScript |
| Programming Language | JavaScript |
| Styling | CSS3, Tailwind CSS |
| Build Tool | Vite |
| Routing | React Router |
| Animations | Framer Motion, CSS Animations |
| Icons | Lucide React, Lucide |
| Data Visualization | Recharts |
| API Integration | Open-Meteo Weather and Geocoding APIs |
| State Management | React Hooks, Context API |
| Data Persistence | Browser localStorage |
| Code Quality | ESLint |
| Version Control | Git |
| Repository Hosting | GitHub |
| CI/CD | GitHub Actions |
| Application Hosting | GitHub Pages |

## Getting Started

### Prerequisites

- Node.js 22.12+ or a compatible newer version
- npm
- Git
- Internet connection for weather API requests

### Clone the Repository

```bash
git clone https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship.git
```

Navigate to the repository:

```bash
cd Datheon_Full_Stack_Web_Development_Internship
```

Navigate to the relevant project directory.

For example, to run SkyCast:

```bash
cd Task-03-SkyCast
```

Install project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL displayed in the terminal.

## Available Commands

Run the following commands from the relevant project directory.

| Command | Description |
|---|---|
| npm install | Install project dependencies |
| npm run dev | Start the development server |
| npm run lint | Run ESLint code quality checks |
| npm run build | Generate a production build |
| npm run preview | Preview the production build |
| npm audit | Check dependencies for known security vulnerabilities |

## Code Quality

Each project follows a component-based architecture with an emphasis on reusable components, maintainable code, responsive layouts, and organized project structures.

### Validation Activities

- ESLint code quality checks
- Production build verification
- Functional application testing
- Responsive layout testing
- Browser storage testing
- Application navigation testing
- User interface testing
- Dependency security auditing
- Live deployment testing

### Project Validation Summary

| Validation | Portfolio | TaskFlow | SkyCast |
|---|---|---|---|
| ESLint | Passed | Passed | Passed |
| Production Build | Passed | Passed | Passed |
| Functional Testing | Completed | Completed | Completed |
| Responsive Testing | Completed | Completed | Completed |
| GitHub Pages Deployment | Successful | Successful | Successful |
| Live Website Testing | Completed | Completed | Completed |

### Portfolio Dependency Security Review

The dependency security review was completed on December 2, 2026. The initial audit reported four vulnerabilities (one critical and three moderate), involving `cross-spawn`, `minimatch`, `@eslint/config-array`, and `eslint`.

The reported issues were resolved using `npm audit fix` without forced updates. A subsequent `npm audit` reported zero vulnerabilities across 192 audited packages.

| Validation | Result |
|---|---|
| Initial reported vulnerabilities | 4 |
| Reported vulnerabilities after remediation | 0 |
| ESLint validation | Passed |
| Production build | Passed |
| Regression testing | Passed |
| GitHub Pages redeployment | Successful |

The audit result reflects known dependency vulnerabilities at the time of testing and does not guarantee the absence of all security risks.

Final cross-site quality assurance remains pending.

## Data Storage and Privacy

The three applications are implemented as frontend web applications without requiring a dedicated backend server or external database.

Browser localStorage is used to persist application-specific information.

| Project | Stored Information |
|---|---|
| Developer Portfolio | Theme preferences |
| TaskFlow | Tasks and theme preferences |
| SkyCast | Selected locations, favorite cities, recent searches, theme preferences, and temperature units |

SkyCast sends city search queries and geographic coordinates to Open-Meteo to retrieve weather information.

## Deployment

All three internship projects and the supplementary showcase landing page are hosted using GitHub Pages.

GitHub Actions automates the build and deployment process. Each application is maintained in a separate project directory within this repository and deployed to an independent URL path.

### Deployment Information

| Item | Details |
|---|---|
| Hosting Platform | GitHub Pages |
| CI/CD Platform | GitHub Actions |
| Production Branch | main |
| Build Tool | Vite |
| Node.js Version | 22 |
| Build Command | npm run build |
| Build Output | dist |
| Workflow File | .github/workflows/deploy.yml |
| Deployed Applications | 3 |
| Supplementary Showcase | 1 static landing page |

### Deployment Paths

| Project | Deployment Path | Status |
|---|---|---|
| Internship Showcase | `/` | Live |
| Developer Portfolio | `/portfolio/` | Live |
| TaskFlow | `/taskflow/` | Live |
| SkyCast | `/skycast/` | Live |

### Automated Deployment Workflow

1. Checkout the GitHub repository.
2. Configure the Node.js environment.
3. Configure GitHub Pages.
4. Install Developer Portfolio dependencies.
5. Generate the Developer Portfolio production build.
6. Install TaskFlow dependencies.
7. Generate the TaskFlow production build.
8. Install SkyCast dependencies.
9. Generate the SkyCast production build.
10. Prepare the combined deployment directory.
11. Copy the static showcase files into the deployment root.
12. Copy each application build into its respective deployment subdirectory.
13. Upload the GitHub Pages deployment artifact.
14. Deploy the showcase and all three applications to GitHub Pages.

The deployment workflow runs automatically whenever changes are pushed to the main branch.

Manual deployment is also supported through GitHub Actions.

### Deployment Architecture

```text
GitHub Repository
        │
        ▼
GitHub Actions Workflow
        │
        ├── Install & Build Developer Portfolio
        │
        ├── Install & Build TaskFlow
        │
        ├── Install & Build SkyCast
        │
        └── Copy Static Showcase
        │
        ▼
Combined Deployment Artifact
        │
        ▼
GitHub Pages
        │
        ├── / (Internship Showcase)
        ├── /portfolio/
        ├── /taskflow/
        └── /skycast/
```

### Deployment Links

- [Internship Showcase](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/)
- [GitHub Actions Workflows](https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship/actions)
- [Developer Portfolio](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/)
- [TaskFlow](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/taskflow/)
- [SkyCast](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/skycast/)

## Learning Outcomes

Through these internship projects, I gained practical experience in:

- Modern frontend application development
- Responsive and mobile-first UI design
- Component-based application architecture
- Reusable UI component development
- React Hooks and Context API
- Global application state management
- Browser-based data persistence
- CRUD application development
- Search, filtering, and sorting functionality
- Task management and productivity tracking
- REST API integration
- Asynchronous data fetching
- API error handling and loading states
- API request optimization
- Interactive data visualization
- Client-side routing
- Weather data processing and presentation
- Application caching strategies
- UI animations and accessibility improvements
- Light and dark theme implementation
- Application branding and metadata configuration
- Lazy loading and route-based code splitting
- Frontend performance optimization
- Functional and responsive testing
- Dependency security auditing
- Git and GitHub version control
- Automated deployment using GitHub Actions and GitHub Pages
- Multi-project repository management
- Technical documentation and project organization

## Project Completion Summary

| Item | Status |
|---|---|
| Task 01 – Developer Portfolio | Completed |
| Task 02 – TaskFlow | Completed |
| Task 03 – SkyCast | Completed |
| Application Development | Completed |
| Functional Testing | Completed |
| Responsive Design Testing | Completed |
| Production Builds | Completed |
| Individual Project Documentation | Completed |
| Showcase Landing Page | Completed & Deployed |
| Portfolio Dependency Security Review | Completed – 0 reported vulnerabilities |
| Final Cross-Site Quality Assurance | Pending |
| Final Internship Submission | Pending |
| Automated Deployment | Completed |
| Live Website Testing | Completed |

**Selected Projects Completed: 3/3**

This reflects project completion, not completion or certification of the internship program.

## Author

**Charuni Hansika**

Computer Science Undergraduate  
University of Ruhuna, Sri Lanka

Aspiring Software Engineer

- [GitHub](https://github.com/CharuniLiyanage)
- [LinkedIn](https://www.linkedin.com/in/charuni-hansika/)
- [Personal Portfolio](https://charuniliyanage.github.io/charuni-portfolio/)

## Acknowledgements

- Datheon – Full Stack Web Development Internship opportunity
- Open-Meteo – Weather and geocoding API services
- React and Vite communities
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Recharts
- GitHub Actions and GitHub Pages

---

Developed as part of the **Datheon Full Stack Web Development Internship – December 2026**.

**Three Projects. One Repository. Practical Learning.**

