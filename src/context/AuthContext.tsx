"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { SessionProvider, signOut, useSession } from "next-auth/react";
import { AuthModal, type AuthMode } from "@/components/auth/AuthModal";

export interface AuthUser {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role: "shopper" | "manager";
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => Promise<void>;
  openAuthModal: (mode?: AuthMode) => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  logout: async () => {},
  openAuthModal: () => {},
  closeAuthModal: () => {},
});

function AuthStateBridge({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<AuthMode>("login");

  const openAuthModal = useCallback((mode: AuthMode = "login") => {
    setModalMode(mode);
    setModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  const user: AuthUser | null = session?.user
    ? {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
        role: session.user.role ?? "shopper",
      }
    : null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: status === "authenticated",
        isLoading: status === "loading",
        logout: () => signOut({ callbackUrl: "/" }),
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
      <AuthModal
        open={modalOpen}
        mode={modalMode}
        onClose={closeAuthModal}
      />
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthStateBridge>{children}</AuthStateBridge>
    </SessionProvider>
  );
}

export function useAuthContext() {
  return useContext(AuthContext);
}
