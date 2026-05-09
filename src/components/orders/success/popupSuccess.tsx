import { useCallback, useEffect, useRef } from 'react';

interface SuccessModalProps {
    isOpen: boolean;
    onClose?: () => void;
    onNavigateToHome?: () => void;
    title?: string;
    subtitle?: string;
    description?: string;
    buttonText?: string;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
    isOpen,
    onClose,
    onNavigateToHome,
    title = "نقدر رقيك ومشاركتك، وشكرا على تقييمك الذي يساعدنا على التطور",
    description = "رأيك يساعدنا نطور من جودة منتجاتنا وخدماتنا عشان دايماً نكون عند حسن ظنك. لو عندك أي ملاحظات إضافية أو اقتراحات تانية، إحنا دايماً في خدمتك",
    buttonText = "العودة للصفحة الرئيسية"
}) => {
    const popupRef = useRef<HTMLDivElement>(null);
    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                if (onClose) onClose();
            }
        },
        []
    );
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [isOpen]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, handleClickOutside]);
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-10000 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                onClick={onClose}
                ref={popupRef}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50000 flex items-center justify-center p-4">
                <div
                    className={`
            bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative
            transform transition-all duration-300 ease-out
            ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
          `}
                    dir="rtl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Stars Animation */}
                    <img src="/images/new/stars.png" alt="Bg" className='w-full h-[149px]' />

                    {/* Content Box */}
                    <div className="bg-main-color/10 border-[1px] border-main-color flex flex-col rounded-2xl p-6 mb-[4px] mt-4">
                        <h2 className="text-[20px] font-medium text-center text-main-color">
                            {title}
                        </h2>


                        <p className="text-center text-[12px] text-[#A0A0A0] pt-[20px] mt-[14px] border-t border-[#000000]/15 border-dashed">
                            {description}
                        </p>
                        <button onClick={onNavigateToHome} className='h-[36px] bg-main-color rounded-full flex items-center text-[14px] font-medium text-white px-[24px] mx-auto mt-6'>
                            {buttonText}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};