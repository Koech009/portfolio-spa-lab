# Portfolio SPA Lab 

## Project Overview
This project is a **Single Page Application (SPA)** built with **React** to showcase a personal portfolio. It allows users to **view projects**, **add new projects dynamically**, **search/filter projects**, and **delete projects**. The app uses simple lab-style examples and is styled to be clean, modern, and responsive.

---

## Features
- **Landing Page:** Displays a list of projects.
- **Add Project Form:** Users can dynamically add new projects with a title and description.
- **Search Bar:** Filter projects based on their title.
- **Delete Project:** Remove projects easily.
- **Responsive Design:** Works on mobile and desktop screens.
- **Clean Lab-style UI:** Simple, minimalistic, and user-friendly layout.

---

## Technologies Used
- **React** (Functional Components & Hooks)
- **useState** for local state management
- **CSS** for styling (with responsive design)


---

## File Structure
portfolio-spa-lab/
│
├─ src/
│ ├─ components/
│ │ ├─ Header.jsx
│ │ ├─ Footer.jsx
│ │ ├─ AddProjectForm.jsx
│ │ ├─ SearchBar.jsx
│ │ ├─ ProjectList.jsx
│ │ └─ ProjectCard.jsx
│ │
│ ├─ styles/
│ │ └─ App.css
│ │
│ └─ App.jsx
│
├─ package.json
└─ README.md


---

## Installation & Running Locally
1. **Clone the repository:**
```bash
git clone https://github.com/Koech009/portfolio-spa-lab.git


Navigate to the project folder:

cd portfolio-spa-lab


Install dependencies:

npm install


Start the development server:

npm start


Open your browser at http://localhost:3000

Usage

Enter a project title and description in the form and click Add.

Use the search bar to filter projects by their title.

Click the Delete button on any project to remove it from the list.