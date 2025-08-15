import React from "react";

const TaskListNumbers = ({ counts }) => {
  const boxes = [
    { label: "New Tasks", count: counts.newTask, bg: "#2563eb" },
    { label: "Active Tasks", count: counts.active, bg: "#facc15", color: "#000" },
    { label: "Completed Tasks", count: counts.completed, bg: "#16a34a" },
    { label: "Failed Tasks", count: counts.failed, bg: "#dc2626" },
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        overflowX: "auto",
        marginBottom: "24px",
        paddingBottom: "8px",
      }}
    >
      {boxes.map(({ label, count, bg, color }) => (
        <div
          key={label}
          style={{
            minWidth: "120px",
            backgroundColor: bg,
            color: color || "white",
            padding: "16px",
            borderRadius: "8px",
            textAlign: "center",
            flexShrink: 0,
            boxShadow: "0 4px 8px rgb(0 0 0 / 0.15)",
          }}
        >
          <p
            style={{
              fontSize: "1.8rem",
              margin: "0 0 4px 0",
              fontWeight: "bold",
            }}
          >
            {count}
          </p>
          <p style={{ margin: 0, fontWeight: "600" }}>{label}</p>
        </div>
      ))}
    </div>
  );
};

export default TaskListNumbers;
