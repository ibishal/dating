import { MatchCandidate } from "./types";

export const MOCK_INTERESTS = [
  "DeFi", "NFTs", "Generative Art", "Rust", "Smart Contracts",
  "Privacy", "DAO Governance", "Cyberpunk", "Meditation", "Techno",
  "Hiking", "Gaming", "AI Agents", "Zero Knowledge Proofs"
];

export const MOCK_CANDIDATES: MatchCandidate[] = [
  {
    id: "user_001",
    pseudoName: "Satoshi's Ghost",
    bio: "Drifting through the mempool. Looking for someone who understands that code is law but love is chaos.",
    interests: ["DeFi", "Privacy", "Techno"],
    avatarSeed: "ghost1"
  },
  {
    id: "user_002",
    pseudoName: "Neon Validator",
    bio: "I keep the network secure by day, and explore the metaverse by night. 99.9% uptime guaranteed.",
    interests: ["Rust", "Gaming", "Cyberpunk"],
    avatarSeed: "neon2"
  },
  {
    id: "user_003",
    pseudoName: "Crypto Kitty",
    bio: "Just a rare collectible looking for a wallet to call home. Meow.",
    interests: ["NFTs", "Generative Art", "Hiking"],
    avatarSeed: "kitty3"
  },
  {
    id: "user_004",
    pseudoName: "ZK Roller",
    bio: "I can prove I like you without revealing why. Zero knowledge dating enthusiast.",
    interests: ["Zero Knowledge Proofs", "DAO Governance", "Smart Contracts"],
    avatarSeed: "zk4"
  },
  {
    id: "user_005",
    pseudoName: "Aurora Borealis",
    bio: "Bridging chains and hearts. Let's scale together.",
    interests: ["AI Agents", "Meditation", "Rust"],
    avatarSeed: "aurora5"
  }
];

// Mock data for the sidebar "Matches" list
export const MOCK_MATCHES = [
  {
    id: "match_1",
    pseudoName: "DeFi Degen",
    lastMessage: "Have you seen the yields on...",
    timestamp: Date.now() - 100000,
    avatarSeed: "match1",
    isOnline: true
  },
  {
    id: "match_2",
    pseudoName: "Pixel Artist",
    lastMessage: "Just minted a new collection!",
    timestamp: Date.now() - 500000,
    avatarSeed: "match2",
    isOnline: false
  },
  {
    id: "match_3",
    pseudoName: "Rust Dev",
    lastMessage: "Compiling...",
    timestamp: Date.now() - 86400000,
    avatarSeed: "match3",
    isOnline: true
  }
];

export const AVATAR_BASE_URL = "https://api.dicebear.com/7.x/bottts/svg?seed=";