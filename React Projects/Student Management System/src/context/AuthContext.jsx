import { useCallback } from 'react';
import { AuthContext } from './contexts';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS, INITIAL_USERS, ensureSeedData } from '../utils/seedData';

ensureSeedData();

function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage(STORAGE_KEYS.USERS, INITIAL_USERS);
  const [currentUser, setCurrentUser] = useLocalStorage(STORAGE_KEYS.CURRENT_USER, null);

  const signup = useCallback(
    ({ name, email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);

      if (exists) {
        return {
          success: false,
          error: 'An account with this email address already exists.',
        };
      }

      const newUser = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        password,
        role: 'Administrator',
        createdAt: new Date().toISOString(),
      };

      setUsers((prev) => [...prev, newUser]);
      return { success: true, user: sanitizeUser(newUser) };
    },
    [users, setUsers]
  );

  const login = useCallback(
    ({ email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const matchedUser = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
      );

      if (!matchedUser) {
        return {
          success: false,
          error: 'Invalid email address or password. Please try again.',
        };
      }

      const safeUser = sanitizeUser(matchedUser);
      setCurrentUser(safeUser);
      return { success: true, user: safeUser };
    },
    [users, setCurrentUser]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, [setCurrentUser]);

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        isAuthenticated: Boolean(currentUser),
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
