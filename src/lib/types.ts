
export interface UserProfile {
  name: string;
  birthday: string;
  birthTime: string;
  birthPlace: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'psychic';
  text: string;
  timestamp: number;
}
