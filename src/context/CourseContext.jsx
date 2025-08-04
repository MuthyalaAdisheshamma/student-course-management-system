import { createContext, useState } from "react";
import axios from "axios";

export const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [courseData, setCourseData] = useState(null);

  const fetchCourses = async () => {
    try {
      const response = await axios.get("http://localhost:8080/courses/findAll");
      setCourses(response.data.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        setCourses,
        courseData,
        setCourseData,
        fetchCourses,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};
