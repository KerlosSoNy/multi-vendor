import { setAddress, setAddressDialog } from "../../utils/redux/slices/addressDialog"
import { useDispatch } from "react-redux"
import { type AppDispatch } from "../../utils/redux/store"
import { useTranslation } from "react-i18next"

export default function AddressCard({ address, handleConfirmDelete }: { address: any, handleConfirmDelete: (id: number) => void }) {
    const dispatch = useDispatch<AppDispatch>()
    const { t } = useTranslation()
    return (
        <div className="w-full h-[188px] rounded-[22px] bg-gradient-to-br from-[#42A5F5] to-[#42A5F5] px-[22px] py-[22px] relative overflow-hidden flex flex-col border-s-[8px] border-second-color">
            <div className="w-[1602px] h-[853px] bg-[#fff]/30  absolute circleSettingProfile -top-58 -end-[800px] z-2 rotate-[20deg]" />
            <div className="w-[892px] h-[1253px] bg-[#fff]/10 absolute circleSettingProfile2 -top-102 -end-[430px] z-1 -rotate-[85deg]" />


            <div className="relative z-[3] flex flex-row items-center justify-between">
                <div className="flex flex-row items-center gap-[4.2px]">
                    <span className="font-bold text-[17px] text-white">{address?.name}</span>
                    <span className="font-bold text-[11px] text-white px-[5px] py-[3.5px] rounded-[6px] bg-gradient-to-br from-second-color to-[#F7931E]">{address?.type_translated}</span>
                </div>
                <div className="flex flex-row items-center gap-1.5 px-[5px] py-[3px] rounded-full bg-white">
                    <button title="edit" type="button" onClick={() => {
                        dispatch(setAddress(address))
                        dispatch(setAddressDialog(true))
                    }} className="flex items-center justify-center bg-gradient-to-bl from-[#64B5F6] to-second-color rounded-full w-[24px] h-[24px]">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M9.89446 6.26172L10.9162 5.23999C11.2262 4.92995 11.3815 4.77464 11.4646 4.60739C11.5424 4.45036 11.5829 4.27747 11.5829 4.10221C11.5829 3.92696 11.5424 3.75407 11.4646 3.59704C11.3815 3.42979 11.2262 3.27448 10.9162 2.96444C10.6061 2.65439 10.4508 2.49909 10.2836 2.41603C10.1265 2.33821 9.95366 2.29773 9.77841 2.29773C9.60315 2.29773 9.43027 2.33821 9.27323 2.41603C9.10598 2.49909 8.95067 2.65439 8.64063 2.96444L7.60582 3.99925C8.1563 4.94167 8.94577 5.72211 9.89446 6.26172ZM6.77866 4.82641L2.87039 8.73468C2.62804 8.97702 2.50744 9.09763 2.42779 9.24668C2.34815 9.39459 2.31458 9.56241 2.24802 9.89805L1.89759 11.6485C1.86004 11.8374 1.8407 11.9318 1.89474 11.9859C1.94879 12.0399 2.04266 12.0206 2.2321 11.983L3.98257 11.6326C4.31821 11.566 4.48603 11.5325 4.63451 11.4528C4.78299 11.3732 4.9036 11.2526 5.14538 11.0108L9.06502 7.09116C8.14458 6.51493 7.36349 5.74161 6.77809 4.82698" fill="white" />
                        </svg>
                    </button>
                    <button title="edit" type="button" onClick={() => {
                        handleConfirmDelete(address?.id)
                    }} className=" bg-gradient-to-bl from-second-color to-[#F7931E] rounded-full flex items-center justify-center w-[24px] h-[24px] ">
                        <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M7.25691 0.257813C7.49571 0.257874 7.72843 0.333068 7.92212 0.472743C8.1158 0.612418 8.26063 0.809493 8.33609 1.03605L8.645 1.96448H10.511C10.6618 1.96448 10.8065 2.02442 10.9132 2.1311C11.0199 2.23779 11.0798 2.38249 11.0798 2.53337C11.0798 2.68425 11.0199 2.82895 10.9132 2.93563C10.8065 3.04232 10.6618 3.10226 10.511 3.10226L10.5092 3.14265L10.016 10.0507C9.98524 10.4811 9.79255 10.8839 9.47673 11.178C9.16092 11.472 8.74543 11.6355 8.31391 11.6356H3.60578C3.17425 11.6355 2.75877 11.472 2.44295 11.178C2.12714 10.8839 1.93445 10.4811 1.90367 10.0507L1.41044 3.14208L1.40873 3.10226C1.25785 3.10226 1.11315 3.04232 1.00647 2.93563C0.89978 2.82895 0.839844 2.68425 0.839844 2.53337C0.839844 2.38249 0.89978 2.23779 1.00647 2.1311C1.11315 2.02442 1.25785 1.96448 1.40873 1.96448H3.27469L3.58359 1.03605C3.65909 0.8094 3.804 0.61226 3.9978 0.472577C4.1916 0.332893 4.42445 0.257755 4.66335 0.257813H7.25691ZM4.25318 4.80892C4.11384 4.80894 3.97935 4.8601 3.87522 4.95269C3.7711 5.04528 3.70457 5.17287 3.68827 5.31125L3.68429 5.37781V8.79115C3.68445 8.93614 3.73997 9.07561 3.83951 9.18104C3.93905 9.28648 4.07509 9.34993 4.21984 9.35843C4.36459 9.36692 4.50712 9.31983 4.61831 9.22676C4.7295 9.1337 4.80096 9.00169 4.81808 8.85771L4.82207 8.79115V5.37781C4.82207 5.22693 4.76213 5.08223 4.65544 4.97555C4.54875 4.86886 4.40406 4.80892 4.25318 4.80892ZM7.66651 4.80892C7.51563 4.80892 7.37093 4.86886 7.26425 4.97555C7.15756 5.08223 7.09762 5.22693 7.09762 5.37781V8.79115C7.09762 8.94202 7.15756 9.08672 7.26425 9.19341C7.37093 9.3001 7.51563 9.36003 7.66651 9.36003C7.81739 9.36003 7.96209 9.3001 8.06878 9.19341C8.17546 9.08672 8.2354 8.94202 8.2354 8.79115V5.37781C8.2354 5.22693 8.17546 5.08223 8.06878 4.97555C7.96209 4.86886 7.81739 4.80892 7.66651 4.80892ZM7.25691 1.39559H4.66278L4.47334 1.96448H7.44635L7.25691 1.39559Z" fill="white" />
                        </svg>
                    </button>
                </div>
            </div>
            <span className="text-[14px] font-[400] text-white max-w-[300px] mt-[18px] relative z-[3] border-s-[1px] border-[#E9ECEF] ps-[5px]">{address?.street}</span>
            <span className="text-main-color font-bold text-[13px] bg-white rounded-full h-[34px] px-[10px] max-w-fit flex items-center justify-center mt-[18px]"> {address?.orders_count} {t(`address.orders_count`)}</span>
        </div>
    )
}
