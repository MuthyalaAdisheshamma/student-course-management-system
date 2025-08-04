import axios from "axios";

const BASE_URL = "http://localhost:8080/courses";

export const addCourse = (course) => axios.post(`${BASE_URL}/save`, course);
export const updateCourse = (course) => axios.put(`${BASE_URL}/update`, course);
export const deleteCourse = (id) => axios.delete(`${BASE_URL}/delete/${id}`);
export const getCourseById = (id) => axios.get(`${BASE_URL}/find/${id}`);
export const getAllCourses = () => axios.get(`${BASE_URL}/findall`);
