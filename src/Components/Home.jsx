import { Link } from 'react-router-dom';
import bgImage from '../assets/homePageBackground.jpg';

function Home() {
  return (
    <div
      className="h-screen w-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="absolute inset-0 bg-white/60 flex flex-col items-center justify-center px-4">
        <h1 className="text-5xl font-extrabold text-black mb-6 drop-shadow-2xl text-center">
          Welcome to Student Course Management System
        </h1>
        <p className="text-xl font-bold text-black max-w-2xl text-center drop-shadow-xl mb-6">
          Your learning journey starts here! Stay focused, stay curious, and make the most of every course.
        </p>
        <Link
          to="/Students/StudentRegister"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-200"
        >
          Student Registration
        </Link>
      </div>
    </div>
  );
}

export default Home;
