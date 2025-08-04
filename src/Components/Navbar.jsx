import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.jpg'; // 👈 import your logo

function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const closeDropdown = () => {
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo and Brand */}
        <Link to="/" className="flex items-center space-x-3" onClick={closeDropdown}>
          <img src={logo} alt="Logo" className="h-8 w-8 rounded-full" />
          <span className="text-2xl font-bold">Student Course Management System</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Nav Links */}
        <div
          className={`md:flex md:space-x-8 md:items-center ${
            isMobileMenuOpen ? 'block' : 'hidden'
          } w-full md:w-auto mt-4 md:mt-0`}
        >
          {/* Home */}
          <Link to="/" className="block md:inline hover:underline px-4 py-2" onClick={closeDropdown}>
            Home
          </Link>

          {/* Students Dropdown */}
          <div className="relative">
            <button onClick={() => toggleDropdown('students')} className="block md:inline hover:underline px-4 py-2">
              Students
            </button>
            {openDropdown === 'students' && (
              <div className="absolute bg-white text-black mt-1 py-2 w-48 rounded shadow-lg z-10">
                <Link to="/Students/StudentRegister" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">Register</Link>
                <Link to="/Students/StudentLogin" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">Login</Link>
                <Link to="/Students/ViewStudent" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">View</Link>
                <Link to="/Students/ViewAllStudents" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">View All</Link>
              </div>
            )}
          </div>

          {/* Courses Dropdown */}
          <div className="relative">
            <button onClick={() => toggleDropdown('courses')} className="block md:inline hover:underline px-4 py-2">
              Courses
            </button>
            {openDropdown === 'courses' && (
              <div className="absolute bg-white text-black mt-1 py-2 w-48 rounded shadow-lg z-10">
                <Link to="/Courses/AddCourse" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">Add</Link>
                <Link to="/Courses/ViewCourse" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">View</Link>
                <Link to="/Courses/ViewAllCourses" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">View All</Link>
              </div>
            )}
          </div>

          {/* Admins Dropdown */}
          <div className="relative">
            <button onClick={() => toggleDropdown('admins')} className="block md:inline hover:underline px-4 py-2">
              Admins
            </button>
            {openDropdown === 'admins' && (
              <div className="absolute bg-white text-black mt-1 py-2 w-48 rounded shadow-lg z-10">
                <Link to="/Admins/AddAdmin" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">Register</Link>
                <Link to="/Admins/AdminLogin" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">Login</Link>
                <Link to="/Admins/ViewAdmin" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">View</Link>
                <Link to="/Admins/ViewAllAdmins" onClick={closeDropdown} className="block px-4 py-2 hover:bg-gray-200">View All</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
