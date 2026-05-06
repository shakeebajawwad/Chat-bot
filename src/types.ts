export enum Role {
  USER = 'user',
  AI = 'model',
}

export interface Message {
  id: string;
  content: string;
  role: Role;
  timestamp: number;
}

export type ViewState = 'landing' | 'chat';

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: number;
  userId: string;
}

export enum ThinkingLevel {
  LOW = 'LOW',
  HIGH = 'HIGH',
  MINIMAL = 'MINIMAL',
}
