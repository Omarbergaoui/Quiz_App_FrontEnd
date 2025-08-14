import React, { useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { IoIosLock } from "react-icons/io";

export default React.memo(function PasswordInput({onChange,name,...props}) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <>
      <label htmlFor="password" className="block mb-2 text-slate-500 text-sm font-medium pointer-events-none">{name}</label>
      <div className="relative">
        <IoIosLock size={22} className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 text-amber-500"/>
        <input type={showPassword ? "text" : "password"} onChange={onChange} {...props} name="password" placeholder="••••••••" required
          className="w-full pl-12 pr-12 py-4 bg-slate-700 text-white rounded-lg text-base outline-none transition-all duration-300 placeholder-slate-400 focus:bg-slate-800 focus:-translate-y-0.5 focus:shadow-lg focus:shadow-slate-700/30"/>
        <button type="button" onClick={() => setShowPassword(!showPassword)} onMouseDown={(e) => e.preventDefault()} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 z-10">
          {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
        </button>
      </div>
    </>
  );
})
