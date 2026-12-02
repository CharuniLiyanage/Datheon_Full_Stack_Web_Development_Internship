# Personal Developer Portfolio

A modern, responsive personal portfolio website developed
to showcase my technical skills, software projects, education,
work experience, and professional certifications.

## Live Demo

[View Live Portfolio](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/portfolio/)

## Features

- Responsive design for desktop, tablet, and mobile devices
- Dark and light theme switching
- Theme preference persistence using Local Storage
- Smooth scrolling navigation
- Mobile-friendly hamburger menu
- Interactive project cards
- Project details modal popups
- Project technology stacks and external links
- Animated hero section
- Skills, education, experience, and certification sections
- Contact information and professional social links
- Keyboard-accessible interactive elements

## Technologies Used

| Technology | Purpose |
|------------|---------|
| React | Component-based frontend development |
| Vite | Development environment and build tool |
| JavaScript | Application logic and interactivity |
| HTML5 | Semantic page structure |
| CSS3 | Styling, animations, and responsive design |
| Lucide React | User interface icons |
| Local Storage | Theme preference persistence |
| GitHub Pages | Website deployment |
| Git & GitHub | Version control |

## Project Architecture

The application follows a component-based frontend architecture,
allowing individual sections to be developed and maintained
independently.

```text
charuni-portfolio/
├── public/
│   └── images/
├── src/
│   ├── assets/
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
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── styles.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

### Architecture Overview

- **App Component:** Manages the main application layout
  and theme state.
- **Header Component:** Handles navigation, mobile menu,
  and theme switching.
- **Projects Component:** Displays project information
  and manages interactive project detail modals.
- **Section Components:** Organize portfolio content into
  reusable and maintainable components.
- **Stylesheet:** Handles global styling, responsive layouts,
  animations, and theme-specific styles.
- **Local Storage:** Stores the selected theme preference.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/CharuniLiyanage/charuni-portfolio.git
```

### 2. Navigate to the project directory

```bash
cd charuni-portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The production files are generated in the `dist` directory.

## Deployment

The portfolio is hosted using GitHub Pages.

Live URL:
https://charuniliyanage.github.io/charuni-portfolio/

## Internship Task

This existing personal portfolio was enhanced for Task 01
of the Datheon Full Stack Web Development Internship.

The enhancements include:

- Dark and light theme switching
- Persistent theme preferences
- Interactive project details modal popups
- Improved user interface and user experience

## Author

**Charuni Hansika Liyanage**

Computer Science Undergraduate  
Faculty of Science  
University of Ruhuna, Sri Lanka

GitHub: https://github.com/CharuniLiyanage

## Acknowledgements

- React
- Vite
- Lucide React
- GitHub Pages
- Datheon