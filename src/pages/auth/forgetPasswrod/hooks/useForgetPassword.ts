import {  useState } from "react"
import Cookies from 'js-cookie';
import { encryptText } from "../../../../utils/functions/encryptData";
import { forgetPasswordValidation } from "../validation/forgetPassword";
import { useApi } from "../../../../utils/hooks/useApi";
import { HttpMethod } from "../../../../utils/hooks/useMultiApi";

export function useForgetPassword() {
    const [data, setData] = useState<{
        identifier: string
    }>({
        identifier: "",
    })

    const { fetchData, errors, loading, payLoad } = useApi({
        endPoint: "password/forgot",
        method: HttpMethod.POST,
        payload: {
            identifier: data.identifier.charAt(0) === '+' ? data.identifier.slice(1) : `${data.identifier}`
        },
        skipAuth:true,
        validation: forgetPasswordValidation,
        navigateTo: '/verifications'
    })

    const handleReset = async () => {
        const res = await fetchData();
        if(res?.status === 200){
            localStorage.setItem('identifier', data.identifier)
            try{
                const encrypted = await encryptText(`${import.meta.env.VITE_HASH_AUTH_OTP}`);
                Cookies.set('step',encrypted);
            }catch(e){
                return e
            }
        }
    }
    return {
        errors, handleReset, loading, setData,data, payLoad
    }
}