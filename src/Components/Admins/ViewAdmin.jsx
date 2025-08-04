import axios from 'axios';
import { useState } from 'react';
import backgroundImage from '../../assets/a1.jpeg';

const ViewAdmin = () => {
  const [aid, setAid] = useState('');
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState('');

  const handleView = async () => {
    if (!aid) {
      setError('Please enter a valid Admin ID.');
      setAdmin(null);
      return;
    }

    try {
      const response = await axios.get(`http://localhost:8080/admins/find/${aid}`);
      setAdmin(response.data.data);
      setError('');
    } catch (err) {
      setAdmin(null);
      const backendMessage = err.response?.data?.message;
      setError(backendMessage || `Admin not found with AID: ${aid}`);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div
        className="p-8 rounded-lg shadow-lg max-w-md w-full"
        style={{
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        }}
      >
        <h2 className="text-3xl font-bold text-black mb-6 text-center">View Admin</h2>

        <div className="mb-4">
          <label htmlFor="aid" className="block mb-2 font-semibold text-black">
            Enter Admin AID:
          </label>
          <input
            type="number"
            id="aid"
            value={aid}
            onChange={(e) => setAid(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded"
            placeholder="Enter Admin ID"
          />
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleView}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition duration-200"
          >
            View Admin
          </button>
        </div>

        {error && (
          <div className="mt-4 text-red-600 text-center font-medium">{error}</div>
        )}

        {admin && (
          <div className="mt-6 border-t pt-4 text-black">
            <h3 className="text-xl font-semibold text-center mb-4">Admin Details</h3>
            <div className="space-y-2">
              <p><strong>AID:</strong> {admin.aid}</p>
              <p><strong>Name:</strong> {admin.name}</p>
              <p><strong>Gender:</strong> {admin.gender}</p>
              <p><strong>Email:</strong> {admin.email}</p>
              <p><strong>Password:</strong> {admin.password}</p>
              <p><strong>Contact:</strong> {admin.contact}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewAdmin;
