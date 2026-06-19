import { create } from 'zustand';

interface AppState {
  // Admin auth
  isAdminAuthenticated: boolean;
  setAdminAuthenticated: (val: boolean) => void;

  // Mobile menu
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isAdminAuthenticated: false,
  setAdminAuthenticated: (val) => set({ isAdminAuthenticated: val }),

  isMobileMenuOpen: false,
  setMobileMenuOpen: (val) => set({ isMobileMenuOpen: val }),
}));
