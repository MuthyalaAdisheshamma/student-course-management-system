import React, { useState } from 'react';
import axios from 'axios';
import backgroundImg from '../../assets/studentRegistrationbackground.jpg';

const ViewStudent = () => {
  const [id, setId] = useState('');
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  const handleView = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/students/find/${id}`);
      setStudent(response.data.data);
      setError('');
    } catch (err) {
      setStudent(null);
      setError('Student not found with ID: ' + id);
    }
  };

  return (
    <div
      className="min-h-screen w-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImg})`,
      }}
    >
      <div
        className="backdrop-blur-lg bg-white/70 border border-black/30 rounded-xl shadow-2xl text-black"
        style={{
          width: '600px',
          padding: '32px',
        }}
      >
        <h2 className="text-4xl font-bold mb-6 text-center text-black">
          View Student
        </h2>

        <div className="mb-6">
          <label
            htmlFor="id"
            className="block mb-2 text-lg font-medium text-black"
          >
            Enter Student ID:
          </label>
          <input
            type="number"
            id="id"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-600 border border-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Enter ID"
          />
        </div>

        <div className="flex justify-center mb-4">
          <button
            onClick={handleView}
            className="bg-black hover:bg-gray-800 text-white font-semibold px-6 py-2 rounded-full transition-all duration-200 shadow-md"
          >
            View Student
          </button>
        </div>

        {error && (
          <div className="mt-4 text-center text-red-600 font-semibold text-base">
            {error}
          </div>
        )}

        {student && (
          <div className="mt-6 border-t border-black/20 pt-5">
            <h3 className="text-2xl font-semibold text-center mb-4 text-black underline underline-offset-4">
              Student Details
            </h3>
            <div className="grid grid-cols-1 gap-2 text-black font-medium">
              <p><span className="font-semibold">ID:</span> {student.id}</p>
              <p><span className="font-semibold">First Name:</span> {student.firstName}</p>
              <p><span className="font-semibold">Last Name:</span> {student.lastName}</p>
              <p><span className="font-semibold">Gender:</span> {student.gender}</p>
              <p><span className="font-semibold">Email:</span> {student.email}</p>
              <p><span className="font-semibold">Mobile No:</span> {student.mobileNo}</p>
              <p><span className="font-semibold">Address:</span> {student.address}</p>
              <p><span className="font-semibold">Admin ID (aid):</span> {student.aid}</p>
              <p><span className="font-semibold">Course ID (cid):</span> {student.cid}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewStudent;
