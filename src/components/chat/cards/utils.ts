// utils.ts

import type { CardData, CardGroup } from './types';
import i18next from 'i18next';
/**
 * Get the start of a day (midnight)
 */
const getStartOfDay = (date: Date): Date => {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

/**
 * Get difference in days between two dates
 */
const getDaysDifference = (date1: Date, date2: Date): number => {
    const start1 = getStartOfDay(date1);
    const start2 = getStartOfDay(date2);
    const diffTime = Math.abs(start2.getTime() - start1.getTime());
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Get group key and title based on date
 */
const getDateGroup = (cardDate: Date, now: Date): { key: string; title: string; order: number } => {
    const today = getStartOfDay(now);
    const cardDay = getStartOfDay(cardDate);
    
    const diffDays = getDaysDifference(cardDay, today);
    const isFuture = cardDay.getTime() > today.getTime();
    const isPast = cardDay.getTime() < today.getTime();

    // Future dates or today
    if (isFuture || diffDays === 0) {
        return { key: 'today', title: i18next.t('date.today'), order: 0 };
    }

    // Yesterday
    if (diffDays === 1 && isPast) {
        return { key: 'yesterday', title: i18next.t('date.yesterday'), order: 1 };
    }

    // This week (2-6 days ago)
    if (diffDays >= 2 && diffDays <= 6) {
        return { key: 'this_week', title: i18next.t('date.thisWeek'), order: 2 };
    }

    // Last week (7-13 days ago)
    if (diffDays >= 7 && diffDays <= 13) {
        return { key: 'last_week', title: i18next.t('date.lastWeek'), order: 3 };
    }

    // This month (14-29 days ago)
    if (diffDays >= 14 && diffDays <= 29) {
        return { key: 'this_month', title: i18next.t('date.thisMonth'), order: 4 };
    }

    // Last month (30-59 days ago)
    if (diffDays >= 30 && diffDays <= 59) {
        return { key: 'last_month', title: i18next.t('date.lastMonth'), order: 5 };
    }

    // Older (60+ days ago)
    return { key: 'older', title: i18next.t('date.older'), order: 6 };
};

/**
 * Parse date from card (handles multiple formats)
 */
const parseCardDate = (card: CardData): Date => {
    // Priority: lastMessageDate > date
    const dateString = card.lastMessageDate || card.date;
    
    if (!dateString) {
        return new Date(0); // Very old date as fallback
    }

    const parsed = new Date(dateString);
    
    // Check if valid
    if (isNaN(parsed.getTime())) {
        return new Date(0);
    }

    return parsed;
};

/**
 * Smart grouping function - returns dynamic groups based on actual data
 */
export const groupCardsSmart = (cards: CardData[]): CardGroup[] => {
    if (!cards || cards.length === 0) {
        return [];
    }

    const now = new Date();
    const groupsMap = new Map<string, { title: string; order: number; cards: CardData[] }>();

    cards.forEach((card) => {
        const cardDate = parseCardDate(card);
        const { key, title, order } = getDateGroup(cardDate, now);

        if (!groupsMap.has(key)) {
            groupsMap.set(key, { title, order, cards: [] });
        }

        groupsMap.get(key)!.cards.push(card);
    });

    // Convert map to array and sort by order
    const groups: CardGroup[] = Array.from(groupsMap.entries())
        .map(([key, value]) => ({
            key,
            title: value.title,
            cards: value.cards.sort((a, b) => {
                // Sort cards within group by date (newest first)
                const dateA = parseCardDate(a).getTime();
                const dateB = parseCardDate(b).getTime();
                return dateB - dateA;
            }),
        }))
        .sort((a, b) => {
            // Sort groups by order
            const orderA = groupsMap.get(a.key)?.order ?? 999;
            const orderB = groupsMap.get(b.key)?.order ?? 999;
            return orderA - orderB;
        });

    return groups;
};

/**
 * Alternative: Group by month/year for older chats
 */
export const groupCardsByMonth = (cards: CardData[]): CardGroup[] => {
    if (!cards || cards.length === 0) {
        return [];
    }

    const now = new Date();
    const today = getStartOfDay(now);
    const groupsMap = new Map<string, { title: string; order: number; cards: CardData[] }>();

    const arabicMonths = [
        i18next.t('months.jan'), i18next.t('months.feb'), i18next.t('months.mar'), i18next.t('months.apr'), i18next.t('months.may'), i18next.t('months.jun'),
        i18next.t('months.jul'), i18next.t('months.aug'), i18next.t('months.sep'), i18next.t('months.oct'), i18next.t('months.nov'), i18next.t('months.dec')
    ];

    cards.forEach((card) => {
        const cardDate = parseCardDate(card);
        const cardDay = getStartOfDay(cardDate);
        const diffDays = getDaysDifference(cardDay, today);
        const isFuture = cardDay.getTime() > today.getTime();

        let key: string;
        let title: string;
        let order: number;

        // Today (including future)
        if (isFuture || diffDays === 0) {
            key = 'today';
            title = i18next.t('date.today');
            order = 0;
        }
        // Yesterday
        else if (diffDays === 1) {
            key = 'yesterday';
            title = i18next.t('date.yesterday');
            order = 1;
        }
        // This week
        else if (diffDays <= 7) {
            key = 'this_week';
            title = i18next.t('date.thisWeek');
            order = 2;
        }
        // Group by month for older
        else {
            const month = cardDate.getMonth();
            const year = cardDate.getFullYear();
            key = `${year}-${month}`;
            title = `${arabicMonths[month]} ${year}`;
            // Order: more recent months first (use negative timestamp for sorting)
            order = 100 - (year * 12 + month);
        }

        if (!groupsMap.has(key)) {
            groupsMap.set(key, { title, order, cards: [] });
        }

        groupsMap.get(key)!.cards.push(card);
    });

    // Convert and sort
    const groups: CardGroup[] = Array.from(groupsMap.entries())
        .map(([key, value]) => ({
            key,
            title: value.title,
            cards: value.cards.sort((a, b) => {
                const dateA = parseCardDate(a).getTime();
                const dateB = parseCardDate(b).getTime();
                return dateB - dateA;
            }),
        }))
        .sort((a, b) => {
            const orderA = groupsMap.get(a.key)?.order ?? 999;
            const orderB = groupsMap.get(b.key)?.order ?? 999;
            return orderA - orderB;
        });

    return groups;
};

/**
 * Format date for display
 */
export const formatDate = (dateString: string): string => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;

    return date.toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

/**
 * Format time for display
 */
export const formatTime = (timeString: string): string => {
    if (!timeString) return '';
    
    const match = timeString.match(/(\d{1,2}):(\d{2})/);
    if (!match) return timeString;

    let hours = parseInt(match[1], 10);
    const minutes = match[2];
    const period = hours >= 12 ? i18next.t("time.pm") : i18next.t("time.am");
    
    if (hours > 12) hours -= 12;
    if (hours === 0) hours = 12;

    return `${hours}:${minutes} ${period}`;
};

/**
 * Truncate text
 */
export const truncateText = (text: string, maxLength: number = 50): string => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

/**
 * Format relative time
 */
export const formatRelativeTime = (dateString: string): string => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';

    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSecs < 0) return i18next.t('time.now'); // Future
    if (diffSecs < 60) return i18next.t('time.now');
    if (diffMins < 60) return `${i18next.t('time.minutesAgo', { count: diffMins })}`;
    if (diffHours < 24) return `${i18next.t('time.hoursAgo', { count: diffHours })}`;
    if (diffDays < 7) return `${i18next.t('time.daysAgo', { count: diffDays })}`;
    if (diffDays < 30) return `${i18next.t('time.weeksAgo', { count: Math.floor(diffDays / 7) })}`;
    if (diffDays < 365) return `${i18next.t('time.monthsAgo', { count: Math.floor(diffDays / 30) })}`;
    return `${i18next.t('time.yearsAgo', { count: Math.floor(diffDays / 365) })}`;
};