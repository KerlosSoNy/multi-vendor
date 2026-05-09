import { useTranslation } from "react-i18next";
import AddNewAddressPopUp from "../../components/address/addressDialog";
import CartCard from "../../components/cart/cartCard";
import CouponInput from "../../components/cart/couponCart";
import CustomSelectMenuSignUp from "../../components/common/customeSelectMenuSignUp/customeSelectMenuSignUp";
import MainLayout from "../../layouts/mainLayout";
import { useCart } from "../../utils/hooks/useCart";
import { setAddressDialog } from "../../utils/redux/slices/addressDialog";
import type { RootState } from "../../utils/redux/store";
import { useSelector } from "react-redux";
import { useState } from "react";
import CartPopup from './../../components/cart/cartPopup';
import FastRegister from "../../components/cart/FastRegister";
import LoaderPopup from "../../components/cart/loaderPopup";
import StripePaymentModal from "../../utils/hooks/stripe/StripePaymentModal";

export default function Cart() {
    const { t } = useTranslation();
    const { Cart, total_items, isLoading, Token, fetchAddresses, returnedData, handleSubmit, delieveryPrice, setChoosenAddress, choosenAddress, setPaymentMethod, payment_method, dispatch,
        handleIsApplied,
        setStatus,
        status,
        setCode,
        code,
        openFastRegister,
        setOpenFastRegister,
        errors,
        clientSecret,
        setShowPayment,
        showPayment,
        handleOnStripeSuccess,
        handleOnStripeCancel
    } = useCart();
    const subTotal = useSelector((state: RootState) => state?.cart?.subtotal);
    const dicount = useSelector((state: RootState) => state?.cart?.discount);
    const total = useSelector((state: RootState) => state?.cart?.total);
    const [isOpen, setIsOpen] = useState(false);
    console.log(openFastRegister)

    return (
        <MainLayout>
            {/* <div className='flex flex-col px-[24px] py-[28px]'>
                <div className='flex flex-col items-center justify-center w-full h-[182px] relative bg-gradient-to-br from-second-color to-third-color'>
                    <img src="/images/backgrounds/cartBg.png" alt="Background" className="absolute top-0 left-0 w-full h-full" />
                    <div className='flex flex-col items-center justify-end h-[128px] relative z-2'>
                        <span className='px-[27.5px] h-[70px] flex items-center justify-center relative text-[30px] 2xl:text-[45px] font-bold text-white rounded-full bg-main-color'>
                            <span className='z-3'>{t('cart.pageTitle')}</span>
                            <div className='w-full h-full bg-main-color absolute rounded-full z-2' />
                            <div className='w-full h-full bg-white absolute z-1 rounded-full -rotate-3' />
                        </span>
                    </div>
                </div>
            </div> */}

            {Cart?.cart?.length > 0 ?
                <div className="flex flex-row gap-[23px] mt-[11px] px-[13px] md:px-[24px] mb-10">
                    {/* Right Side */}
                    <div className="flex flex-col h-fit w-full rounded-[20px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.08)] overflow-hidden ">
                        <div className="flex flex-col bg-[#E2F1F7] rounded-[14px] w-full mb-4">
                            <div className="flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between px-[20px] xl:px-[30px] pt-[20px] xl:pt-[30px] pb-[18px] w-full ">
                                <div className="flex flex-col mt-[10px] lg:mt-0 w-full">
                                    <div className='flex flex-row items-center justify-between w-full '>
                                        <span className="text-[20px] xl:text-[24px] font-bold text-main-color">{t('cart.requiredProducts')}</span>
                                        <button title='Open Popup' type='button' onClick={() => setIsOpen(!isOpen)} className="text-[14px]  font-bold text-white bg-main-color px-5 py-2 rounded-md flex md:hidden flex-row items-center gap-2">
                                            <span>{Token ? t('orders.complete_order') : t('orders.order_details')}</span>
                                            {/* <svg className={`${i18n.language === "en" ? "rotate-y-180" : ""}`} width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M19 6H1M1 6L5.92308 1M1 6L5.92308 11" stroke="#FF743C" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg> */}
                                        </button>
                                    </div>
                                    <div className="flex flex-row items-center gap-[6px]">
                                        <span className=" text-main-color rounded-full flex items-center ">
                                            {total_items} {t('cart.products')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-row items-center justify-between px-[16px] lg:px-[22px] py-[16px] lg:py-[28px] bg-main-color rounded-[14px]">
                                <div className="flex flex-row items-center">
                                    <svg className="shrink-0 w-4 h-4" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="11" cy="11" r="11" fill="white" />
                                        <path d="M10.7505 13.5C11.0125 13.5012 11.2654 13.4044 11.4597 13.2286C11.654 13.0529 11.7755 12.8108 11.8005 12.55L12.3905 6.65C12.4115 6.44121 12.3884 6.23033 12.3228 6.03101C12.2572 5.83168 12.1505 5.64834 12.0096 5.49284C11.8687 5.33733 11.6967 5.21312 11.5048 5.12822C11.3129 5.04333 11.1053 4.99965 10.8955 5H10.6055C10.3959 5 10.1885 5.04394 9.99694 5.12898C9.80533 5.21403 9.63367 5.3383 9.49305 5.49376C9.35242 5.64923 9.24594 5.83245 9.18048 6.0316C9.11501 6.23076 9.09202 6.44142 9.11299 6.65L9.70299 12.55C9.7279 12.8104 9.84909 13.0521 10.0428 13.2278C10.2366 13.4035 10.4889 13.5006 10.7505 13.5Z" fill="url(#paint0_linear_1922_3971)" />
                                        <path d="M10.75 17.5C11.7165 17.5 12.5 16.7165 12.5 15.75C12.5 14.7835 11.7165 14 10.75 14C9.7835 14 9 14.7835 9 15.75C9 16.7165 9.7835 17.5 10.75 17.5Z" fill="url(#paint1_linear_1922_3971)" />
                                        <defs>
                                            <linearGradient id="paint0_linear_1922_3971" x1="8.90949" y1="6.294" x2="12.5255" y2="11.5575" gradientUnits="userSpaceOnUse">
                                                <stop stopColor="white" />
                                                <stop offset="1" stopColor="#027FBF" />
                                            </linearGradient>
                                            <linearGradient id="paint1_linear_1922_3971" x1="9.6395" y1="14.6395" x2="11.788" y2="16.788" gradientUnits="userSpaceOnUse">
                                                <stop stopColor="white" />
                                                <stop offset="1" stopColor="#027FBF" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <div className="flex flex-col items-start justify-center">
                                        <span className="text-[14px] lg:text-[16px] text-white ms-1.5 lg:ms-2 max-w-[680px]">{t('fast_register_title')}</span>
                                        <span className="text-[14px] lg:text-[14px] text-white ms-1.5 lg:ms-2 max-w-[680px]">{t('fast_register_desc')}</span>
                                    </div>
                                </div>
                                <button onClick={() => setOpenFastRegister(true)} className="w-fit px-5 h-[34px] bg-white text-main-color text-[14px] font-medium rounded-md">
                                    {t('register_now')}
                                </button>
                            </div>
                        </div>

                        <div className="grid xl:grid-cols-2 3xl::grid-cols-3 border-t-[2px] md:max-h-screen md:overflow-y-auto lg:max-h-none md:px-1 lg:px-1 lg:overflow-y-visible mx-4 border-main-color 4xl:grid-cols-4 py-[10px] gap-x-[12px] gap-y-[16px]">
                            {Cart.cart.map((item, index) => (
                                <CartCard key={index} item={item} />
                            ))}
                        </div>
                    </div>
                    {/* Left Side */}
                    <div className="hidden md:flex flex-col w-[320px] 2xl:w-[400px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.10)] shrink-0 rounded-[20px]">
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
                                <div className="flex flex-row items-start w-full gap-1.5">
                                    <div className="w-full">
                                        <CustomSelectMenuSignUp isDisabled={Token ? false : true} defaultData={choosenAddress} isCart options={Array.isArray(returnedData?.addresses) ? returnedData?.addresses?.map((item: any) => ({ id: item?.id, name: item?.name })) : []} onChange={(e: any) => setChoosenAddress(e.id)} />
                                    </div>
                                    <button type="button" title="Add Address" onClick={() => dispatch(setAddressDialog(true))}
                                        disabled={Token ? false : true}
                                        className={` z-[5]  text-white shrink-0 flex items-center justify-center w-[52px]  h-[52px] font-medium rounded-[11px] ${Token ? "cursor-pointer bg-[#1FC16B]" : "!cursor-not-allowed bg-[#1FC16B]/50"}`}>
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

                        <div className="flex flex-col px-2.5 2xl:px-[18px] pt-2 pb-[16px] w-full">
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
                                        <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{delieveryPrice?.final_price ? delieveryPrice?.final_price : ""}{delieveryPrice?.currency_symbol} {
                                            delieveryPrice?.base_price &&
                                            <span className="line-through ms-1">{delieveryPrice?.base_price ? delieveryPrice?.base_price : ""}{delieveryPrice?.currency_symbol}</span>
                                        }</span>
                                        : <span className="text-[13px] font-bold text-[#2C3E50]" dir="ltr">{t('cart.free')}</span>
                                    }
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
                </div> :
                <div className='flex items-center flex-col justify-center min-h-[50vh]'>
                    <div className='w-[180px] h-[180px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                        <div className='w-[150px] h-[150px] flex items-center justify-center rounded-full border-2 border-dashed border-main-color'>
                            <div className='w-[120px] h-[120px] flex items-center justify-center bg-main-color rounded-full shadow-[0px_10px_30px_0px_rgba(0,168,142,0.20)]'>
                                <svg width="80" height="72" viewBox="0 0 80 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M42.418 70.6461C41.092 71.118 38.908 71.118 37.582 70.6461C26.272 66.7528 1 50.5112 1 22.9831C1 10.8315 10.711 1 22.684 1C29.782 1 36.061 4.46068 40 9.80899C43.939 4.46068 50.257 1 57.316 1C69.289 1 79 10.8315 79 22.9831C79 50.5112 53.728 66.7528 42.418 70.6461Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <span className='font-bold text-[26px] text-dark-text mt-2 [text-shadow:_0px_2px_4px_rgb(0_0_0_/_0.05)]'>{t(`cart.title`)}</span>
                    <span className='text-[16px] text-[#777777] max-w-[307px] text-center mt-1'>{t(`cart.description`)}</span>
                    {/* <button className='flex flex-row items-center justify-center gap-1  px-[15px] h-[44px] rounded-[16px] bg-gradient-to-br from-second-color to-[#F7931E] mt-5'>
                        <span className='text-[32px] font-bold text-white'>+</span>
                        <span className='text-[20px] font-bold text-white'>{t(`cart.addProductsButton`)}</span>
                    </button> */}
                </div>
            }


            <CartPopup choosenAddress={choosenAddress} setChoosenAddress={setChoosenAddress} payment_method={payment_method} setPaymentMethod={setPaymentMethod} delieveryPrice={delieveryPrice} isOpen={isOpen} setIsOpen={setIsOpen} code={code} setCode={setCode} setStatus={setStatus} status={status} errors={errors} handleIsApplied={handleIsApplied} handleSubmit={handleSubmit} returnedData={returnedData} />
            <AddNewAddressPopUp fetchData={() => {
                if (Token && Token !== "null") {
                    fetchAddresses();
                }
            }} />
            <FastRegister isOpen={openFastRegister} handleClose={() => { setOpenFastRegister(false) }} />
            <LoaderPopup isOpen={isLoading} />


            {/* ✅ Stripe Payment Modal */}
            {showPayment && clientSecret && (
                <StripePaymentModal
                    clientSecret={clientSecret}
                    onClose={() => setShowPayment(false)}
                    onSuccess={handleOnStripeSuccess}
                    onError={(msg) => {
                        handleOnStripeCancel(msg);
                    }}
                />
            )}
        </MainLayout>
    )
}