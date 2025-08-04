import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseContext } from '../../context/CourseContext';
import axios from 'axios';
import backgroundImage from '../../assets/CourseRegistration.jpg'; // Replace with your image

const ViewAllCourses = () => {
  const { courses, setCourses } = useContext(CourseContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = () => {
    axios.get('http://localhost:8080/courses/findAll')
      .then((res) => {
        setCourses(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleDelete = (cid) => {
    const confirmed = window.confirm("Are you sure you want to delete this course?");
    if (confirmed) {
      axios.delete(`http://localhost:8080/courses/delete/${cid}`)
        .then(() => {
          alert("✅ Course deleted successfully");
          setCourses(prevCourses => prevCourses.filter(course => course.cid !== cid));
        })
        .catch(err => {
          console.error(err);
          alert("❌ Failed to delete course");
        });
    }
  };

  const handleEdit = (cid) => {
    navigate(`/Courses/EditCourse/${cid}`);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-6"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="w-full max-w-6xl bg-white/20 backdrop-blur-md border border-white/30 rounded-xl p-6 shadow-2xl">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">All Courses</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-black text-center border border-white/20 rounded-lg">
            <thead>
              <tr className="bg-white/30 text-black">
                <th className="border p-3">CID</th>
                <th className="border p-3">Course Name</th>
                <th className="border p-3">Duration</th>
                <th className="border p-3">Cost</th>
                <th className="border p-3">AID</th>
                <th className="border p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => (
                <tr key={course.cid} className="bg-white/40 hover:bg-white/60 transition">
                  <td className="border p-2">{course.cid}</td>
                  <td className="border p-2">{course.courseName}</td>
                  <td className="border p-2">{course.duration}</td>
                  <td className="border p-2">₹{course.cost}</td>
                  <td className="border p-2">{course.aid}</td>
                  <td className="border p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(course.cid)}
                      className="bg-yellow-500 px-3 py-1 rounded text-white hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(course.cid)}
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

export default ViewAllCourses;
