import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import backgroundImage from '../../assets/CourseBackGround.avif'; // adjust the path as per your folder structure

function EditCourse() {
  const { cid } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    courseName: '',
    duration: '',
    cost: '',
    aid: ''
  });

  useEffect(() => {
    axios.get(`http://localhost:8080/courses/find/${cid}`)
      .then((res) => {
        const data = res.data.data;
        setCourse({
          courseName: data.courseName ?? '',
          duration: data.duration ?? '',
          cost: data.cost ?? '',
          aid: data.aid ?? ''
        });
      })
      .catch((err) => {
        alert('Course not found');
        navigate('/Courses/ViewAllCourses');
      });
  }, [cid, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourse((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdate = () => {
    axios.put('http://localhost:8080/courses/update', { ...course, cid })
      .then(() => {
        alert('Course updated successfully');
        navigate('/Courses/ViewAllCourses');
      })
      .catch(() => {
        alert('Failed to update course');
      });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="bg-white/20 backdrop-blur-md shadow-2xl p-8 rounded-2xl w-full max-w-lg border border-white/30">
        <h2 className="text-3xl font-bold text-black text-center mb-6">Edit Course</h2>

        <input
          type="text"
          name="courseName"
          value={course.courseName}
          onChange={handleChange}
          placeholder="Course Name"
          className="w-full mb-4 p-3 border rounded bg-white/70 placeholder-gray-700"
          required
        />

        <input
          type="text"
          name="duration"
          value={course.duration}
          onChange={handleChange}
          placeholder="Duration"
          className="w-full mb-4 p-3 border rounded bg-white/70 placeholder-gray-700"
          required
        />

        <input
          type="number"
          name="cost"
          value={course.cost}
          onChange={handleChange}
          placeholder="Cost"
          className="w-full mb-4 p-3 border rounded bg-white/70 placeholder-gray-700"
          required
        />

        <input
          type="number"
          name="aid"
          value={course.aid}
          onChange={handleChange}
          placeholder="Admin ID (aid)"
          className="w-full mb-6 p-3 border rounded bg-white/70 placeholder-gray-700"
          required
        />

        <div className="flex justify-between gap-4">
          <button
            onClick={handleUpdate}
            className="w-1/2 bg-green-600 text-white py-3 rounded hover:bg-green-700"
          >
            Update
          </button>
          <button
            onClick={() => navigate('/Courses/ViewAllCourses')}
            className="w-1/2 bg-gray-500 text-white py-3 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>

        <div className="text-center mt-6">
          <Link to="/Courses/ViewAllCourses" className="text-blue-600 hover:underline">
            Back to Course List
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EditCourse;
