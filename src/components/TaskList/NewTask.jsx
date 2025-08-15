import React from "react";

const NewTask = ({ data, updateTaskStatus }) => {
  return (
    <div className="w-full max-w-xs bg-[#1f2937] text-white rounded-xl shadow-lg p-5 m-2 border border-gray-700">
      <div className="flex justify-between items-center">
        <span className="bg-green-700 text-xs font-semibold px-3 py-1 rounded">{data.category}</span>
        <span className="text-xs text-gray-400">{data.taskDate}</span>
      </div>

      <h2 className="mt-4 text-lg font-bold">{data.taskTitle}</h2>
      <p className="text-sm text-gray-300 mt-2">{data.taskDescription}</p>

      <div className="mt-6">
        <button
          onClick={updateTaskStatus}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded py-2 text-xs font-medium transition"
        >
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
