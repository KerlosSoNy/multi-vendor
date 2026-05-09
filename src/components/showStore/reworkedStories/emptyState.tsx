// components/rellsComponents/EmptyState.tsx
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface EmptyStateProps {
    type?: 'no-stories' | 'no-user-stories' | 'loading-error' | 'loading';
    userName?: string;
    onRetry?: () => void;
}

export default function EmptyState({ type = 'no-stories', userName, onRetry }: EmptyStateProps) {
    const { t } = useTranslation();

    const getEmptyStateContent = () => {
        switch (type) {
            case 'no-user-stories':
                return {
                    icon: t('emptyState.noUserStories.icon'),
                    title: t('emptyState.noUserStories.title'),
                    subtitle: t('emptyState.noUserStories.subtitle', { userName: userName || '' }),
                    description: t('emptyState.noUserStories.description'),
                    showRetry: false
                };

            case 'loading-error':
                return {
                    icon: t('emptyState.loadingError.icon'),
                    title: t('emptyState.loadingError.title'),
                    subtitle: t('emptyState.loadingError.subtitle'),
                    description: t('emptyState.loadingError.description'),
                    showRetry: true
                };

            case 'loading':
                return {
                    icon: t('emptyState.loading.icon'),
                    title: t('emptyState.loading.title'),
                    subtitle: t('emptyState.loading.subtitle'),
                    description: t('emptyState.loading.description'),
                    showRetry: false
                };

            default: // 'no-stories'
                return {
                    icon: t('emptyState.noStories.icon'),
                    title: t('emptyState.noStories.title'),
                    subtitle: t('emptyState.noStories.subtitle'),
                    description: t('emptyState.noStories.description'),
                    showRetry: false
                };
        }
    };

    const content = getEmptyStateContent();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center h-[200px] text-center px-6"
        >
            {/* Animated Icon */}
            <motion.div
                animate={{
                    scale: type === 'loading' ? [1, 1.2, 1] : 1,
                    rotate: type === 'loading' ? 360 : 0
                }}
                transition={{
                    duration: type === 'loading' ? 2 : 0.5,
                    repeat: type === 'loading' ? Infinity : 0,
                    ease: "easeInOut"
                }}
                className="text-6xl mb-4"
            >
                {content.icon}
            </motion.div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-black mb-2">
                {content.title}
            </h3>

            {/* Subtitle */}
            <h4 className="text-lg font-medium text-black/80 mb-3">
                {content.subtitle}
            </h4>

            {/* Description */}
            <p className="text-black/60 mb-6 max-w-md">
                {content.description}
            </p>

            {/* Retry Button */}
            {content.showRetry && onRetry && (
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onRetry}
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full text-white font-medium transition-colors border border-white/30"
                >
                    {t('emptyState.tryAgain')}
                </motion.button>
            )}
        </motion.div>
    );
}