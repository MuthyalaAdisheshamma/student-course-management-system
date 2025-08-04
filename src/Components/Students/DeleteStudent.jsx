import axios from 'axios';
import { useState } from 'react';

function DeleteStudent() {
  const [id, setId] = useState('');
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState('');

  const handleFetch = () => {
    if (!id) {
      setMessage("❗ Please enter a valid ID.");
      setStudent(null);
      return;
    }

    axios.get(`http://localhost:8080/students/find/${id}`)
      .then(res => {
        setStudent(res.data.data);
        setMessage('');
      })
      .catch(err => {
        setStudent(null);
        if (err.response && err.response.status === 404) {
          setMessage("❌ Student not found.");
        } else {
          setMessage("❌ Error fetching student.");
        }
      });
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm(`⚠️ Are you sure you want to delete student with ID ${id}?`);
    if (confirmDelete) {
      axios.delete(`http://localhost:8080/students/delete/${id}`)
        .then(() => {
          setStudent(null);
          setId('');
          setMessage("✅ Student deleted successfully.");
        })
        .catch((err) => {
          console.error("Delete failed:", err);
          setMessage("❌ Deletion failed.");
        });
    } else {
      console.log("Deletion cancelled by user");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Delete Student</h2>

      <input
        type="number"
        placeholder="Enter Student ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{ padding: '5px', marginRight: '10px' }}
      />
      <button onClick={handleFetch} style={{ padding: '5px 10px' }}>
        Fetch
      </button>

      {message && (
        <p style={{ marginTop: '10px', color: message.includes("✅") ? "green" : "red" }}>
          {message}
        </p>
      )}

      {student && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          border: '1px solid #ccc',
          borderRadius: '10px',
          width: 'fit-content'
        }}>
          <h3>Student Details</h3>
          <p><strong>ID:</strong> {student.id}</p>
          <p><strong>First Name:</strong> {student.firstName}</p>
          <p><strong>Last Name:</strong> {student.lastName}</p>
          <p><strong>Gender:</strong> {student.gender}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Password:</strong> {student.password}</p>
          <p><strong>Mobile No:</strong> {student.mobileNo}</p>
          <p><strong>Address:</strong> {student.address}</p>
          <p><strong>Admin ID (aid):</strong> {student.aid}</p>
          <p><strong>Course ID (cid):</strong> {student.cid}</p>

          <div style={{ marginTop: '10px' }}>
            <button onClick={() => setStudent(null)} style={{ marginRight: '10px', padding: '5px 10px' }}>
              Cancel
            </button>
            <button
              onClick={handleDelete}
              style={{ padding: '5px 10px', backgroundColor: 'red', color: 'white' }}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DeleteStudent;
