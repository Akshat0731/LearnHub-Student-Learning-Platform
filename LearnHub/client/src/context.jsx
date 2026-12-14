import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "./api.js";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

// the logged in user + the success / error messages, available to every page
export function AppProvider({ children }) {
  const [user, setUser] = useState(undefined); // undefined = still checking
  const [messages, setMessages] = useState([]);

  const dismiss = useCallback((id) => setMessages((list) => list.filter((m) => m.id !== id)), []);
  const flash = useCallback(
    (text, type = "success") => {
      const id = `${Date.now()}-${Math.random()}`;
      setMessages((list) => [...list.filter((m) => m.text !== text), { id, text, type }]);
      setTimeout(() => dismiss(id), 6000);
    },
    [dismiss]
  );

  const refreshUser = useCallback(async () => {
    const data = await api("/auth/session").catch(() => ({ logged_in: false }));
    const next = data.logged_in ? data : null;
    setUser(next);
    return next;
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  return (
    <AppContext.Provider value={{ user, setUser, refreshUser, flash }}>
      {children}
      {messages.length > 0 && (
        <div className="flash-container">
          {messages.map((m) => (
            <div key={m.id} className={`flash flash-${m.type}`} role="alert">
              <span>{m.text}</span>
              <button type="button" aria-label="Close" onClick={() => dismiss(m.id)}>×</button>
            </div>
          ))}
        </div>
      )}
    </AppContext.Provider>
  );
}
