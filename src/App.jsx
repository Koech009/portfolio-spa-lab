import React, { useState } from "react";
import Header from "./components/Header";
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import Footer from "./components/Footer";
import "./styles/App.css";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Calculator App", description: "A simple React calculator." },
    { id: 2, title: "Todo List", description: "Track daily tasks with React state." },
    { id: 3, title: "Weather App", description: "Displays current weather information." },
    { id: 4, title: "Counter App", description: "Increment and decrement counters using useState." },
    { id: 5, title: "Login Form", description: "Simple login form with validation." },
    { id: 6, title: "Color Changer", description: "Change background color dynamically." },
    { id: 7, title: "Employee List", description: "Display and delete employees from a list." },
    { id: 8, title: "Search Filter", description: "Filter items based on user input." },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([...projects, { id: Date.now(), ...project }]);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <Header />
      <AddProjectForm addProject={addProject} />
      <SearchBar setSearchTerm={setSearchTerm} />
      <ProjectList projects={filteredProjects} deleteProject={deleteProject} />
      <Footer />
    </div>
  );
}

export default App;
