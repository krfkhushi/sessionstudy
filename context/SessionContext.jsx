import { createContext, useState } from "react";

export const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  const [sessions, setSessions] = useState([]);

  // Add session
  const addSession = (session) => {
    setSessions([...sessions, session]);
  };

  // Delete session
  const deleteSession = (index) => {
    const updated = sessions.filter((_, i) => i !== index);
    setSessions(updated);
  };

  return (
    <SessionContext.Provider
      value={{
        sessions,
        addSession,
        deleteSession
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};