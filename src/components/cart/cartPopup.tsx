import { motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import CustomSelectMenuSignUp from "../common/customeSelectMenuSignUp/customeSelectMenuSignUp";
import CouponInput from "./couponCart";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../utils/redux/store";
import { setAddressDialog } from "../../utils/redux/slices/addressDialog";

export default function CartPopup({ isOpen, setIsOpen, choosenAddress, setPaymentMethod, returnedData, setChoosenAddress, payment_method, code, setCode, handleIsApplied, delieveryPrice, errors, setStatus, status, handleSubmit }: { handleIsApplied: any, payment_method: any, isOpen: boolean, setCode: any, setIsOpen: (isOpen: boolean) => void, choosenAddress: any, returnedData: any, setChoosenAddress: any, setPaymentMethod: any, delieveryPrice: any, errors: any, code: string, setStatus: any, status: "none" | "valid" | "invalid", handleSubmit: any }) {
    const popupRef = useRef<HTMLDivElement>(null);
    const dispatch = useDispatch<AppDispatch>();
    const subTotal = useSelector((state: RootState) => state?.cart?.subtotal);
    const dicount = useSelector((state: RootState) => state?.cart?.discount);
    const total = useSelector((state: RootState) => state?.cart?.total);
    const Token = useSelector((state: RootState) => state.tokenSlice.token);
    const Cart = useSelector((state: RootState) => state.cart);

    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        },
        []
    );
    const { t } = useTranslation();
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen])
    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, handleClickOutside]);

    if (!isOpen) {
        return null;
    }
    return (
        <div className="fixed inset-0 flex items-center  max-w-screen  my-container justify-center bg-black/70 backdrop-blur-sm z-[1000000000000000000]">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                onClick={(e) => e.stopPropagation()}
                className={`relative z-[4]  lg:backdrop-blur-[50px] overflow-y-auto  h-screen w-[90%] lg:w-screen my-container overflow-hidden 
                     flex flex-col justify-center items-center`}
            >
                <div ref={popupRef} className="w-full bg-white  max-h-[90vh] overflow-y-auto flex flex-col   rounded-[24px]  relative overflow-hidden z-[3]">
                    <div className="flex flex-col w-full shadow-[0px_10px_30px_0px_rgba(0,0,0,0.10)] shrink-0 rounded-[20px]">
                        <div className="flex flex-row items-center justify-center relative overflow-hidden z-[1] bg-main-color rounded-t-[20px] h-[63px]">
                            <div className="w-[1602px] h-[853px] bg-[#fff]/14  absolute circleSettingProfile -top-60 -end-[900px] z-2 rotate-[30deg]" />
                            <div className="w-[892px] h-[1253px] bg-[#fff]/10 absolute circleSettingProfile2 -top-102 -end-[550px] z-1 -rotate-[75deg]" />
                            <div className="w-[20px] h-[20px] rounded-full bg-white absolute top-1/2 -translate-y-1/2 mt-1 -start-[10px]" />
                            <div className="w-[20px] h-[20px] rounded-full bg-white absolute top-1/2 -translate-y-1/2 mt-1 -end-[10px]" />
                            <span className="text-white font-bold text-[18px]">{t('cart.orderDetails')}</span>
                        </div>

                        <div className="flex flex-col px-2.5 2xl:px-[18px] pt-[16px] w-full">
                            <div className="flex items-center justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                                <span className="text-[13px] 2xl:text-[16px] font-bold text-[#FFFFFF]">{t('cart.deliveryAddressPrompt')}</span>
                            </div>
                            <div className="flex flex-col w-full mt-[17px]">
                                <span className="text-[15px] font-bold text-[#09090B] ">{t('cart.deliveryAddress')}</span>
                                <div className="flex flex-row items-center w-full gap-1.5">
                                    <div className="w-full">
                                        <CustomSelectMenuSignUp isDisabled={Token ? false : true} defaultData={choosenAddress} isCart options={returnedData?.addresses?.map((item: any) => ({ id: item?.id, name: item?.name })) || []} onChange={(e: any) => setChoosenAddress(e.id)} />
                                    </div>
                                    <button type="button" title="Add Address" onClick={() => dispatch(setAddressDialog(true))}
                                        disabled={Token ? false : true}
                                        className={` z-[5]  text-white shrink-0 flex items-center justify-center w-[52px]  h-[52px] font-medium -mt-3 rounded-[11px] ${Token ? "cursor-pointer bg-[#1FC16B]" : "!cursor-not-allowed bg-[#1FC16B]/50"}`}>
                                        <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4.50298 10.8423V6.59231H0.202979V4.31731H4.50298V-0.00769076H6.75298V4.31731H11.053V6.59231H6.75298V10.8423H4.50298Z" fill="white" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col px-2.5 2xl:px-[18px] pt-[16px] w-full">
                            <div className="flex items-center justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                                <span className="text-[13px] 2xl:text-[16px] font-bold text-[#FFFFFF]">{t('cart.paymentMethodPrompt')}</span>
                            </div>
                            <div className="flex flex-col w-full mt-[17px]">
                                <span className="text-[15px] font-bold text-[#09090B] ">{t('cart.paymentMethod')}</span>
                                <div className="w-full">
                                    <CustomSelectMenuSignUp isDisabled={Token ? false : true} defaultData={payment_method} isCart options={returnedData?.payment_methods?.map((item: any) => ({ id: item?.id, name: item?.title, icon: item?.logo })) || []} onChange={(e: any) => setPaymentMethod(e.id)} />
                                </div>
                            </div>
                        </div>

                        {Token && <div className="flex flex-col px-2.5 2xl:px-[18px] py-[16px] w-full">
                            <div className="flex items-center justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                                <span className="text-[13px] 2xl:text-[16px] font-bold text-[#FFFFFF]">{t('cart.coupon_discount')}</span>
                            </div>
                            <CouponInput errors={errors} setCode={setCode} code={code} setStatus={setStatus} status={status} onApply={(code) => handleIsApplied(code)} />
                        </div>}

                        <div className={`flex flex-col px-2.5 2xl:px-[18px] pb-[16px] w-full ${Token ? "pt-4" : " pt-4"}`}>
                            <div className="flex items-center justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                                <span className="text-[13px] 2xl:text-[16px] font-bold text-[#FFFFFF]">{t('cart.accountSummary')}</span>
                            </div>
                            <div className="flex flex-col w-full mt-[18px]">
                                {
                                    Cart?.cart?.map((item, index) => (
                                        <div key={index} className="flex flex-row items-center justify-between w-full py-[11px] border-b-[1px] border-[#E9ECEF]">
                                            <span className="text-[13px] text-[#6C757D]" >{item.name} X{item.quantity}</span>
                                            <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{(item.price * item.quantity).toFixed(2)}{item.currency}</span>
                                        </div>
                                    ))
                                }
                                <div className="flex flex-row items-center justify-between w-full py-[11px] border-b-[1px] border-[#E9ECEF]">
                                    <span className="text-[13px] text-[#6C757D]">{t('cart.subtotalBeforeDiscount')}</span>
                                    <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{subTotal.toFixed(2)}{Cart?.cart[0].currency}</span>
                                </div>
                                <div className="flex flex-row items-center justify-between w-full py-[11px] border-b-[1px] border-[#E9ECEF]">
                                    <span className="text-[13px] text-[#6C757D]">{t('cart.productDiscounts')}</span>
                                    <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{0}{Cart?.cart[0]?.currency}</span>
                                </div>
                                <div className={`flex flex-row items-center justify-between w-full py-[11px] ${dicount ? 'border-t-[1px] border-[#E9ECEF]' : ''} `}>
                                    <span className="text-[13px] text-[#6C757D]">{t('cart.totalAfterProductDiscounts')}</span>
                                    <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{total.toFixed(2)}{Cart?.cart[0]?.currency}</span>
                                </div>
                                {dicount ? <div className={`flex flex-row items-center justify-between w-full py-[11px]  ${delieveryPrice?.final_price ? 'border-t-[1px] border-[#E9ECEF]' : ''}`}>
                                    <span className="text-[13px] text-[#6C757D]">{t('cart.couponDiscount')}</span>
                                    <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{dicount.toFixed(2)}{Cart?.cart[0]?.currency}</span>
                                </div> : null}
                                {(delieveryPrice?.final_price || delieveryPrice?.base_price) ? <div className="flex flex-row items-center justify-between w-full py-[11px] border-b-[1px] border-[#E9ECEF]">
                                    <span className="text-[13px] text-[#6C757D]">{t('cart.shippingFees')}</span>
                                    {delieveryPrice?.final_price ?
                                        <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{delieveryPrice?.final_price ? delieveryPrice?.final_price : ""}{delieveryPrice?.currency_symbol}
                                            {delieveryPrice?.base_price &&
                                                <span className="line-through ms-1">{delieveryPrice?.base_price ? delieveryPrice?.base_price : ""}{delieveryPrice?.currency_symbol}</span>
                                            }
                                        </span>
                                        : <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{t('cart.free')}</span>
                                    }
                                    {/* t('cart.free') */}
                                </div> : null}
                            </div>
                        </div>

                        <div className="bg-gradient-to-br flex flex-col items-center justify-center from-[#17A2B8] to-[#20C997] rounded-b-[20px] px-2.5 2xl:px-[18px] py-[22px]">
                            <span className="font-bold text-[13px] 2xl:text-[16px] text-white">{t('cart.finalTotalAmount')}</span>
                            <span className="font-extrabold text-[32px] text-white mt-2" dir="ltr">{delieveryPrice?.final_price ? (total + delieveryPrice?.final_price).toFixed(2) : total.toFixed(2)}{Cart?.cart[0]?.currency}</span>
                            {subTotal - total > 0 &&
                                <span className="font-[400] text-[12px] text-white rounded-full px-[20px] py-[10px] bg-white/20 mt-2.5">
                                    {t('cart.totalSavings', { amount: (subTotal - total).toFixed(2) })}
                                </span>
                            }
                            {Token && <button type="submit" onClick={handleSubmit} className="mt-4 px-[20px] py-[10px] bg-main-color text-[16px] text-[#fff] w-full border-[2px] border-[#fff] font-bold rounded-[15px]  transition-colors duration-300">
                                {t('cart.confirmOrder')}
                            </button>}
                        </div>
                    </div>
                </div>

            </motion.div>
        </div>
    )
}
