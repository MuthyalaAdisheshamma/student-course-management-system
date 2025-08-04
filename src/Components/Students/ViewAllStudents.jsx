import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { StudentContext } from '../../context/StudentContext';
import axios from 'axios';
import bgImage from '../../assets/StudentRegistration.jpg'; // Ensure correct path

const ViewAllStudents = () => {
  const { students, setStudents } = useContext(StudentContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios.get('http://localhost:8080/students/findAll')
      .then((res) => {
        setStudents(res.data.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this student?");
    if (confirmed) {
      axios.delete(`http://localhost:8080/students/delete/${id}`)
        .then(() => {
          alert("✅ Student deleted successfully");
          setStudents(prev => prev.filter(student => student.id !== id));
        })
        .catch(err => {
          console.error(err);
          alert("❌ Failed to delete student");
        });
    }
  };

  const handleEdit = (id) => {
    navigate(`/Students/EditStudent/${id}`);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-4"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="backdrop-blur-lg bg-white/40 p-6 rounded-xl w-full max-w-full overflow-x-auto">
        <h2 className="text-2xl font-bold mb-4 text-black text-center">All Students</h2>
        <table className="w-full border border-black text-black">
          <thead>
            <tr className="bg-white/60 text-black">
              <th className="border px-4 py-2">ID</th>
              <th className="border px-4 py-2">First Name</th>
              <th className="border px-4 py-2">Last Name</th>
              <th className="border px-4 py-2">Gender</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Password</th>
              <th className="border px-4 py-2">Mobile No</th>
              <th className="border px-4 py-2">Admin ID (aid)</th>
              <th className="border px-4 py-2">Course ID (cid)</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id} className="bg-white/70 hover:bg-white/90 transition">
                <td className="border px-4 py-2">{student.id}</td>
                <td className="border px-4 py-2">{student.firstName}</td>
                <td className="border px-4 py-2">{student.lastName}</td>
                <td className="border px-4 py-2">{student.gender}</td>
                <td className="border px-4 py-2">{student.email}</td>
                <td className="border px-4 py-2">{student.password}</td>
                <td className="border px-4 py-2">{student.mobileNo}</td>
                <td className="border px-4 py-2">{student.aid}</td>
                <td className="border px-4 py-2">{student.cid}</td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(student.id)}
                    className="bg-yellow-500 px-3 py-1 rounded text-white hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(student.id)}
                    className="bg-red-600 px-3 py-1 rounded text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewAllStudents;
