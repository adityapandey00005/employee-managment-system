import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const AllTask = () => {
  const [userData] = useContext(AuthContext);

  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-5 min-h-full overflow-auto h-full">
      <p className="text-white mb-4">DEBUG: AllTask Loaded</p>

      <div className="overflow-x-auto h-full">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-red-400 text-white sticky top-0">
              <th className="p-2 w-1/5">Employee Name</th>
              <th className="p-2 w-1/5">New Task</th>
              <th className="p-2 w-1/5">Active Task</th>
              <th className="p-2 w-1/5">Completed</th>
              <th className="p-2 w-1/5">Failed</th>
            </tr>
          </thead>
          <tbody>
            {userData.map((elem, idx) => (
              <tr
                key={idx}
                className="border-b border-emerald-500 text-white hover:bg-[#2a2a2a] transition-colors"
              >
                <td className="p-2">{elem.firstName}</td>
                <td className="p-2 text-blue-400">{elem.taskCounts.newTask}</td>
                <td className="p-2 text-yellow-400">{elem.taskCounts.active}</td>
                <td className="p-2 text-white">{elem.taskCounts.completed}</td>
                <td className="p-2 text-red-600">{elem.taskCounts.failed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllTask;
