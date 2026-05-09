import { useEffect, useRef, useState } from 'react';

interface AccordionProps {
    title: string;
    description: string;
}

const Accordion: React.FC<AccordionProps> = ({ title, description }) => {
    const [isOpen, setIsOpen] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<string>('0px');

    useEffect(() => {
        if (contentRef.current) {
            setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : '0px');
        }
    }, [isOpen]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div
            ref={wrapperRef}
            className="w-full bg-white dark:bg-dark-primary shadow-sm border border-gray-300 dark:border-dark-primary overflow-hidden rounded-[12px]"
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between outline-none items-center px-3 2xl:px-4 h-[47px] 2xl:h-[64px] border-b-[1px] border-black/10 dark:border-dark-primary bg-white dark:bg-dark-primary"
            >
                <span className="text-[12px] 2xl:text-[16px] 3xl:text-[18px] text-[#212736] dark:text-white">{title}</span>
                <div
                    className={`${isOpen ? 'rotate-180 dark:rotate-0' : 'dark:rotate-180 rotate-0'
                        } duration-300 transition-all w-[24px] 2xl:w-[32px] h-[24px] 2xl:h-[32px] rounded-full bg-main-color dark:bg-dark-main flex items-center justify-center`}
                >
                    <img
                        src="/images/icons/arrow.svg"
                        alt="Arrow Icon"
                        className="w-[15px] 2xl:w-[20px] h-[15px] 2xl:h-[20px] block dark:hidden"
                    />
                </div>
            </button>
            <div
                ref={contentRef}
                style={{
                    maxHeight: height,
                }}
                className="overflow-hidden transition-all duration-300"
            >
                <div className="px-[18px] 2xl:px-[38px] py-[28px] 2xl:py-[44px] text-[14px] 2xl:text-[18px] text-[#212736] dark:text-white bg-white dark:bg-dark-primary leading-relaxed relative">
                    <div className="absolute -top-52 -left-40  bg-gradient-to-b from-[#DADADA] to-[#F1F3F6] w-[118px] h-[1013px] rotate-45 opacity-20" />
                    <div className="absolute -top-52 left-88  bg-gradient-to-b from-[#DADADA] to-[#F1F3F6] w-[118px] h-[1013px] rotate-45 opacity-20" />
                    <span className="relative z-[4]">{description}</span>
                </div>
            </div>
        </div>
    );
};

export default Accordion;