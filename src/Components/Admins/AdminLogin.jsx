import axios from 'axios';
import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AdminContext } from '../../context/AdminContext';
import backgroundImage from '../../assets/AdminLogin.jpg';

const AdminLogin = () => {
  const { admin, setAdmin } = useContext(AdminContext);
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/admins/login', credentials);
      setAdmin(response.data.data);
      alert('Login successful!');
    } catch (error) {
      console.error('Login Error:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl p-8 text-black">
        <h2 className="text-2xl font-bold text-center mb-6">Admin Login</h2>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block mb-1">Email:</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded border border-gray-300 bg-white bg-opacity-60 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Password:</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded border border-gray-300 bg-white bg-opacity-60 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-4 text-black">
          Don't have an account?{' '}
          <Link to="/Admins/AddAdmin" className="text-blue-600 underline">
            Register here
          </Link>
        </p>

        {admin && (
          <div className="mt-6 bg-white/30 p-4 rounded-lg shadow-inner text-black">
            <h3 className="text-lg font-semibold mb-2">Welcome, {admin.name}!</h3>
            <p><strong>ID:</strong> {admin.aid}</p>
            <p><strong>Gender:</strong> {admin.gender}</p>
            <p><strong>Email:</strong> {admin.email}</p>
            <p><strong>Contact:</strong> {admin.contact}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
