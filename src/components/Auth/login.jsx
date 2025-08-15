import React, { useState } from 'react';

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    const result = handleLogin(email, password);

    // handleLogin already navigates; show error if invalid
    // But since handleLogin uses alert, we can skip
    setError('');
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-gray-800 p-10 rounded-xl w-full max-w-md">
        <h2 className="text-3xl text-white font-bold mb-6 text-center">Login</h2>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded bg-gray-700 text-white focus:outline-none"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded bg-gray-700 text-white focus:outline-none"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded mt-2"
          >
            Login
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-4 text-center">
          {/* Use <strong>admin@example.com / 123</strong> for Admin login */}
        </p>
      </div>
    </div>
  );
};

export default Login;
