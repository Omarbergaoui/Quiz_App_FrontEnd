import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../Store/Authstore";
import useSWR from 'swr';
import { fetcher } from "./fetcher";
import { useLocation } from "react-router-dom";



export default function useAuthRedirect(redirectIfAuthenticated = false, redirectPath = "/login") {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const isCheck = useAuthStore(state => state.isCheck);
  const setAuthState = useAuthStore(state => state.set);
  const prevUser = useRef(null);
  const location = useLocation();
  const shouldFetchUser = location.pathname !== '/login';
  console.log(shouldFetchUser)
  const { data: user, error, isValidating: authloading } = useSWR('http://localhost:8080/auth/me',fetcher,{revalidateOnFocus: shouldFetchUser,shouldRetryOnError: false,});  
  useEffect(() => {
    if (!authloading) {
      if (prevUser.current !== user) {
        setAuthState({
          user,
          isAuthenticated: !!user,
          isCheck: false,
          loading:false,
          errorMessage:null
        });
        prevUser.current = user;
      }
      
      if (redirectIfAuthenticated && user) {
        navigate(redirectPath, { replace: true });
      } else if (!redirectIfAuthenticated && !user) {
        navigate(redirectPath, { replace: true });
      }
    }
  }, [user, error, authloading, redirectIfAuthenticated, redirectPath, navigate, setAuthState]);
  return { user, isAuthenticated, authloading ,isCheck,prevUser};
}
