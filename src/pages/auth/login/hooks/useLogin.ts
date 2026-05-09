import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router"
import { HttpMethod, useApi } from "../../../../utils/hooks/useApi"
import { loginValidation } from "../validation/loginValidation"
import { setToken } from "../../../../utils/redux/slices/tokenSlice"
import { encryptText } from "../../../../utils/functions/encryptData"
import Cookies from "js-cookie"
import { storeEncryptedToken } from "../../../../utils/functions/bufferedEncryptedToken"
import { loggedUser } from "../../../../utils/hooks/useNotifications"
import { connectEcho } from "../../../../utils/typeScriptReverb/redux/echoThunks"
import {type AppDispatch } from "../../../../utils/redux/store"
import { setPermission } from "../../../../utils/typeScriptReverb/redux/notifications/notificationSlice"

export function useLogin() {
    const dispatch = useDispatch<AppDispatch>()
    const [data, setData] = useState<{
        identifier: string,
        password: string
        remember_me: boolean
    }>({
        identifier: "",
        password: "",
        remember_me: false
    })
    const navigate = useNavigate()
    const { fetchData, errors, loading, payLoad } = useApi({
        endPoint: "auth/login",
        method: HttpMethod.POST,
        payload: {
            identifier: data.identifier.charAt(0) === '+' ? data.identifier.slice(1) : `${data.identifier}`,
            password: data.password
        },
        validation: loginValidation,
        skipAuth: true,
        navigateTo: '/'
    })

  
    useEffect(() => {
        if (payLoad) {
            localStorage.setItem('user', JSON.stringify({
                full_name: payLoad.full_name,
                id: payLoad.id,
                image: payLoad.image
            }))
            if (payLoad.token) {
                    dispatch(connectEcho(payLoad.token ));
                       Notification.requestPermission().then((permission) => {
                        console.log("[Notifications] Permission:", permission);
                        dispatch(setPermission(permission as "granted" | "denied" | "default"));
                    });
                    storeEncryptedToken( payLoad.token);
                    dispatch(setToken(payLoad.token))
                }
                loggedUser();
        }
    }, [payLoad])
    useEffect(() => {
        if(localStorage.getItem('token') && localStorage.getItem('token') !== 'null'){ 
            navigate('/')
        }
    },[])

    const handleFetchData = async ()=>{
        const res = await fetchData()
        if(res?.response?.status === 401){
            localStorage.setItem('identifier', data.identifier.charAt(0) === '+' ? data.identifier.slice(1) : `${data.identifier}`)
            const encrypted = await encryptText(`${import.meta.env.VITE_HASH_MOBILE_VERIFY}`);
            Cookies.set('step',encrypted);
            navigate(`/Verifications#${import.meta.env.VITE_HASH_MOBILE_VERIFY}`)
        }
    }
    return {
        errors, handleFetchData, loading, data, setData, payLoad
    }
}