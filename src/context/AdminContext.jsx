import { createContext, useState } from "react";
import axios from "axios";

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [admins, setAdmins] = useState([]);
  const [adminData, setAdminData] = useState(null);

  const fetchAdmins = async () => {
    try {
      const response = await axios.get("http://localhost:8080/admins/findAll");
      setAdmins(response.data.data);
    } catch (error) {
      console.error("Error fetching admins:", error);
    }
  };

  return (
    <AdminContext.Provider
      value={{
        admins,
        setAdmins,
        adminData,
        setAdminData,
        fetchAdmins,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
