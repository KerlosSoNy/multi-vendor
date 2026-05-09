import { useState } from 'react'

export default function NotificationsButton() {
    const [isNotificationsOn, setIsNotificationsOn] = useState(true);

    const toggleNotifications = () => {
        setIsNotificationsOn(!isNotificationsOn);
    };
    return (
        <button
            title='Notifications'
            type='button'
            onClick={toggleNotifications}
            className={`relative mx-[5px] w-[40px] 2xl:w-[51px] h-[30px] 2xl:h-[30px] rounded-full transition-colors duration-300 bg-main-color`}
        >
            <span
                className={`shadow-[0px_2.5238096714019775px_6.3095245361328125px_0px_rgba(0,0,0,0.20)] absolute end-1 top-[5px] h-5 2xl:h-[20px] w-5 2xl:w-[20px] rounded-full flex items-center justify-center transition-all duration-300 ${isNotificationsOn ? 'end-[16px] 2xl:end-[27px] bg-white' : 'end-0 bg-white'}`}
            >
            </span>
        </button>
    )
}
