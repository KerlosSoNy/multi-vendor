import React from "react";

interface RatingBarProps {
    rating: number;
    maxRating: number;
    percentage: number; // value between 0-100
}

const RatingBar: React.FC<RatingBarProps> = ({ rating, percentage }) => {
    return (
        <div className="flex items-center mb-2 w-[367px]">
            <span className="flex flex-row items-center gap-1.5">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.04 17.34L5.18 10.98L0.0200001 7.52H6.34L8.6 0.699999L10.9 7.52H17.18L12.02 10.98L14.2 17.34L8.6 13.28L3.04 17.34Z" fill="#FFC107" />
                </svg>
                <span className="text-[20px] text-dark-text">{rating}</span>
            </span>
            <div className="bg-gray-200 rounded-full h-2 flex-1 ms-[30px]">
                <div
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

const RatingComponent: React.FC = () => {
    const ratings = [
        { rating: 5, percentage: 80 },
        { rating: 4, percentage: 60 },
        { rating: 3, percentage: 30 },
        { rating: 2, percentage: 20 },
        { rating: 1, percentage: 10 },
    ];

    return (
        <div>
            {ratings.map((r) => (
                <RatingBar key={r.rating} rating={r.rating} maxRating={5} percentage={r.percentage} />
            ))}
        </div>
    );
};

export default RatingComponent;