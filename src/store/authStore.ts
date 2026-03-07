import { create } from 'zustand';
import { account, databases } from "@/lib/appwrite";
import { Models, Query } from "appwrite";

type Role = "MAIN_ADMIN" | "ADMIN" | "DESK" | "TRAINER" | "MEMBER" | null;

interface AuthState {
  user: Models.User<Models.Preferences> | null;
  role: Role;
  loading: boolean;
  loginError: string | null;

  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  checkSession: () => Promise<void>;
  logout: () => Promise<void>;
  
  // Custom setter for when a login naturally resolves
  // to avoid redundant checkSession API calls
  setAuth: (user: Models.User<Models.Preferences>, role: Role) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  role: null,
  loading: true,
  loginError: null,

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ loginError: error }),
  
  setAuth: (user, role) => set({ user, role, loading: false, loginError: null }),

  checkSession: async () => {
    try {
      set({ loading: true, loginError: null });
      
      const currentAccount = await account.get();

      // Fetch precise role from our SomGym Database
      try {
        const userDocs = await databases.listDocuments(
           'somgym_db', 
           'users',
           [Query.equal('userId', currentAccount.$id)]
        );
        
        if (userDocs.documents.length > 0) {
           set({ user: currentAccount, role: userDocs.documents[0].role as Role });
        } else {
           // If not in 'users', check 'members'
           const memberDocs = await databases.listDocuments(
              'somgym_db', 
              'members',
              [Query.equal('userId', currentAccount.$id)]
           );

           if (memberDocs.documents.length > 0) {
              set({ user: currentAccount, role: "MEMBER" });
           } else {
              console.warn("User authenticated but no database role mapping found.");
              set({ user: currentAccount, role: null });
           }
        }
      } catch (dbError: any) {
        console.error("Failed to fetch role mapping:", dbError);
        set({ user: currentAccount, role: null });
      }
    } catch (error: any) {
      // 401 Unauthorized means no session exists
      set({ user: null, role: null });
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    try {
      set({ loading: true });
      await account.deleteSession("current");
      set({ user: null, role: null, loading: false });
    } catch (error) {
      console.error("Logout failed", error);
      set({ loading: false });
    }
  }
}));
