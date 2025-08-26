import React, { useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";

const AuthContextProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const currentUserInLocalStorage = localStorage.getItem("currentUser");

  useEffect(() => {
    if (currentUserInLocalStorage) {
      setCurrentUser(JSON.parse(currentUserInLocalStorage));
    }
  }, [currentUserInLocalStorage]);

  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
