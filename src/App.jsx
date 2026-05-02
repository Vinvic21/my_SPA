import React from "react";
import { useState } from "react";
import './App.css';
import AddProjectForm from "./Components/AddProjectForm";
import SearchForm from "./Components/SearchForm";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Vistors Managemnt System", description: "Tracks the number of visitors and time spent by the visitors" },
    { id: 2, title: "Car hire system", description: "Tracks the available cars and the cars that are out for rent" },
    { id: 3, title: "E-bookshop system", description: "Enables customers to view the available books and also buy or book the books" },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [search, setSearch] = useState("");

  function handleAddProject (e){
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newProject = {
      id: projects.length + 1,
      title: newTitle,
      description: newDescription,
    };

    setProjects([...projects, newProject]);
    setNewTitle("");
    setNewDescription("");
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>Track All Projects and Add new Projects</h1>
      </header>

      <main>
        <AddProjectForm
          newTitle={newTitle}
          setNewTitle={setNewTitle}
          newDescription={newDescription}
          setNewDescription={setNewDescription}
          handleAddProject={handleAddProject}
        />

        <SearchForm
          search={search}
          setSearch={setSearch}
          filteredProjects={filteredProjects}
        />
      </main>
    </div>
  );
}

export default App;