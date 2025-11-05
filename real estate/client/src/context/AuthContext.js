import { createContext, useEffect, useState } from "react";
import Request from "../lib/Request";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  //  Login function
  const login = async (input) => {
    const res = await Request.post("/auth/login", input, {
      withCredentials: true,
    });

    setCurrentUser(res.data); 
  };

  // logout function
  const logout = async () =>{
    await Request.post("/auth/logout",{},{
      withCredentials: true
    });
    setCurrentUser(null);
    localStorage.removeItem("user");
  }

  // update function
  const update = async (inputs) =>{
    const res = await Request.put(`/user/${currentUser.id}`,inputs,{withCredentials:true});
    setCurrentUser(res.data);
  }

  // file upload function
  const handleUploadComplete = async (url) => {
    try {
      const res = await Request.put(`/user/${currentUser.id}`, { avatar: url }, { withCredentials: true });
      setCurrentUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));
    } catch (err) {
      console.error("Failed to update avatar:", err);
    }
  };

  // Persist user to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("user");
    }
  }, [currentUser]);

  //  Provide context
  return (
    <AuthContext.Provider value={{ currentUser, login, logout,update, handleUploadComplete }}>
      {children}
    </AuthContext.Provider>
  );
};
