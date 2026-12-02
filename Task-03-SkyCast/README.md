# 🌤️ SkyCast – Global Weather Forecast Application

**Your sky. Your forecast. Anywhere.**

SkyCast is a modern, responsive weather forecasting application that provides worldwide weather information, detailed forecasts, interactive weather charts, city comparisons, and personalized weather experiences.

Developed as **Task 03 of the Datheon Full Stack Web Development Internship – December 2026**.

## 🌐 Live Demo

SkyCast is successfully deployed on GitHub Pages.

**[🚀 Launch SkyCast](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/skycast/)**

The application is automatically built and deployed using GitHub Actions.

## 📌 Project Overview

SkyCast allows users to explore current weather conditions and forecasts for cities worldwide through a clean, interactive, and user-friendly interface.

The application integrates the Open-Meteo Weather API and Geocoding API to retrieve weather information without requiring an API key.

## ✨ Key Features

- Worldwide city search with autocomplete suggestions
- Current weather conditions
- Current temperature and feels-like temperature
- Daily maximum and minimum temperatures
- 5-day weather forecast
- 24-hour weather forecast
- Dynamic weather icons and backgrounds
- Interactive temperature and precipitation charts
- Humidity, wind speed, and atmospheric pressure
- UV index and cloud cover information
- Sunrise and sunset information
- Precipitation probability
- Explore 24 popular cities across six continents
- Continent-based city filtering
- Side-by-side city weather comparison
- Favorite city management
- Recent search history
- Celsius and Fahrenheit temperature units
- Light and dark themes
- Customizable default location
- Persistent user preferences using localStorage
- Weather data refresh functionality
- Loading indicators and error handling
- Responsive desktop, tablet, and mobile interfaces
- Smooth animations and transitions
- Custom application branding and favicon
- Route-based lazy loading and code splitting
- Automated GitHub Pages deployment

## 📱 Application Pages

| Page | Description |
|---|---|
| Home | Current weather dashboard, forecasts, and weather highlights |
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
| JavaScript | Application logic and functionality |
| Tailwind CSS | Responsive styling |
| React Router | Client-side navigation |
| Framer Motion | Animations and transitions |
| Lucide React | Application icons |
| Recharts | Interactive weather charts |
| Open-Meteo API | Weather information |
| Open-Meteo Geocoding API | Worldwide city search |
| React Context API | Global state management |
| localStorage | Persistent preferences and saved locations |
| ESLint | Code quality checking |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | Automated build and deployment |
| GitHub Pages | Production hosting |

## 🏗️ Application Architecture

SkyCast follows a modular, component-based architecture with separation of UI components, application state, API services, custom hooks, and utility functions.

React Context API manages shared application state, including weather information, selected locations, favorite cities, theme preferences, and temperature units.

Custom React hooks handle asynchronous data fetching, localStorage persistence, and temporary caching of multi-city weather information.

React Router provides hash-based navigation for compatibility with GitHub Pages.

### Project Structure

```text
Task-03-SkyCast/
├── public/
│   └── skycast.svg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── charts/
│   │   ├── common/
│   │   ├── explore/
│   │   ├── favorites/
│   │   ├── layout/
│   │   ├── settings/
│   │   └── weather/
│   │
│   ├── context/
│   │   ├── WeatherContext.js
│   │   └── WeatherProvider.jsx
│   │
│   ├── data/
│   │   └── popularCities.js
│   │
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useWeather.js
│   │   ├── useCitiesWeather.js
│   │   └── useWeatherContext.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ForecastPage.jsx
│   │   ├── Explore.jsx
│   │   ├── Favorites.jsx
│   │   ├── Settings.jsx
│   │   └── About.jsx
│   │
│   ├── services/
│   │   └── weatherApi.js
│   │
│   ├── utils/
│   │   └── weatherUtils.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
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
| npm install | Install project dependencies |
| npm run dev | Start the development server |
| npm run lint | Run ESLint code quality checks |
| npm run build | Generate the production build |
| npm run preview | Preview the production build |
| npm audit | Check dependencies for known security vulnerabilities |

## ⚡ Performance Optimization

SkyCast uses React Lazy Loading, Suspense, and route-based code splitting to reduce the initial JavaScript bundle size.

| Metric | Before Optimization | After Optimization |
|---|---:|---:|
| Main JavaScript bundle | 1,023.55 kB | 468.67 kB |
| Gzipped main bundle | 294.88 kB | 148.65 kB |
| Build time | 1.46 seconds | 1.27 seconds |
| Build warnings | 1 | 0 |
| ESLint errors | 0 | 0 |

The main JavaScript bundle size was reduced by approximately **54.2%**.

Additional pages and their associated dependencies are loaded on demand, reducing the amount of JavaScript required during the initial application load.

### Optimization Techniques

- Route-based code splitting
- React lazy loading
- Suspense loading states
- Reusable React components
- Debounced city search requests
- Request cancellation using AbortController
- Temporary caching of multi-city weather information
- Persistent browser-based preferences
- Optimized production builds using Vite

## 🧪 Testing and Code Quality

The application has undergone development testing, production build verification, and live deployment testing.

| Test | Status |
|---|---|
| ESLint validation | Passed |
| Production build | Passed |
| Production preview testing | Passed |
| Navigation and routing | Passed |
| Responsive layout testing | Passed |
| Weather API integration | Passed |
| Worldwide city search | Passed |
| Current weather information | Passed |
| Five-day weather forecast | Passed |
| Hourly weather forecast | Passed |
| Interactive weather charts | Passed |
| Explore page functionality | Passed |
| Continent filtering | Passed |
| City weather comparison | Passed |
| Favorite city management | Passed |
| Recent search history | Passed |
| Light and dark themes | Passed |
| Temperature unit switching | Passed |
| Settings and default location | Passed |
| localStorage persistence | Passed |
| Application branding and favicon | Passed |
| Browser console verification | Passed |
| Dependency security audit | Completed |
| GitHub Actions deployment | Passed |
| Live deployment testing | Passed |

## 🌦️ Weather Data Provider

Weather information is provided by [Open-Meteo](https://open-meteo.com/).

### Forecast API

Provides current weather conditions, hourly forecasts, daily forecasts, temperature, humidity, wind speed, atmospheric pressure, and additional weather information.

```text
https://api.open-meteo.com/v1/forecast
```

### Geocoding API

Provides worldwide city search and geographic coordinates.

```text
https://geocoding-api.open-meteo.com/v1/search
```

### API Features

- Global weather coverage
- Current weather information
- Hourly and daily forecasts
- Location-based weather information
- Automatic timezone handling
- Worldwide city search
- No API key required for the selected non-commercial API service

Weather forecasts are estimates and may change depending on atmospheric conditions.

SkyCast is intended for informational and educational purposes and should not replace official severe weather warnings.

## 🔒 Privacy and Data Storage

SkyCast does not require user registration, a backend server, or an external database.

The following information is stored locally in the user's browser:

- Selected city
- Default location
- Favorite cities
- Recent search history
- Theme preferences
- Temperature unit preferences

City search queries and geographic coordinates are sent to Open-Meteo to retrieve relevant weather information.

Users can manage or clear saved preferences and location history through the Settings page.

## 🚀 Deployment

SkyCast is hosted on GitHub Pages and uses GitHub Actions for automated continuous deployment.

### Deployment Information

| Item | Details |
|---|---|
| Hosting Platform | GitHub Pages |
| CI/CD Platform | GitHub Actions |
| Production Branch | main |
| Build Tool | Vite |
| Build Command | npm run build |
| Build Output | dist |
| Deployment Directory | /skycast/ |
| Deployment Status | Live |

### Automated Deployment Workflow

1. Checkout the GitHub repository.
2. Configure the Node.js environment.
3. Install project dependencies.
4. Generate the production build.
5. Prepare the deployment directory.
6. Upload the GitHub Pages deployment artifact.
7. Deploy the application to GitHub Pages.

The deployment workflow runs automatically whenever changes are pushed to the main branch.

Manual deployment is also supported through GitHub Actions.

### Production URL

[https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/skycast/](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/skycast/)

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Modern frontend application development
- REST API integration
- Asynchronous data fetching
- React Hooks and Context API
- Global state management
- Component-based architecture
- Reusable UI component development
- Client-side routing
- Interactive data visualization
- Weather data processing and presentation
- Responsive UI development
- Browser-based data persistence
- Application caching strategies
- Error handling and loading states
- API request optimization
- Theme customization
- UI animations and transitions
- Application branding and metadata configuration
- Frontend performance optimization
- Lazy loading and route-based code splitting
- Functional and responsive testing
- Production build preparation
- Git and GitHub version control
- Automated deployment using GitHub Actions
- GitHub Pages hosting
- Technical documentation

## 📋 Project Information

| Item | Details |
|---|---|
| Project Name | SkyCast |
| Version | 1.0.0 |
| Internship | Datheon Full Stack Web Development Internship |
| Task | Task 03 – Weather Forecast Application |
| Project Type | Frontend Web Application |
| Development Status | Completed |
| Testing Status | Completed |
| Deployment Status | Completed & Live |
| Hosting Platform | GitHub Pages |
| Release | December 2026 |

## 🔗 Project Links

- [Live Application](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/skycast/)
- [Source Code](https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship/tree/main/Task-03-SkyCast)
- [Main Internship Repository](https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship)
- [GitHub Actions](https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship/actions)

## 👩‍💻 Developer

**Charuni Hansika**

Computer Science Undergraduate  
University of Ruhuna, Sri Lanka

- [GitHub](https://github.com/CharuniLiyanage)
- [LinkedIn](https://www.linkedin.com/in/charuni-hansika/)
- [Personal Portfolio](https://charuniliyanage.github.io/charuni-portfolio/)

## 🙏 Acknowledgements

- Datheon – Full Stack Web Development Internship opportunity
- Open-Meteo – Weather and geocoding services
- React and Vite communities
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Recharts
- GitHub Actions and GitHub Pages

---

**SkyCast v1.0.0 | Your sky. Your forecast. Anywhere.**

Developed as part of the **Datheon Full Stack Web Development Internship – December 2026**.