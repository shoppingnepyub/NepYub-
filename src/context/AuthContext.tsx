"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signOut,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type User,
  type ConfirmationResult,
} from "firebase/auth";
import { auth, hasFirebaseConfig } from "@/lib/firebase";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  configured: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  // Nepali mobile number sign-in via Firebase Phone Auth + OTP.
  startPhoneSignIn: (phoneNumberE164: string, recaptchaContainerId: string) => Promise<ConfirmationResult>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  function requireAuth() {
    if (!auth) {
      throw new Error(
        "Firebase isn't configured yet. Add your project keys to .env.local (see README.md)."
      );
    }
    return auth;
  }

  async function loginWithEmail(email: string, password: string) {
    await signInWithEmailAndPassword(requireAuth(), email, password);
  }

  async function registerWithEmail(email: string, password: string) {
    await createUserWithEmailAndPassword(requireAuth(), email, password);
    // TODO: also create the corresponding /users/{uid} Firestore profile
    // document here (see README.md > Firestore schema).
  }

  async function loginWithGoogle() {
    await signInWithPopup(requireAuth(), new GoogleAuthProvider());
  }

  async function resetPassword(email: string) {
    await sendPasswordResetEmail(requireAuth(), email);
  }

  async function logout() {
    await signOut(requireAuth());
  }

  // Nepali phone numbers should be passed in E.164 form, e.g. +9779812345678.
  // `recaptchaContainerId` must be an empty <div id="..."> already mounted
  // in the DOM — Firebase renders an invisible reCAPTCHA into it.
  async function startPhoneSignIn(phoneNumberE164: string, recaptchaContainerId: string) {
    const a = requireAuth();
    const verifier = new RecaptchaVerifier(a, recaptchaContainerId, { size: "invisible" });
    return signInWithPhoneNumber(a, phoneNumberE164, verifier);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        configured: hasFirebaseConfig(),
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        resetPassword,
        logout,
        startPhoneSignIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
