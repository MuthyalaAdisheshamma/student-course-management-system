import axios from 'axios';
import { useState, useContext } from 'react';
import { AdminContext } from '../../context/AdminContext';
import { Link } from 'react-router-dom';
import backgroundImage from '../../assets/StudentRegistration.jpg';

function AddAdmin() {
  const { fetchAdmins } = useContext(AdminContext);

  const [admin, setAdmin] = useState({
    name: '',
    gender: '',
    email: '',
    password: '',
    contact: ''
  });

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/admins/save', admin)
      .then(() => {
        alert('Admin Added Successfully');
        fetchAdmins();
        setAdmin({
          name: '',
          gender: '',
          email: '',
          password: '',
          contact: ''
        });
      })
      .catch(err => {
        console.error('Error adding admin:', err);
        alert('Failed to add admin.');
      });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-end bg-cover bg-center px-4"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="w-full max-w-md p-8 mr-10 rounded-2xl bg-white/20 backdrop-blur-sm shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-black">Admin Registration</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-black">
          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={admin.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Gender</label>
            <select
              name="gender"
              value={admin.gender}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            >
              <option value="">-- Select Gender --</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={admin.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={admin.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Contact</label>
            <input
              type="text"
              name="contact"
              value={admin.contact}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
          >
            Add Admin
          </button>

          <p className="text-center mt-4 text-sm text-black">
            Already have an account?{' '}
            <Link to="/admins/AdminLogin" className="text-blue-800 hover:underline">
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default AddAdmin;
