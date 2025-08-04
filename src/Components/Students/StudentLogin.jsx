import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import backgroundImage from '../../assets/Login.jpg';

function StudentLogin() {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  const [student, setStudent] = useState(null);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    axios.post(`http://localhost:8080/students/login`, credentials)
      .then((res) => {
        setStudent(res.data.data);
      })
      .catch((err) => {
        alert('Invalid Email or Password');
        console.error('Login Error:', err.response?.data || err.message);
      });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="w-full max-w-md bg-white/10 backdrop-blur-2xl rounded-2xl shadow-2xl p-8 text-black border border-white/30">
        <h2 className="text-3xl font-extrabold text-center mb-6 drop-shadow-md">Student Login</h2>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block mb-1 text-black">Email:</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 text-black">Password:</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-4 text-white/90">
          Don't have an account?{' '}
          <Link to="/Students/StudentRegister" className="text-blue-600 underline hover:text-blue-600">
            Register here
          </Link>
        </p>

        {student && (
          <div className="mt-6 bg-white/20 p-4 rounded-lg shadow-inner text-white border border-white/30">
            <h3 className="text-xl font-bold mb-2">Welcome, {student.firstName}!</h3>
            <p><strong>LastName:</strong> {student.lastName}</p>
            <p><strong>ID:</strong> {student.id}</p>
            <p><strong>Gender:</strong> {student.gender}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>MobileNo:</strong> {student.mobileNo}</p>
            <p><strong>AdminId (AID):</strong> {student.aid}</p>
            <p><strong>CourseId (CID):</strong> {student.cid}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentLogin;
//  ../../assets/AdminLogin.jpg