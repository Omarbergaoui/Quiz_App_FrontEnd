import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import AuthPages from './Layouts/AuthLayout';

import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Dashboard from './Pages/Dashboard';


export default function App() {
  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={
            <AuthPages>
                <Login />
            </AuthPages>
          } 
        />
        <Route path="/signup" element={<AuthPages><Signup /></AuthPages>} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}
