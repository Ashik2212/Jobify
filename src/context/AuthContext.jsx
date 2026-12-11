
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem('user') || 'null');
  });

  const register = (userData) => {
    // Save registration details for login
    localStorage.setItem('registeredUser', JSON.stringify(userData));

    // Save only public user details as the logged-in user
    const loggedInUser = {
      name: userData.name,
      email: userData.email
    };

    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const login = (email, password) => {
    const registeredUser = JSON.parse(
      localStorage.getItem('registeredUser') || 'null'
    );

    if (
      !registeredUser ||
      registeredUser.email !== email ||
      registeredUser.password !== password
    ) {
      return false;
    }

    const loggedInUser = {
      name: registeredUser.name,
      email: registeredUser.email
    };

    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);

    return true;
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
