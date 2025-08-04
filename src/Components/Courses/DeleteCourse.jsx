import React, { useState } from 'react';
import axios from 'axios';

const DeleteCourse = () => {
  const [cid, setCid] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleDelete = async () => {
    if (!cid) {
      setError("Course ID is required.");
      setMessage('');
      return;
    }

    try {
      await axios.delete(`http://localhost:8080/courses/delete/${cid}`);
      setMessage("Course deleted successfully.");
      setError('');
      setCid('');
    } catch (err) {
      setError("Failed to delete course. Please check the Course ID.");
      setMessage('');
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow-md rounded-xl">
      <h2 className="text-xl font-bold mb-4 text-center">Delete Course</h2>

      <input
        value={cid}
        onChange={(e) => setCid(e.target.value)}
        placeholder="Enter Course ID"
        className="w-full mb-3 p-2 border rounded"
      />

      <button
        onClick={handleDelete}
        className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
      >
        Delete
      </button>

      {message && <p className="text-green-600 mt-4 text-center">{message}</p>}
      {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
    </div>
  );
};

export default DeleteCourse;
