import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface CountdownTimerProps {
    targetDate: string | Date;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft = {
            days: '00',
            hours: '00',
            minutes: '00',
            seconds: '00',
        };

        if (difference > 0) {
            timeLeft = {
                days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, '0'),
                hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
                minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, '0'),
                seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, '0'),
            };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);
    const { t } = useTranslation()
    return (
        <div className="flex w-fit gap-1 bg-black/80 px-3 py-1 rounded-md text-white ">
            {([
                { value: timeLeft.days, label: 'day' },
                { value: timeLeft.hours, label: 'hour' },
                { value: timeLeft.minutes, label: 'minute' },
                { value: timeLeft.seconds, label: 'second' },
            ] as const).map(({ value, label }, index) => (
                <div key={index} className='flex items-center flex-row'>
                    <div className="flex flex-col items-center px-1">
                        <span className="text-[15px] mb-0.5 font-extrabold leading-none">{value}</span>
                        <span className="text-[7px] font-bold leading-none">{t(`${label}`)}</span>
                    </div>
                    {index < 3 && <span className='ms-1'>:</span>}
                </div>
            ))}
        </div>
    );
};

export default CountdownTimer;
