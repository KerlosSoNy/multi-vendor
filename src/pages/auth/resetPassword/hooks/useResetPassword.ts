import { useState } from "react"
import Cookies from 'js-cookie';
import { resetPasswordValidation } from "../validation/resetPassword";
import { HttpMethod } from "../../../../utils/hooks/useMultiApi";
import { useApi } from "../../../../utils/hooks/useApi";

export function useResetPassword() {
    const [data, setData] = useState<{
        new_password_confirmation: string,
        new_password: string,
        identifier: string
    }>({
        new_password_confirmation: "",
        new_password: "",
        identifier:"",
    })

    const { fetchData, errors, loading, payLoad } = useApi({
        endPoint: "password/reset",
        method: HttpMethod.POST,
        payload: {
            identifier:  localStorage.getItem('identifier')?.charAt(0) === '+' ? localStorage.getItem('identifier')?.slice(1) : `${localStorage.getItem('identifier')}`,
            new_password: data.new_password,
            new_password_confirmation: data.new_password_confirmation
        },
        validation: resetPasswordValidation,
        navigateTo: '/login'
    })
    const handleResetPassword = async ()=>{
        setData({...data, identifier: localStorage.getItem('identifier') || ''})
        const res = await fetchData()
        if(res && res.data?.status === 200){
            localStorage.clear()
            Cookies.remove('step');
        }else{
            Cookies.remove('step');
        }
    }
    return {
        errors, handleResetPassword, loading, setData, data, payLoad
    }
}