import React, { useState,useEffect } from 'react'
import PasswordInput from '../Components/PasswordInput'
import Input from '../Components/Input'
import ErrorMessage from '../Components/ErrorMessage'
import { useAuthStore } from '../Store/Authstore'
import { mutate } from "swr";
import useAuthRedirect from '../Hooks/useAuthRedirect'

export default function Login() {
 
  
  const [username,setUsername]=useState("")
  const [password,setPassword]=useState("")
  const login = useAuthStore(state => state.login);
  const loading=useAuthStore(state=>state.loading)
  const errorMessage = useAuthStore(state => state.errorMessage);
  
  const handleSubmit= (e)=>{
    e.preventDefault();
    login(username,password)
  }

  


  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-10 shadow-2xl w-full max-w-md text-center relative mx-5 sm:mx-0">
        <h3 className="text-4xl font-bold text-slate-800 mb-4">LOGIN</h3>
        <p className="text-slate-500 mb-4 text-base">
          Welcome back! Please enter your credentials to access your account.
        </p>
        {errorMessage && <ErrorMessage message={errorMessage}></ErrorMessage>}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="text-left">
            <Input id="Username" disabled={loading} name="Username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username"/>
          </div>
          <div className="text-left">
            <PasswordInput id="Password" disabled={loading} name="Password" value={password} onChange={(e)=>setPassword(e.target.value)} ></PasswordInput>
          </div>
          <div className="flex justify-start items-center text-sm mb-6">
            <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
              <input type="checkbox" id="remember" name="remember" className="w-4 h-4"/>
              Remember me
            </label>
          </div>
          <button type="submit" className="w-full py-4 bg-gradient-button text-white border-none rounded-full text-base font-semibold cursor-pointer transition-all duration-300 uppercase tracking-wider hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 active:translate-y-0">
            {loading ? (
    <span className="flex items-center justify-center gap-2">
      <svg
        className="animate-spin h-5 w-5 text-white"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4l3.5-3.5L12 0v4a8 8 0 100 16v-4l-3.5 3.5L12 24v-4a8 8 0 01-8-8z"
        ></path>
      </svg>
      Chargement...
    </span>
  ) : (
    "Login"
  )}
          </button>
        </form>
      </div>
  )
}
