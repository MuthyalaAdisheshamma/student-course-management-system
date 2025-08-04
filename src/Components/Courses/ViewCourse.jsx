import React, { useState } from 'react';
import axios from 'axios';
import backgroundImage from '../../assets/CourseEdit.jpg'; // ✅ update path as needed

const ViewCourse = () => {
  const [cid, setCid] = useState('');
  const [course, setCourse] = useState(null);
  const [error, setError] = useState('');

  const fetchCourse = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/courses/find/${cid}`);
      setCourse(res.data.data);
      setError('');
    } catch (err) {
      setCourse(null);
      setError('Course not found. Please check the ID.');
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="p-6 w-full max-w-md rounded-xl shadow-lg backdrop-blur-sm bg-white/30">
        <h2 className="text-2xl font-semibold mb-4 text-center text-black">View Course</h2>

        <div className="mb-4">
          <label htmlFor="cid" className="block mb-2 font-semibold text-black">
            Enter Course ID:
          </label>
          <input
            type="number"
            id="cid"
            value={cid}
            onChange={(e) => setCid(e.target.value)}
            placeholder="Enter Course ID"
            className="w-full border border-gray-300 p-2 rounded"
          />
        </div>

        <div className="flex justify-center">
          <button
            onClick={fetchCourse}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200"
          >
            Fetch Course
          </button>
        </div>

        {error && (
          <div className="mt-4 text-red-600 text-center font-medium">{error}</div>
        )}

        {course && (
          <div className="mt-6 border-t pt-4 text-black">
            <h3 className="text-xl font-semibold text-center mb-4">Course Details</h3>
            <div className="space-y-2">
              <p><strong>Course ID:</strong> {course.cid}</p>
              <p><strong>Course Name:</strong> {course.courseName}</p>
              <p><strong>Duration:</strong> {course.duration}</p>
              <p><strong>Cost:</strong> ₹{course.cost}</p>
              <p><strong>Admin ID (aid):</strong> {course.aid}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewCourse;
