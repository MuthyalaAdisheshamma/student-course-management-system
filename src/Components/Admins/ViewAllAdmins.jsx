import axios from 'axios';
import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminContext } from '../../context/AdminContext';
import backgroundImage from '../../assets/AdminView.webp';

const ViewAllAdmins = () => {
  const { admins, setAdmins, fetchAdmins } = useContext(AdminContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAdmins();
    // eslint-disable-next-line
  }, []);

  const handleEdit = (aid) => {
    navigate(`/admins/EditAdmin/${aid}`);
  };

  const handleDelete = (aid) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this admin?");
    if (confirmDelete) {
      axios.delete(`http://localhost:8080/admins/delete/${aid}`)
        .then(() => {
          alert("Admin deleted successfully");
          setAdmins(prevAdmins => prevAdmins.filter(admin => admin.aid !== aid));
        })
        .catch(err => {
          console.error(err);
          alert("Failed to delete admin.");
        });
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-4"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className="backdrop-blur-md bg-white/30 border border-white/50 p-8 rounded-2xl shadow-2xl w-full max-w-6xl">
        <h2 className="text-2xl font-bold text-black text-center mb-6">All Admins</h2>
        <div className="overflow-x-auto">
          <table className="w-full border text-black bg-white/10 backdrop-blur-sm rounded-lg">
            <thead>
              <tr className="bg-white/20">
                <th className="border p-2">AID</th>
                <th className="border p-2">Name</th>
                <th className="border p-2">Gender</th>
                <th className="border p-2">Email</th>
                <th className="border p-2">Password</th>
                <th className="border p-2">Contact</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map(admin => (
                <tr key={admin.aid} className="hover:bg-white/30 transition">
                  <td className="border p-2">{admin.aid}</td>
                  <td className="border p-2">{admin.name}</td>
                  <td className="border p-2">{admin.gender}</td>
                  <td className="border p-2">{admin.email}</td>
                  <td className="border p-2">{admin.password}</td>
                  <td className="border p-2">{admin.contact}</td>
                  <td className="border p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(admin.aid)}
                      className="bg-yellow-500 px-3 py-1 rounded text-white hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(admin.aid)}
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
    </div>
  );
};

export default ViewAllAdmins;
