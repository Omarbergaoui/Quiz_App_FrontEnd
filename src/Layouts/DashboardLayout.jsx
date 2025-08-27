import React, { useState } from 'react';
import useAuthRedirect from "../Hooks/useAuthRedirect";
import FullPageLoader from "../Pages/FullPageLoader";
import "../App.css"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from '../Components/Navbar';
import Sidebar from '../Components/Sidebar';
import { Navigate } from 'react-router-dom';

export default function DashboardLayout({ children }) {
  const { user, isCheck, authloading,prevUser,isReady} = useAuthRedirect(false, "/login");   
  const showLoader = (authloading || isCheck || user === undefined) && !prevUser.current;
  if (!isReady){
        return <FullPageLoader/>
  }
  if (!user) return <Navigate to="/login" replace />
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-violet-100 to-pink-200 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-20 w-28 h-28 bg-blue-300/60 rounded-full blur-xl"></div>
        <div className="absolute top-60 right-32 w-36 h-36 bg-violet-300/50 rounded-lg rotate-45 blur-2xl"></div>
        <div className="absolute bottom-40 left-1/3 w-32 h-32 bg-pink-300/55 rounded-full blur-xl"></div>
      </div>

      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4">
          {children}
        </main>
      </div>
      <ToastContainer
        position="top-center"  
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

    </div>
  );
}
