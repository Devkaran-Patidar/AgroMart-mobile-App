import React, { createContext, useContext, useMemo, useState } from "react";

import { appConfig } from "../config/appConfig";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [role, setRole] = useState(appConfig.defaultRole);

  const value = useMemo(
    () => ({
      isSignedIn,
      role,
      signIn: (nextRole = appConfig.defaultRole) => {
        setRole(nextRole);
        setIsSignedIn(true);
      },
      signOut: () => {
        setIsSignedIn(false);
        setRole(appConfig.defaultRole);
      },
    }),
    [isSignedIn, role]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}