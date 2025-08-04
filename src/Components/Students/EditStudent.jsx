import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import backgroundImage from '../../assets/StudentEdit.jpg'; // Make sure the path is correct

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    email: '',
    password: '',
    mobileNo: '',
    aid: '',
    cid: ''
  });

  useEffect(() => {
    axios.get(`http://localhost:8080/students/find/${id}`)
      .then((res) => {
        const data = res.data.data;
        setStudent({
          firstName: data.firstName ?? '',
          lastName: data.lastName ?? '',
          gender: data.gender ?? '',
          email: data.email ?? '',
          password: data.password ?? '',
          mobileNo: data.mobileNo ?? '',
          aid: data.aid ?? '',
          cid: data.cid ?? ''
        });
      })
      .catch(() => {
        alert("Student not found");
        navigate('/Students/ViewAllStudents');
      });
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = () => {
    axios.put(`http://localhost:8080/students/update`, { ...student, id })
      .then(() => {
        alert("Student updated successfully");
        navigate('/Students/ViewAllStudents');
      })
      .catch(() => {
        alert("Update failed");
      });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="w-full max-w-xl p-8 bg-white/20 backdrop-blur-md rounded-xl shadow-lg text-black">
        <h2 className="text-2xl font-bold text-center mb-6">Edit Student</h2>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={student.firstName}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded bg-white/70"
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={student.lastName}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded bg-white/70"
          required
        />
        <select
          name="gender"
          value={student.gender}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded bg-white/70"
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded bg-white/70"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={student.password}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded bg-white/70"
          required
        />
        <input
          type="text"
          name="mobileNo"
          placeholder="Mobile No"
          value={student.mobileNo}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded bg-white/70"
          required
        />
        <input
          type="text"
          name="aid"
          placeholder="Admin ID"
          value={student.aid}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded bg-white/70"
          required
        />
        <input
          type="text"
          name="cid"
          placeholder="Course ID"
          value={student.cid}
          onChange={handleChange}
          className="w-full p-3 mb-6 border rounded bg-white/70"
          required
        />

        <div className="flex justify-between gap-4">
          <button
            onClick={handleUpdate}
            className="w-1/2 bg-green-600 text-white py-3 rounded hover:bg-green-700"
          >
            Update
          </button>
          <button
            onClick={() => navigate('/Students/ViewAllStudents')}
            className="w-1/2 bg-gray-500 text-white py-3 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>

        <div className="text-center mt-6">
          <Link to="/Students/ViewAllStudents" className="text-blue-600 hover:underline">
            Back to Student List
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EditStudent;
