import axios from 'axios';
import { useState } from 'react';

function DeleteAdmin() {
  const [aid, setAid] = useState('');
  const [admin, setAdmin] = useState(null);

  const handleSearch = () => {
    axios.get(`http://localhost:8080/admins/find/${aid}`)
      .then((res) => setAdmin(res.data.data))
      .catch(() => {
        setAdmin(null);
        alert('Admin not found');
      });
  };

  const handleDelete = () => {
    axios.delete(`http://localhost:8080/admins/delete/${aid}`)
      .then(() => {
        alert('Admin Deleted Successfully');
        setAdmin(null);
        setAid('');
      })
      .catch((err) => {
        console.error(err);
        alert('Error deleting admin');
      });
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '40px auto',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Delete Admin</h2>

      <div style={{ marginBottom: '15px' }}>
        <label>Enter Admin ID:</label>
        <input
          type="text"
          value={aid}
          onChange={(e) => setAid(e.target.value)}
          placeholder="Admin ID"
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            marginTop: '10px',
            width: '100%',
            padding: '10px',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Find Admin
        </button>
      </div>

      {admin && (
        <div style={{ marginTop: '20px' }}>
          <p><strong>ID:</strong> {admin.aid}</p>
          <p><strong>Name:</strong> {admin.name}</p>
          <p><strong>Gender:</strong> {admin.gender}</p>
          <p><strong>Email:</strong> {admin.email}</p>
          <p><strong>Password:</strong> {admin.password}</p>
          <p><strong>Contact:</strong> {admin.contact}</p>

          <button
            onClick={handleDelete}
            style={{
              marginTop: '20px',
              width: '100%',
              padding: '10px',
              backgroundColor: '#dc3545',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Delete Admin
          </button>
        </div>
      )}
    </div>
  );
}

export default DeleteAdmin;
