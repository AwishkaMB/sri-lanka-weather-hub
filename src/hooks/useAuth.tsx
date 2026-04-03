import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { auth, db } from "../lib/firebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { toast } from "sonner";

export type UserTier = "free" | "premier";

interface AppUser {
  email: string;
  name: string;
  tier: UserTier;
  uid: string;
}

interface AuthContextType {
  user: AppUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  upgradeToPremier: () => Promise<void>;
  isAuthenticated: boolean;
  isPremier: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => false,
  signup: async () => false,
  logout: async () => {},
  upgradeToPremier: async () => {},
  isAuthenticated: false,
  isPremier: false,
  isLoading: true,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email || "",
              name: data.name || firebaseUser.email?.split("@")[0] || "User",
              tier: data.tier || "free",
            });
          } else {
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email || "",
              name: firebaseUser.email?.split("@")[0] || "User",
              tier: "free",
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Welcome back!");
      return true;
    } catch (error: any) {
      toast.error(error.message || "Failed to login");
      return false;
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", userCredential.user.uid), {
        email,
        name,
        tier: "free"
      });
      toast.success("Account created successfully!");
      return true;
    } catch (error: any) {
      toast.error(error.message || "Failed to sign up");
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Failed to log out");
    }
  };

  const upgradeToPremier = async (): Promise<void> => {
    if (user) {
      try {
        await updateDoc(doc(db, "users", user.uid), {
          tier: "premier"
        });
        setUser({ ...user, tier: "premier" });
        toast.success("Upgraded to Premier! ✨");
      } catch (error) {
        toast.error("Upgrade failed");
        console.error(error);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        upgradeToPremier,
        isAuthenticated: !!user,
        isPremier: user?.tier === "premier",
        isLoading
      }}
    >
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
