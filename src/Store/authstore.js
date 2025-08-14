import { create } from "zustand";
import axios from "axios";
import { mutate } from "swr";


export const useAuthStore=create((set)=>({
  user: null,
  isAuthenticated: false,
  loading: false,
  isCheck: true,
  authloading:true,
  errorMessage: null,

  
  set: (newState) => set((state) => ({ ...state, ...newState })),
  
  login: async (username, password) => {
    set({ loading: true, errorMessage: "" });
    try {
      const res = await axios.post('http://localhost:8080/auth/authenticate', { username, password }, { withCredentials: true });
      await mutate('http://localhost:8080/auth/me');
    } catch (err) {
      set({
        loading: false,
        errorMessage: err?.response?.data || "Erreur de connexion."
      });
    }
  },
  signout: async () => {
  set({ loading: true }); 
  try {
    await axios.post('http://localhost:8080/auth/logout', {}, { withCredentials: true });
    await mutate('http://localhost:8080/auth/me',null,true);
  } catch (err) {
    set({ errorMessage: err?.response?.data?.message || "Erreur de déconnexion.", loading: false });
  }
}

}))