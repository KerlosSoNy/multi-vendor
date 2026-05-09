import CardList from './cards/CardList'

type OldChatType = {
    isOpen: boolean
    oldChats: any[]
}

export interface AiChatStats {
    total_messages: number;
    customer_messages: number;
    assistant_messages: number;
    total_tokens: number;
    total_cost: number;
}

export interface ApiChatData {
    id: number;
    thread_id: string;
    status: 'active' | 'inactive' | 'closed';
    language: string;
    initial_query: string;
    custom_name: string | null;
    comment: string | null;
    rating: string | null;
    reviewed_at: string | null;
    created_at_date: string;
    created_at_time: string;
    last_message_date: string;
    last_message_time: string;
    last_message_preview: string;
    ai_chat_stats: AiChatStats;
}

// Your existing CardData - updated to match API structure
export interface CardData {
    id: number;
    title: string;
    date: string; // ISO string
    status: 'rated' | 'not_rated';
    rating: string | null;
    image?: string;
    userImage?: string;
    // New fields from API
    threadId?: string;
    language?: string;
    lastMessagePreview?: string;
    lastMessageDate?: string;
    lastMessageTime?: string;
    aiChatStats?: AiChatStats;
}

export default function OldChats({ isOpen, oldChats }: OldChatType) {
    const mapApiChatToCard = (apiChat: ApiChatData): CardData => {
        const dateISO = new Date(apiChat.created_at_date).toISOString();
        const status: 'rated' | 'not_rated' = apiChat.rating ? 'rated' : 'not_rated';
        const title = apiChat.custom_name || apiChat.initial_query || 'محادثة بدون عنوان';

        return {
            id: apiChat.id,
            title: title,
            date: dateISO,
            status: status,
            rating: apiChat.rating,
            // You can set default images or generate based on id
            // Additional fields from API
            threadId: apiChat.thread_id,
            language: apiChat.language,
            lastMessagePreview: apiChat.last_message_preview,
            lastMessageDate: apiChat.last_message_date,
            lastMessageTime: apiChat.last_message_time,
            aiChatStats: apiChat.ai_chat_stats,
        };
    };

    const mappedCards: CardData[] = oldChats.map(mapApiChatToCard);
    return (
        <div className={`w-full flex ${isOpen ? "block" : "hidden"}`}>
            <CardList initialCards={mappedCards} />
        </div>
    )
}
