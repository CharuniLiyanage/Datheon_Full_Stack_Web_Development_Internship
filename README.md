# Datheon – Full Stack Web Development Internship

This repository contains the projects developed as part of the Datheon Full Stack Web Development Internship, demonstrating practical skills in modern web development, responsive UI design, REST API integration, application logic, data visualization, performance optimization, and automated deployment.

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
| Task 03 | SkyCast – Weather Forecast Application | Completed – Deployment Pending |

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

### Testing and Validation

- ESLint code quality checks passed
- Production build completed successfully
- Production build warnings resolved
- Dependency security audit completed
- Production preview testing completed
- Weather API integration tested
- Application navigation tested
- Interactive weather charts tested
- City search and comparison tested
- Favorite city management tested
- Theme and temperature unit switching tested
- Browser storage persistence tested
- Responsive design tested
- Custom branding and favicon verified

### Weather Data Provider

Weather information is provided by [Open-Meteo](https://open-meteo.com/).

SkyCast is intended for educational and informational purposes. Weather forecasts are estimates and should not replace official severe weather warnings.

### Project Links

- [View Source Code](./Task-03-SkyCast)
- [Project Documentation](./Task-03-SkyCast/README.md)
- Live Demo – Coming Soon

### Run Locally

```bash
cd Task-03-SkyCast
npm install
npm run dev
```

### Application Version

**Version:** 1.0.0

**Development Status:** Completed

**Deployment Status:** Pending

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
│   ├── vite.config.js
│   └── README.md
│
├── Task-02-TaskFlow/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
├── Task-03-SkyCast/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
├── .gitignore
└── README.md
```

Each application is maintained independently with its own source code, dependencies, configuration, and project documentation.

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

Navigate to the relevant project directory, install its dependencies, and start the development server.

```bash
npm install
npm run dev
```

## Code Quality

Each developed project can be checked using:

```bash
npm run lint
```

Create a production build using:

```bash
npm run build
```

Preview the production build using:

```bash
npm run preview
```

Check dependencies for known security vulnerabilities:

```bash
npm audit
```

## Deployment

GitHub Pages is used as the hosting platform for the internship projects.

GitHub Actions automates the build and deployment process. Each application is maintained in a separate project directory within this repository and deployed to an independent URL path.

| Project | Deployment Path | Status |
|---|---|---|
| Developer Portfolio | `/portfolio/` | Live |
| TaskFlow | `/taskflow/` | Live |
| SkyCast | `/skycast/` | Pending |

### Automated Deployment Workflow

1. Checkout the GitHub repository.
2. Configure the Node.js environment.
3. Install project dependencies.
4. Generate production builds.
5. Prepare the deployment directory.
6. Upload the deployment artifact.
7. Deploy applications to GitHub Pages.

The deployment workflow runs automatically whenever changes are pushed to the main branch. Manual deployment is also supported through GitHub Actions.

The workflow will be extended to include SkyCast before its production deployment.

## Learning Outcomes

Through this internship, I gained practical experience in:

- Modern frontend application development
- Responsive and mobile-first UI design
- Component-based application architecture
- React Hooks and Context API
- Global application state management
- Browser-based data persistence
- CRUD application development
- Search, filtering, and sorting functionality
- Task management and productivity tracking
- REST API integration
- Asynchronous data fetching
- API error handling and loading states
- Interactive data visualization
- Client-side routing
- Weather data processing and presentation
- Application caching strategies
- UI animations and accessibility improvements
- Application branding and metadata configuration
- Lazy loading and route-based code splitting
- Frontend performance optimization
- Functional and responsive testing
- Dependency security auditing
- Git and GitHub version control
- Automated deployment using GitHub Actions and GitHub Pages
- Technical documentation and project organization

## Author

**Charuni Hansika**

Computer Science Undergraduate  
University of Ruhuna, Sri Lanka

- [GitHub](https://github.com/CharuniLiyanage)
- [LinkedIn](https://www.linkedin.com/in/charuni-hansika/)
- [Personal Portfolio](https://charuniliyanage.github.io/charuni-portfolio/)

## Acknowledgements

- Datheon – Full Stack Web Development Internship opportunity
- Open-Meteo – Weather and geocoding API services
- React and Vite communities
- Tailwind CSS
- Framer Motion
- Lucide React
- Recharts
- GitHub Actions and GitHub Pages

---

Developed as part of the **Datheon Full Stack Web Development Internship – December 2026**.