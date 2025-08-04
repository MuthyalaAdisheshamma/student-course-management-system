import axios from 'axios';
import { useState, useContext } from 'react';
import { CourseContext } from '../../context/CourseContext';
import { Link } from 'react-router-dom';
import bgImage from '../../assets/CourseRegistration.jpg';

function AddCourse() {
  const { fetchCourses } = useContext(CourseContext);

  const [course, setCourse] = useState({
    courseName: '',
    duration: '',
    cost: '',
    aid: ''
  });

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/courses/save', course)
      .then(() => {
        alert('Course Added Successfully');
        fetchCourses();
        setCourse({
          courseName: '',
          duration: '',
          cost: '',
          aid: ''
        });
      })
      .catch(err => {
        console.error('Error adding course:', err);
        alert('Failed to add course.');
      });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-end bg-cover bg-center px-10"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="w-[400px] p-8 rounded-2xl shadow-lg bg-white/20 backdrop-blur-md border border-white/30">
        <h2 className="text-2xl font-bold mb-6 text-center text-black">Add Course</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-black">
          <div>
            <label className="block font-medium mb-1">Course Name</label>
            <input
              type="text"
              name="courseName"
              value={course.courseName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md bg-white/70"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Duration</label>
            <input
              type="text"
              name="duration"
              value={course.duration}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md bg-white/70"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Cost</label>
            <input
              type="number"
              name="cost"
              value={course.cost}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md bg-white/70"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Admin ID (aid)</label>
            <input
              type="text"
              name="aid"
              value={course.aid}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md bg-white/70"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
          >
            Add Course
          </button>

          <p className="text-center mt-4 text-sm text-white">
            Want to view all courses?{' '}
            <Link to="/courses/ViewAllCourses" className="text-green-200 hover:underline">
              Click here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default AddCourse;
