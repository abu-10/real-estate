import { createContext, useContext, useEffect, useState } from "react";
import {io} from "socket.io-client";
import { AuthContext } from "./AuthContext";

export const SocketContext = createContext();

export const SocketContextProvider = ({ children }) => {
    const {currentUser} = useContext(AuthContext);
  const [socket,setSocket] = useState(null);


  // Persist user to localStorage
  useEffect(() => {
    setSocket(io("http://localhost:4000"))
  }, []);

  useEffect(() =>{
    currentUser && socket?.emit("newUser",currentUser.id);
  },[currentUser,socket])

  //  Provide context
  return ( 
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};