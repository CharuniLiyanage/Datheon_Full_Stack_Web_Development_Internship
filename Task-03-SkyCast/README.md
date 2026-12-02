# 🌤️ SkyCast – Global Weather Forecast Application

**Your sky. Your forecast. Anywhere.**

SkyCast is a modern, responsive weather forecasting application that provides worldwide weather information, detailed forecasts, interactive weather charts, city comparisons, and personalized weather experiences.

Developed as **Task 03 of the Datheon Full Stack Web Development Internship – December 2026**.

## 📌 Project Overview

SkyCast allows users to explore current weather conditions and forecasts for cities worldwide through a clean, interactive, and user-friendly interface.

The application integrates the Open-Meteo Weather API and Geocoding API to retrieve weather information without requiring an API key.

## ✨ Key Features

- Worldwide city search
- Current weather conditions
- 5-day weather forecast
- 24-hour weather forecast
- Dynamic weather icons and backgrounds
- Temperature and precipitation charts
- Humidity, wind speed, and atmospheric pressure
- UV index, cloud cover, sunrise, and sunset
- Explore 24 popular cities across six continents
- Continent-based city filtering
- Side-by-side city weather comparison
- Favorite city management
- Recent search history
- Celsius and Fahrenheit temperature units
- Light and dark themes
- Customizable default location
- Persistent user preferences using LocalStorage
- Loading indicators and error handling
- Responsive desktop, tablet, and mobile interfaces
- Route-based lazy loading and code splitting

## 📱 Application Pages

| Page | Description |
|---|---|
| Home | Current weather dashboard and weather highlights |
| Forecast | Detailed forecasts and interactive weather charts |
| Explore | Discover and compare worldwide cities |
| Favorites | Save and manage favorite weather locations |
| Settings | Customize themes, temperature units, locations, and saved data |
| About | Application information, technologies, and developer details |

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend application development |
| Vite | Development server and production build |
| Tailwind CSS | Responsive styling |
| React Router | Client-side navigation |
| Framer Motion | Animations and transitions |
| Lucide React | Application icons |
| Recharts | Interactive weather charts |
| Open-Meteo API | Weather information |
| Open-Meteo Geocoding API | Worldwide city search |
| Context API | Global state management |
| LocalStorage | Persistent preferences and saved locations |
| ESLint | Code quality checking |
| GitHub Pages | Planned production hosting |

## 🏗️ Application Architecture

SkyCast follows a modular, component-based architecture with separation of UI components, application state, API services, custom hooks, and utility functions.

### Project Structure

```text
Task-03-SkyCast/
├── public/
│   └── skycast.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── charts/
│   │   ├── common# 🌤️ SkyCast – Global Weather Forecast Application

**Your sky. Your forecast. Anywhere.**

SkyCast is a modern, responsive weather forecasting application that provides worldwide weather information, detailed forecasts, interactive weather charts, city comparisons, and personalized weather experiences.

Developed as **Task 03 of the Datheon Full Stack Web Development Internship – December 2026**.

## 📌 Project Overview

SkyCast allows users to explore current weather conditions and forecasts for cities worldwide through a clean, interactive, and user-friendly interface.

The application integrates the Open-Meteo Weather API and Geocoding API to retrieve weather information without requiring an API key.

## ✨ Key Features

- Worldwide city search
- Current weather conditions
- 5-day weather forecast
- 24-hour weather forecast
- Dynamic weather icons and backgrounds
- Temperature and precipitation charts
- Humidity, wind speed, and atmospheric pressure
- UV index, cloud cover, sunrise, and sunset
- Explore 24 popular cities across six continents
- Continent-based city filtering
- Side-by-side city weather comparison
- Favorite city management
- Recent search history
- Celsius and Fahrenheit temperature units
- Light and dark themes
- Customizable default location
- Persistent user preferences using LocalStorage
- Loading indicators and error handling
- Responsive desktop, tablet, and mobile interfaces
- Route-based lazy loading and code splitting

## 📱 Application Pages

| Page | Description |
|---|---|
| Home | Current weather dashboard and weather highlights |
| Forecast | Detailed forecasts and interactive weather charts |
| Explore | Discover and compare worldwide cities |
| Favorites | Save and manage favorite weather locations |
| Settings | Customize themes, temperature units, locations, and saved data |
| About | Application information, technologies, and developer details |

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend application development |
| Vite | Development server and production build |
| Tailwind CSS | Responsive styling |
| React Router | Client-side navigation |
| Framer Motion | Animations and transitions |
| Lucide React | Application icons |
| Recharts | Interactive weather charts |
| Open-Meteo API | Weather information |
| Open-Meteo Geocoding API | Worldwide city search |
| Context API | Global state management |
| LocalStorage | Persistent preferences and saved locations |
| ESLint | Code quality checking |
| GitHub Pages | Planned production hosting |

## 🏗️ Application Architecture

SkyCast follows a modular, component-based architecture with separation of UI components, application state, API services, custom hooks, and utility functions.

### Project Structure

```text
Task-03-SkyCast/
├── public/
│   └── skycast.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── charts/
│   │   ├── common/
│   │   ├── explore/
│   │   ├── favorites/
│   │   ├── layout/
│   │   ├── settings/
│   │   └── weather/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ForecastPage.jsx
│   │   ├── Explore.jsx
│   │   ├── Favorites.jsx
│   │   ├── Settings.jsx
│   │   └── About.jsx
│   ├── services/
│   │   └── weatherApi.js
│   ├── utils/
│   │   └── weatherUtils.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22.12+ or a compatible newer version
- npm
- Git
- Internet connection for weather API requests

### Installation

Clone the repository:

```bash
git clone https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship.git
```

Navigate to the SkyCast project:

```bash
cd Datheon_Full_Stack_Web_Development_Internship/Task-03-SkyCast
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

No API key or environment variable configuration is required.

## 📦 Available Scripts

| Command | Description |
|---|---|
| npm run dev | Start the development server |
| npm run lint | Run ESLint code quality checks |
| npm run build | Generate the production build |
| npm run preview | Preview the production build |

## ⚡ Performance Optimization

SkyCast uses React Lazy Loading, Suspense, and route-based code splitting to reduce the initial JavaScript bundle size.

| Metric | Before | After |
|---|---:|---:|
| Main JavaScript bundle | 1,023.55 kB | 468.67 kB |
| Gzipped main bundle | 294.88 kB | 148.65 kB |
| Build warnings | 1 | 0 |
| ESLint errors | 0 | 0 |

The main JavaScript bundle size was reduced by approximately **54.2%**.

Additional pages and their associated dependencies are loaded on demand.

## 🧪 Testing and Code Quality

- ESLint validation
- Production build verification
- Production preview testing
- Navigation and routing testing
- Responsive layout testing
- Weather API integration testing
- City search and comparison testing
- Theme and temperature unit testing
- LocalStorage persistence testing
- Dependency security audit

## 🌐 Live Demo

Deployment to GitHub Pages is planned.

The live application URL will be added after successful deployment and verification.

## 🌦️ Weather Data Provider

Weather information is provided by [Open-Meteo](https://open-meteo.com/).

- Forecast API
- Geocoding API
- Global weather coverage
- No API key required for the selected non-commercial API service

Weather forecasts are estimates and may change depending on atmospheric conditions. SkyCast is intended for informational and educational purposes and should not replace official severe weather warnings.

## 🔒 Privacy and Data Storage

SkyCast does not require user registration or a backend database.

User preferences, favorite locations, and recent searches are stored locally in the browser.

City search queries and geographic coordinates are sent to Open-Meteo to retrieve relevant weather information.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- REST API integration
- Asynchronous data fetching
- React Hooks and Context API
- Global state management
- Component-based architecture
- Client-side routing
- Interactive data visualization
- Responsive UI development
- LocalStorage data persistence
- Error handling and loading states
- Frontend performance optimization
- Production build preparation

## 📋 Project Information

| Item | Details |
|---|---|
| Project Name | SkyCast |
| Version | 1.0.0 |
| Internship | Datheon Full Stack Web Development Internship |
| Task | Task 03 – Weather Forecast Application |
| Project Type | Frontend Web Application |
| Development Status | Completed |
| Deployment Status | Pending |

## 👩‍💻 Developer

**Charuni Hansika**

Computer Science Undergraduate  
University of Ruhuna, Sri Lanka

- [GitHub](https://github.com/CharuniLiyanage)
- [LinkedIn](https://www.linkedin.com/in/charuni-hansika/)
- [Portfolio](https://charuniliyanage.github.io/charuni-portfolio/)

## 🙏 Acknowledgements

- Datheon – Internship project opportunity
- Open-Meteo – Weather and geocoding services
- React and Vite communities
- Tailwind CSS, Framer Motion, Lucide, and Recharts

---

**SkyCast v1.0.0 | Your sky. Your forecast. Anywhere.**