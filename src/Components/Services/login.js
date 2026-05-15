import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "./firebase";

// 🔐 Google Login
export const login = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.error("Login failed:", error);
  }
};

// 🚪 Logout
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout failed:", error);
  }
};