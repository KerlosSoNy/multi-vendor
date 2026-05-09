import { useTranslation } from "react-i18next";

export default function NewStore() {
    const { t, i18n } = useTranslation();

    return (
        <div className="h-fit md:h-[400px] 2md:h-[470px] lg:h-[560px] xl:h-[656px] px-6 w-full flex flex-col md:flex-row items-center gap-10 lg:gap-[50px] 2xl:gap-[120px] justify-center relative z-2">
            <div className="w-full h-[84px] absolute bottom-17 left-0 bg-gradient-to-b from-[#F7F8F9] to-[#737373] opacity-20 blur-[24px]" />
            <img src="/images/new/map.png" alt="Map" className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2" />
            <div className={`flex flex-col relative z-2  ${i18n.language === 'ar' ? "max-w-[400px] lg:max-w-[450px] xl:max-w-[575px]" : "max-w-[450px] lg:max-w-[500px] xl:max-w-[620px]"} `}>
                <span className="text-[#FF743C] font-semibold text-[16px]">{t('newStore.sectionTitle')}</span>
                <span className="text-[#222222] font-bold text-[26px] 2md:text-[32px] xl:text-[44px]">{t('newStore.mainTitle')}</span>
                <span className="text-[16px] text-[#222222]/80 mt-2">{t('newStore.description')}</span>
                <div className="flex flex-row items-center gap-2 mt-6">
                    <button type="button" title="Add to favorite" className="flex text-[14px] text-white flex-row items-center gap-1.5 bg-main-color h-[34px] rounded-full px-2.5">
                        <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.46191 4.22998C10.5521 4.22998 11.4264 4.2297 12.1055 4.32568C12.807 4.42569 13.392 4.64068 13.8271 5.14307C14.2621 5.64462 14.3938 6.2602 14.3994 6.97607C14.4042 7.66962 14.2885 8.54675 14.1445 9.64014L13.8525 11.8569C13.7398 12.7112 13.6484 13.4033 13.5068 13.9448C13.3588 14.5079 13.1411 14.9758 12.7324 15.3374C12.3237 15.6989 11.8375 15.8556 11.2656 15.9292C10.7161 15.9996 10.0256 15.9995 9.17383 15.9995H5.22656C4.37473 15.9995 3.6843 15.9996 3.13477 15.9292C2.56359 15.8556 2.07578 15.699 1.66699 15.3374C1.25836 14.9758 1.04055 14.5079 0.892578 13.9448C0.751009 13.4033 0.660619 12.7119 0.547852 11.8569L0.255859 9.64014C0.111865 8.54651 -0.00479982 7.66889 0 6.97607C0.00484068 6.25941 0.138928 5.64442 0.573242 5.14209C1.00842 4.64053 1.59338 4.42568 2.29492 4.32568C2.97403 4.22974 3.84836 4.22998 4.93848 4.22998H9.46191Z" fill="white" />
                            <path d="M4.68708 0H9.71249C9.88049 0 10.0085 8.41933e-08 10.1205 0.0120003C10.5035 0.0546094 10.8674 0.202009 11.1721 0.437996C11.4768 0.673982 11.7105 0.989419 11.8476 1.34963H2.55195C2.68904 0.989419 2.92278 0.673982 3.22749 0.437996C3.53219 0.202009 3.89606 0.0546094 4.27909 0.0120003C4.39109 8.41933e-08 4.51908 0 4.68708 0ZM3.10393 2.00004C2.10237 2.00004 1.2816 2.67205 1.00801 3.56327L0.991211 3.61927C1.2776 3.52327 1.57519 3.45927 1.87758 3.41687C2.65595 3.30567 3.63911 3.30567 4.78067 3.30567H9.74289C10.8844 3.30567 11.8676 3.30567 12.6452 3.41687C12.9476 3.45927 13.2452 3.52247 13.5332 3.61927L13.5164 3.56327C13.242 2.67205 12.4212 2.00004 11.4204 2.00004H3.10393Z" fill="white" />
                        </svg>
                        {t('newStore.followStore')}
                    </button>
                    <button type="button" title="Add to favorite" className="flex text-[14px] text-[#222222] flex-row items-center gap-1.5 bg-[#fff] h-[34px] rounded-full px-3">
                        {t('newStore.visitStore')}
                        <svg className={`${i18n.language === 'en' && 'rotate-y-180'}`} width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.69221 8.97716C6.80938 8.85996 6.8752 8.70102 6.8752 8.53529C6.8752 8.36956 6.80938 8.21062 6.69221 8.09341L3.59846 4.99966L6.69221 1.90591C6.80606 1.78804 6.86906 1.63016 6.86763 1.46629C6.86621 1.30241 6.80048 1.14566 6.6846 1.02978C6.56872 0.913897 6.41196 0.848166 6.24809 0.846743C6.08421 0.845319 5.92634 0.908316 5.80846 1.02216L2.27284 4.55779C2.15567 4.67499 2.08984 4.83394 2.08984 4.99966C2.08984 5.16539 2.15567 5.32433 2.27284 5.44154L5.80846 8.97716C5.92567 9.09433 6.08461 9.16016 6.25034 9.16016C6.41606 9.16016 6.57501 9.09433 6.69221 8.97716Z" fill="#222222" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="w-[250px] 2md:w-[420px] shrink-0 lg:w-[488px] h-[280px] md:h-[240px] 2md:h-[320px] lg:h-[390px] relative">
                <img src="/images/new/pc.png" alt="Map" className="absolute w-full h-full top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2" />
                <span className={`absolute top-1/2 font-poppins -translate-y-1/2 left-1/2 -translate-x-1/2 text-[44px]  font-bold  uppercase ${i18n.language === 'en' ? 'ms-8' : 'me-8'}`}>
                    <img src="/images/new/logos/Zara_Logo3.png" alt="Zara" className="w-[150px]" />
                </span>
            </div>
        </div>
    )
}