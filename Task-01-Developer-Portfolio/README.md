# 💻 Personal Developer Portfolio

**Showcasing Skills. Building Solutions. Creating Opportunities.**

A modern, responsive personal developer portfolio website developed to showcase my technical skills, software projects, education, work experience, professional certifications, and career interests.

Developed as **Task 01 of the Datheon Full Stack Web Development Internship – December 2026**.

## 🌐 Live Demo

The internship version of the Developer Portfolio is successfully deployed on GitHub Pages.

**[🚀 Launch Developer Portfolio](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/)**

The application is automatically built and deployed using GitHub Actions.

## 📌 Project Overview

The Developer Portfolio provides a professional online presence where visitors can explore my technical background, academic qualifications, software development projects, certifications, and professional experience.

This project is an enhanced version of my existing personal portfolio, developed specifically to fulfill the requirements of Task 01 of the Datheon Full Stack Web Development Internship.

The enhanced version is maintained separately within the internship repository, preserving the original personal portfolio.

## 🎯 Project Objectives

- Create a professional and visually appealing developer portfolio.
- Showcase technical skills and software development projects.
- Implement a responsive and mobile-friendly user interface.
- Provide interactive project information and demonstrations.
- Implement customizable light and dark themes.
- Improve navigation and user experience.
- Apply component-based frontend development principles.
- Deploy the application using GitHub Actions and GitHub Pages.

## ✨ Key Features

### Responsive User Interface

- Responsive desktop, tablet, and mobile layouts
- Modern and professional visual design
- Mobile-friendly navigation
- Responsive project cards
- Consistent typography and spacing
- Smooth scrolling between portfolio sections

### Theme Management

- Light and dark theme switching
- Interactive theme toggle button
- Persistent theme preferences using localStorage
- Theme-specific colors and styling
- Automatic restoration of the saved theme when revisiting the website

### Interactive Project Showcase

- Professional project cards
- Interactive project detail modals
- Project descriptions and technology stacks
- Project preview images
- GitHub repository links where available
- Live application and demonstration links where available
- Keyboard-accessible modal interactions
- Smooth hover effects and transitions

### Navigation and User Experience

- Responsive navigation header
- Mobile hamburger menu
- Smooth section navigation
- Animated hero section
- Typing text animations
- Scroll reveal animations
- Interactive buttons and links
- Keyboard-accessible interactive elements

### Professional Information

- Personal introduction
- Technical skills
- Software development projects
- Academic qualifications
- Professional experience
- Certifications
- Contact information
- Professional social media links
- Curriculum vitae access

### Deployment and Development

- Component-based React architecture
- Custom portfolio branding
- Optimized production builds using Vite
- ESLint code quality validation
- Git and GitHub version control
- Automated deployment using GitHub Actions
- GitHub Pages production hosting

## 📱 Portfolio Sections

| Section | Description |
|---|---|
| Header | Responsive navigation, theme switching, and mobile menu |
| Hero | Professional introduction and animated career title |
| About | Personal background and professional interests |
| Skills | Technical skills organized into relevant categories |
| Projects | Software projects with interactive details and technology stacks |
| Education | Academic qualifications and university education |
| Experience | Professional and practical work experience |
| Certifications | Completed courses and professional certifications |
| Contact | Contact information and professional social links |

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | Component-based frontend development |
| Vite | Development environment and production build |
| JavaScript | Application logic and interactivity |
| HTML5 | Semantic page structure |
| CSS3 | Styling, animations, and responsive design |
| Lucide React | User interface icons |
| React Hooks | Application state and lifecycle management |
| localStorage | Theme preference persistence |
| ESLint | Code quality validation |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | Automated build and deployment |
| GitHub Pages | Production hosting |

## 🏗️ Application Architecture

The application follows a modular, component-based frontend architecture, allowing individual sections to be developed, updated, and maintained independently.

React components are used to separate portfolio sections, navigation functionality, project information, and user interface interactions.

Global styling and theme-specific CSS rules maintain a consistent visual appearance throughout the application.

### Project Structure

```text
Task-01-Developer-Portfolio/
├── public/
│   └── images/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── styles.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Architecture Overview

| Component | Responsibility |
|---|---|
| App.jsx | Manages the main application layout and theme state |
| Header.jsx | Handles navigation, mobile menu, and theme switching |
| Hero.jsx | Displays the professional introduction and animated title |
| About.jsx | Presents personal background and professional interests |
| Skills.jsx | Displays categorized technical skills |
| Projects.jsx | Displays project cards and interactive project detail modals |
| Education.jsx | Presents academic qualifications |
| Experience.jsx | Displays professional work experience |
| Certifications.jsx | Displays completed courses and certifications |
| Contact.jsx | Provides contact information and professional links |
| styles.css | Handles global styling, themes, animations, and responsive layouts |
| main.jsx | Application entry point |

### Application Flow

```text
User
  │
  ▼
React Application
  │
  ├── Navigation and Header
  │
  ├── Theme Management
  │       └── Browser localStorage
  │
  ├── Portfolio Sections
  │       ├── Hero
  │       ├── About
  │       ├── Skills
  │       ├── Education
  │       ├── Experience
  │       ├── Certifications
  │       └── Contact
  │
  └── Project Showcase
          ├── Project Cards
          ├── Project Detail Modals
          └── External Project Links
```

## 🌗 Theme Management

The portfolio supports both light and dark appearance modes.

Theme state is managed using React Hooks and applied through theme-specific CSS styling.

The selected theme is stored in browser localStorage, allowing the application to restore the user's preferred appearance when the website is refreshed or reopened.

### Theme Features

- Light mode
- Dark mode
- Interactive theme toggle
- Persistent theme preferences
- Theme-specific background colors
- Theme-specific text and card styling
- Smooth appearance transitions

The application does not require a backend server or database to manage theme preferences.

## 🖼️ Interactive Project Modals

The project showcase includes interactive modal popups that allow visitors to explore additional information about individual software projects without leaving the portfolio.

### Modal Features

- Project preview images
- Detailed project descriptions
- Technology stack information
- GitHub repository links where available
- Live demonstration links where available
- Modal close functionality
- Escape key support
- Keyboard focus management
- Responsive modal layouts

The modal implementation uses native HTML dialog functionality together with React and CSS to provide an interactive project browsing experience.

## 📲 Responsive Design

The portfolio is designed to support multiple screen sizes.

| Device | Layout Features |
|---|---|
| Desktop | Full navigation, multi-column project layouts, and spacious content sections |
| Tablet | Adaptive layouts and responsive content spacing |
| Mobile | Hamburger navigation, stacked content, and mobile-friendly project cards |

Responsive CSS rules and flexible layouts ensure that portfolio content remains accessible across different devices.

## 🚀 Getting Started

### Prerequisites

- Node.js 22.12+ or a compatible newer version
- npm
- Git

### 1. Clone the Internship Repository

```bash
git clone https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship.git
```

### 2. Navigate to the Project Directory

```bash
cd Datheon_Full_Stack_Web_Development_Internship/Task-01-Developer-Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local development URL displayed in the terminal.

No API keys, environment variables, backend server, or database configuration are required.

## 📦 Available Commands

| Command | Description |
|---|---|
| npm install | Install project dependencies |
| npm run dev | Start the development server |
| npm run lint | Run ESLint code quality checks |
| npm run build | Generate an optimized production build |
| npm run preview | Preview the production build locally |
| npm audit | Check dependencies for known security vulnerabilities |

## ⚡ Production Build

Generate an optimized production build:

```bash
npm run build
```

The production files are generated in the `dist` directory.

Preview the production build locally:

```bash
npm run preview
```

### Production Build Features

- Optimized JavaScript bundles
- Minified CSS and JavaScript
- Production asset processing
- Static website generation through Vite
- GitHub Pages-compatible asset paths

## 🧪 Testing and Code Quality

The application has undergone development testing, production build verification, responsive design testing, and live deployment testing.

### Testing and Validation

| Test | Status |
|---|---|
| ESLint validation | Passed |
| Production build | Passed |
| Website loading | Passed |
| Project image loading | Passed |
| Light and dark theme switching | Passed |
| Interactive project detail modals | Passed |
| Mobile responsive layout | Passed |
| Curriculum vitae access | Passed |
| GitHub Actions deployment | Passed |
| Live deployment testing | Passed |
| Dependency security audit (December 2, 2026) | 0 reported vulnerabilities |
| Post-update regression testing | Passed |

### Code Quality Practices

- Reusable React components
- Separation of application responsibilities
- Organized project structure
- Meaningful component and variable names
- React Hooks for application state management
- Semantic HTML elements
- Responsive CSS styling
- Keyboard-accessible interactive elements
- ESLint validation
- Git-based version control

### Dependency Security

Dependency security checks can be performed using:

```bash
npm audit
```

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

## 🔒 Privacy and Data Storage

The Developer Portfolio does not require user registration, authentication, a backend server, or an external database.

The selected theme preference is stored locally in the user's browser using localStorage.

External project links and professional social media links direct users to their respective platforms, which may have their own privacy policies.

## 🌐 Deployment

The internship version of the Developer Portfolio is hosted on GitHub Pages and uses GitHub Actions for automated continuous deployment.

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
| Deployment Directory | /portfolio/ |
| Deployment Status | Live |

### Vite Deployment Configuration

The application uses the following base path for deployment within the internship repository:

```javascript
base: "/Datheon_Full_Stack_Web_Development_Internship/portfolio/"
```

This configuration allows application assets to load correctly when the portfolio is hosted within a GitHub Pages repository subdirectory.

### Automated Deployment Workflow

The deployment workflow is maintained in the root internship repository.

```text
.github/workflows/deploy.yml
```

The automated deployment process includes:

1. Checkout the GitHub repository.
2. Configure the Node.js environment.
3. Configure GitHub Pages.
4. Install project dependencies.
5. Generate the production build.
6. Copy production files to the combined deployment directory.
7. Upload the GitHub Pages deployment artifact.
8. Deploy the application to GitHub Pages.

The deployment workflow runs automatically whenever changes are pushed to the main branch.

Manual deployment is also supported through GitHub Actions.

### Production URL

[https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/)

## 📋 Internship Task Requirements

This existing personal developer portfolio was enhanced to fulfill Task 01 of the Datheon Full Stack Web Development Internship.

### Requirements and Implementation

| Requirement | Implementation Status |
|---|---|
| Professional developer portfolio | Completed |
| Responsive and mobile-first layout | Completed |
| Dark and light theme toggle | Completed |
| Smooth scrolling navigation | Completed |
| Semantic portfolio sections | Completed |
| Mobile hamburger menu | Completed |
| Interactive project detail modals | Completed |
| Public GitHub repository | Completed |
| Project documentation | Completed |
| Live website deployment | Completed |

### Internship-Specific Enhancements

The following enhancements were introduced for the internship version:

- Light and dark theme switching
- Persistent theme preferences using localStorage
- Theme toggle integration into the navigation header
- Interactive project detail modal popups
- Expanded project descriptions and technology information
- Improved project card interactions
- Keyboard-accessible modal functionality
- Theme-specific styling improvements
- React Hook dependency improvements
- Updated project documentation
- Separate internship project directory
- GitHub Pages deployment configuration
- Automated deployment through GitHub Actions

The original personal portfolio is maintained separately from the enhanced internship version.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Modern frontend application development
- React component-based architecture
- Reusable user interface component development
- React Hooks and state management
- Light and dark theme implementation
- Browser-based data persistence
- CSS variables and theme-specific styling
- Responsive and mobile-first web design
- Interactive modal development
- Semantic HTML structure
- Keyboard accessibility
- User interface and user experience improvements
- CSS animations and transitions
- Professional project presentation
- Application debugging and testing
- ESLint code quality validation
- Production build preparation
- Git and GitHub version control
- Multi-project repository organization
- Automated deployment using GitHub Actions
- GitHub Pages hosting
- Technical documentation

## 📊 Project Information

| Item | Details |
|---|---|
| Project Name | Personal Developer Portfolio |
| Internship | Datheon Full Stack Web Development Internship |
| Task | Task 01 – Developer Portfolio |
| Project Type | Frontend Web Application |
| Development Approach | Enhancement of an existing personal project |
| Frontend Framework | React |
| Build Tool | Vite |
| Data Storage | Browser localStorage |
| Development Status | Completed |
| Functional Testing Status | Completed |
| Dependency Security Review | Completed |
| Deployment Status | Completed & Live |
| Hosting Platform | GitHub Pages |
| Internship Release | December 2026 |

## 🔗 Project Links

### Internship Portfolio

- [Live Internship Portfolio](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/)
- [Internship Portfolio Source Code](https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship/tree/main/Task-01-Developer-Portfolio)
- [Main Internship Repository](https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship)
- [GitHub Actions Workflows](https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship/actions)

### Original Personal Portfolio

- [Original Personal Portfolio](https://charuniliyanage.github.io/charuni-portfolio/)
- [Original Portfolio Repository](https://github.com/CharuniLiyanage/charuni-portfolio)

## 👩‍💻 Developer

**Charuni Hansika Liyanage**

Computer Science Undergraduate  
Department of Computer Science  
Faculty of Science  
University of Ruhuna, Sri Lanka

Aspiring Software Engineer

### Professional Profiles

- [GitHub](https://github.com/CharuniLiyanage)
- [LinkedIn](https://www.linkedin.com/in/charuni-hansika/)
- [Personal Portfolio](https://charuniliyanage.github.io/charuni-portfolio/)

## 🙏 Acknowledgements

- Datheon – Full Stack Web Development Internship opportunity
- React – Frontend application development
- Vite – Development environment and production build tools
- Lucide React – User interface icons
- ESLint – Code quality validation
- GitHub – Source code management
- GitHub Actions – Automated build and deployment
- GitHub Pages – Production hosting

---

**Personal Developer Portfolio | Showcasing Skills. Building Solutions. Creating Opportunities.**

Developed as part of the **Datheon Full Stack Web Development Internship – December 2026**.

