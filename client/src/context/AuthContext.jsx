import { createContext, useContext, useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(true); // ✅ loading state

  const fetchUser = async () => {
    setLoading(true); // start loading
    try {
      const res = await axiosInstance.get("v1/auth/profile");
      setUser(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false); // stop loading
    }
  };

  useEffect(() => {
    fetchUser();

    const interval = setInterval(() => {
      fetchUser();
    }, 10000); // 10 seconds me ek baar update

    return () => clearInterval(interval);
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, fetchUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const Auth = () => useContext(AuthContext);

export default AuthContext;
