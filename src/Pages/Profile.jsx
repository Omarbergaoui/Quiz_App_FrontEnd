import React, { useState, useEffect } from "react";
import { useAuthStore } from "../Store/Authstore";
import Input from "../Components/Input";
import PasswordInput from "../Components/PasswordInput";
import axios from "axios";
import { MdOutlineEmail } from "react-icons/md";
import { toast } from "react-toastify";
import { mutate } from "swr";

export default function Profile() {
  const user = useAuthStore((state) => state.user);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState({ profile: false, password: false });
  const [isProfileTab, setIsProfileTab] = useState(true);

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Populate initial data
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        username: user.username || "",
      }));
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600">Chargement du profil...</p>
      </div>
    );
  }

  // Generic input change handler
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    // Validation
    if (field === "email") validateEmail(value);
    if (field === "newPassword" || field === "confirmPassword")
      validatePassword(field, value);
  };

  const validateEmail = async (email) => {
    if (email === user.email) return setErrors((prev) => ({ ...prev, email: "" }));
    if (!isValidEmail(email)) return setErrors((prev) => ({ ...prev, email: "Email invalide" }));

    try {
      const { data } = await axios.get(`http://localhost:8080/auth/exists/email/${email}`, { withCredentials: true });
      setErrors((prev) => ({ ...prev, email: data.exists ? "Cette email est déjà prise" : "" }));
    } catch {
      toast.error("Erreur lors de la vérification de l'email");
    }
  };

  const validatePassword = (field, value) => {
    const { newPassword, confirmPassword } = form;
    const np = field === "newPassword" ? value : newPassword;
    const cp = field === "confirmPassword" ? value : confirmPassword;

    setErrors((prev) => ({
      ...prev,
      password: np && cp && np !== cp ? "Le mot de passe ne correspond pas" : "",
    }));
  };

  const handleSubmitProfile = async (e) => {
    e.preventDefault();
    if (errors.email) return;

    const isNameChanged =
      form.firstName.trim() !== user.firstName || form.lastName.trim() !== user.lastName;
    const isEmailChanged = form.email.trim() !== user.email;

    if (!isNameChanged && !isEmailChanged) {
      return toast.error("Aucun changement détecté");
    }

    setLoading((prev) => ({ ...prev, profile: true }));

    try {
      const payload = {};
      if (isNameChanged) {
        payload.firstname = form.firstName;
        payload.lastname = form.lastName;
      }
      if (isEmailChanged) payload.email = form.email;

      const { data } = await axios.put("http://localhost:8080/auth/update", payload, { withCredentials: true });
      toast.success(data.message || "Profil mis à jour avec succès");
      await mutate("http://localhost:8080/auth/me");
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors de la mise à jour");
    } finally {
      setLoading((prev) => ({ ...prev, profile: false }));
    }
  };

  const handleSubmitPassword = async (e) => {
    e.preventDefault();
    if (errors.password || form.newPassword !== form.confirmPassword) return;

    setLoading((prev) => ({ ...prev, password: true }));

    try {
      const payload = {
        CurrentPassword: form.currentPassword,
        NewPassword: form.newPassword,
        ConfirmNewPassword: form.confirmPassword,
      };
      const { data } = await axios.put("http://localhost:8080/auth/update/password", payload, { withCredentials: true });
      toast.success(data.message || "Mot de passe mis à jour");
      setForm((prev) => ({ ...prev, currentPassword: "", newPassword: "", confirmPassword: "" }));
      setErrors((prev) => ({ ...prev, password: "" }));

      await mutate("http://localhost:8080/auth/me");
    } catch (error) {
      toast.error(error.response?.data || error.response?.data?.message || "Erreur lors de la mise à jour");
    } finally {
      setLoading((prev) => ({ ...prev, password: false }));
    }
  };

  return (
    <div className="flex items-center justify-center bg-transparent">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-10 shadow-2xl w-full max-w-md text-center">
        <div className="flex justify-center gap-6 mb-3 border-b border-gray-200">
          {["Informations", "Mot de passe"].map((tab, idx) => (
            <span
              key={tab}
              onClick={() => setIsProfileTab(idx === 0)}
              className={`cursor-pointer pb-1 font-semibold ${
                isProfileTab === (idx === 0)
                  ? "text-indigo-600 border-b-2 border-indigo-600"
                  : "text-gray-500 hover:text-slate-700"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>

        {isProfileTab ? (
          <>
            <h3 className="text-4xl font-bold text-slate-800 mb-3">Profile</h3>
            <p className="text-slate-500 mb-4 text-base">Gérez vos informations personnelles et modifiez votre mot de passe.</p>

            <form className="space-y-4" onSubmit={handleSubmitProfile}>
              <div className="text-left">
                <Input id="Username" name="Username" value={form.username} disabled />
              </div>
              
              <div className="grid grid-cols-2 gap-2 w-full">
                <div className="text-left">
                    <Input id="firstName" name="Firstname" value={form.firstName} onChange={(e) => handleChange("firstName", e.target.value)} placeholder="Enter your Firstname" disabled={loading.profile} />
                </div>
                <div className="text-left">
                    <Input id="lastName" name="Lastname" value={form.lastName} onChange={(e) => handleChange("lastName", e.target.value)} placeholder="Enter your Lastname" disabled={loading.profile} />

                </div>
              </div>
              <div className="text-left">
                <Input id="Email" icon={MdOutlineEmail} name="Email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} disabled={loading.profile} />
                <p className="text-red-600 text-sm">{errors.email}</p>
              </div>
              <button type="submit" disabled={loading.profile} className="mt-2 w-full py-4 bg-gradient-button text-white rounded-full font-semibold uppercase hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 transition-all">
                {loading.profile ? "Chargement..." : "Mettre à jour"}
              </button>
            </form>
          </>
        ) : (
          <>
            <h3 className="text-4xl font-bold text-slate-800 mb-3">Changer Votre mot de passe</h3>
            <p className="text-slate-500 mb-3 text-base">Modifiez votre mot de passe actuel.</p>

            <form className="space-y-4" onSubmit={handleSubmitPassword}>
              <div className="text-left">
                <PasswordInput id="CurrentPassword" name="Mot de passe actuel" value={form.currentPassword} disabled={loading.password} onChange={(e) => handleChange("currentPassword", e.target.value)} />
              </div>
              <div className="text-left">
                <PasswordInput id="NewPassword" name="Nouveau mot de passe" value={form.newPassword} disabled={loading.password} onChange={(e) => handleChange("newPassword", e.target.value)}/>
              </div>
              <div className="text-left">
                <PasswordInput id="ConfirmNewPassword" name="Confirmez le mot de passe" value={form.confirmPassword} disabled={loading.password} onChange={(e) => handleChange("confirmPassword", e.target.value)} />
                <p className="text-red-600 text-sm">{errors.password}</p>
              </div>
              
              <button type="submit" disabled={loading.password} className="w-full mt-1 py-4 bg-gradient-button text-white rounded-full font-semibold uppercase hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 transition-all">
                {loading.password ? "Chargement..." : "Mettre à jour"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
