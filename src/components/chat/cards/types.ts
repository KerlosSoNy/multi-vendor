
export interface AiChatStats {
    total_messages: number;
    customer_messages: number;
    assistant_messages: number;
    total_tokens: number;
    total_cost: number;
}

export interface CardData {
    id: number;
    title: string;
    date: string;
    status: 'rated' | 'not_rated';
    rating: string | null;
    image?: string;
    userImage?: string;
    threadId?: string;
    language?: string;
    lastMessagePreview?: string;
    lastMessageDate?: string;
    lastMessageTime?: string;
    aiChatStats?: AiChatStats;
}

export interface CardGroup {
    key: string;
    title: string;
    cards: CardData[];
}