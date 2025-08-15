import React, { useState, useEffect } from "react";

import Header from "../other/Header";
import TaskListNumbers from "../other/TaskListNumbers";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = ({ changeUser, data }) => {
  // Load tasks from localStorage or use default tasks
  const defaultTasks = [
    {
      id: 1,
      taskTitle: "Design new landing page",
      taskDescription: "Create a fresh look for our marketing site",
      category: "Design",
      taskDate: "2025-08-01",
      newTask: true,
    },
    {
      id: 2,
      taskTitle: "Fix login bug",
      taskDescription: "Users report error logging in with Facebook",
      category: "Bugfix",
      taskDate: "2025-08-02",
      active: true,
    },
    {
      id: 3,
      taskTitle: "Deploy version 2.1",
      taskDescription: "Deploy to production environment",
      category: "Deployment",
      taskDate: "2025-08-03",
      completed: true,
    },
    {
      id: 4,
      taskTitle: "Update user guide",
      taskDescription: "Add new screenshots and sections",
      category: "Documentation",
      taskDate: "2025-08-04",
      failed: true,
    },
  ];

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("employeeTasks");
    return savedTasks ? JSON.parse(savedTasks) : defaultTasks;
  });

  // Save tasks to localStorage whenever tasks state changes
  useEffect(() => {
    localStorage.setItem("employeeTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Count tasks by status
  const counts = tasks.reduce(
    (acc, task) => {
      if (task.newTask) acc.newTask++;
      if (task.active) acc.active++;
      if (task.completed) acc.completed++;
      if (task.failed) acc.failed++;
      return acc;
    },
    { newTask: 0, active: 0, completed: 0, failed: 0 }
  );

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("employeeTasks");
    changeUser(null);
  };

  // Update a task status by id
  const updateTaskStatus = (id, newStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id) {
          // Reset all statuses, then set newStatus true
          return {
            ...task,
            newTask: newStatus === "newTask",
            active: newStatus === "active",
            completed: newStatus === "completed",
            failed: newStatus === "failed",
          };
        }
        return task;
      })
    );
  };

  return (
    <div
      style={{
        maxWidth: "960px",
        margin: "2rem auto",
        padding: "0 1rem",
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <Header user={data || { firstName: "User" }} onLogout={handleLogout} />
      <TaskListNumbers counts={counts} />
      <TaskList tasks={tasks} updateTaskStatus={updateTaskStatus} />
    </div>
  );
};

export default EmployeeDashboard;
