import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import { type AppDispatch, type RootState } from "../redux/store";
import { applyDiscount, clearCart } from "../redux/slices/cart";
import { showToast } from "../redux/slices/toast";

import { HttpMethod, useMultiApi } from "./useMultiApi";
import axiosInstance from "../axios/axsionInstance";
import { useNavigate } from "react-router";
import { selectLastEventByChannel } from "../typeScriptReverb/redux/echoSelectors";
import { NotificationType } from "../typeScriptReverb/enum/enumEcho";



export function useCart() {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [openFastRegister, setOpenFastRegister] = useState(false);
  const Cart = useSelector((state: RootState) => state.cart);
  const Token = useSelector((state: RootState) => state.tokenSlice.token);
  const items = useSelector((state: RootState) => state.cart.cartItems);
  const [isLoading, setIsLoading] = useState(false);
  // Local State
  const [choosenAddress, setChoosenAddress] = useState<null | number>(null);
  const [payment_method, setPaymentMethod] = useState<number | null>(null);
  const [delieveryPrice, setDelieveryPrice] = useState<any>();
  const [isOpen, setIsOpen] = useState(false);


  // Stripe
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  // Handle Coupon
  const [status, setStatus] = useState<"none" | "valid" | "invalid">("none");
  const [code, setCode] = useState<string>("");
  const [errors,setErrors]=useState<Record<string,string>>({})
  // API Hook
  const { fetchData, returnedData } = useMultiApi();
  // Derived Values
  const total_items = Cart.cart.reduce((total, item) => total + item.quantity, 0);
  // Fetch Addresses & Payment Methods
  const fetchAddresses = async ()=>{
    fetchData("addresses", {
      endPoint: "addresses?paginate=false",
      method: HttpMethod.GET,
      withOutToast: true,
    });
  }

    useEffect(() => {
      if (Token && Token !== "null") {
        fetchAddresses();
        fetchData("payment_methods", {
          endPoint: "payment-methods",
          method: HttpMethod.GET,
          withOutToast: true,
        });
      }
    }, [Token]);

    useEffect(()=>{
      if(items?.length > 0 && choosenAddress !== null) {
        axiosInstance.post(
            `/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/orders/calculate-shipping`,
            {
              address_id: choosenAddress,
              items: items.map((item:any) => item.warehouse_stock_id),
            }
          ).then((res) => {
            setDelieveryPrice(res.data?.data)
          }).catch((err) => {
            return err
          })
      }
    },[items?.length , choosenAddress])
    const userId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string).id : null
    const channelName = `platform-customers.${import.meta.env.VITE_TENTPREFIX}.${userId}`;
    const lastEvent:any = useSelector(selectLastEventByChannel(channelName));
    
    useEffect(() => {
        if (!lastEvent) return;
        if (lastEvent) {
           if(lastEvent?.data?.type === NotificationType.paymentSuccessful){
              dispatch(showToast(t("order_placed_successfully"), "success"));
              dispatch(clearCart());
              navigate(`/`);
              setIsLoading(false);
          }
      }}, [lastEvent]);
    // Submit Order Handler
    const handleSubmit = () => {
      if(!Token){
        setOpenFastRegister(true)
        return
      }
      const hasAddress = choosenAddress !== null;
      const hasItems = Cart?.cart.length > 0;
      
      if (hasAddress && hasItems && payment_method !== null) {
      setIsLoading(true);
      // Create new order
      axiosInstance
        .post(
          `/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/orders`,
          {
            address_id: choosenAddress,
            payment_method: payment_method,
            coupon_code: code,
            items: items,
          }
        )
        .then((res) => {
          if(res.data.data.payment_url){
            if(res?.data?.data?.gateway === 'stripe'){
                setClientSecret(res.data.data.client_secret);
                setShowPayment(true);
                setIsLoading(false);
            }else{
              window.open(res.data.data.payment_url, "_blank");
            }
          }else{
            dispatch(showToast(t("order_placed_successfully"), "success"));
            dispatch(clearCart());
            navigate(`/`);
            setIsLoading(false);
          }
        })
        .catch((err: any) => {
          setIsLoading(false);
          dispatch(showToast(err?.response?.data?.message, "error"));
        });
    } else {
      // Handle missing fields
      if (!hasAddress) {
        dispatch(showToast(t("please_select_an_address"), "error"));
      }
      if (payment_method === null) {
        dispatch(showToast(t("please_select_a_payment_method"), "error"));
      }
      if (!hasItems) {
        dispatch(showToast(t("your_cart_is_empty"), "error"));
      }
    }
  };

  const handleOnStripeSuccess = () => {
          dispatch(showToast(t("order_placed_successfully"), "success"));
          dispatch(clearCart());
          navigate(`/`);
          setIsLoading(false);
  }

  const handleOnStripeCancel = (msg:any) => {
          dispatch(showToast(msg, "error"));
          setIsLoading(false);
  }

    const handleIsApplied = (coupon: string) =>{
        axiosInstance
          .post(
            `/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/coupons/check`,
            {
              coupon_code: coupon,
              items: Cart.cart.map((item: any) => ({
                warehouse_stock_id: item.id,
                quantity: item.quantity,
              })),
            }
          )
          .then((res) => {
              dispatch(applyDiscount({
                couponData: res.data?.data,
                couponCode: code
              }));
              setStatus("valid");
          }).catch((err) => {
            dispatch(showToast(err.response.data.errors, "error"));
              setErrors(err.response.data.errors)
              setStatus("invalid");
              return err
          })
    }


  return {
    Cart,
    total_items,
    Token,
    setIsOpen,
    isOpen,
    returnedData,
    setChoosenAddress,
    choosenAddress,
    openFastRegister,
    setOpenFastRegister,
    setPaymentMethod,
    payment_method,
    dispatch,
    fetchData,
    handleSubmit,
    delieveryPrice,
    handleIsApplied,
    setStatus,
    status,
    isLoading,
    code,
    setCode,
    errors,
    fetchAddresses,
    clientSecret,
    setShowPayment,
    showPayment,
    handleOnStripeSuccess,
    handleOnStripeCancel

  };
}
