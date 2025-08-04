import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import bgImage from '../../assets/Registration.jpg';

function StudentRegister() {
  const [student, setStudent] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    email: '',
    password: '',
    mobileNo: '',
    address: '',
    aid: '',
    cid: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/students/save', student);
      alert('Student registered successfully!');
      navigate('/');
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registration failed. Please try again.');
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-end"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="w-[500px] m-10 p-8 backdrop-blur-lg bg-white/30 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Student Registration</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="firstName" value={student.firstName} onChange={handleChange} placeholder="First Name" className="w-full p-2 border rounded bg-white/60 text-black" required />
          <input type="text" name="lastName" value={student.lastName} onChange={handleChange} placeholder="Last Name" className="w-full p-2 border rounded bg-white/60 text-black" required />
          <select name="gender" value={student.gender} onChange={handleChange} className="w-full p-2 border rounded bg-white/60 text-black" required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input type="email" name="email" value={student.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded bg-white/60 text-black" required />
          <input type="password" name="password" value={student.password} onChange={handleChange} placeholder="Password" className="w-full p-2 border rounded bg-white/60 text-black" required />
          <input type="text" name="mobileNo" value={student.mobileNo} onChange={handleChange} placeholder="Mobile No" className="w-full p-2 border rounded bg-white/60 text-black" required />
          <textarea name="address" value={student.address} onChange={handleChange} placeholder="Address" className="w-full p-2 border rounded bg-white/60 text-black" required />
          <input type="number" name="aid" value={student.aid} onChange={handleChange} placeholder="Admin ID" className="w-full p-2 border rounded bg-white/60 text-black" required />
          <input type="number" name="cid" value={student.cid} onChange={handleChange} placeholder="Course ID" className="w-full p-2 border rounded bg-white/60 text-black" required />
          <div className="flex justify-between">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Register</button>
            <button type="button" onClick={handleCancel} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Cancel</button>
          </div>
        </form>
        <p className="mt-4 text-center text-white text-sm">
          Already have an account?{' '}
          <Link to="/Students/StudentLogin" className="text-blue-300 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default StudentRegister;
