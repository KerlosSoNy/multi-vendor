export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewsCount: number;
  isFavorite?: boolean;
  colors?: string[];
}

export interface UserMessageType {
  id: string;
  role: 'user';
  content: string;
  timestamp: string;
  avatar: string;
}

export interface BotMessageType {
  id: string;
  role: 'bot';
  content: string;
  timestamp: string;
  suggested_products?: Product[];
}

export type ChatMessage = UserMessageType | BotMessageType;