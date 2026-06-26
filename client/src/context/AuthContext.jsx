import { createContext, useContext, useEffect, useState } from "react";
import {
  subscribeAuth, fetchProfile, loginWithEmail, registerWithEmail, loginWithGoogle, logout as doLogout,
} from "../services/authService.js";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);   // merged auth + Firestore profile
  const [loading, setLoading] = useState(true);

  // Single source of truth: Firebase auth state -> Firestore profile.
  useEffect(() => {
    const unsub = subscribeAuth(async (fbUser) => {
      if (fbUser) {
        const profile = await fetchProfile(fbUser.uid);
        setUser(profile || { uid: fbUser.uid, email: fbUser.email, role: "volunteer", status: "pending" });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const login = async (creds) => {
    const profile = await loginWithEmail(creds);
    setUser(profile);
    return profile;
  };

  const register = async (data) => {
    const profile = await registerWithEmail(data);
    setUser(profile);
    return profile;
  };

  const googleSignIn = async () => {
    const profile = await loginWithGoogle();
    setUser(profile);
    return profile;
  };

  const logout = async () => {
    await doLogout();
    setUser(null);
  };

  const refreshProfile = async () => {
    if (user?.uid) setUser(await fetchProfile(user.uid));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleSignIn, logout, setUser, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
