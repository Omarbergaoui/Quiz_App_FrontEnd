import React from 'react';
import { IoIosPerson } from "react-icons/io";

export default React.memo(function Input({ id, name, value, onChange, placeholder,icon: Icon = IoIosPerson, type = "text", ...props }) {
  return (
    <>
    <label htmlFor={id} className="block mb-1 text-gray-500 text-sm font-medium">{name}</label>
      <div className="relative">
      <Icon size={22} className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 text-white"/>
      <input type={type} id={id} name={name} value={value} onChange={onChange} placeholder={placeholder} required className="w-full pl-12 pr-5 py-4 bg-slate-700 text-white rounded-lg text-base outline-none transition-all duration-300 placeholder-slate-400 focus:bg-slate-800 focus:-translate-y-0.5 focus:shadow-lg focus:shadow-slate-700/30" {...props}/>
    </div>
    </>
      
  );
});


