import React, { useEffect } from "react";

interface RatingBarProps {
    rating: number;
    maxRating: number;
    percentage: number; // value between 0-100
    reviewCount: number; // number of reviews for this rating
}

const RatingBar: React.FC<RatingBarProps> = ({ rating, percentage, reviewCount }) => {
    // Function to determine bar color based on percentage
    const getBarColor = (percentage: number): string => {
        if (percentage < 3) {
            return "bg-[#01C84F]";
        } else if (percentage < 4) {
            return "bg-[#01C84F]";
        } else {
            return "bg-[#01C84F]";
        }
    };

    return (
        <div className="flex items-center mb-2 w-fit">
            <span className="flex flex-row items-center gap-1.5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.91788 3.49667C6.73684 2.02754 7.14632 1.29297 7.75852 1.29297C8.37072 1.29297 8.78019 2.02754 9.59915 3.49667L9.81103 3.87675C10.0437 4.29423 10.1601 4.50298 10.3415 4.6407C10.523 4.77843 10.7489 4.82956 11.2008 4.93181L11.6123 5.0249C13.2026 5.38473 13.9978 5.56464 14.1869 6.17299C14.3761 6.78134 13.834 7.41524 12.7499 8.68304L12.4694 9.01104C12.1613 9.37131 12.0072 9.55144 11.9379 9.77429C11.8686 9.99714 11.8919 10.2375 11.9385 10.7182L11.9809 11.1558C12.1448 12.8473 12.2268 13.6931 11.7315 14.069C11.2362 14.445 10.4917 14.1022 9.0027 13.4166L8.61747 13.2393C8.19434 13.0444 7.98278 12.947 7.75852 12.947C7.53426 12.947 7.32269 13.0444 6.89956 13.2393L6.51433 13.4166C5.02532 14.1022 4.28081 14.445 3.78553 14.069C3.29025 13.6931 3.37221 12.8473 3.53612 11.1558L3.57853 10.7182C3.62511 10.2375 3.6484 9.99714 3.5791 9.77429C3.5098 9.55144 3.35575 9.37131 3.04767 9.01104L2.76718 8.68304C1.683 7.41524 1.14091 6.78134 1.33009 6.17299C1.51927 5.56464 2.31443 5.38473 3.90475 5.0249L4.31619 4.93181C4.7681 4.82956 4.99406 4.77843 5.17549 4.6407C5.35692 4.50298 5.47329 4.29423 5.70601 3.87675L5.91788 3.49667Z" fill="#FFC700" />
                </svg>
                <span className="text-[14px] font-extrabold text-dark-text">{rating}</span>
            </span>

            {/* Progress Bar */}
            <div className="bg-gray-200 rounded-full w-[180px] h-2 flex-1 ms-[6px]">
                <div
                    className={`${getBarColor(rating)} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${percentage}%` }}
                />
            </div>

            {/* Review Count */}
            <span className="text-[14px] text-gray-500 ms-[15px] min-w-[50px] text-right">
                ({reviewCount})
            </span>
        </div>
    );
};

type Rating = {
    rating: number;
    percentage: number;
    count: number;
};

type RatingDistribution = {
    rating: number;
    reviewCount: number;
    percentage: number;
};

export default function NewRatingComponent({ statics, }: { statics?: any, totalReviews?: number }) {
    function convertToDistribution(ratings: Rating[]): RatingDistribution[] {
        return ratings
            ?.map(item => ({
                rating: item.rating,
                reviewCount: item.count,
                percentage: item.percentage,
            })).sort((a, b) => a.rating - b.rating).reverse(); // 1 → 5

    }
    const [rate, setRate] = React.useState<RatingDistribution[]>([]);

    useEffect(() => {
        if (statics) {
            const converted = convertToDistribution(statics);
            setRate(converted);
        }
    }, [statics])

    return (
        <div>
            {/* Optional: Total Reviews Header */}
            {/* <div className="mb-4 text-[16px] text-gray-600">
                Total Reviews: <span className="font-semibold">{totalReviews || 0}</span>
            </div> */}

            {rate.map((r) => (
                <RatingBar
                    key={r.rating}
                    rating={r.rating}
                    maxRating={5}
                    percentage={r.percentage}
                    reviewCount={r.reviewCount}
                />
            ))}
        </div>
    );
};
