import React from "react";
import NewTask from "./NewTask";
import AcceptTask from "./AcceptTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ tasks, updateTaskStatus }) => {
  const containerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  };

  return (
    <div style={containerStyle}>
      {tasks.length === 0 && (
        <p style={{ color: "#999", gridColumn: "1/-1" }}>No tasks available</p>
      )}
      {tasks.map((task) => {
        if (task.newTask)
          return (
            <NewTask
              key={task.id}
              data={task}
              updateTaskStatus={() => updateTaskStatus(task.id, "active")}
            />
          );
        if (task.active)
          return (
            <AcceptTask
              key={task.id}
              data={task}
              onComplete={() => updateTaskStatus(task.id, "completed")}
              onFail={() => updateTaskStatus(task.id, "failed")}
            />
          );
        if (task.completed)
          return <CompleteTask key={task.id} data={task} />;
        if (task.failed) return <FailedTask key={task.id} data={task} />;

        return (
          <div
            key={task.id}
            style={{
              backgroundColor: "#1e293b",
              borderRadius: "8px",
              padding: "16px",
              color: "white",
              borderLeft: `6px solid #999`,
              boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
            }}
          >
            <h3 style={{ marginTop: 0 }}>{task.taskTitle || "Untitled Task"}</h3>
            <p>{task.taskDescription || "No description available."}</p>
            <p style={{ fontWeight: "600", marginTop: "10px" }}>Status: Unknown</p>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;


