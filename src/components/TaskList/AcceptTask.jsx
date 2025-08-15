import React from "react";

const AcceptTask = ({ data, onComplete, onFail }) => {
  return (
    <div className="w-full max-w-xs bg-[#1f2937] text-white rounded-xl shadow-lg p-5 m-2 border border-gray-700">
      <div className="flex justify-between items-center">
        <span className="bg-yellow-700 text-xs font-semibold px-3 py-1 rounded">{data.category}</span>
        <span className="text-xs text-gray-400">{data.taskDate}</span>
      </div>

      <h2 className="mt-4 text-lg font-bold">{data.taskTitle}</h2>
      <p className="text-sm text-gray-300 mt-2">{data.taskDescription}</p>

      <div className="flex justify-between items-center mt-6 space-x-2">
        <button
          onClick={onComplete}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded py-2 text-xs font-medium"
        >
          Mark Completed
        </button>
        <button
          onClick={onFail}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded py-2 text-xs font-medium"
        >
          Mark Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
