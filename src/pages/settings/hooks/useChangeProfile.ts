import { useEffect, useState } from "react"
import { HttpMethod } from "../../../utils/hooks/useMultiApi"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../../../utils/redux/store"
import { updateProfileValidate } from "../validation/ValidationUpdateProfile"
import { setUser } from "../../../utils/redux/slices/userSlice"
import { useApi } from "../../../utils/hooks/useApi"
import axiosInstance from "../../../utils/axios/axsionInstance"
import { showToast } from "../../../utils/redux/slices/toast"
import { useTranslation } from "react-i18next"

export function useChangeProfile() {
    const dispatch = useDispatch<AppDispatch>()
    const isOpen = useSelector((state: RootState) => state.OtpPopupSlice);
    const [isLoadingProfile, setIsLoadingProfile] = useState(false);
    const [data, setData] = useState<{
            gender: string,
            full_name: string
            birth_date: string
            mobile: string
            email?: string,
            country_id?: number,
            image?: string | any,
            country:{
                name:string
                id:number
                code:string
                "mobile_code":string
            }
        }>({
            gender: "",
            full_name: "",
            mobile: "",
            email: "",
            birth_date: "",
            image: "",
            country: {
                name: "",
                id: 0,
                code: "",
                "mobile_code": ""
            }
        })
        
        const [isEmailPopupOpen, setIsEmailPopupOpen] = useState(false);
        const [isMobilePopupOpen, setIsMobilePopupOpen] = useState(false);
        const {t}=useTranslation();

        useEffect(()=>{
            setIsLoadingProfile(true)
            axiosInstance.get(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/auth/user`).then((res)=>{
                setData({
                    ...res.data.data,
                    country: res.data.data.country.name || {
                        name: "",
                        id: 0,
                        code: "",
                        "mobile_code": ""
                    }
                })
                setIsLoadingProfile(false)
            })
        },[isEmailPopupOpen,isMobilePopupOpen,isOpen])


        const handleChangePicture = (e: React.ChangeEvent<HTMLInputElement>) => {
                const MAX_FILE_SIZE = 1 * 1024 * 1024;
                const file = e.target.files?.[0];
                if (!file) return;
                if (file.size > MAX_FILE_SIZE) {
                    dispatch(showToast(t('toast.image_size_error'), 'error'))
                    e.target.value = ''; 
                    return;
                }
                setData((prevData: any) => ({ ...prevData, image: e.target.files?.[0] }));
        }

        const { fetchData, errors, loading, payLoad } = useApi({
            endPoint: "settings/update-profile",
            method: HttpMethod.PUT,
            payload: {             
                full_name: data.full_name,
                gender: data.gender,
                birth_date: data.birth_date,
                country_id: data.country_id,
                image: data.image instanceof File ? data.image : undefined
            },
            isFormData: true,
            validation: updateProfileValidate,
        })

       
        const handleDeleteProfileImage = async () => {
            setIsLoadingProfile(true)
            setData((prevData) => ({ ...prevData, image: null }))
            axiosInstance.put(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/settings/update-profile`,{
                full_name: data.full_name,
                gender: data.gender,
                birth_date: data.birth_date,
                country_id: data.country_id,
                image: null
            }).then((res)=>{
                setData({
                    ...res.data.data,
                    country: res.data.data.country.name || {
                        name: "",
                        id: 0,
                        code: "",
                        "mobile_code": ""
                    }
                })
            setIsLoadingProfile(false)
            })
        }
        const handleFetchData= async () => {
            const res = await fetchData();
            if (res?.data?.data) {
                dispatch(setUser(res?.data?.data))
                localStorage.setItem('user', JSON.stringify(res?.data?.data))
            }
        }
    return{
        errors,loading,payLoad,handleFetchData,setData,data,isEmailPopupOpen, setIsEmailPopupOpen,isMobilePopupOpen, setIsMobilePopupOpen,handleDeleteProfileImage,isLoadingProfile,handleChangePicture
    }
}