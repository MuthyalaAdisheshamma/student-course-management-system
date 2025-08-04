import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);

  // Fetch all students from backend
  const fetchAllStudents = () => {
    axios.get("http://localhost:8080/students/findAll")
      .then(res => setStudents(res.data.data))
      .catch(err => console.error("Fetch failed:", err));
  };

  useEffect(() => {
    fetchAllStudents();
  }, []);

  // Register a new student (used in StudentRegister)
  const registerStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  // Remove a student (used in DeleteStudent)
  const removeStudent = (sid) => {
    setStudents((prev) => prev.filter((s) => s.sid !== sid));
  };

  // Edit/update a student (used in EditStudent)
  const editStudent = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.sid === updatedStudent.sid ? updatedStudent : student
      )
    );
  };

  // Fetch student by ID (used in ViewStudent)
  const fetchStudentById = async (sid) => {
    try {
      const response = await axios.get(`http://localhost:8080/students/find/${sid}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching student with sid ${sid}:`, error);
      return null;
    }
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        setStudents,
        registerStudent,
        removeStudent,
        editStudent,
        fetchAllStudents,
        fetchStudentById,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
