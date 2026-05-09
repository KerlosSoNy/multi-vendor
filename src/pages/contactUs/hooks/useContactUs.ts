import { useEffect, useState } from "react"
import parsePhoneNumberFromString from "libphonenumber-js"
import { HttpMethod, useApi } from "../../../utils/hooks/useApi"
import { contactUsValidation } from "../validation/contactUsSchema"

export function useContactUs() {
    const [data, setData] = useState<{
            full_name: string,
            subject: string
            message: string
            email: string
            mobile: string
        }>({
            full_name: "",
            subject: "",
            message: "",
            mobile: "",
            email: ""
        })
        
        useEffect(()=>{
            if(localStorage.getItem('user')){
                const data = JSON.parse(localStorage.getItem('user') || '')
                setData({
                    full_name:data?.full_name || '',
                    subject:data?.subject || '',
                    message:data?.message || '',
                    mobile:data?.mobile || '',
                    email:data?.email || ''
                })
            }
        },[])

        const { fetchData, errors, loading, payLoad,setErrors } = useApi({
            endPoint: "settings/contact-us-requests",
            method: HttpMethod.POST,
            payload: data,
            validation: contactUsValidation,
        })

        const handleReset = async () => {
            const res = await fetchData();
            if(res?.status === 201){
                setData({
                    full_name: "",
                    subject: "",
                    message: "",
                    mobile: "",
                    email: ""
                })
            }
        }
        
        const handleChangeNumber = (e: any) => {
                const phoneNumberObj = parsePhoneNumberFromString(e);
                if(data?.mobile?.length > 4){
                    setErrors((prevErrors) => ({
                        ...prevErrors,
                        mobile: phoneNumberObj?.isValid() ? '' : 'Please enter a valid phone number',
                    }));
                    }
                    setData((prevData:any) => ({
                        ...prevData,
                        mobile: phoneNumberObj?.number.slice(1) ?? '',
                    }));
            };

    return{
        errors,loading,payLoad,handleReset,setData,data,handleChangeNumber
    }
}