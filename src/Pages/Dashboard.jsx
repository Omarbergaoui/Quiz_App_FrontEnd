import React from "react";
import { useNavigate } from "react-router-dom";
import useAuthRedirect from "../Hooks/useAuthRedirect";
import { useAuthStore } from "../Store/Authstore";
import FullPageLoader from "./FullPageLoader";

export default function Dashboard() {
  const { user,isCheck,authloading } = useAuthRedirect(false, "/login");
  const signout = useAuthStore(state => state.signout); 

   if (authloading || isCheck || user === undefined) {
     return <FullPageLoader />;
   }

  const handleSignOut = () => {
    signout();    
  };

  return (
    <div className="p-5">
      <h2 className="text-xl font-bold mb-4">
        {user ? `${user.firstName} ${user.lastName} ${user.email} ${user.username} ${user.role}` : "No user"}
      </h2>

      <button
        onClick={handleSignOut}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Sign Out
      </button>
    </div>
  );
}

