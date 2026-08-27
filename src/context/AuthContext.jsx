import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Load existing token session on app startup
  useEffect(() => {
    const savedToken = localStorage.getItem('vg_auth_token');
    const savedUser = localStorage.getItem('vg_auth_user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // FRONTEND MOCK LOGIN (Will be replaced with Supabase/Firebase API later)
  const login = async (email, password) => {
    // Basic verification for frontend testing
    if (email === 'admin@vishwagnani.org' && password === 'vishwa2026') {
      const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock_admin_token';
      const mockUserData = { email, name: 'Society Admin', role: 'admin' };

      setToken(mockToken);
      setUser(mockUserData);

      localStorage.setItem('vg_auth_token', mockToken);
      localStorage.setItem('vg_auth_user', JSON.stringify(mockUserData));
      return { success: true };
    }

    return { success: false, message: 'Invalid email or password' };
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('vg_auth_token');
    localStorage.removeItem('vg_auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAdmin: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);