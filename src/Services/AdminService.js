import axios from 'axios';

const BASE_URL = 'http://localhost:8080/admins';

const addAdmin = (admin) => axios.post(`${BASE_URL}/save`, admin);
const updateAdmin = (id, admin) => axios.put(`${BASE_URL}/update/${id}`, admin);
const getAdminById = (id) => axios.get(`${BASE_URL}/get/${id}`);
const getAllAdmins = () => axios.get(`${BASE_URL}/getall`);
const deleteAdmin = (id) => axios.delete(`${BASE_URL}/delete/${id}`);
const loginAdmin = (email, password) => axios.get(`${BASE_URL}/login/${email}/${password}`);

export default {
  addAdmin,
  updateAdmin,
  getAdminById,
  getAllAdmins,
  deleteAdmin,
  loginAdmin
};
