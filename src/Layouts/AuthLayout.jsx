import React from "react";
import '../App.css'
import useAuthRedirect from '../Hooks/useAuthRedirect'
import FullPageLoader from "../Pages/FullPageLoader";
import { Navigate } from "react-router-dom";

export default function AuthLayout({children}) {
  const { authloading,isCheck,user,isReady} = useAuthRedirect(true, "/");
  if (!isReady || authloading || isCheck) {
    return <FullPageLoader />;
  }
  if (user) return <Navigate to="/" replace />
  return (
    <>
      <header
        className="fixed top-0 left-0 w-full p-3 text-xl font-normal text-gray-950 z-50"
        style={{
          fontFamily: '"Playwrite AU QLD", cursive',
          backgroundColor: 'rgba(0,0,0,0)',
        }}
      >
        QuizGenerator
      </header>
      <div className="h-screen w-full bg-gradient-login relative overflow-hidden">
        <div className="floating-shape absolute w-20 h-20 bg-blue-400/20 rounded-xl top-[15%] left-[10%] rotate-45"></div>
        <div className="floating-shape absolute w-15 h-15 bg-indigo-400/25 rounded-full top-[20%] right-[15%]"></div>
        <div className="floating-shape absolute w-10 h-10 bg-blue-400/20 rounded-lg bottom-[25%] right-[20%] rotate-[30deg]"></div>
        <div className="floating-shape absolute w-8 h-8 bg-pink-400/15 rounded-full top-[60%] left-[5%]"></div>
        <div className="floating-shape absolute w-12 h-12 bg-purple-400/20 rounded-lg bottom-[15%] left-[15%] rotate-12"></div>
        <div className="relative z-10 flex justify-center items-center h-full">
            {children}
        </div>
      </div>
    </>
  )
}
