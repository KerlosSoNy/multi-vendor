import React from "react";
import { Commet } from "react-loading-indicators";

const LoadingState: React.FC = () => {
    return (
        <div className="relative w-full col-span-3 z-[50]">
            <div className="flex flex-col items-center justify-center relative z-[10] min-h-[50vh] w-full text-center p-6">
                <Commet color="#F15A29" size="medium" text="" textColor="" />
            </div>
        </div>
    );
};

export default LoadingState;