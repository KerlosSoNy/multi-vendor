import { useState } from "react";

export default function AccordionOfProducts({ title, children, defaultOpen = true }: any) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="rounded-[14px] h-full relative pt-[20px]">
            <button
                className={`flex bg-[#fff]/70 px-[10px] py-[14px] ${isOpen ? "rounded-t-[14px] border-t-[1px] border-s-[1px] border-e-[1px]" : "border-[1px] rounded-[14px]"} border-[#525252]/20 justify-between text-[#525252] font-semibold w-full text-[16px] xl:text-[14px]`}
                onClick={() => !defaultOpen && setIsOpen(!isOpen)}
            >
                {title}
                {!defaultOpen && <svg className={!isOpen ? "rotate-180" : ""} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="12" transform="matrix(1 0 0 -1 0 24)" fill="white" />
                    <circle cx="12" cy="12" r="11.5" transform="matrix(1 0 0 -1 0 24)" stroke="#F15A29" strokeOpacity="0.3" fill="#F15A29" />
                    <path d="M11.134 8.5C11.5189 7.83333 12.4811 7.83333 12.866 8.5L15.4641 13C15.849 13.6667 15.3679 14.5 14.5981 14.5H9.40192C8.63212 14.5 8.151 13.6667 8.5359 13L11.134 8.5Z" fill="#FFFFFF" />
                </svg>}
            </button>
            {<div className="bg-[#fff]/70 border-[#525252]/30 border-s-[1px] border-b-[1px] border-e-[1px] rounded-b-[14px] max-h-full overflow-y-auto">{children}</div>}
        </div>
    );
};