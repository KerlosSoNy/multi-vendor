import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import parsePhoneNumberFromString from "libphonenumber-js";
import { flattenObject } from "../../../utils/functions/flattenObject";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../../utils/redux/store";
import { validationOfapartment } from "../validation/validationOfAppartment";
import { validationOfHouse } from "../validation/validationOfHouse";
import { validationOfCompany } from "../validation/validationOfCompany";
import axiosInstance from "../../../utils/axios/axsionInstance";
import { showToast } from "../../../utils/redux/slices/toast";
import {  setAddressDialog } from "../../../utils/redux/slices/addressDialog";

export function useAddress() {
    const Token = useSelector((state: RootState) => state.tokenSlice.token)
    const address = useSelector((state: RootState) => state.addressDialogSlice.address)
    const DialogIsOpen = useSelector((state: RootState) => state.addressDialogSlice.isOpen)

    const [isOpen, setIsOpen] = useState(false);
    const [product, setProduct] = useState<any>({});
    const [coupon, setCoupon] = useState<null | string>(null);
    const [refused, setRefused] = useState(false);
    const [accepted, setAccepted] = useState(false);
    const [isEdited, setIsEdited] = useState(false);
    const [area, setArea] = useState<any | []>([]);
    const [activeTap, setActiveTap] = useState<string>('apartment');
    const dispatch = useDispatch<AppDispatch>()
    const { i18n, t } = useTranslation()
    const [data, setData] = useState<any>({
        phone: '',
        type: activeTap
    });
    const [errors, setErrors] = useState<any>({});


    useEffect(() => {
        if(address){
            setProduct(address)
            setIsEdited(true)
        }else{
            setProduct(null)
            setIsEdited(false)
        }
    }, [address])

    useEffect(()=>{
        setErrors({})
    },[DialogIsOpen])


    // To Change number of mobile
    const handleChangeNumber = (e: any) => {
        const phoneNumberObj = parsePhoneNumberFromString(e);
        if (data?.phone?.length > 4) {
            setErrors((prevErrors: any) => ({
                ...prevErrors,
                phone: phoneNumberObj?.isValid() ? '' : 'Please enter a valid phone number',
            }));
        }
        setData((prevData: any) => ({
            ...prevData,
            phone: phoneNumberObj?.number.slice(1) ?? '',
        }));
    };
    // Submit data for add or edit 
    const handleSubmit = async () => {
        setErrors({})
        try {
            switch (activeTap) {
                case "apartment":
                    await validationOfapartment.validate(data, { abortEarly: false });
                    break;
                case "home":
                    await validationOfHouse.validate(data, { abortEarly: false });
                    break;
                case "office":
                    await validationOfCompany.validate(data, { abortEarly: false });
                    break;
                default:
                    break;
            }
            let res;
            if (isEdited && product !== null) {
                let obj = {};
                if(activeTap === "apartment"){
                    obj ={
                        area_id:data?.area_id,
                        city_id:data?.city_id,
                        district_id:data?.district_id,
                        name:data?.name,
                        phone:data?.phone,
                        street:data?.street,
                        floor:data?.floor,
                        apartment_number:data?.apartment_number,
                        description:data?.description
                    }
                }else if(activeTap === "home"){
                    obj ={
                        area_id:data?.area_id,
                        city_id:data?.city_id,
                        district_id:data?.district_id,
                        name:data?.name,
                        phone:data?.phone,
                        street:data?.street,
                        description:data?.description
                    }
                }else{
                    obj ={
                        area_id:data?.area_id,
                        city_id:data?.city_id,
                        district_id:data?.district_id,
                        name:data?.name,
                        company:data?.company,
                        phone:data?.phone,
                        street:data?.street,
                        floor:data?.floor,
                        description:data?.description
                    }
                }
                await axiosInstance.put(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/addresses/${product?.id}`, {
                    ...obj,
                    type: activeTap
                })
                setData({
                    area_id: '',
                    city_id: '',
                    district_id: '',
                    type: activeTap
                })
                setIsEdited(false)
                dispatch(setAddressDialog(false))
                setProduct(null)
                dispatch(showToast(t(`toast.address_updated`),"success"))
            } else {
                await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/addresses`, {
                    ...data,
                    type: activeTap
                })
                setData({
                    area_id: '',
                    city_id: '',
                    district_id: '',
                    type: activeTap
                })
                setIsEdited(false)
                dispatch(setAddressDialog(false));
                dispatch(showToast(t(`toast.address_added`),"success"))
            }

            return res;
        } catch (err: any) {
            const errorMessage = err?.response?.data?.message || "An error occurred";
            const backEndValidationError = err?.response?.data?.errors || err?.response?.data?.message || {};
            if (err.inner) {
                const validationErrors: any = {};
                err.inner.forEach((error: any) => {
                    validationErrors[error.path] = error.message;
                });
                setErrors(validationErrors);
            } else {
                setErrors(flattenObject(backEndValidationError));
                if (typeof errorMessage === "string"){
                    dispatch(showToast(t(`toast.validation_error`),"error"))
                }else{
                    dispatch(showToast(t(`toast.an_error_occurred`),"error"))
                }

            }
            return null;
        }
    }

    const handleIsOpen = (product: any) => {
        setIsOpen(!isOpen)
        setProduct(product)
    };

    const handleConfirmDelete = () => {
        axiosInstance.delete(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/addresses/${product?.id}`).then(() => {
            setProduct({})
        }).catch((err: any) => {
            dispatch(showToast(err?.response?.data?.message,"error"))
        }).finally(()=>{
            setIsOpen(false)
        })
    }

    const mainCoupon = "Shams 1234"
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setCoupon(e.target.value);

    const applyCoupon = () => {
        if (coupon === mainCoupon) {
            setRefused(false);
            setAccepted(true);
        } else {
            setRefused(true);
            setAccepted(false);
        }
    }

    const handleOnEdit = (product: any) => {
        if (isEdited) {
            setIsEdited(!isEdited)
            setProduct(null)
        } else {
            setIsEdited(!isEdited)
            setProduct(product)
        }
    }

    const cancelCoupon = () => {
        setRefused(false);
        setAccepted(false);
        setCoupon("")
    }

    // Update Content
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "auto";
    }, [isOpen])

    useEffect(() => {
        if (area?.length === 0 && Token) {
            axiosInstance.get(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/settings/areas`).then((res) => {
                           const newArray = res?.data?.data?.map((item: any) => ({
                            ...item,
                            id: item?.id,
                            name:i18n.language === "en" ? item?.name_en : item?.name_ar,
                        }))
                        setArea(newArray)
            }).catch((err) =>{             
                return err
            }
        )
        }
    }, [Token, i18n.language])

    useEffect(() => {
        if (isEdited) {
            setActiveTap(product?.type || 'apartment')
        } else {
            const newData = {
                area_id: undefined,
                city_id: undefined,
                district_id: undefined,
                type: activeTap
            }
            setIsEdited(false)
            setData(newData)
            setErrors({})
        }
    }, [isEdited])

    useEffect(() => {
        if (product === null) {
            const newData = {
                area_id: data?.area_id,
                city_id: data?.city_id,
                district_id: data?.district_id,
                type: activeTap
            }
            setIsEdited(false)
            setData(newData)
            setErrors({})
        }
    }, [activeTap])

    useEffect(() => {
        if (product !== null) {
            setActiveTap(product?.type || 'apartment')
            setData({
                ...product
            })
        }
    }, [product])
    return {
        cancelCoupon, setProduct, applyCoupon, handleChange, handleOnEdit, handleIsOpen, isEdited,
        handleConfirmDelete, isOpen, setIsOpen, product, coupon, refused, accepted,
        t, i18n, area, setActiveTap, activeTap, setData, data, handleChangeNumber, errors, handleSubmit
    }
}