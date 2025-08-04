import axios from "axios";

const STUDENT_BASE_URL = "http://localhost:8080/students";

export const saveStudent = (student) => axios.post(`${STUDENT_BASE_URL}/save`, student);
export const updateStudent = (student) => axios.put(`${STUDENT_BASE_URL}/update`, student);
export const deleteStudent = (id) => axios.delete(`${STUDENT_BASE_URL}/delete/${id}`);
export const getStudentById = (id) => axios.get(`${STUDENT_BASE_URL}/find/${id}`);
export const getAllStudents = () => axios.get(`${STUDENT_BASE_URL}/findall`);
export const loginStudent = (email, password) =>
  axios.post(`${STUDENT_BASE_URL}/login?email=${email}&password=${password}`);
