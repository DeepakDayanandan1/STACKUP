import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const CURRENT_USER_KEY = 'jobify_current_user';
const USERS_KEY = 'jobify_demo_users';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJson(CURRENT_USER_KEY, null));

  useEffect(() => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }, [user]);

  const register = ({ name, email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readJson(USERS_KEY, []);

    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      phone: '',
      location: '',
      headline: '',
      skills: '',
      portfolioUrl: '',
      bio: '',
    };

    // Store demo credentials only as a simple encoded check for this frontend assignment
    const updatedUsers = [...users, { ...newUser, demoCode: btoa(password) }];
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
    setUser(newUser);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readJson(USERS_KEY, []);
    const matched = users.find((u) => u.email === cleanEmail);

    if (!matched || matched.demoCode !== btoa(password)) {
      return { ok: false, message: 'Invalid email or password.' };
    }

    const safeUser = { ...matched };
    delete safeUser.demoCode;
    setUser(safeUser);
    return { ok: true };
  };

  const loginDemoUser = () => {
    const demoUser = {
      id: 'demo-user-1',
      name: 'Alex Morgan',
      email: 'alex.demo@jobify.example',
      phone: '+1 555-0199',
      location: 'Remote / Worldwide',
      headline: 'Junior React Developer',
      skills: 'React, JavaScript, HTML, CSS, Git',
      portfolioUrl: 'https://github.com/example-portfolio',
      bio: 'Passionate about building clean, accessible web apps.',
    };
    setUser(demoUser);
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);

    // Keep demo user registry in sync if this user registered locally
    const users = readJson(USERS_KEY, []);
    const updatedUsers = users.map((u) =>
      u.email === updatedUser.email ? { ...u, ...updates } : u
    );
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        register,
        login,
        loginDemoUser,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
