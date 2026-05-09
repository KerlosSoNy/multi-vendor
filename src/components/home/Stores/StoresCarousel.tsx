import { AnimatePresence, motion } from 'framer-motion';
import { useStoresCarousel } from './useStoresCarousel';
import Stars from './components/Stars';
import New from './components/New';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { showToast } from '../../../utils/redux/slices/toast';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch, type RootState } from '../../../utils/redux/store';
import axiosInstance from '../../../utils/axios/axsionInstance';
import { useState } from 'react';

export default function StoresCarousel({ title, subTitle, background, slides }: any) {
    const { t } = useTranslation()
    const [newSlides, setNewSlides] = useState(slides);
    const {
        getTransition,
        getVariant,
        handleMouseUp,
        handleMouseMove,
        handleMouseDown,
        // nextSlide,
        // prevSlide,
        displayedSlides,
        getSlideClasses,
        getImageClasses,
        setCurrentIndex,
        centerIndex,
        currentIndex,
        direction,
        setSlide
    } = useStoresCarousel({ slides: newSlides });
    const dispatch = useDispatch<AppDispatch>();
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);

    return (
        <div className="flex flex-col items-center w-full h-[618px] relative py-10">
            <img src={background} alt="Background" className='absolute w-full h-full top-0 left-0' />
            <span className="relative z-[2] text-[15px] px-2 bg-main-color/20 rounded-[11px] h-[41px] flex items-center font-bold text-main-color">{subTitle}</span>
            <div className='relative z-[2]'>
                <svg className='absolute top-[-35px] left-[-55px]' width="66" height="70" viewBox="0 0 66 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path className='fill-main-color' d="M7.89057 54.7984C8.85847 54.4771 9.89808 54.2499 10.9729 54.114C12.0489 53.9625 13.1616 53.8816 14.2776 53.827C14.836 53.7945 15.3891 53.7617 15.9475 53.7292C16.4999 53.7067 17.0531 53.6739 17.5966 53.6298C18.1401 53.5858 18.6792 53.5311 19.2041 53.4544C19.7335 53.3884 20.248 53.311 20.7544 53.2016C25.5917 52.0496 30.9675 52.1274 35.9041 52.5388C35.8639 53.0111 35.3951 53.6767 35.7839 53.9504C37.3466 54.8056 37.2454 55.7487 37.1497 56.6869C37.1043 57.1587 35.9618 56.5795 36.3125 57.0855C35.7185 57.0318 34.9277 57.0161 34.424 57.0891C33.9191 57.1777 33.7127 57.3454 34.2856 57.6116C34.6423 58.1076 36.2446 57.7907 36.5675 58.5296C36.8849 59.2733 36.046 59.9068 36.3638 60.6453C36.7442 60.6782 37.51 60.7496 37.8901 60.7877C38.2147 61.2917 37.3529 62.1638 37.7333 62.1967C38.8009 62.7965 40.3078 62.7756 41.7934 62.9725C41.7271 63.4428 42.0144 63.9546 41.2437 64.0917C39.628 63.9533 38.0228 63.7425 36.3845 63.6964C35.5691 63.658 34.7537 63.6196 33.9335 63.5756L31.4651 63.5474L30.2333 63.5361L29.0033 63.572L26.5288 63.6269C24.8749 63.7207 23.2192 63.7673 21.5675 63.903C18.2574 64.1217 14.95 64.4451 11.6697 64.8279C8.39498 65.2058 5.08552 65.6282 1.96679 66.0958C0.673405 66.1375 1.29609 65.0235 2.29813 64.099C1.98176 64.405 1.83425 63.705 1.52271 64.0165C1.36922 63.3265 1.86043 62.0045 3.34046 61.496L2.20771 61.7061C1.78392 61.5499 2.07025 61.012 1.97886 60.5458C2.36218 60.4693 2.74472 60.4031 2.70425 60.1704C2.65855 59.9373 2.57238 59.4715 2.53191 59.2388C2.14338 59.315 1.3667 59.4621 0.97817 59.5383C1.3667 59.4621 1.75523 59.3859 1.70954 59.1528C1.66385 58.9198 1.57208 58.4588 1.52638 58.2257C2.26819 57.841 3.53444 58.095 4.27471 57.7311L4.1585 57.0334C3.32723 56.9259 2.18202 57.3752 1.3893 57.5264C1.74296 57.2127 1.69688 56.9848 1.61072 56.519C2.77235 56.0605 4.07832 56.5576 5.16191 55.6651L3.96732 55.8602C4.57215 54.5622 6.72872 55.189 7.89057 54.7984Z" />
                    <path className='fill-main-color' d="M25.7544 21.4276C26.6812 21.9021 27.5936 22.4952 28.4669 23.1786C29.352 23.8517 30.214 24.6015 31.0596 25.3723C31.4864 25.7543 31.9097 26.1322 32.3365 26.5142C32.7519 26.899 33.1752 27.2769 33.5994 27.64C34.0235 28.003 34.4521 28.3552 34.8859 28.6817C35.3153 29.019 35.7421 29.3373 36.1856 29.6271C40.4976 32.3199 44.3307 36.2741 47.6107 40.1461C47.2482 40.4514 46.4391 40.5827 46.5271 41.0586C47.0535 42.7977 46.3144 43.3921 45.5828 43.9872C45.2168 44.2884 44.7994 43.0495 44.6958 43.6622C44.3041 43.1934 43.7433 42.6086 43.3274 42.295C42.8997 41.9915 42.632 41.9606 42.8584 42.5647C42.7662 43.1746 44.1488 44.1124 43.8606 44.8699C43.5651 45.6268 42.5111 45.467 42.2194 46.2205C42.4714 46.5197 42.9748 47.1257 43.2228 47.4283C43.1017 48.0207 41.8627 48.0132 42.1146 48.3125C42.4632 49.5116 43.5679 50.5898 44.5033 51.8067C44.1233 52.0917 43.9697 52.6626 43.3155 52.2007C42.2446 50.9307 41.2325 49.6172 40.0801 48.3963C39.5175 47.7776 38.9549 47.159 38.3928 46.5329L36.6274 44.7226L35.7445 43.8212L34.8296 42.9544L33.001 41.1985C31.7386 40.0653 30.5082 38.8975 29.2178 37.7955C26.6693 35.5495 24.0489 33.3796 21.4062 31.2715C18.7709 29.1639 16.079 27.0627 13.4932 25.1317C12.5283 24.2231 13.7652 23.8859 15.1427 23.958C14.6979 23.9452 15.0854 23.3424 14.6402 23.3371C15.0163 22.7371 16.305 22.1572 17.7345 22.8706L16.7669 22.1977C16.5707 21.7797 17.1576 21.6064 17.4206 21.21C17.7519 21.4338 18.0753 21.6644 18.2103 21.4703C18.3419 21.2721 18.6084 20.8797 18.7435 20.6855C18.4087 20.4577 17.743 19.9985 17.4082 19.7707C17.743 19.9985 18.0778 20.2264 18.2093 20.0282C18.3409 19.83 18.6 19.4369 18.7315 19.2387C19.5396 19.5044 20.2761 20.6027 21.0685 20.8819L21.4771 20.3035C20.9517 19.6244 19.8062 19.112 19.1261 18.6441C19.6034 18.6784 19.731 18.4836 19.9975 18.0913C21.1615 18.6091 21.755 19.9083 23.1689 20.0623L22.1671 19.334C23.5211 18.8534 24.6382 20.8615 25.7544 21.4276Z" />
                    <path className='fill-main-color' d="M59.6828 10.5346C60.0012 11.5249 60.2254 12.5888 60.3581 13.6891C60.5064 14.7905 60.584 15.9298 60.6352 17.0725C60.666 17.6442 60.6972 18.2106 60.728 18.7824C60.7488 19.348 60.78 19.9144 60.8224 20.4708C60.8648 21.0273 60.918 21.5792 60.9931 22.1165C61.0574 22.6584 61.1334 23.1851 61.2412 23.7033C62.379 28.6537 62.2849 34.1591 61.8585 39.2159C61.3862 39.1761 60.7218 38.698 60.4468 39.097C59.5866 40.7 58.6436 40.5991 57.7054 40.504C57.2335 40.4589 57.8163 39.2871 57.3092 39.6478C57.3646 39.0394 57.3828 38.2294 57.3113 37.7138C57.2242 37.1971 57.057 36.9862 56.789 37.5737C56.2918 37.9405 56.6039 39.5804 55.8638 39.9134C55.1189 40.2406 54.4878 39.3834 53.748 39.7111C53.714 40.1008 53.6403 40.8852 53.601 41.2745C53.0958 41.6085 52.2261 40.7286 52.1921 41.1183C51.5888 42.2134 51.6052 43.7565 51.4038 45.2784C50.9335 45.212 50.4207 45.5078 50.2858 44.7189C50.4292 43.0639 50.6449 41.4194 50.6959 39.7415C50.7368 38.9064 50.7777 38.0712 50.8242 37.2311L50.8598 34.7033L50.8748 33.4418L50.8427 32.1823L50.7952 29.6483C50.7064 27.9549 50.6647 26.2595 50.534 24.5684C50.3252 21.1792 50.0118 17.7932 49.6388 14.4351C49.2706 11.0827 48.8581 7.69481 48.3997 4.50239C48.3619 3.178 49.4744 3.8123 50.3961 4.83568C50.091 4.51262 50.7917 4.35943 50.481 4.04134C51.1717 3.88206 52.4926 4.3811 52.9968 5.89524L52.7901 4.73584C52.9476 4.30138 53.4848 4.59297 53.9514 4.49798C54.0269 4.89029 54.0919 5.28184 54.3248 5.23969C54.5581 5.19219 55.0243 5.10254 55.2572 5.06039C55.1822 4.66273 55.0373 3.8678 54.9623 3.47015C55.0373 3.8678 55.1124 4.26546 55.3457 4.21796C55.579 4.17046 56.0404 4.07509 56.2737 4.02759C56.6562 4.78609 56.3983 6.0836 56.7601 6.84059L57.4584 6.71947C57.5684 5.86787 57.1224 4.69644 56.9736 3.8851C57.2863 4.24632 57.5144 4.19844 57.9806 4.10879C58.4358 5.29701 57.9346 6.63592 58.824 7.74291L58.6325 6.52015C59.9291 7.13562 59.2956 9.346 59.6828 10.5346Z" />
                </svg>
                <span className="relative z-[2] font-bold text-[35px] bg-main-color rounded-[18px] px-[11.5px] flex items-center mt-3.5 text-white mx-3">{title}</span>
                <svg className='absolute top-[-35px] right-[-55px]' width="66" height="70" viewBox="0 0 66 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path className='fill-main-color' d="M58.1094 54.7984C57.1415 54.4771 56.1019 54.2499 55.0271 54.114C53.9511 53.9625 52.8384 53.8816 51.7224 53.827C51.164 53.7945 50.6109 53.7617 50.0525 53.7292C49.5001 53.7067 48.9469 53.6739 48.4034 53.6298C47.8599 53.5858 47.3208 53.5311 46.7959 53.4544C46.2665 53.3884 45.752 53.311 45.2456 53.2016C40.4083 52.0496 35.0325 52.1274 30.0959 52.5388C30.1361 53.0111 30.6049 53.6767 30.2161 53.9504C28.6534 54.8056 28.7546 55.7487 28.8503 56.6869C28.8957 57.1587 30.0382 56.5795 29.6875 57.0855C30.2815 57.0318 31.0723 57.0161 31.576 57.0891C32.0809 57.1777 32.2873 57.3454 31.7144 57.6116C31.3577 58.1076 29.7554 57.7907 29.4325 58.5296C29.1151 59.2733 29.954 59.9068 29.6362 60.6453C29.2558 60.6782 28.49 60.7496 28.1099 60.7877C27.7853 61.2917 28.6471 62.1638 28.2667 62.1967C27.1991 62.7965 25.6922 62.7756 24.2066 62.9725C24.2729 63.4428 23.9856 63.9546 24.7563 64.0917C26.372 63.9533 27.9772 63.7425 29.6155 63.6964C30.4309 63.658 31.2463 63.6196 32.0665 63.5756L34.5349 63.5474L35.7667 63.5361L36.9967 63.572L39.4712 63.6269C41.1251 63.7207 42.7808 63.7673 44.4325 63.903C47.7426 64.1217 51.05 64.4451 54.3303 64.8279C57.605 65.2058 60.9145 65.6282 64.0332 66.0958C65.3266 66.1375 64.7039 65.0235 63.7019 64.099C64.0182 64.405 64.1658 63.705 64.4773 64.0165C64.6308 63.3265 64.1396 62.0045 62.6595 61.496L63.7923 61.7061C64.2161 61.5499 63.9298 61.012 64.0211 60.5458C63.6378 60.4693 63.2553 60.4031 63.2958 60.1704C63.3414 59.9373 63.4276 59.4715 63.4681 59.2388C63.8566 59.315 64.6333 59.4621 65.0218 59.5383C64.6333 59.4621 64.2448 59.3859 64.2905 59.1528C64.3362 58.9198 64.4279 58.4588 64.4736 58.2257C63.7318 57.841 62.4656 58.095 61.7253 57.7311L61.8415 57.0334C62.6728 56.9259 63.818 57.3752 64.6107 57.5264C64.257 57.2127 64.3031 56.9848 64.3893 56.519C63.2276 56.0605 61.9217 56.5576 60.8381 55.6651L62.0327 55.8602C61.4278 54.5622 59.2713 55.189 58.1094 54.7984Z" />
                    <path className='fill-main-color' d="M40.2456 21.4276C39.3188 21.9021 38.4064 22.4953 37.5331 23.1786C36.6479 23.8517 35.786 24.6015 34.9403 25.3723C34.5135 25.7543 34.0902 26.1322 33.6634 26.5142C33.248 26.899 32.8247 27.2769 32.4006 27.64C31.9764 28.003 31.5479 28.3552 31.114 28.6817C30.6846 29.019 30.2578 29.3373 29.8143 29.6271C25.5023 32.3199 21.6692 36.2741 18.3891 40.1461C18.7517 40.4514 19.5608 40.5827 19.4728 41.0586C18.9464 42.7977 19.6854 43.3921 20.4171 43.9871C20.7831 44.2884 21.2005 43.0495 21.3041 43.6622C21.6958 43.1933 22.2566 42.6086 22.6725 42.2949C23.1002 41.9915 23.3679 41.9605 23.1415 42.5647C23.2337 43.1746 21.8511 44.1123 22.1392 44.8699C22.4348 45.6268 23.4888 45.4669 23.7805 46.2204C23.5285 46.5197 23.0251 47.1256 22.7771 47.4283C22.8982 48.0207 24.1372 48.0132 23.8853 48.3124C23.5367 49.5116 22.432 50.5897 21.4966 51.8066C21.8766 52.0917 22.0302 52.6625 22.6844 52.2006C23.7553 50.9307 24.7674 49.6171 25.9198 48.3962C26.4824 47.7776 27.045 47.1589 27.6071 46.5328L29.3725 44.7226L30.2554 43.8212L31.1704 42.9544L32.9989 41.1985C34.2613 40.0653 35.4917 38.8975 36.7822 37.7955C39.3307 35.5495 41.9511 33.3796 44.5938 31.2714C47.2291 29.1639 49.921 27.0626 52.5068 25.1317C53.4717 24.2231 52.2348 23.8859 50.8573 23.958C51.3021 23.9452 50.9146 23.3424 51.3598 23.3371C50.9837 22.7371 49.695 22.1572 48.2655 22.8706L49.2331 22.1977C49.4293 21.7797 48.8424 21.6065 48.5794 21.21C48.2481 21.4338 47.9247 21.6644 47.7897 21.4703C47.6581 21.2721 47.3916 20.8797 47.2565 20.6855C47.5913 20.4577 48.257 19.9985 48.5917 19.7707C48.257 19.9985 47.9222 20.2264 47.7906 20.0282C47.6591 19.83 47.4 19.437 47.2685 19.2387C46.4603 19.5044 45.7239 20.6027 44.9315 20.8819L44.5229 20.3035C45.0482 19.6244 46.1938 19.112 46.8739 18.6441C46.3966 18.6785 46.269 18.4837 46.0025 18.0913C44.8385 18.6091 44.245 19.9084 42.8311 20.0623L43.8328 19.334C42.4789 18.8534 41.3618 20.8616 40.2456 21.4276Z" />
                    <path className='fill-main-color' d="M6.31717 10.5346C5.99877 11.5249 5.7746 12.5888 5.6419 13.6891C5.49362 14.7905 5.41603 15.9298 5.3648 17.0725C5.334 17.6442 5.30279 18.2106 5.27199 18.7824C5.25117 19.348 5.21997 19.9144 5.17759 20.4708C5.13521 21.0273 5.08205 21.5792 5.00692 22.1165C4.94257 22.6584 4.86665 23.1851 4.75877 23.7033C3.62104 28.6537 3.71509 34.1591 4.1415 39.2159C4.6138 39.1761 5.27822 38.698 5.5532 39.097C6.41339 40.7 7.35641 40.5991 8.29462 40.504C8.76652 40.4589 8.18368 39.2871 8.69083 39.6478C8.63536 39.0394 8.61721 38.2294 8.68873 37.7138C8.77583 37.1971 8.943 36.9862 9.21104 37.5737C9.7082 37.9405 9.39609 39.5804 10.1362 39.9134C10.8811 40.2406 11.5122 39.3834 12.252 39.7111C12.286 40.1008 12.3597 40.8852 12.399 41.2745C12.9042 41.6085 13.7739 40.7286 13.8079 41.1183C14.4112 42.2134 14.3948 43.7565 14.5962 45.2784C15.0665 45.212 15.5793 45.5078 15.7142 44.7189C15.5708 43.0639 15.3551 41.4194 15.3041 39.7415C15.2632 38.9064 15.2223 38.0712 15.1758 37.2311L15.1402 34.7033L15.1252 33.4418L15.1573 32.1823L15.2048 29.6483C15.2936 27.9549 15.3353 26.2595 15.466 24.5684C15.6748 21.1792 15.9882 17.7932 16.3612 14.4351C16.7294 11.0827 17.1419 7.69481 17.6003 4.50239C17.6381 3.178 16.5256 3.8123 15.6039 4.83568C15.909 4.51262 15.2083 4.35943 15.519 4.04134C14.8283 3.88206 13.5074 4.3811 13.0032 5.89524L13.2099 4.73584C13.0524 4.30138 12.5152 4.59297 12.0486 4.49798C11.9731 4.89029 11.9081 5.28184 11.6752 5.23969C11.4419 5.19219 10.9757 5.10254 10.7428 5.06039C10.8178 4.66273 10.9627 3.8678 11.0377 3.47015C10.9627 3.8678 10.8876 4.26546 10.6543 4.21796C10.421 4.17046 9.95964 4.07509 9.72634 4.02759C9.34378 4.78609 9.60169 6.0836 9.23992 6.84059L8.5416 6.71947C8.43158 5.86787 8.87758 4.69644 9.02644 3.8851C8.71371 4.24632 8.48561 4.19844 8.0194 4.10879C7.5642 5.29701 8.0654 6.63592 7.17595 7.74291L7.36748 6.52015C6.07087 7.13562 6.70445 9.346 6.31717 10.5346Z" />
                </svg>
            </div>
            <div className="relative z-[7] mt-10 gap-10 flex flex-row items-center">
                <button
                    title='prev'
                    type='button'
                    onClick={() => { setSlide(-1) }}
                    className="flex items-center ltr:rotate-y-180 justify-center focus:outline-none -mb-9 rounded-full w-[38px] h-[38px] bg-main-color hover:cursor-pointer"
                >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.0332 12.4414L6.67773 13.0859C6.9707 13.3496 7.41016 13.3496 7.67383 13.0859L13.3574 7.37305C13.6504 7.10938 13.6504 6.66992 13.3574 6.40625L7.67383 0.693359C7.41016 0.429688 6.94141 0.429688 6.67773 0.693359L6.0332 1.33789C5.74023 1.63086 5.76953 2.07031 6.0332 2.36328L9.57812 5.70312H1.14062C0.759766 5.70312 0.4375 6.02539 0.4375 6.40625V7.34375C0.4375 7.75391 0.759766 8.04688 1.14062 8.04688H9.57812L6.0332 11.416C5.76953 11.709 5.74023 12.1484 6.0332 12.4414Z" fill="white" />
                    </svg>
                </button>
                <div className="slider-container">
                    <motion.div
                        className="flex items-center relative"
                        drag="x"
                        key={'new-slider-carousel'}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.2}
                        onDragStart={(e) => {
                            handleMouseDown(e as unknown as React.MouseEvent);
                        }}
                        onDrag={(e) => {
                            handleMouseMove(e as unknown as React.MouseEvent);
                        }}
                        onDragEnd={() => {
                            handleMouseUp();
                        }}
                    >
                        {displayedSlides().map((item, index) => {
                            let slide = item;
                            const handleFollowStore = async () => {
                                if (Token) {
                                    await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/markets/follow`, {
                                        market_id: slide?.id,
                                    }).then(() => {
                                        if (slide.is_followed) {
                                            dispatch(showToast(t("product_details.unfollow_store"), "success"))
                                        } else {
                                            dispatch(showToast(t("product_details.followed_store_success"), "success"))
                                        }
                                        setNewSlides((prevSlides: any) => prevSlides.map((s: any) => (s.id === slide.id ? { ...s, is_followed: !s.is_followed } : s)))
                                        slide = { ...slide, is_followed: !slide.is_followed }
                                    })
                                } else {
                                    dispatch(showToast(t("product_details.login_first"), "error"))
                                }
                            }
                            return (
                                <AnimatePresence
                                    custom={direction}
                                    initial={false}
                                    mode="popLayout"
                                    key={`${slide.company}-${index}-${direction}-mainSlider`}
                                >
                                    <motion.div

                                        initial={getVariant('initial', index)}
                                        animate={getVariant('animate', index)}
                                        exit={getVariant('exit', index)}
                                        transition={getTransition(index)}
                                        className={`slide-item relative ${getSlideClasses(index)}`}
                                        style={{
                                            touchAction: 'pan-y' // Allow vertical scrolling if needed
                                        }}
                                    >
                                        <AnimatePresence key={`image-content-${index}`} mode="popLayout">
                                            {index === centerIndex && (
                                                <motion.div
                                                    key={`center-bg-${currentIndex}-mainBg`}
                                                    initial={{
                                                        opacity: 0,
                                                        x: direction * 20,
                                                        scale: 0.9,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        x: direction * 0,
                                                        scale: 1,
                                                        rotateX: 0,
                                                        transition: {
                                                            duration: 0.5,
                                                            delay: 0.2,
                                                            ease: "easeOut",
                                                            staggerChildren: 0.1
                                                        }
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        x: direction * -20,
                                                        scale: 0.9,
                                                        rotateX: 15,
                                                        transition: {
                                                            duration: 0.3
                                                        }
                                                    }}
                                                    className='absolute pointer-events-none top-0 left-1/2 -translate-x-1/2 -mt-03 z-[2] max-w-[431px] !w-[431px] object-cover !h-[527px]'
                                                >

                                                    <svg className='absolute pointer-events-none top-0 left-1/2 -translate-x-1/2 -mt-23  z-[2] max-w-[431px]  !w-[431px] object-cover !h-[527px]' width="428" height="526" viewBox="0 0 428 426" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path className='fill-second-color' d="M114.101 30.0945L371.916 57.1464C384.882 58.5069 394.396 69.9721 393.342 82.9683L371.057 357.77C370.003 370.767 358.767 380.54 345.751 379.781L35.3106 361.667C20.1637 360.783 9.62168 346.239 13.4948 331.568L88.4042 47.8281C91.4246 36.3875 102.333 28.8597 114.101 30.0945Z" />
                                                        <g filter="url(#filter0_d_1483_3353)">
                                                            <path d="M92.5483 42.5695L351.892 38.7119C364.84 38.5193 375.606 48.6334 376.222 61.5683L388.537 320.337C389.162 333.472 379.101 344.664 365.974 345.436L56.0195 363.675C40.894 364.565 28.7384 351.39 30.8421 336.385L69.1377 63.2346C70.7805 51.5173 80.7177 42.7455 92.5483 42.5695Z" fill="white" />
                                                        </g>
                                                        <defs>
                                                            <filter id="filter0_d_1483_3353" x="0.504614" y="12.609" width="418.16" height="385.209" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                                                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                                                <feOffset dy="4" />
                                                                <feGaussianBlur stdDeviation="15.05" />
                                                                <feComposite in2="hardAlpha" operator="out" />
                                                                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                                                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1483_3353" />
                                                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1483_3353" result="shape" />
                                                            </filter>
                                                        </defs>
                                                    </svg>
                                                </motion.div>

                                            )}
                                        </AnimatePresence>
                                        {index !== centerIndex && <img
                                            key={`center-bg-${currentIndex}-image`}
                                            alt='slide'
                                            title={slide.company}
                                            src={slide.logo_thumb}
                                            className={`relative z-[3] mx-auto max-h-[90px] ${index === centerIndex && 'mt-2'} ${getImageClasses(index)}`}
                                            draggable={false}
                                        />}

                                        {index === centerIndex && (
                                            <AnimatePresence key={`center-content-${index}`} mode="popLayout">
                                                <motion.div
                                                    key={`center-content-${currentIndex}`}
                                                    initial={{
                                                        opacity: 0,
                                                        x: direction * 20,
                                                        scale: 0.9,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        x: 0,
                                                        scale: 1,
                                                        rotateX: 0,
                                                        transition: {
                                                            duration: 0.5,
                                                            delay: 0.2,
                                                            ease: "easeOut",
                                                            staggerChildren: 0.1
                                                        }
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        x: direction * -20,
                                                        scale: 0.9,
                                                        rotateX: 15,
                                                        transition: {
                                                            duration: 0.3
                                                        }
                                                    }}
                                                    style={{
                                                        transformStyle: "preserve-3d",
                                                        perspective: 1000
                                                    }}
                                                    className="relative z-3 w-full flex flex-col items-center justify-center -mt-4 p-4 text-white"
                                                >
                                                    <motion.img
                                                        key={`center-bg-${currentIndex}-image-${index}`}
                                                        initial={{
                                                            opacity: 0,
                                                            x: direction * 20,
                                                            scale: 0.9,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            x: direction * 0,
                                                            scale: 1,
                                                            rotateX: 0,
                                                            transition: {
                                                                duration: 0.5,
                                                                delay: 0.2,
                                                                ease: "easeOut",
                                                                staggerChildren: 0.1
                                                            }
                                                        }}
                                                        exit={{
                                                            opacity: 0,
                                                            x: direction * -20,
                                                            scale: 0.9,
                                                            rotateX: 15,
                                                            transition: {
                                                                duration: 0.3
                                                            }
                                                        }}
                                                        alt='slide'
                                                        title={slide.company}
                                                        src={slide.logo_thumb}
                                                        className={`relative z-[3] mx-auto mb-2  max-h-[90px] ${index === centerIndex && 'mt-2'} ${getImageClasses(index)}`}
                                                        draggable={false}
                                                    />
                                                    <motion.span
                                                        initial={{ scale: 0.8 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{ delay: 0.3, duration: 0.3 }}
                                                        className='font-bold text-[17px] text-main-color h-[36px] border border-main-color px-[17px] rounded-[9px] flex items-center justify-center'
                                                    >
                                                        {slide.name}
                                                    </motion.span>
                                                    <motion.p
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ delay: 0.4, duration: 0.3 }}
                                                        title={slide.description}
                                                        className='max-w-[243px] line-clamp-2 text-[14px] text-[#5B5B5B] text-center mt-2'
                                                    >
                                                        {slide.description}
                                                    </motion.p>
                                                    <div className='flex flex-row items-center gap-1 mt-2'>
                                                        {slide?.is_featured && <Stars />}
                                                        {slide?.is_new && <New />}
                                                    </div>
                                                    <div className='flex flex-row items-center gap-[27.25px] justify-center mt-2.5'>
                                                        <div className='flex flex-col items-center justify-center'>
                                                            <span className='text-second-color font-extrabold text-[14px]'>{slide.order_products_count}</span>
                                                            <span className='text-[9px] text-[#7F8C8D] -mt1'>{t(`product`)}</span>
                                                        </div>
                                                        <div className='flex flex-col items-center justify-center'>
                                                            <span className='text-second-color font-extrabold text-[14px]'>{slide.followers_count}</span>
                                                            <span className='text-[9px] text-[#7F8C8D] -mt1'>{t(`follower`)}</span>
                                                        </div>
                                                        <div className='flex flex-col items-center justify-center'>
                                                            <span className='text-second-color font-extrabold text-[14px] flex flex-row items-center'>
                                                                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M7.36495 2.25531L8.24495 4.01531C8.36495 4.26031 8.68495 4.49531 8.95495 4.54031L10.55 4.80531C11.57 4.97531 11.81 5.71531 11.075 6.44531L9.83495 7.68531C9.62495 7.89531 9.50995 8.30031 9.57495 8.59031L9.92995 10.1253C10.21 11.3403 9.56495 11.8103 8.48995 11.1753L6.99495 10.2903C6.72495 10.1303 6.27995 10.1303 6.00495 10.2903L4.50995 11.1753C3.43995 11.8103 2.78995 11.3353 3.06995 10.1253L3.42495 8.59031C3.48995 8.30031 3.37495 7.89531 3.16495 7.68531L1.92495 6.44531C1.19495 5.71531 1.42995 4.97531 2.44995 4.80531L4.04495 4.54031C4.30995 4.49531 4.62995 4.26031 4.74995 4.01531L5.62995 2.25531C6.10995 1.30031 6.88995 1.30031 7.36495 2.25531Z" fill="url(#paint0_linear_725_22748)" />
                                                                    <defs>
                                                                        <linearGradient id="paint0_linear_725_22748" x1="6.50104" y1="1.53906" x2="6.50104" y2="11.4582" gradientUnits="userSpaceOnUse">
                                                                            <stop stopColor="#FFE600" />
                                                                            <stop offset="1" stopColor="#E0C900" />
                                                                        </linearGradient>
                                                                    </defs>
                                                                </svg>
                                                                {slide.average_rating}
                                                            </span>
                                                            <span className='text-[9px] text-[#7F8C8D] -mt1'>{t(`rating`)}</span>
                                                        </div>
                                                    </div>
                                                    <div className='flex flex-row items-center mt-1.5 gap-[13px]'>
                                                        <button
                                                            type='button'
                                                            onClick={handleFollowStore}
                                                            title='follow'
                                                            className='flex flex-row items-center gap-1 justify-center rounded-full h-[27px] px-[32px] bg-main-color box-shadow-Follow-store'
                                                        >
                                                            {(!slide?.is_followed) &&
                                                                <svg className='w-[13px] h-[13px]' width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M19 19.5H15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M17 21.5V17.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M12.49 21.8099C10.67 21.8099 8.86004 21.3499 7.48004 20.4299C5.06004 18.8099 5.06004 16.1699 7.48004 14.5599C10.23 12.7199 14.74 12.7199 17.49 14.5599" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path d="M16.1801 3.96C16.6601 4.67 16.9401 5.52 16.9401 6.44C16.9301 8.84 15.0401 10.79 12.6601 10.87C12.5601 10.86 12.4401 10.86 12.3301 10.87C9.95006 10.79 8.06006 8.84 8.06006 6.44C8.06006 3.99 10.0401 2 12.5001 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                </svg>
                                                            }
                                                            <span className='text-[8px] text-white font-bold'>
                                                                {(slide?.is_followed) ? t(`product_details.unfollow_store`) : t(`follow_store`)}
                                                            </span>
                                                        </button>
                                                        <button
                                                            type='button'
                                                            title='Visit'
                                                            className='flex flex-row items-center gap-1 justify-center rounded-full h-[27px] px-[32px] bg-[#fff] border-[1px] border-gray-300'
                                                        >
                                                            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <g clipPath="url(#clip0_725_22760)">
                                                                    <path className='stroke-main-color' d="M1.76758 3.99992L3.97253 1.79499C4.06555 1.70141 4.17618 1.62716 4.29803 1.57654C4.41989 1.52591 4.55056 1.4999 4.68251 1.5H8.85241C8.98436 1.4999 9.11503 1.52591 9.23689 1.57654C9.35874 1.62716 9.46937 1.70141 9.56239 1.79499L11.7673 3.99992M2.76755 6.49983V10.4997C2.76755 10.7649 2.87291 11.0192 3.06044 11.2068C3.24797 11.3943 3.50232 11.4997 3.76753 11.4997H9.76739C10.0326 11.4997 10.2869 11.3943 10.4745 11.2068C10.662 11.0192 10.7674 10.7649 10.7674 10.4997V6.49983" stroke="#F15A29" strokeWidth="1.00943" strokeLinecap="round" strokeLinejoin="round" />
                                                                    <path className='stroke-main-color' d="M8.26758 11.5V9.63333C8.26758 9.3858 8.16222 9.1484 7.97468 8.97337C7.78715 8.79833 7.53279 8.7 7.26758 8.7H6.26758C6.00236 8.7 5.74801 8.79833 5.56047 8.97337C5.37294 9.1484 5.26758 9.3858 5.26758 9.63333V11.5M1.76758 4.5H11.7676V5.9C11.7676 6.14754 11.6622 6.38493 11.4747 6.55997C11.2871 6.735 11.0328 6.83333 10.7676 6.83333C10.4754 6.81833 10.1964 6.71515 9.97258 6.53933C9.91292 6.49909 9.84119 6.47744 9.76758 6.47744C9.69397 6.47744 9.62224 6.49909 9.56258 6.53933C9.33871 6.71515 9.05971 6.81833 8.76758 6.83333C8.47545 6.81833 8.19644 6.71515 7.97258 6.53933C7.91292 6.49909 7.84119 6.47744 7.76758 6.47744C7.69397 6.47744 7.62224 6.49909 7.56258 6.53933C7.33871 6.71515 7.05971 6.81833 6.76758 6.83333C6.47545 6.81833 6.19644 6.71515 5.97258 6.53933C5.91292 6.49909 5.84119 6.47744 5.76758 6.47744C5.69397 6.47744 5.62224 6.49909 5.56258 6.53933C5.33871 6.71515 5.05971 6.81833 4.76758 6.83333C4.47545 6.81833 4.19644 6.71515 3.97258 6.53933C3.91292 6.49909 3.84119 6.47744 3.76758 6.47744C3.69397 6.47744 3.62224 6.49909 3.56258 6.53933C3.33871 6.71515 3.05971 6.81833 2.76758 6.83333C2.50236 6.83333 2.24801 6.735 2.06047 6.55997C1.87293 6.38493 1.76758 6.14754 1.76758 5.9V4.5Z" stroke="#F15A29" strokeWidth="1.00943" strokeLinecap="round" strokeLinejoin="round" />
                                                                </g>
                                                                <defs>
                                                                    <clipPath id="clip0_725_22760">
                                                                        <rect width="12" height="12" fill="white" transform="translate(0.767578 0.5)" />
                                                                    </clipPath>
                                                                </defs>
                                                            </svg>
                                                            <Link to={`/store/${slide.id}`} className='text-[8px] text-main-color font-bold'>{t(`store_stories`)}</Link>
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            </AnimatePresence>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            )
                        })}
                    </motion.div>
                </div>
                <button
                    title='next'
                    type='button'
                    onClick={() => { setSlide(1) }}
                    className="flex items-center ltr:rotate-y-180 justify-center focus:outline-none rounded-full -mb-9  w-[38px] h-[38px] bg-main-color hover:cursor-pointer"
                >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.9668 12.4414L7.32227 13.0859C7.0293 13.3496 6.58984 13.3496 6.32617 13.0859L0.642578 7.37305C0.349609 7.10938 0.349609 6.66992 0.642578 6.40625L6.32617 0.693359C6.58984 0.429688 7.05859 0.429688 7.32227 0.693359L7.9668 1.33789C8.25977 1.63086 8.23047 2.07031 7.9668 2.36328L4.42188 5.70312H12.8594C13.2402 5.70312 13.5625 6.02539 13.5625 6.40625V7.34375C13.5625 7.75391 13.2402 8.04688 12.8594 8.04688H4.42188L7.9668 11.416C8.23047 11.709 8.25977 12.1484 7.9668 12.4414Z" fill="white" />
                    </svg>
                </button>
            </div>
            <div className="flex justify-center relative mt-6 space-x-2 z-[5] ">
                {displayedSlides().map((_, index) => (
                    <button
                        key={`dot-${index}`}
                        onClick={() => {
                            const diff = index - currentIndex;
                            const direction = diff > 0 ? 1 : -1;
                            setSlide(direction);
                            setCurrentIndex(index);
                        }}
                        className={`w-[10px] h-[10px] rounded-full transition-all duration-300 focus:outline-none ${index === currentIndex ? 'bg-main-color border-2 border-main-color' : 'bg-white border-2 border-main-color'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}