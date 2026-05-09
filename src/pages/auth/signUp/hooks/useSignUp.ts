import { useEffect, useState } from "react"
import parsePhoneNumberFromString from "libphonenumber-js";
import { useNavigate } from "react-router";
import { signUpValidation } from "../validation/signUpValidation";
import { HttpMethod } from "../../../../utils/hooks/useMultiApi";
import { useApi } from "../../../../utils/hooks/useApi";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../utils/redux/store";
import { encryptText } from "../../../../utils/functions/encryptData";
import Cookies from "js-cookie"

export function useSignUp(){
    const [data,setData]=useState<{
        full_name:string,
        email:string,
        mobile:string | undefined ,
        password:string
        gender:string | null
    }>({
        full_name:"",
        email:"",
        mobile:"",
        password:"",
        gender:null
    })
    
    const { fetchData,errors,setErrors,loading } = useApi({
        endPoint: "auth/register",
        method: HttpMethod.POST,
        payload: data,
        validation:signUpValidation,
    })

    const navigate = useNavigate()
    const Token = useSelector((state: RootState) => state?.tokenSlice.token)

    const handleFetchData = async () => {
        const res = await fetchData()
        if(res?.status === 201){
            if(data?.mobile){
                localStorage.setItem('identifier', data.mobile.charAt(0) === '+' ? data.mobile.slice(1) : `${data.mobile}`)
            }
            const encrypted = await encryptText(`${import.meta.env.VITE_HASH_MOBILE_VERIFY}`);
            Cookies.set('step',encrypted);
            navigate(`/Verifications#${import.meta.env.VITE_HASH_MOBILE_VERIFY}`)
        }
    }

    useEffect(() => {
        if(Token && Token !== "null") navigate('/')
    },[])

    const handleChangeNumber = (e: any) => {
        const phoneNumberObj = parsePhoneNumberFromString(e);
        setErrors((prevErrors) => ({
          ...prevErrors,
          mobile: phoneNumberObj?.isValid() ? '' : 'Please enter a valid phone number',
        }));
      
        setData((prevData:any) => ({
          ...prevData,
          mobile: phoneNumberObj?.number.slice(1) ?? '',
        }));
      };
    return{
        fetchData,
        handleFetchData,
        data,
        setData,
        errors,
        loading,
        handleChangeNumber,
    }
}