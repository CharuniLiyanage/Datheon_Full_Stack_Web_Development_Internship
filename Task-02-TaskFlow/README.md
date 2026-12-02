# TaskFlow – Dynamic Task Manager

**Organize. Focus. Achieve.**

TaskFlow is a modern, responsive task management web application developed as Task 02 of the Datheon Full Stack Web Development Internship.

The application helps users organize daily activities, manage deadlines, prioritize tasks, and track productivity through an interactive dashboard.

## Features

- Create, view, edit, and delete tasks.
- Mark tasks as completed or pending.
- Organize tasks into Personal, University, Work, and Other categories.
- Assign Low, Medium, and High priority levels.
- Set due dates and identify overdue tasks.
- Search tasks by title and description.
- Filter tasks by status, category, and priority.
- Sort tasks by date, priority, and alphabetical order.
- View today's, upcoming, and completed tasks.
- Interactive productivity dashboard.
- Light and dark mode support.
- Persistent data storage using localStorage.
- Smooth animations and transitions.
- Responsive desktop, tablet, and mobile layouts.
- Keyboard-accessible task dialogs.
- Delete confirmation dialogs.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development and build tool |
| Tailwind CSS | Responsive UI styling |
| JavaScript | Application logic |
| Framer Motion | Animations and transitions |
| Lucide React | UI icons |
| localStorage | Persistent browser storage |
| Git & GitHub | Version control |
| GitHub Pages | Planned deployment |

## Project Structure

```text
Task-02-TaskFlow/
├── public/
│   └── taskflow.svg
├── src/
│   ├── components/
│   │   ├── dashboard/
│   │   │   └── StatsCards.jsx
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── Sidebar.jsx
│   │   └── tasks/
│   │       ├── TaskCard.jsx
│   │       ├── TaskFilters.jsx
│   │       ├── TaskForm.jsx
│   │       └── TaskList.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useModalFocus.js
│   ├── utils/
│   │   └── taskUtils.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/CharuniLiyanage/Datheon_Full_Stack_Web_Development_Internship.git
```

Navigate to the project directory:

```bash
cd Datheon_Full_Stack_Web_Development_Internship/Task-02-TaskFlow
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

## Production Build

```bash
npm run build
```

## Code Quality

```bash
npm run lint
```

## Application Architecture

TaskFlow follows a modular, component-based frontend architecture.

- **Components:** Reusable user interface elements.
- **Hooks:** Local storage and modal focus management.
- **Utilities:** Task creation, date formatting, and deadline-related functions.
- **State Management:** React state and custom hooks.
- **Data Persistence:** Browser localStorage.

The application does not require a backend server or an external database. Task data is stored locally in the user's browser.

## Live Demo

[Launch TaskFlow](https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/taskflow/)

The application is deployed using GitHub Pages with automated CI/CD through GitHub Actions.

## Internship Information

- **Organization:** Datheon
- **Internship:** Full Stack Web Development Internship
- **Task:** Task 02 – Dynamic Task Manager
- **Batch:** 01 – Sri Lanka
- **Year:** 2026

## Developer

**Charuni Liyanage**

Computer Science Undergraduate  
University of Ruhuna

- [GitHub](https://github.com/CharuniLiyanage)
- [Developer Portfolio](https://charuniliyanage.github.io/charuni-portfolio/)

---

Developed as part of the Datheon Full Stack Web Development Internship 2026.