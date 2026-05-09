import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router';
import type { AppDispatch } from '../../../../utils/redux/store';
import { useDispatch } from 'react-redux';
import { showToast } from '../../../../utils/redux/slices/toast';
import { encryptText } from '../../../../utils/functions/encryptData';
import axiosInstance from '../../../../utils/axios/axsionInstance';
import { useTranslation } from 'react-i18next';
import { storeEncryptedToken } from '../../../../utils/functions/bufferedEncryptedToken';
import { setToken } from '../../../../utils/redux/slices/tokenSlice';

export function useVerification() {
  const navigate = useNavigate();
  const {t} = useTranslation();
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const [, setOtpAsNumber] = useState<{ otp: number; identifier: string | null }>({
    otp: 0,
    identifier: null,
  });
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    setOtpAsNumber((prev) => ({
      ...prev,
      otp: Number(otp.join('')),
    }));
  }, [otp]);

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) (nextInput as HTMLInputElement).focus();
    }
  };

  const [loading, setLoading] = useState<boolean>(false);

   const handleFetchData = async () => {
        setLoading(true)
        if(otp.join('').length < 4){
            dispatch(showToast(t('please_enter_valid_otp'), "error"))
            setLoading(false)
            return
        }else{
            if(location.hash.slice(1) !== `${import.meta.env.VITE_HASH_MOBILE_VERIFY}`){
                axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/otp/password-reset`,{
                    identifier: localStorage.getItem('identifier')?.charAt(0) === '+' ? localStorage.getItem('identifier')?.slice(1) : `${localStorage.getItem('identifier')}`,
                    otp: +(otp.join(''))
                }).then(async (res)=>{
                    if (res) {
                        try{
                            const encrypted = await encryptText(`${import.meta.env.VITE_HASH_RESET_PASSWORD}`);
                            Cookies.set('step',encrypted);
                            navigate('/reset-password');
                        }catch(error){
                            Cookies.remove('step');
                            navigate('/forget-password');
                            return error;
                        }
                    }
                }).catch((err) => {
                    dispatch(showToast(err?.response?.data?.message, "error"))
                })
            }else{
                axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/otp/verify-phone`,{
                    identifier: localStorage.getItem('identifier')?.charAt(0) === '+' ? localStorage.getItem('identifier')?.slice(1) : `${localStorage.getItem('identifier')}`,
                    otp: +(otp.join(''))
                }).then((response) => {
                    dispatch(showToast(response.data.message, "success"))
                    localStorage.setItem('user', JSON.stringify({
                        full_name: response?.data?.data.full_name,
                    }))
                    if (response?.data.data.token) {
                        storeEncryptedToken(response?.data.data.token);
                        dispatch(setToken(response?.data.data.token))
                    }
                    navigate('/')
                }).catch((err) => {
                    const errorMessage = err?.response?.data?.message || "An error occurred";
                    const backEndValidationError = err?.response?.data?.errors || err?.response?.data?.message || {};  
                    dispatch(showToast(errorMessage || backEndValidationError, "error"))
                })
            }
        }
        setLoading(false)
    }   

  return {
    loading,
    handleFetchData,
    handleChange,
    otp,
  };
}