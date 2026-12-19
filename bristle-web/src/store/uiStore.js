import { create } from "zustand";

export const useUiStore = create((set) => ({
  cartOpen: false,
  mobileNavOpen: false,
  filterOpen: false,
  toast: null,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  openMobileNav: () => set({ mobileNavOpen: true }),
  closeMobileNav: () => set({ mobileNavOpen: false }),
  openFilters: () => set({ filterOpen: true }),
  closeFilters: () => set({ filterOpen: false }),
  showToast: (message) => set({ toast: message }),
  clearToast: () => set({ toast: null }),
}));
