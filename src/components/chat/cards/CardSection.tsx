// CardSection.tsx

import React, { useState } from 'react';
import type { CardData } from './types';
import Card from './Card';
import axiosInstance from '../../../utils/axios/axsionInstance';

interface CardSectionProps {
    title: string;
    cards: CardData[];
    onCardClose: (id: number) => void;
}

const CardSection: React.FC<CardSectionProps> = ({ title, cards, onCardClose }) => {
    const [newCards, setCards] = useState<CardData[]>(cards);
    const handleTitleUpdate = (id: number, newTitle: string) => {
        axiosInstance.put(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/ai-search/chat/name`, {
            thread_id: id,
            custom_name: newTitle
        }).then(() => {
            setCards(prev =>
                prev.map(card =>
                    card.id === id ? { ...card, title: newTitle } : card
                )
            );
        }).catch((error) => {
            console.error("Failed to update title:", error);
        });
    };
    if (!cards || cards.length === 0) {
        return null;
    }
    return (
        <div className="mb-6">
            {/* Section Header */}
            <div className="flex items-center justify-between px-4 mb-2">
                <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
                <span className="text-sm text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                    {cards.length}
                </span>
            </div>

            {/* Cards Grid/List */}
            <div className=" px-2 flex flex-col gap-1">
                {newCards.map((card) => (
                    <Card
                        key={card.id}
                        card={card}
                        onClose={onCardClose}
                        onTitleUpdate={handleTitleUpdate}
                    />
                ))}
            </div>
        </div>
    );
};

export default CardSection;