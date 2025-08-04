import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import bgImage from '../../assets/s1.jpg'; // ✅ Your background image

function EditAdmin() {
  const { aid } = useParams();
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    aid: '',
    name: '',
    gender: '',
    email: '',
    password: '',
    contact: ''
  });

  useEffect(() => {
    axios.get(`http://localhost:8080/admins/find/${aid}`)
      .then((res) => {
        const data = res.data.data;
        setAdmin({
          aid: data.aid ?? '',
          name: data.name ?? '',
          gender: data.gender ?? '',
          email: data.email ?? '',
          password: data.password ?? '',
          contact: data.contact ?? ''
        });
      })
      .catch(() => {
        alert("Admin not found");
        navigate('/Admins/ViewAllAdmins');
      });
  }, [aid, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdmin((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = () => {
    axios.put('http://localhost:8080/admins/update', { ...admin, aid })
      .then(() => {
        alert("Admin updated successfully");
        navigate('/Admins/ViewAllAdmins');
      })
      .catch(() => {
        alert("Update failed");
      });
  };

  const handleCancel = () => {
    navigate('/Admins/ViewAllAdmins');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="w-full max-w-xl p-8 mr-10 rounded-2xl shadow-2xl backdrop-blur-md bg-white/30">
        <h2 className="text-3xl font-extrabold text-center mb-6 text-black">Edit Admin</h2>

        <form>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={admin.name}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded bg-white/80"
            required
          />

          <select
            name="gender"
            value={admin.gender}
            onChange={handleChange}
            className="w-full p-3 mb-4 border rounded bg-white/80"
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
            value={admin.email}
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded bg-white/80"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={admin.password}
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded bg-white/80"
            required
          />

          <input
            type="text"
            name="contact"
            placeholder="Contact"
            value={admin.contact}
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded bg-white/80"
            required
          />

          <div className="flex justify-between gap-4">
            <button
              type="button"
              onClick={handleUpdate}
              className="w-1/2 bg-green-600 text-white py-3 rounded hover:bg-green-700"
            >
              Update
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="w-1/2 bg-red-600 text-white py-3 rounded hover:bg-red-700"
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <Link to="/Admins/ViewAllAdmins" className="text-blue hover:underline font-semibold">
            Back to Admin List
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EditAdmin;
