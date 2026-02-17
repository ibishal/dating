import { UserProfile } from "../types";

// This is a mock service. In a real app, this would use `near-api-js`.
// We are simulating the "Wallet Connection" and contract calls.

const STORAGE_KEY = 'ghost_near_user';

export const NearService = {
  connectWallet: async (): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate a NEAR wallet address
        const randomId = Math.random().toString(36).substring(7);
        resolve(`${randomId}.near`);
      }, 1000);
    });
  },

  saveProfile: async (profile: UserProfile): Promise<void> => {
    // Simulate smart contract call
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    return new Promise(resolve => setTimeout(resolve, 800));
  },

  getProfile: (): UserProfile | null => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  },

  disconnect: () => {
    localStorage.removeItem(STORAGE_KEY);
  }
};