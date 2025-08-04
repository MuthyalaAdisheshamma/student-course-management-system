import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Components/Home';

// === STUDENT MODULE ===
import StudentRegister from './Components/Students/StudentRegister';
import StudentLogin from './Components/Students/StudentLogin';
import EditStudent from './Components/Students/EditStudent';
import ViewStudent from './Components/Students/ViewStudent';
import ViewAllStudents from './Components/Students/ViewAllStudents';
import DeleteStudent from './Components/Students/DeleteStudent';

// === COURSE MODULE ===
import AddCourse from './Components/Courses/AddCourse';
import EditCourse from './Components/Courses/EditCourse';
import ViewCourse from './Components/Courses/ViewCourse';
import ViewAllCourses from './Components/Courses/ViewAllCourses';
import DeleteCourse from './Components/Courses/DeleteCourse';

// === ADMIN MODULE ===
import AddAdmin from './Components/Admins/AddAdmin';
import EditAdmin from './Components/Admins/EditAdmin';
import ViewAdmin from './Components/Admins/ViewAdmin';
import ViewAllAdmins from './Components/Admins/ViewAllAdmins';
import DeleteAdmin from './Components/Admins/DeleteAdmin';
import AdminLogin from './Components/Admins/AdminLogin';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>

        {/* === HOME === */}
        <Route path="/" element={<Home />} />

        {/* === STUDENT ROUTES === */}
        <Route path="/Students/StudentRegister" element={<StudentRegister />} />
        <Route path="/Students/StudentLogin" element={<StudentLogin />} />
        <Route path="/Students/EditStudent/:id" element={<EditStudent />} />
        <Route path="/Students/ViewStudent" element={<ViewStudent />} />
        <Route path="/Students/ViewStudent/:id" element={<ViewStudent />} />
        <Route path="/Students/ViewAllStudents" element={<ViewAllStudents />} />
        <Route path="/Students/DeleteStudent/:id" element={<DeleteStudent />} />

        {/* === COURSE ROUTES === */}
        <Route path="/Courses/AddCourse" element={<AddCourse />} />
        <Route path="/Courses/EditCourse/:cid" element={<EditCourse />} />
        <Route path="/Courses/ViewCourse" element={<ViewCourse />} />
        <Route path="/Courses/ViewAllCourses" element={<ViewAllCourses />} />
        <Route path="/Courses/DeleteCourse/:cid" element={<DeleteCourse />} />

        {/* === ADMIN ROUTES === */}
        <Route path="/Admins/AddAdmin" element={<AddAdmin />} />
        <Route path="/Admins/EditAdmin/:aid" element={<EditAdmin />} />
        <Route path="/Admins/ViewAdmin" element={<ViewAdmin />} /> {/* ✅ Added route without param */}
        <Route path="/Admins/ViewAdmin/:aid" element={<ViewAdmin />} />
        <Route path="/Admins/ViewAllAdmins" element={<ViewAllAdmins />} />
        <Route path="/Admins/DeleteAdmin/:aid" element={<DeleteAdmin />} />
        <Route path="/Admins/AdminLogin" element={<AdminLogin />} />

      </Routes>
    </Router>
  );
}

export default App;
