import React, { useRef, useEffect } from 'react';
import { useAppSelector } from '../../../utils/redux/hook/hooks';
import {
    selectStreamingContent,
    selectStreamingStatus,
    selectIsStreaming,
    selectIsLoading,
} from '../Redux/chatSlice';
import UserMessage from './UserMessage';
import BotMessage from './BotMessage';
import { useTranslation } from 'react-i18next';

interface ChatContainerProps {
    messages: any[];
}

// Bot Avatar Component
const BotAvatar = () => (
    <div className="flex-shrink-0 mb-4">
        <svg width="36" height="35" viewBox="0 0 36 35" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M35.8966 25.2242C35.2487 34.2306 14.6383 37.2059 4.99705 31.7621C2.31924 30.2507 0.487744 28.0868 0.164863 25.2242C-1.3151 12.0557 7.39056 0 17.3833 0C21.0077 0 25.2636 1.38883 28.7877 4.46789C33.3048 8.40916 36.6261 15.1193 35.8966 25.2242Z" fill="#5FBBE8" />
            <path d="M30.5496 17.2715C30.5496 19.0787 28.566 20.1915 26.0182 20.8528C23.3294 21.5495 20.0069 21.7449 17.6939 21.7228C14.3813 21.6908 7.99642 21.1156 5.69108 19.0136C5.15111 18.5212 4.83594 17.9438 4.83594 17.2715C4.83692 16.3354 5.02604 15.4091 5.392 14.5478C5.75797 13.6865 6.2933 12.9078 6.96607 12.2582C8.34467 10.9203 10.1908 10.1755 12.1101 10.1827H23.2754C24.3768 10.1778 25.4651 10.4215 26.4596 10.8956C27.4541 11.3698 28.3293 12.0623 29.02 12.9217C30.0102 14.1544 30.55 15.6892 30.5496 17.2715Z" fill="#294F81" />
            <path d="M30.546 17.2707C30.546 19.0779 28.5624 20.1907 26.0147 20.852C23.3258 21.5487 20.0034 21.7441 17.6903 21.722C14.3777 21.69 7.99285 21.1148 5.6875 19.0128C12.2465 18.8152 23.3964 17.7365 29.0165 12.9209C30.0067 14.1536 30.5464 15.6884 30.546 17.2707Z" fill="#33487A" />
            <path d="M18.0028 29.8444C15.8837 29.8444 14.2363 29.0925 13.0439 28.121C10.8995 26.3811 10.2184 23.9369 10.9061 23.8828C11.975 23.8 14.525 25.0784 17.4078 25.0784C20.7137 25.0784 22.9717 24.2438 24.672 24.1742C24.7492 24.1742 24.8219 24.1687 24.8924 24.1687C26.6192 24.1687 24.5045 29.8444 18.0028 29.8444Z" fill="#294F81" />
            <path d="M35.8996 25.2231C35.2516 34.2295 14.6412 37.2048 5 31.761C10.8901 32.7402 28.4248 34.8908 31.5798 26.4275C34.2929 19.15 30.9385 9.43811 28.7907 4.4668C33.3077 8.40807 36.6291 15.1182 35.8996 25.2231Z" fill="#5FAEDE" />
            <path d="M5.86615 8.86461C6.39951 9.56786 9.6735 8.09181 11.8731 6.47335C13.9811 4.91781 16.1333 2.46142 15.6584 1.77252C15.2363 1.15649 12.8186 2.03417 11.2967 2.8445C7.8927 4.65617 5.28651 8.09181 5.86615 8.86461Z" fill="#B1ECED" />
            <path d="M1.09127 22.8767C1.16951 25.2834 2.63405 27.5664 3.23022 27.4108C3.85284 27.2474 3.59938 24.3737 3.31177 22.795C3.23022 22.3412 2.72551 19.568 2.07755 19.5801C1.56843 19.5889 1.04058 21.3189 1.09127 22.8767Z" fill="#B1ECED" />
            <path d="M28.2659 15.7477C28.2667 16.5528 27.9701 17.3297 27.4332 17.9287C26.8963 18.5277 26.1571 18.9064 25.358 18.9918C24.5589 19.0772 23.7566 18.8633 23.1056 18.3913C22.4546 17.9193 22.001 17.2226 21.8323 16.4355C21.6636 15.6484 21.7916 14.8265 22.1918 14.1284C22.5919 13.4302 23.2358 12.9051 23.9995 12.6543C24.7631 12.4036 25.5923 12.4448 26.3274 12.7701C27.0624 13.0955 27.6513 13.6818 27.9805 14.4163C28.1695 14.8345 28.2668 15.2886 28.2659 15.7477Z" fill="#393760" />
            <path d="M25.0141 12.4924C25.6411 12.492 26.2548 12.6735 26.781 13.015C27.3073 13.3565 27.7235 13.8433 27.9796 14.4167C28.1686 14.835 28.2659 15.289 28.265 15.7481C28.2652 16.3923 28.0747 17.0221 27.7176 17.5578C27.3606 18.0935 26.8529 18.5111 26.2589 18.7578C25.6649 19.0045 25.0113 19.0691 24.3806 18.9436C23.7499 18.818 23.1706 18.5079 22.7158 18.0525C22.2611 17.5971 21.9514 17.0168 21.8258 16.385C21.7003 15.7532 21.7646 15.0983 22.0106 14.5032C22.2567 13.908 22.6733 13.3993 23.2079 13.0414C23.7426 12.6835 24.3711 12.4924 25.0141 12.4924ZM25.0141 11.9404C24.2615 11.9404 23.5259 12.164 22.9001 12.5829C22.2744 13.0018 21.7866 13.5971 21.4986 14.2937C21.2106 14.9903 21.1353 15.7568 21.2821 16.4962C21.4289 17.2357 21.7913 17.915 22.3235 18.4481C22.8556 18.9812 23.5337 19.3443 24.2718 19.4914C25.0099 19.6385 25.775 19.563 26.4703 19.2745C27.1656 18.9859 27.7599 18.4973 28.178 17.8704C28.5961 17.2435 28.8193 16.5065 28.8193 15.7525C28.822 15.2145 28.7093 14.6821 28.4887 14.1915C28.1882 13.5212 27.7009 12.9522 27.0853 12.5528C26.4696 12.1535 25.7519 11.9408 25.0185 11.9404H25.0141Z" fill="#46AED2" />
            <path d="M27.9798 14.4052C26.7677 17.3429 23.7581 17.2557 21.9884 16.9146C21.6879 16.1248 21.706 15.2488 22.0387 14.4721C22.3714 13.6954 22.9926 13.0788 23.771 12.7528C24.5494 12.4268 25.4238 12.417 26.2093 12.7253C26.9948 13.0337 27.6298 13.6361 27.9798 14.4052Z" fill="#2F4572" />
            <path d="M23.7976 15.7485C24.3934 15.7485 24.8764 15.2646 24.8764 14.6677C24.8764 14.0708 24.3934 13.5869 23.7976 13.5869C23.2018 13.5869 22.7188 14.0708 22.7188 14.6677C22.7188 15.2646 23.2018 15.7485 23.7976 15.7485Z" fill="#B1ECED" />
            <path d="M27.5632 16.3801C27.7406 16.4982 27.4993 17.6331 26.6948 18.067C25.9808 18.4523 25.0342 18.1697 25.0121 17.9566C24.9956 17.8031 25.486 17.7612 26.307 17.2633C27.1709 16.7433 27.4464 16.2973 27.5632 16.3801Z" fill="#B1ECED" />
            <path d="M13.8477 15.7484C13.8488 16.5531 13.5526 17.3298 13.0162 17.9288C12.4797 18.5277 11.741 18.9066 10.9423 18.9924C10.1437 19.0781 9.34155 18.8647 8.69058 18.3933C8.0396 17.9219 7.58583 17.2257 7.41668 16.4391C7.24753 15.6524 7.37498 14.8308 7.77448 14.1327C8.17397 13.4346 8.81724 12.9093 9.58033 12.658C10.3434 12.4067 11.1723 12.4473 11.9073 12.7719C12.6424 13.0965 13.2315 13.6821 13.5611 14.4159C13.7494 14.8348 13.847 15.289 13.8477 15.7484Z" fill="#393760" />
            <path d="M10.602 12.4924C11.2454 12.492 11.8744 12.6827 12.4095 13.0406C12.9447 13.3984 13.3618 13.9072 13.6082 14.5026C13.8546 15.098 13.9192 15.7532 13.7938 16.3854C13.6684 17.0176 13.3586 17.5983 12.9037 18.054C12.4488 18.5098 11.8691 18.8201 11.2381 18.9457C10.6071 19.0714 9.95305 19.0067 9.35874 18.7598C8.76443 18.513 8.25657 18.095 7.89941 17.5589C7.54225 17.0228 7.35184 16.3927 7.35227 15.7481C7.35198 15.3205 7.43584 14.897 7.59906 14.5019C7.76227 14.1067 8.00163 13.7477 8.30346 13.4454C8.60528 13.143 8.96365 12.9032 9.35805 12.7397C9.75246 12.5762 10.1752 12.4921 10.602 12.4924ZM10.602 11.9404C9.84944 11.9404 9.11375 12.164 8.488 12.5829C7.86224 13.0018 7.37453 13.5971 7.08652 14.2937C6.79852 14.9903 6.72317 15.7568 6.86999 16.4962C7.01681 17.2357 7.37922 17.915 7.91138 18.4481C8.44354 18.9812 9.12155 19.3443 9.85967 19.4914C10.5978 19.6385 11.3629 19.563 12.0582 19.2745C12.7535 18.9859 13.3478 18.4973 13.7659 17.8704C14.184 17.2435 14.4072 16.5065 14.4072 15.7525C14.4099 15.2145 14.2972 14.6821 14.0766 14.1915C13.776 13.5213 13.2886 12.9523 12.673 12.553C12.0574 12.1537 11.3398 11.941 10.6064 11.9404H10.602Z" fill="#46AED2" />
            <path d="M13.5633 14.4105C12.3511 17.3493 9.34048 17.2621 7.57069 16.9199C7.265 16.1289 7.27964 15.2496 7.61149 14.4692C7.94334 13.6888 8.56618 13.0691 9.34736 12.742C10.1285 12.4149 11.0063 12.4062 11.7938 12.7179C12.5813 13.0295 13.2162 13.6368 13.5633 14.4105Z" fill="#2F4572" />
            <path d="M9.37962 15.7485C9.97545 15.7485 10.4585 15.2646 10.4585 14.6677C10.4585 14.0708 9.97545 13.5869 9.37962 13.5869C8.78379 13.5869 8.30078 14.0708 8.30078 14.6677C8.30078 15.2646 8.78379 15.7485 9.37962 15.7485Z" fill="#B1ECED" />
            <path d="M13.1502 16.38C13.3265 16.4993 13.0863 17.6331 12.2818 18.067C11.5678 18.4534 10.62 18.1707 10.598 17.9621C10.5826 17.8086 11.073 17.7667 11.8939 17.2688C12.7579 16.7444 13.0279 16.2972 13.1502 16.38Z" fill="#B1ECED" />
            <path d="M18.6586 10.9204C18.6906 11.1412 17.226 11.6468 15.7174 11.7859C13.2633 12.0133 11.0142 11.2339 11.0472 10.9623C11.0627 10.8365 12.6143 10.8221 15.7174 10.7967C18.2101 10.7769 18.6421 10.8067 18.6586 10.9204Z" fill="#296ABD" />
            <path d="M17.9999 29.8475C15.8808 29.8475 14.2334 29.0957 13.041 28.1242C15.9183 27.7444 21.5726 26.7078 24.6669 24.1774C24.7441 24.1774 24.8168 24.1719 24.8873 24.1719C26.6163 24.1719 24.5016 29.8475 17.9999 29.8475Z" fill="#33487A" />
        </svg>
    </div>
);

// Streaming Message Component
const StreamingMessage: React.FC<{ content: string; status?: string }> = ({ content, status }) => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col items-end mb-6">
            <div className="flex items-end gap-3 max-w-2xl">
                {/* Message Content */}
                <div className="flex flex-col items-end">
                    {/* Status Badge */}
                    {status && (
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                            <div className="w-3 h-3 border-2 border-[#027FBF] border-t-transparent rounded-full animate-spin" />
                            <span>{status}</span>
                        </div>
                    )}

                    <div className="bg-gradient-to-r from-[#027FBF] to-[#068787] text-white px-5 py-4 rounded-2xl rounded-be-none shadow-lg">
                        <p className="text-start text-sm leading-relaxed" dir="rtl">
                            {content}
                            <span className="inline-block w-2 h-4 bg-white/80 ml-1 animate-pulse rounded-sm" />
                        </p>
                    </div>

                    <span className="text-xs text-gray-400 mt-1 ml-2" dir="rtl">
                        {t("chat.typing")}
                    </span>
                </div>

                {/* Bot Avatar */}
                <BotAvatar />
            </div>
        </div>
    );
};

// Loading Message Component
const LoadingMessage: React.FC<{ status?: string }> = ({ status }) => {
    const { i18n } = useTranslation();
    const { t } = useTranslation();
    return (
        <div className="flex flex-col items-end mb-6">
            <div className="flex items-end gap-3 max-w-2xl">
                {/* Message Content */}
                <div className="flex flex-col items-end">
                    <div className={`bg-gradient-to-r from-[#027FBF] to-[#068787] text-white px-5 py-4 rounded-2xl ${i18n.language === 'ar' ? 'rounded-bl-none' : 'rounded-br-none'} shadow-lg`}>
                        <div className="flex items-center gap-3">
                            {status ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    <span className="text-sm">{status}</span>
                                </>
                            ) : (
                                <div className="flex gap-1">
                                    <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            )}
                        </div>
                    </div>

                    <span className="text-xs text-gray-400 mt-1 ml-2" dir="rtl">
                        {t("chat.loading")}
                    </span>
                </div>

                {/* Bot Avatar */}
                <BotAvatar />
            </div>
        </div>
    );
};

const ChatContainer: React.FC<ChatContainerProps> = ({ messages }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Get streaming state from Redux
    const streamingContent = useAppSelector(selectStreamingContent);
    const streamingStatus = useAppSelector(selectStreamingStatus);
    const isStreaming = useAppSelector(selectIsStreaming);
    const isLoading = useAppSelector(selectIsLoading);

    // Auto scroll when messages or streaming updates
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, streamingContent]);

    const handleFavoriteToggle = (productId: string) => {
        console.log('Toggle favorite:', productId);
    };
    return (
        <div className="relative z-10 flex-1 min-h-0 overflow-y-auto pe-2 scrollable-container mt-[32px]">
            <div className="space-y-4">
                {/* Completed Messages */}
                {messages.map((message) =>
                    message.role === 'user' ? (
                        <UserMessage key={message.id} message={message} />
                    ) : (
                        <BotMessage
                            key={message.id}
                            message={message}
                            onFavoriteToggle={handleFavoriteToggle}
                        />
                    )
                )}

                {/* Loading State */}
                {isLoading && !streamingContent && (
                    <LoadingMessage status={streamingStatus} />
                )}

                {/* Streaming Message */}
                {isStreaming && streamingContent && (
                    <StreamingMessage content={streamingContent} status={streamingStatus} />
                )}

                {/* Scroll Anchor */}
                <div ref={messagesEndRef} />
            </div>
        </div>
    );
};

export default ChatContainer;