import React, { useEffect, useRef } from 'react'
import { useState } from 'react'
import { useAuthStore } from "../Store/Authstore";
import { Link } from 'react-router-dom';
export default function Navbar() {
  const user = useAuthStore(state => state.user);
  const [showProfile, setShowProfile] = useState(false)
  const Profile=useRef(null)
  const signout = useAuthStore(state => state.signout); 
    const handleSignOut = () => {
      signout();    
    };

  useEffect(()=>{
    const handle = (event)=>{
      if(Profile.current && !Profile.current.contains(event.target)){
        setShowProfile(false)
      }

    }
    document.addEventListener("mousedown",handle)
    return ()=>document.removeEventListener("mousedown",handle)
  },[])
  return (
    <nav className="sticky top-0 z-50 p-4 px-6 md:px-8 bg-white backdrop-blur-lg border-b border-gray-200/80">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
            QuizGenerator
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-gray-600 text-sm">
            Welcome back,{' '}
            <span className="font-semibold text-gray-800">
              {user?.firstName} {user?.lastName}
            </span>
          </span>

          <div className="relative" ref={Profile}>
            <button onClick={() => setShowProfile(!showProfile)} className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors ring-2 ring-transparent hover:ring-violet-400">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                ></path>
              </svg>
            </button>
           {showProfile && (
            <div
              className={`absolute top-full right-0 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden transform transition-all duration-200 ease-in-out origin-top-right ${
                showProfile ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              <div className="px-3 py-3 border-b border-gray-200">
                <p className="text-sm font-semibold text-gray-800">{user?.username}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
              <div className="p-1">
                <Link
                  onClick={()=>setShowProfile(false)}
                  to="/profile"
                  className="group flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <span>Profile</span>
                </Link>
              </div>

              <hr className="border-gray-200/80" />
              <div className="p-1">
                <button
                  onClick={handleSignOut}
                  className="group flex items-center w-full cursor-pointer gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}

          </div>
        </div>
      </div>
    </nav>
  );
}

