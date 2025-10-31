import React, { createContext, useReducer, useEffect } from "react";

// 1. Context create karo
export const AuthContext = createContext();

// 2. Initial state aur reducer function banao
const initialState = null;

const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      // Jab user login kare, user data state me store karo
      return action.payload;
    case "LOGOUT":
      // Jab user logout kare, state ko null karo
      return null;
    default:
      return state;
  }
};

// 3. Provider component banao
export const AuthProvider = ({ children }) => {
  // useReducer se user state aur dispatch function milta hai
  const [user, dispatch] = useReducer(authReducer, initialState);

  // 4. App load hone par localStorage se user uthao
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("authUser"));
    if (savedUser) {
      dispatch({ type: "LOGIN", payload: savedUser });
    }
  }, []);

  // 5. Login function
  const login = (userData) => {
    dispatch({ type: "LOGIN", payload: userData });
    localStorage.setItem("authUser", JSON.stringify(userData));
  };

  // 6. Logout function
  const logout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("authUser");
  };

  // 7. Context value provide karo
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

//
// --- In-depth Explanation (Hinglish) ---
//
// 1. Humne ek AuthContext banaya hai, jisse poore app me authentication state share ho sake.
// 2. useReducer ka use kiya hai taaki user state aur actions (login/logout) easily manage ho sakein.
// 3. Jab app load hota hai, useEffect se localStorage check hota hai aur agar user data milta hai toh state me set ho jata hai.
// 4. login() function user ko login karta hai, state aur localStorage dono update karta hai.
// 5. logout() function user ko logout karta hai, state null aur localStorage se data hata deta hai.
// 6. AuthContext.Provider se user, login, logout poore app me kisi bhi component me useContext(AuthContext) se access ho sakte hain.
//
// Isse aapka authentication logic centralized, scalable aur maintainable ho jata hai.
//