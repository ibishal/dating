import { AiAnalysisResult, MatchCandidate, UserProfile } from "../types";

// For UI testing, we are mocking the AI responses completely to ensure
// perfect stability and no API key requirements.

export const NovaService = {
  /**
   * Generates a mysterious bio based on user interests
   */
  generateBio: async (interests: string[], tone: string = "mysterious"): Promise<string> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const bios = [
      `Encrypted soul seeking a private key. Into ${interests[0]} and digital voids.`,
      `Verified human. ${interests[0]} max, fiat min. Let's merge ledgers.`,
      `Drifting through the mempool looking for a block confirmation.`,
      `Zero-knowledge proof that I exist. Heavy bags of ${interests[1] || 'dreams'}.`
    ];
    return bios[Math.floor(Math.random() * bios.length)];
  },

  /**
   * Analyzes compatibility between current user and a candidate
   */
  analyzeCompatibility: async (user: UserProfile, candidate: MatchCandidate): Promise<AiAnalysisResult> => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Deterministic random score based on name length for consistency in UI test
    const score = 60 + (candidate.pseudoName.length * 2) % 40;
    
    return {
      score: score,
      reasoning: `Protocol Audit: Both entities exhibit high latency in emotional processing but strong alignment in ${candidate.interests[0]}.`,
      icebreaker: `Ask them if they prefer optimistic rollups or ZK-rollups.`
    };
  },

  /**
   * Generates a chat response for the "bot" users
   */
  simulateChatReply: async (history: string[], lastUserMessage: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const replies = [
      "That's bullish.",
      "Can we take this off-chain?",
      "I'm not sure if that's financial advice.",
      "Have you seen the gas fees today?",
      "Interesting perspective. Tell me more about your stack.",
      "lol, typical degen energy."
    ];
    return replies[Math.floor(Math.random() * replies.length)];
  }
};