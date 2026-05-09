import React from 'react';
import { useTranslation } from 'react-i18next';

// Define the interface for table data
interface TableRowData {
    id: number;
    studentName: string;
    state: string;
    userName: string;
    bookTitle: string;
    date: string;
    time: string;
    current?: boolean,
    done?: boolean,
    rowNumber: string;
}

interface TableProps {
    data: TableRowData[];
}
const getIcon = (state: string): React.ReactElement => {
    switch (state) {
        case 'order':
            return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M7.70833 2.29102C7.70833 2.12526 7.77418 1.96628 7.89139 1.84907C8.0086 1.73186 8.16757 1.66602 8.33333 1.66602H11.6667C11.8324 1.66602 11.9914 1.73186 12.1086 1.84907C12.2258 1.96628 12.2917 2.12526 12.2917 2.29102C12.2917 2.45678 12.2258 2.61575 12.1086 2.73296C11.9914 2.85017 11.8324 2.91602 11.6667 2.91602H8.33333C8.16757 2.91602 8.0086 2.85017 7.89139 2.73296C7.77418 2.61575 7.70833 2.45678 7.70833 2.29102ZM17.5 11.4577C17.5 12.4426 17.306 13.4179 16.9291 14.3278C16.5522 15.2377 15.9997 16.0645 15.3033 16.761C14.6069 17.4574 13.7801 18.0099 12.8701 18.3868C11.9602 18.7637 10.9849 18.9577 10 18.9577C9.01509 18.9577 8.03982 18.7637 7.12987 18.3868C6.21993 18.0099 5.39314 17.4574 4.6967 16.761C4.00026 16.0645 3.44781 15.2377 3.0709 14.3278C2.69399 13.4179 2.5 12.4426 2.5 11.4577C2.5 9.46856 3.29018 7.5609 4.6967 6.15438C6.10322 4.74786 8.01088 3.95768 10 3.95768C11.9891 3.95768 13.8968 4.74786 15.3033 6.15438C16.7098 7.5609 17.5 9.46856 17.5 11.4577ZM10.855 9.18685C10.6417 9.03899 10.4238 8.89781 10.2017 8.76351C9.3075 8.22018 8.86083 7.94851 8.46 8.24935C8.06 8.54935 8.02333 9.17935 7.95 10.4393C7.93 10.7952 7.91667 11.1443 7.91667 11.4577C7.91667 11.771 7.93 12.1202 7.95 12.476C8.02333 13.736 8.06 14.3652 8.46 14.666C8.86083 14.9668 9.30833 14.6952 10.2017 14.1518C10.4333 14.011 10.6575 13.8677 10.855 13.7285C11.08 13.5702 11.3258 13.3802 11.5733 13.1785C12.4692 12.4477 12.9167 12.0827 12.9167 11.4577C12.9167 10.8327 12.4692 10.4677 11.5733 9.73685C11.3258 9.53518 11.0808 9.34518 10.855 9.18685Z" fill="#EEAE0B" />
            </svg>
                ;
        case 'shippment':
            return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.6483 3.69268L12.9816 2.81768C11.5183 2.05018 10.7866 1.66602 9.99996 1.66602C9.21329 1.66602 8.48162 2.04935 7.01829 2.81768L6.75079 2.95852L14.1866 7.20768L17.5333 5.53268C16.995 4.92268 16.1266 4.46685 14.6483 3.69102M18.1233 6.63602L14.7916 8.30268V10.8327C14.7916 10.9984 14.7258 11.1574 14.6086 11.2746C14.4914 11.3918 14.3324 11.4577 14.1666 11.4577C14.0009 11.4577 13.8419 11.3918 13.7247 11.2746C13.6075 11.1574 13.5416 10.9984 13.5416 10.8327V8.92768L10.625 10.386V18.2527C11.2233 18.1035 11.9041 17.7468 12.9816 17.181L14.6483 16.306C16.4408 15.3652 17.3375 14.8952 17.8358 14.0493C18.3333 13.2043 18.3333 12.1518 18.3333 10.0493V9.95185C18.3333 8.37435 18.3333 7.38768 18.1233 6.63602ZM9.37496 18.2527V10.386L1.87663 6.63602C1.66663 7.38768 1.66663 8.37435 1.66663 9.95018V10.0477C1.66663 12.1518 1.66663 13.2043 2.16413 14.0493C2.66246 14.8952 3.55913 15.366 5.35163 16.3068L7.01829 17.181C8.09579 17.7468 8.77662 18.1035 9.37496 18.2527ZM2.46663 5.53352L9.99996 9.30018L12.8425 7.87935L5.43746 3.64768L5.35163 3.69268C3.87413 4.46768 3.00496 4.92352 2.46663 5.53435" fill="#BFA36F" />
            </svg>
                ;
        case 'Transfer':
            return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M9.99996 1.66602C6.85746 1.66602 5.28579 1.66602 4.30996 2.64268C3.42329 3.52852 3.34163 4.90435 3.33329 7.49935H2.49996C2.27895 7.49935 2.06698 7.58715 1.9107 7.74343C1.75442 7.89971 1.66663 8.11167 1.66663 8.33268V9.16601C1.66663 9.29539 1.69675 9.42298 1.7546 9.53869C1.81246 9.6544 1.89646 9.75506 1.99996 9.83268L3.33329 10.8327C3.34163 13.4277 3.42329 14.8035 4.30996 15.6893C4.51163 15.8918 4.73829 16.0518 4.99996 16.1785V17.4993C4.99996 17.7204 5.08776 17.9323 5.24404 18.0886C5.40032 18.2449 5.61228 18.3327 5.83329 18.3327H7.08329C7.30431 18.3327 7.51627 18.2449 7.67255 18.0886C7.82883 17.9323 7.91663 17.7204 7.91663 17.4993V16.651C8.52246 16.666 9.21162 16.666 9.99996 16.666C10.7883 16.666 11.4775 16.666 12.0833 16.651V17.4993C12.0833 17.7204 12.1711 17.9323 12.3274 18.0886C12.4836 18.2449 12.6956 18.3327 12.9166 18.3327H14.1666C14.3876 18.3327 14.5996 18.2449 14.7559 18.0886C14.9122 17.9323 15 17.7204 15 17.4993V16.1785C15.2561 16.0558 15.4894 15.8904 15.69 15.6893C16.5766 14.8035 16.6591 13.4277 16.6666 10.8327L18 9.83268C18.1035 9.75506 18.1875 9.6544 18.2453 9.53869C18.3032 9.42298 18.3333 9.29539 18.3333 9.16601V8.33268C18.3333 8.11167 18.2455 7.89971 18.0892 7.74343C17.9329 7.58715 17.721 7.49935 17.5 7.49935H16.6666C16.6583 4.90435 16.5766 3.52852 15.69 2.64268C14.7141 1.66602 13.1425 1.66602 9.99996 1.66602ZM4.58329 7.91601C4.58329 9.09435 4.58329 9.68351 4.94996 10.0493C5.31579 10.416 5.90496 10.416 7.08329 10.416H12.9166C14.095 10.416 14.6841 10.416 15.05 10.0493C15.4166 9.68351 15.4166 9.09435 15.4166 7.91601V5.83268C15.4166 4.65435 15.4166 4.06518 15.05 3.69935C14.685 3.33268 14.0958 3.33268 12.9166 3.33268H7.08329C5.90496 3.33268 5.31579 3.33268 4.94996 3.69935C4.58329 4.06435 4.58329 4.65352 4.58329 5.83268V7.91601ZM5.20829 13.3327C5.20829 13.1669 5.27414 13.0079 5.39135 12.8907C5.50856 12.7735 5.66753 12.7077 5.83329 12.7077H7.08329C7.24905 12.7077 7.40802 12.7735 7.52523 12.8907C7.64244 13.0079 7.70829 13.1669 7.70829 13.3327C7.70829 13.4984 7.64244 13.6574 7.52523 13.7746C7.40802 13.8918 7.24905 13.9577 7.08329 13.9577H5.83329C5.66753 13.9577 5.50856 13.8918 5.39135 13.7746C5.27414 13.6574 5.20829 13.4984 5.20829 13.3327ZM14.7916 13.3327C14.7916 13.1669 14.7258 13.0079 14.6086 12.8907C14.4914 12.7735 14.3324 12.7077 14.1666 12.7077H12.9166C12.7509 12.7077 12.5919 12.7735 12.4747 12.8907C12.3575 13.0079 12.2916 13.1669 12.2916 13.3327C12.2916 13.4984 12.3575 13.6574 12.4747 13.7746C12.5919 13.8918 12.7509 13.9577 12.9166 13.9577H14.1666C14.3324 13.9577 14.4914 13.8918 14.6086 13.7746C14.7258 13.6574 14.7916 13.4984 14.7916 13.3327Z" fill="#D89CB6" />
            </svg>
                ;
        case 'Pending':
            return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M7.70833 2.29102C7.70833 2.12526 7.77418 1.96628 7.89139 1.84907C8.0086 1.73186 8.16757 1.66602 8.33333 1.66602H11.6667C11.8324 1.66602 11.9914 1.73186 12.1086 1.84907C12.2258 1.96628 12.2917 2.12526 12.2917 2.29102C12.2917 2.45678 12.2258 2.61575 12.1086 2.73296C11.9914 2.85017 11.8324 2.91602 11.6667 2.91602H8.33333C8.16757 2.91602 8.0086 2.85017 7.89139 2.73296C7.77418 2.61575 7.70833 2.45678 7.70833 2.29102ZM17.5 11.4577C17.5 12.4426 17.306 13.4179 16.9291 14.3278C16.5522 15.2377 15.9997 16.0645 15.3033 16.761C14.6069 17.4574 13.7801 18.0099 12.8701 18.3868C11.9602 18.7637 10.9849 18.9577 10 18.9577C9.01509 18.9577 8.03982 18.7637 7.12987 18.3868C6.21993 18.0099 5.39314 17.4574 4.6967 16.761C4.00026 16.0645 3.44781 15.2377 3.0709 14.3278C2.69399 13.4179 2.5 12.4426 2.5 11.4577C2.5 9.46856 3.29018 7.5609 4.6967 6.15438C6.10322 4.74786 8.01088 3.95768 10 3.95768C11.9891 3.95768 13.8968 4.74786 15.3033 6.15438C16.7098 7.5609 17.5 9.46856 17.5 11.4577ZM10.855 9.18685C10.6417 9.03899 10.4238 8.89781 10.2017 8.76351C9.3075 8.22018 8.86083 7.94851 8.46 8.24935C8.06 8.54935 8.02333 9.17935 7.95 10.4393C7.93 10.7952 7.91667 11.1443 7.91667 11.4577C7.91667 11.771 7.93 12.1202 7.95 12.476C8.02333 13.736 8.06 14.3652 8.46 14.666C8.86083 14.9668 9.30833 14.6952 10.2017 14.1518C10.4333 14.011 10.6575 13.8677 10.855 13.7285C11.08 13.5702 11.3258 13.3802 11.5733 13.1785C12.4692 12.4477 12.9167 12.0827 12.9167 11.4577C12.9167 10.8327 12.4692 10.4677 11.5733 9.73685C11.3258 9.53518 11.0808 9.34518 10.855 9.18685Z" fill="#EEAE0B" />
            </svg>
                ;
        default:
            return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M6.87499 5.01185V4.16602C6.87499 3.33721 7.20423 2.54236 7.79028 1.95631C8.37633 1.37026 9.17119 1.04102 9.99999 1.04102C10.8288 1.04102 11.6236 1.37026 12.2097 1.95631C12.7957 2.54236 13.125 3.33721 13.125 4.16602V5.01185C14.1975 5.04435 14.8542 5.15935 15.355 5.57518C16.0492 6.15185 16.2325 7.12685 16.5983 9.07768L17.2233 12.411C17.7375 15.1543 17.9942 16.526 17.245 17.4293C16.495 18.3327 15.0992 18.3327 12.3083 18.3327H7.69166C4.89999 18.3327 3.50499 18.3327 2.75499 17.4293C2.00499 16.526 2.26332 15.1543 2.77666 12.411L3.40166 9.07768C3.76832 7.12768 3.95082 6.15185 4.64499 5.57518C5.14582 5.15935 5.80249 5.04435 6.87499 5.01185ZM8.12499 4.16602C8.12499 3.66873 8.32253 3.19182 8.67416 2.84019C9.02579 2.48856 9.50271 2.29102 9.99999 2.29102C10.4973 2.29102 10.9742 2.48856 11.3258 2.84019C11.6774 3.19182 11.875 3.66873 11.875 4.16602V4.99935H8.12499V4.16602ZM12.8908 9.09435C12.955 9.14563 13.0084 9.20907 13.0481 9.28103C13.0877 9.35299 13.1128 9.43206 13.1218 9.51372C13.1309 9.59537 13.1238 9.67801 13.1009 9.75691C13.0779 9.8358 13.0397 9.90941 12.9883 9.97351L9.65499 14.1402C9.60003 14.2088 9.53122 14.265 9.45305 14.3052C9.37488 14.3454 9.28912 14.3687 9.20135 14.3734C9.11358 14.3782 9.02579 14.3645 8.94371 14.333C8.86163 14.3016 8.7871 14.2532 8.72499 14.191L7.05832 12.5243C6.94792 12.4059 6.88782 12.2492 6.89068 12.0872C6.89353 11.9253 6.95913 11.7708 7.07364 11.6563C7.18815 11.5418 7.34264 11.4762 7.50455 11.4734C7.66647 11.4705 7.82318 11.5306 7.94166 11.641L9.11499 12.8135L12.0117 9.19185C12.0629 9.12767 12.1264 9.07423 12.1983 9.03458C12.2703 8.99494 12.3494 8.96988 12.431 8.96082C12.5127 8.95176 12.5953 8.9589 12.6742 8.98181C12.7531 9.00472 12.8267 9.04296 12.8908 9.09435Z" fill="#059669" />
            </svg>
                ;
    }
};
const ResponsiveTable: React.FC<TableProps> = ({ data }) => {
    // Define colors for different states


    const { t, i18n } = useTranslation();
    function formatArabicDateTime(dateString: string) {
        // Example input: "2025-09-28 01:27pm" or "2025-09-28 08:49am"

        // Separate date and time parts
        const [datePart, timePartRaw] = dateString.split(" ");
        if (!datePart || !timePartRaw) return { formattedDate: "", formattedTime: "" };

        // Extract date
        const [year, month, day] = datePart.split("-").map(Number);

        // Extract time and meridiem (am/pm)
        const timePart = timePartRaw.toLowerCase();
        const isPM = timePart.includes("pm");
        const [hourStr, minuteStr] = timePart.replace("am", "").replace("pm", "").split(":");

        let hour = Number(hourStr);
        const minute = Number(minuteStr);

        // Convert to 24-hour format
        if (isPM && hour < 12) hour += 12;
        if (!isPM && hour === 12) hour = 0;

        // Create valid Date object
        const parsedDate = new Date(year, month - 1, day, hour, minute);

        // Format localized date
        const formattedDate = parsedDate.toLocaleDateString(
            i18n.language === "en" ? "en-US" : "ar-EG",
            {
                day: "2-digit",
                month: "long",
                year: "numeric",
            }
        );

        // Format localized time
        const formattedTime = parsedDate.toLocaleTimeString(
            i18n.language === "en" ? "en-US" : "ar-EG",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            }
        );

        return { formattedDate, formattedTime };
    }
    return (
        <div className="w-full ">
            <table className="w-full min-w-[640px]" >
                <thead className='bg-main-color !rounded-[8px] !mb-[10px] overflow-hidden'>
                    <tr className="bg-main-color !rounded-[8px] ">
                        <th className="px-4 py-3 text-start font-light text-[10px] !border-none text-white rounded-s-[8px]">{t(`tracking.dataTable.headers.order`)}</th>
                        <th className="px-8 py-3 text-start font-light text-[10px] !border-none text-white">{t(`tracking.dataTable.headers.studentName`)}</th>
                        <th className="ps-4 pe-8 py-3 text-center font-light text-[10px] !border-none text-white">{t(`tracking.dataTable.headers.description`)}</th>
                        {/* <th className="px-4 py-3 text-start font-light text-[10px] !border-none text-white">{t(`tracking.dataTable.headers.receiver`)}</th> */}
                        {/* <th className="px-4 py-3 text-start font-light text-[10px] !border-none text-white">{t(`tracking.dataTable.headers.receiverSubject`)}</th> */}
                        <th className="px-8 py-3 text-start font-light text-[10px] !border-none text-white">{t(`tracking.dataTable.headers.date`)}</th>
                        <th className="px-4 py-3 text-start font-light text-[10px] !border-none text-white rounded-e-[8px]">{t(`tracking.dataTable.headers.time`)}</th>
                    </tr>
                </thead>
                <tbody className=''>
                    {data && data?.length > 0 && data?.map((row: any, index) => {
                        const result = formatArabicDateTime(row?.created_at);

                        return (
                            <tr key={index} className={`bg-white mt-[10px] hover:shadow-[0px_20px_54px_0px_rgba(0,0,0,0.19)] hover:scale-[101%] duration-500 transition-all`}>
                                <td className="px-4 py-3 rounded-s-[8px]">
                                    <div className="flex justify-start">
                                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-[14px] font-medium ${row?.done ? 'bg-[#059669]' : row?.current ? 'bg-[#D89CB6] border-[1px] border-white outline-[1px] outline-[#D89CB6]' : 'bg-[#ADADAD] border-[1px] border-white outline-[1px] outline-[#ADADAD]'}`}>
                                            {index + 1}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-8 py-3">
                                    <div className="flex items-center gap-2">
                                        {getIcon(row?.change_in)}
                                        <span className="text-[#222222] text-[14px] font-medium">{row.status_values?.name}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[#222222] text-[14px] font-medium">{row.status_values?.description}</span>
                                    </div>
                                </td>
                                {/* <td className="ps-4 pe-8 py-3 text-center">
                                <span className={`flex items-center justify-center mx-auto rounded-full text-xs w-[86px] h-[30px] font-medium bg-[#059669]/10 text-[#059669]`}>
                                    {t(`tracking.dataTable.states.${row.state}`)}
                                </span>
                            </td> */}
                                {/* <td className="px-4 py-3 ">
                                <div className="flex items-center gap-2">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.99996 8.33268C11.8409 8.33268 13.3333 6.8403 13.3333 4.99935C13.3333 3.1584 11.8409 1.66602 9.99996 1.66602C8.15901 1.66602 6.66663 3.1584 6.66663 4.99935C6.66663 6.8403 8.15901 8.33268 9.99996 8.33268Z" fill="#BFA36F" />
                                        <path d="M9.99996 17.5007C13.2216 17.5007 15.8333 16.0083 15.8333 14.1673C15.8333 12.3264 13.2216 10.834 9.99996 10.834C6.7783 10.834 4.16663 12.3264 4.16663 14.1673C4.16663 16.0083 6.7783 17.5007 9.99996 17.5007Z" fill="#BFA36F" />
                                    </svg>
                                    <span className="text-[#222222] text-[14px]">{row.userName}</span>
                                </div>
                            </td>
                            <td className="px-4 py-3 ">
                                <div className="flex items-center gap-2">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M14.7142 4.42062C12.1109 1.85979 7.89002 1.85979 5.28668 4.42062C4.66859 5.02449 4.17744 5.74582 3.84211 6.54222C3.50679 7.33861 3.33405 8.19401 3.33405 9.05813C3.33405 9.92224 3.50679 10.7776 3.84211 11.574C4.17744 12.3704 4.66859 13.0918 5.28668 13.6956L10 18.3331L14.7142 13.6956C15.3323 13.0918 15.8234 12.3704 16.1588 11.574C16.4941 10.7776 16.6668 9.92224 16.6668 9.05813C16.6668 8.19401 16.4941 7.33861 16.1588 6.54222C15.8234 5.74582 15.3323 5.02449 14.7142 4.42062ZM10 11.2498C9.44335 11.2498 8.92085 11.0331 8.52668 10.6398C8.13648 10.2487 7.91733 9.71888 7.91733 9.16646C7.91733 8.61403 8.13648 8.08417 8.52668 7.69312C8.92002 7.29979 9.44335 7.08312 10 7.08312C10.5567 7.08312 11.08 7.29979 11.4733 7.69312C11.8636 8.08417 12.0827 8.61403 12.0827 9.16646C12.0827 9.71888 11.8636 10.2487 11.4733 10.6398C11.08 11.0331 10.5567 11.2498 10 11.2498Z" fill="#D89CB6" />
                                    </svg>
                                    <span className="text-[#222222] text-[14px]">{row.bookTitle}</span>
                                </div>
                            </td> */}
                                <td className="px-8 py-3">
                                    <div className="flex items-center  gap-2">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.45832 2.08398C6.45832 1.91822 6.39247 1.75925 6.27526 1.64204C6.15805 1.52483 5.99908 1.45898 5.83332 1.45898C5.66756 1.45898 5.50858 1.52483 5.39137 1.64204C5.27416 1.75925 5.20832 1.91822 5.20832 2.08398V3.40065C4.00832 3.49648 3.22165 3.73148 2.64332 4.31065C2.06415 4.88898 1.82915 5.67649 1.73248 6.87565H18.2675C18.1708 5.67565 17.9358 4.88898 17.3566 4.31065C16.7783 3.73148 15.9908 3.49648 14.7916 3.39982V2.08398C14.7916 1.91822 14.7258 1.75925 14.6086 1.64204C14.4914 1.52483 14.3324 1.45898 14.1666 1.45898C14.0009 1.45898 13.8419 1.52483 13.7247 1.64204C13.6075 1.75925 13.5416 1.91822 13.5416 2.08398V3.34482C12.9875 3.33398 12.3658 3.33398 11.6666 3.33398H8.33332C7.63415 3.33398 7.01248 3.33398 6.45832 3.34482V2.08398Z" fill="#FD856E" />
                                            <path fillRule="evenodd" clipRule="evenodd" d="M1.66666 10C1.66666 9.30083 1.66666 8.67917 1.67749 8.125H18.3225C18.3333 8.67917 18.3333 9.30083 18.3333 10V11.6667C18.3333 14.8092 18.3333 16.3808 17.3567 17.3567C16.38 18.3325 14.8092 18.3333 11.6667 18.3333H8.33332C5.19082 18.3333 3.61916 18.3333 2.64332 17.3567C1.66749 16.38 1.66666 14.8092 1.66666 11.6667V10ZM14.1667 11.6667C14.3877 11.6667 14.5996 11.5789 14.7559 11.4226C14.9122 11.2663 15 11.0543 15 10.8333C15 10.6123 14.9122 10.4004 14.7559 10.2441C14.5996 10.0878 14.3877 10 14.1667 10C13.9456 10 13.7337 10.0878 13.5774 10.2441C13.4211 10.4004 13.3333 10.6123 13.3333 10.8333C13.3333 11.0543 13.4211 11.2663 13.5774 11.4226C13.7337 11.5789 13.9456 11.6667 14.1667 11.6667ZM14.1667 15C14.3877 15 14.5996 14.9122 14.7559 14.7559C14.9122 14.5996 15 14.3877 15 14.1667C15 13.9457 14.9122 13.7337 14.7559 13.5774C14.5996 13.4211 14.3877 13.3333 14.1667 13.3333C13.9456 13.3333 13.7337 13.4211 13.5774 13.5774C13.4211 13.7337 13.3333 13.9457 13.3333 14.1667C13.3333 14.3877 13.4211 14.5996 13.5774 14.7559C13.7337 14.9122 13.9456 15 14.1667 15ZM10.8333 10.8333C10.8333 11.0543 10.7455 11.2663 10.5892 11.4226C10.433 11.5789 10.221 11.6667 9.99999 11.6667C9.77898 11.6667 9.56701 11.5789 9.41073 11.4226C9.25445 11.2663 9.16666 11.0543 9.16666 10.8333C9.16666 10.6123 9.25445 10.4004 9.41073 10.2441C9.56701 10.0878 9.77898 10 9.99999 10C10.221 10 10.433 10.0878 10.5892 10.2441C10.7455 10.4004 10.8333 10.6123 10.8333 10.8333ZM10.8333 14.1667C10.8333 14.3877 10.7455 14.5996 10.5892 14.7559C10.433 14.9122 10.221 15 9.99999 15C9.77898 15 9.56701 14.9122 9.41073 14.7559C9.25445 14.5996 9.16666 14.3877 9.16666 14.1667C9.16666 13.9457 9.25445 13.7337 9.41073 13.5774C9.56701 13.4211 9.77898 13.3333 9.99999 13.3333C10.221 13.3333 10.433 13.4211 10.5892 13.5774C10.7455 13.7337 10.8333 13.9457 10.8333 14.1667ZM5.83332 11.6667C6.05434 11.6667 6.2663 11.5789 6.42258 11.4226C6.57886 11.2663 6.66666 11.0543 6.66666 10.8333C6.66666 10.6123 6.57886 10.4004 6.42258 10.2441C6.2663 10.0878 6.05434 10 5.83332 10C5.61231 10 5.40035 10.0878 5.24407 10.2441C5.08779 10.4004 4.99999 10.6123 4.99999 10.8333C4.99999 11.0543 5.08779 11.2663 5.24407 11.4226C5.40035 11.5789 5.61231 11.6667 5.83332 11.6667ZM5.83332 15C6.05434 15 6.2663 14.9122 6.42258 14.7559C6.57886 14.5996 6.66666 14.3877 6.66666 14.1667C6.66666 13.9457 6.57886 13.7337 6.42258 13.5774C6.2663 13.4211 6.05434 13.3333 5.83332 13.3333C5.61231 13.3333 5.40035 13.4211 5.24407 13.5774C5.08779 13.7337 4.99999 13.9457 4.99999 14.1667C4.99999 14.3877 5.08779 14.5996 5.24407 14.7559C5.40035 14.9122 5.61231 15 5.83332 15Z" fill="#FD856E" />
                                        </svg>
                                        <span className="text-[#222222] text-[14px]">{result.formattedDate}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 rounded-e-[8px]">
                                    <div className="flex items-center gap-2">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM9.2 4.8C9.2 4.48174 9.07357 4.17652 8.84853 3.95147C8.62349 3.72643 8.31826 3.6 8 3.6C7.68174 3.6 7.37651 3.72643 7.15147 3.95147C6.92643 4.17652 6.8 4.48174 6.8 4.8V7.7536C6.8 8.0416 6.904 8.3216 7.0928 8.5392L8.6928 10.3856C8.79597 10.5047 8.92159 10.6024 9.06249 10.673C9.2034 10.7436 9.35683 10.7857 9.51402 10.797C9.67121 10.8083 9.82908 10.7885 9.97863 10.7388C10.1282 10.6891 10.2665 10.6104 10.3856 10.5072C10.5047 10.404 10.6024 10.2784 10.673 10.1375C10.7436 9.9966 10.7857 9.84318 10.797 9.68598C10.8083 9.52879 10.7885 9.37092 10.7388 9.22137C10.6891 9.07182 10.6104 8.93353 10.5072 8.8144L9.2 7.3056V4.8Z" fill="#725DFF" />
                                        </svg>
                                        <span className="text-[#222222] text-[14px]">{result.formattedTime}</span>

                                    </div>
                                </td>
                            </tr>
                        )

                    })}
                </tbody>
            </table>
        </div>
    );
};

const ResponsiveTableMobile: React.FC<TableProps> = ({ data }) => {
    const getStateColor = (state: string): string => {
        switch (state) {
            case 'Received':
                return 'bg-teal-100 text-teal-700';
            case 'Edit':
                return 'bg-yellow-100 text-yellow-700';
            case 'Transfer':
                return 'bg-purple-100 text-purple-700';
            case "Pending":
                return 'bg-orange-100 text-orange-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    const getRowNumberColor = (index: number): string => {
        const colors = [
            'bg-teal-500',
            'bg-teal-500',
            'bg-pink-400',
            'bg-gray-400'
        ];
        return colors[index % colors.length];
    };

    const { t, i18n } = useTranslation();
    function formatArabicDateTime(dateString: string) {
        // Example input: "2025-09-28 01:27pm" or "2025-09-28 08:49am"

        // Separate date and time parts
        const [datePart, timePartRaw] = dateString.split(" ");
        if (!datePart || !timePartRaw) return { formattedDate: "", formattedTime: "" };

        // Extract date
        const [year, month, day] = datePart.split("-").map(Number);

        // Extract time and meridiem (am/pm)
        const timePart = timePartRaw.toLowerCase();
        const isPM = timePart.includes("pm");
        const [hourStr, minuteStr] = timePart.replace("am", "").replace("pm", "").split(":");

        let hour = Number(hourStr);
        const minute = Number(minuteStr);

        // Convert to 24-hour format
        if (isPM && hour < 12) hour += 12;
        if (!isPM && hour === 12) hour = 0;

        // Create valid Date object
        const parsedDate = new Date(year, month - 1, day, hour, minute);

        // Format localized date
        const formattedDate = parsedDate.toLocaleDateString(
            i18n.language === "en" ? "en-US" : "ar-EG",
            {
                day: "2-digit",
                month: "long",
                year: "numeric",
            }
        );

        // Format localized time
        const formattedTime = parsedDate.toLocaleTimeString(
            i18n.language === "en" ? "en-US" : "ar-EG",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            }
        );

        return { formattedDate, formattedTime };
    }
    return (
        <div className="space-y-4">
            {data && data?.length > 0 && data?.map((row: any, index) => {
                const result = formatArabicDateTime(row?.created_at);

                return (
                    <div key={index} className="bg-white rounded-lg shadow-md p-4 border border-pink-100">
                        <div className="flex items-center justify-between mb-3">
                            <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-white text-sm font-medium ${getRowNumberColor(index)}`}>
                                {index + 1}
                            </span>
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStateColor(row.state)}`}>
                                {row.status_values?.name}
                            </span>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-gray-500 text-sm">{t(`tracking.dataTable.headers.order`)}</span>
                                <span className="text-gray-700 font-medium">{index + 1} #</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-gray-500 text-sm">{t(`tracking.dataTable.headers.studentName`)}</span>
                                <span className="text-gray-700 flex flex-row items-center gap-1">{row.status_values?.name} {getIcon(row?.status_values?.name)}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-gray-500 text-sm">{t(`tracking.dataTable.headers.description`)}</span>
                                <span className="text-gray-700 flex flex-row max-w-[230px] text-end items-center gap-1">{row.status_values?.description}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-gray-500 text-sm">{t(`tracking.dataTable.headers.date`)}</span>
                                <span className="text-gray-700">{result.formattedDate} 📅</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-gray-500 text-sm">{t(`tracking.dataTable.headers.time`)}</span>
                                <span className="text-gray-700">{result.formattedTime} 🕐</span>
                            </div>
                        </div>
                    </div>
                );
            }
            )}
        </div>
    );
};

const DataTable: React.FC<TableProps> = ({ data }) => {
    return (
        <div className="w-full mt-[10px]">
            {/* Desktop view */}
            <div className="hidden md:block">
                <ResponsiveTable data={data} />
            </div>

            {/* Mobile view */}
            <div className="block md:hidden">
                <ResponsiveTableMobile data={data} />
            </div>
        </div>
    );
};

export default DataTable;

