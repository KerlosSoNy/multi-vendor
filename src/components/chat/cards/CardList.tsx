// CardList.tsx

import React, { useMemo, useState, useEffect } from 'react';
import type { CardData } from './types';
import CardSection from './CardSection';
import { groupCardsSmart } from './utils';
import { useTranslation } from 'react-i18next';

interface CardListProps {
    initialCards: CardData[];
}

const CardList: React.FC<CardListProps> = ({ initialCards }) => {
    const [cards, setCards] = useState<CardData[]>(initialCards);
    const { t } = useTranslation();
    // Sync with props when they change
    useEffect(() => {
        setCards(initialCards);
    }, [initialCards]);

    // Smart grouping - only returns groups that have cards
    const cardGroups = useMemo(() => groupCardsSmart(cards), [cards]);

    const handleCardClose = (id: number) => {
        setCards((prevCards) => prevCards.filter((card) => card.id !== id));
    };
    // Empty state
    if (!cards || cards.length === 0) {
        return (
            <div className="w-full min-w-full flex flex-col items-center justify-center p-8 text-gray-500">
                <svg
                    className="w-16 h-16 mb-4 text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                </svg>
                <p className="text-lg">{t("cards.empty.title")}</p>
                <p className="text-sm text-gray-400">{t("cards.empty.subtitle")}</p>
            </div>
        );
    }

    // No groups after filtering
    if (cardGroups.length === 0) {
        return (
            <div className="w-full min-w-full flex justify-center items-center p-8">
                <span className="text-gray-500"> {t("cards.noResults")}</span>
            </div>
        );
    }

    return (
        <div className="w-full min-w-full overflow-hidden">
            {cardGroups.map((group) => (
                <CardSection
                    key={group.key}
                    title={group.title}
                    cards={group.cards}
                    onCardClose={handleCardClose}
                />
            ))}
        </div>
    );
};

export default CardList;