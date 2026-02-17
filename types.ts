export interface UserProfile {
  id: string;
  walletId: string;
  pseudoName: string;
  bio: string;
  interests: string[];
  avatarSeed: string; // Used to generate deterministic avatar
  isPremium: boolean; // Simulates holding a specific NFT
}

export interface MatchCandidate {
  id: string;
  pseudoName: string;
  bio: string;
  interests: string[];
  avatarSeed: string;
  compatibilityScore?: number;
  aiAnalysis?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface ChatSession {
  matchId: string;
  candidate: MatchCandidate;
  messages: ChatMessage[];
  lastMessagePreview: string;
  timestamp: number;
}

export enum AppView {
  LANDING = 'LANDING',
  CREATE_PROFILE = 'CREATE_PROFILE',
  DISCOVER = 'DISCOVER',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE'
}

export interface AiAnalysisResult {
  score: number;
  reasoning: string;
  icebreaker: string;
}