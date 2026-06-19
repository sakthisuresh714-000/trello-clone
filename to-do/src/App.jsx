import React, { useState, useEffect } from "react";
import First from "./First";
import Second from "./Second";
import Third from "./Third";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(""); 
  const [tasks, setTasks] = useState([]); 

  const BACKEND_URL = "http://localhost:5000/api/tasks";

  useEffect(() => {
    if (isLoggedIn) {
      fetchTasksFromDB();
    }
  }, [isLoggedIn]);

  const fetchTasksFromDB = () => {
    fetch(BACKEND_URL)
      .then((res) => res.json())
      .then((data) => setTasks(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Error loading tasks from DB:", err));
  };

  const createNewTaskByTL = (taskTitleFromBoard) => {
    if (!taskTitleFromBoard) return;

    fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: taskTitleFromBoard })  
    })
      .then((res) => res.json())
      .then((newCard) => {
        setTasks((prev) => [...prev, newCard]); 
      })
      .catch((err) => console.error("Error creating task in DB:", err));
  };

const handleUpdateTaskInDB = (taskId, updatedFields) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        const currentId = task.id || task._id;
        
        const isMatch = String(currentId).trim().toLowerCase() === String(taskId).trim().toLowerCase();
        
        return isMatch ? { ...task, ...updatedFields } : task;
      })
    );

    fetch(`${BACKEND_URL}/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFields)
    })
      .then((res) => {
        if (!res.ok) throw new Error("Database failed to update securely");
        return res.json();
      })
      .catch((err) => {
        console.error(" Real-time Sync Error:", err);
        fetchTasksFromDB();
      });
  };

  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole("");
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="jira-login-header"><h2>Jira Login</h2></div>
          <form onSubmit={(e) => { e.preventDefault(); if(userRole) setIsLoggedIn(true); else alert("Select a role!"); }}>
            <div className="form-group">
              <label>Select Your Project Role</label>
              <select value={userRole} onChange={(e) => setUserRole(e.target.value)} className="role-dropdown">
                <option value=""> Choose Role </option>
                <option value="TL">TL (Team Lead)</option>
                <option value="TM">TM (Team Member)</option>
              </select>
            </div>
            <button type="submit" className="login-submit-btn">Log in to Jira app</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="whole-app-wrapper" style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <First userRole={userRole} />
      
      <Second 
        userRole={userRole} 
        tasks={tasks} 
        onCreateTask={createNewTaskByTL} 
        onUpdateTask={handleUpdateTaskInDB} 
        onLogout={handleLogout} 
      />
      
      <Third userRole={userRole} />
    </div>
  );
}

export default App;