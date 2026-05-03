import React from "react";
import { useState } from "react";
import './App.css';
import AddProjectForm from "./Components/AddProjectForm";
import SearchForm from "./Components/SearchForm";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Wordly", description: "Enables you to search any word for its meaning", link: "https://wordly-sigma.vercel.app/" },
    { id: 2, title: "Food Menu", description: "Allows you to search for the different types of food categories", link:"https://food-menu-silk-seven.vercel.app/"},
    { id: 3, title: "Fon City Tickets", description: "Page where you can get your ticket fo an event", link: "https://login-page-swart-psi.vercel.app/"},
  ])

  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("")
  const [search, setSearch] = useState("");

  function handleAddProject (e){
    e.preventDefault();

    const newProject = {
      id: projects.length + 1,
      title: newTitle,
      description: newDescription,
    }

    setProjects([newProject, ...projects])
    setNewTitle("");
    setNewDescription("")
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  )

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
  )
}

export default App