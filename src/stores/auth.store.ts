import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  
  state: () => ({
    // Mantenemos 'auth' para el token y 'role' para el rol
    token: localStorage.getItem('auth') || null,
    role: localStorage.getItem('role') || null,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    isAdmin: (state) => state.role === 'ADMIN',
  },

  actions: {
    login(newToken: string, newRole: string) {
      this.token = newToken;
      this.role = newRole;
      
      localStorage.setItem('auth', newToken);
      localStorage.setItem('role', newRole);
    },
    
    logout() {
      this.token = null;
      this.role = null;
      localStorage.clear();
    }
  }
});