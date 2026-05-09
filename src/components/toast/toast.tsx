import React from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../utils/redux/store';
import { removeToast } from '../../utils/redux/slices/toast';
import type { ToastType } from '../../utils/redux/slices/toast';

const Toast: React.FC = () => {
    const toast = useSelector((state: RootState) => state.toast);
    const { i18n } = useTranslation();
    const dispatch = useDispatch<AppDispatch>();

    const icons: Record<string, React.ReactNode> = {
        success:
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.87742 6.4337L10.0912 0.219956C10.2378 0.0733186 10.4089 0 10.6044 0C10.7999 0 10.971 0.0733186 11.1176 0.219956C11.2643 0.366593 11.3376 0.540846 11.3376 0.742716C11.3376 0.944586 11.2643 1.1186 11.1176 1.26474L4.39065 8.01004C4.24401 8.15668 4.07294 8.23 3.87742 8.23C3.6819 8.23 3.51083 8.15668 3.36419 8.01004L0.211496 4.85735C0.0648587 4.71071 -0.00552709 4.5367 0.000338393 4.33532C0.00620387 4.13394 0.0826993 3.95969 0.229825 3.81256C0.376951 3.66544 0.551205 3.59212 0.752586 3.59261C0.953967 3.59309 1.12798 3.66641 1.27461 3.81256L3.87742 6.4337Z" fill="#40AD74" />
            </svg>
        ,
        error:
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.87742 6.4337L10.0912 0.219956C10.2378 0.0733186 10.4089 0 10.6044 0C10.7999 0 10.971 0.0733186 11.1176 0.219956C11.2643 0.366593 11.3376 0.540846 11.3376 0.742716C11.3376 0.944586 11.2643 1.1186 11.1176 1.26474L4.39065 8.01004C4.24401 8.15668 4.07294 8.23 3.87742 8.23C3.6819 8.23 3.51083 8.15668 3.36419 8.01004L0.211496 4.85735C0.0648587 4.71071 -0.00552709 4.5367 0.000338393 4.33532C0.00620387 4.13394 0.0826993 3.95969 0.229825 3.81256C0.376951 3.66544 0.551205 3.59212 0.752586 3.59261C0.953967 3.59309 1.12798 3.66641 1.27461 3.81256L3.87742 6.4337Z" fill="#fb3748" />
            </svg>
        ,
        info: <img src='/images/icons/toastInfo.png' alt='' />,
        warning: <img src='/images/icons/toastWarning.png' alt='' />,
    };

    if (!toast?.currentToast) {
        return null;
    }

    const positionClass = i18n.language !== 'ar' ? 'left-4' : 'right-4';

    const getBackgroundColorClass = (type: ToastType['type']) => {
        switch (type) {
            case 'success':
                return 'bg-linear-to-l from-[#40AD74]/40 to-white';
            case 'error':
                return 'bg-linear-to-l from-[#fb3748]/40 to-white';
            case 'info':
                return 'bg-blue-500';
            case 'warning':
                return 'bg-yellow-500';
            default:
                return 'bg-gray-500';
        }
    };

    const getCircleBackgroundColorClass = (type: ToastType['type']) => {
        switch (type) {
            case 'success':
                return 'border border-[#40AD74] bg-[#40AD74]/20';
            case 'error':
                return "border border-[#fb3748] bg-[#fb3748]/20";
            case 'info':
                return 'bg-blue-500';
            case 'warning':
                return 'bg-yellow-500';
            default:
                return 'bg-gray-500';
        }
    };

    const renderToastContent = (toastItem: ToastType) => {
        const hasTitle = !!toastItem.title;
        const hasMessage = !!toastItem.message;

        return (
            <div className="flex flex-col justify-center">
                {hasTitle && (
                    <h4 className={`text-[16px] font-medium text-[#222222] ${hasMessage ? 'mb-[5px]' : ''}`}>
                        {toastItem.title}
                    </h4>
                )}
                {hasMessage && (
                    <p className={`text-[12px] line-clamp-2 ${hasTitle ? 'font-normal' : 'font-bold'} text-[#7A7A7A]`}>
                        {toastItem.message}
                    </p>
                )}
            </div>
        );
    };

    const CloseButton = ({ onClick }: { onClick: () => void }) => (
        <div onClick={onClick} className="cursor-pointer absolute end-6 top-3.5">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1" y1="-1" x2="11.2611" y2="-1" transform="matrix(0.707098 0.707116 -0.707098 0.707116 0.036377 1)" stroke="#7A7A7A" strokeWidth="2" strokeLinecap="round" />
                <line x1="1" y1="-1" x2="11.2611" y2="-1" transform="matrix(-0.707102 0.707112 0.707102 0.707112 9.66992 1)" stroke="#7A7A7A" strokeWidth="2" strokeLinecap="round" />
            </svg>
        </div>
    );

    return (
        <div className={`fixed top-5 ${positionClass} z-[10000000000000000000000000000] flex flex-col gap-2`}>
            {/* Current Toast */}
            <div
                className="flex flex-row min-h-[58px] justify-start items-center shadow-lg rounded-[15px] relative z-[5] min-w-[300px] md:min-w-[280px] bg-white"
            >
                <div className={`flex flex-row justify-start relative items-center w-full px-5 py-2 rounded-[15px] ${getBackgroundColorClass(toast.currentToast.type)}`}>
                    <img
                        src="/images/backgrounds/toastBg.png"
                        alt="Background"
                        className='absolute top-0 start-0 w-full h-full object-cover rounded-[15px]'
                    />
                    <div className='p-[13px] bg-[#FFFFFF] rounded-[8px] me-3'>
                        <div className={`rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 ${getCircleBackgroundColorClass(toast.currentToast.type)}`} >
                            {icons[toast.currentToast.type]}
                        </div>
                    </div>
                    <div className="me-3 pe-6 relative z-10">
                        {renderToastContent(toast.currentToast)}
                    </div>
                </div>
                <CloseButton onClick={() => dispatch(removeToast())} />
            </div>

            {/* Queued Toasts */}
            {toast.queue?.map((queuedToast, index) => (
                <div
                    key={queuedToast.id || index}
                    className="flex flex-row min-h-[58px] justify-start items-center shadow-lg rounded-[15px] z-[2] min-w-[280px] md:min-w-[280px] bg-white relative"
                >
                    <div className={`flex flex-row justify-start items-center w-full px-5 py-2 rounded-[15px] ${getBackgroundColorClass(queuedToast.type)}`}>
                        <div className='p-[13px] bg-[#FFFFFF] rounded-[8px] me-3'>
                            <div className={`rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 ${getCircleBackgroundColorClass(queuedToast.type)}`} >
                                {icons[queuedToast.type]}
                            </div>
                        </div>
                        <div className="me-3 pe-6">
                            {renderToastContent(queuedToast)}
                        </div>
                    </div>
                    <CloseButton onClick={() => dispatch(removeToast())} />
                </div>
            ))}
        </div>
    );
};

export default Toast;