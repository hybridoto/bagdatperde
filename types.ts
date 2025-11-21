export enum MessageRole {
  USER = 'user',
  MODEL = 'model'
}

export interface Message {
  id: string;
  role: MessageRole;
  text: string;
  image?: string; // Base64 data URI
  isError?: boolean;
  sources?: { title: string; uri: string }[];
}

export enum AppMode {
  HOME = 'HOME',
  CHAT = 'CHAT',
  INSPIRATION = 'INSPIRATION',
  VISUALIZER = 'VISUALIZER',
  CALCULATOR = 'CALCULATOR',
  NOTEBOOK = 'NOTEBOOK',
  PROPOSAL = 'PROPOSAL',
  STYLE_MATCHER = 'STYLE_MATCHER',
  CARE_GUIDE = 'CARE_GUIDE'
}

export interface InspirationResult {
  imageUrl: string;
  prompt: string;
}