import React, { useState,useEffect } from 'react'
import { useAuthStore } from '../Store/Authstore';
import Input from '../Components/Input';
import PasswordInput from '../Components/PasswordInput';
import axios from "axios";
import { toast } from "react-toastify";

export default function Profile() {
  const user = useAuthStore(state => state.user);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const loading=useAuthStore(state=>state.loading)

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600">Chargement du profil...</p>
      </div>
    );
  }

  const handleSubmit = async (e) => {
  e.preventDefault();
  const isNameChanged =
    firstName.trim() !== (user.firstName || "").trim() ||
    lastName.trim() !== (user.lastName || "").trim();
  const isPasswordValid =
    password.length > 0 && newPassword.length > 0 && password === newPassword;

  if (!isNameChanged && !isPasswordValid) {
    toast.error("Aucun changement détecté ou mot de passe invalide.");
    return;
  }

  try {

    const payload = {};
    if (isNameChanged) {
      payload.firstname = firstName;
      payload.lastname = lastName;
    }
    if (isPasswordValid) {
      payload.password = password;
    }
    const response=await axios.put("http://localhost:8080/auth/update", payload,{withCredentials:true});
    toast.success(response.data.message||"Profil mis à jour avec succès");
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Erreur lors de la mise à jour."
    );
  }
};
  return (
    <div className="flex items-center justify-center bg-transparent">
    <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-10 shadow-2xl w-full max-w-md text-center">
    <h3 className="text-4xl font-bold text-slate-800 mb-4">Profile</h3>
    <p className="text-slate-500 mb-4 text-base">
      Gérez vos informations personnelles et modifiez votre mot de passe.
    </p>

    <form className="space-y-5" onSubmit={handleSubmit}>
    <div className="grid grid-cols-2 gap-4 w-full">
    <div className='text-left'>
    <Input id="firstName" name="Firstname" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Enter your Firstname"disabled={loading}/>
    </div>
    <div className='text-left'>
    <Input id="lastName" name="Lastname" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Enter your Lastname" disabled={loading}/>
    </div>
    </div>
    <div className="text-left">
    <PasswordInput id="Password" name="Password" value={password} disabled={loading} onChange={(e) => setPassword(e.target.value)}/>
    </div>
    <div className="text-left">
    <PasswordInput id="ConfirmPassword" name="ConfirmPassword" value={newPassword} disabled={loading} onChange={(e) => setNewPassword(e.target.value)}/>
    </div>
    <button type="submit" disabled={loading} className="w-full py-4 bg-gradient-button text-white border-none rounded-full text-base font-semibold cursor-pointer transition-all duration-300 uppercase tracking-wider hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 active:translate-y-0">
    {loading ? "Chargement..." : "Mettre à jour"}
    </button>
    </form>
    </div>
    </div>);}
