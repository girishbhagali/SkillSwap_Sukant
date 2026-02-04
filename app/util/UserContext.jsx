"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const UserContext = createContext(null);

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const userInfoString = localStorage.getItem("userInfo");

    if (userInfoString) {
      try {
        const userInfo = JSON.parse(userInfoString);
        setUser(userInfo);
      } catch (error) {
        console.error("Error parsing userInfo:", error);
      }
    } else {
      const url = window.location.pathname.replace("/", "");

      const publicRoutes = [
        "",
        "about_us",
        "discover",
        "register"
      ];

      if (!publicRoutes.includes(url)) {
        router.push("/login");
      }
    }
  }, [router]);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUser must be used inside UserContextProvider");
  }
  return ctx;
};

export { UserContextProvider, useUser };
