import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { StudentProvider } from './context/StudentContext';
import { CourseProvider } from './context/CourseContext';
import { AdminProvider } from './context/AdminContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StudentProvider>
      <CourseProvider>
        <AdminProvider>
         <App />
        </AdminProvider>
      </CourseProvider>
    </StudentProvider>
  </React.StrictMode>
);
