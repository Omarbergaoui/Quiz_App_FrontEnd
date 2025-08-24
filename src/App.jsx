import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import AuthPages from './Layouts/AuthLayout';
import { useParams } from "react-router-dom";

import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Dashboard from './Pages/Dashboard';
import DashboardLayout from './Layouts/DashboardLayout';
import Profile from './Pages/Profile';
import QuestionCard from './Components/QuestionCard';


export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<AuthPages><Login/></AuthPages>} />
        <Route path="/signup" element={<AuthPages><Signup/></AuthPages>} />
        <Route path="/" element={<DashboardLayout><Dashboard/></DashboardLayout>} />
        <Route path="/profile" element={<DashboardLayout><Profile/></DashboardLayout>} />
        <Route path="/quiz/:quizId" element={<DashboardLayout><QuestionCard/></DashboardLayout>} />
      </Routes>
    </Router>
  );
}

