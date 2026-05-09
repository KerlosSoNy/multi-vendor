import axiosInstanceAuth from "../axios/authAxios";
import {  getDecryptedToken, storeEncryptedString } from "../functions/bufferedEncryptedToken";

// Constants
const STORAGE_KEYS = {
  GUEST_TOKEN: 'guestToken',
  GUEST_TOKEN_IV: 'guestTokenIV',
};

const ENDPOINTS = {
  UNREGISTER_TOKEN: 'fcm/guest/register-token',
  REGISTER_TOKEN: 'fcm/register-token',
  REMOVE_TOKEN: 'fcm/remove-token',
};


const generateRandomToken = () => {
  return Math.random().toString(36).substring(2, 15) + 
        Math.random().toString(36).substring(2, 15);
};

export async function handleGenerateId() {
  try {
    const token = generateRandomToken();
    await storeEncryptedString(token, STORAGE_KEYS.GUEST_TOKEN, STORAGE_KEYS.GUEST_TOKEN_IV);
    return token;
  } catch (error) {
    console.error('Failed to generate guest ID:', error);
    throw error;
  }
}

export function getPlatformDetails() {
  const platform = navigator.platform;
  const userAgent = navigator.userAgent;
  
  const browserPatterns = [
    { pattern: /edg/i, name: 'Edge' },
    { pattern: /firefox/i, name: 'Firefox' },
    { pattern: /chrome/i, name: 'Chrome' },
    { pattern: /safari/i, name: 'Safari' },
  ];

  const browser = browserPatterns.find(({ pattern }) => pattern.test(userAgent))?.name || 'Unknown';

  return { platform, browser };
}

async function getOrCreateGuestToken() {
  const existingToken = localStorage.getItem(STORAGE_KEYS.GUEST_TOKEN);
  
  if (existingToken) {
    return {
      token: await getDecryptedToken(),
      isNew: false,
    };
  }
  
  return {
    token: await handleGenerateId(),
    isNew: true,
  };
}

export async function notifyGuest() {
  try {
    const { token, isNew } = await getOrCreateGuestToken();
    const { platform, browser } = getPlatformDetails();

    if(token){
       if (isNew) {
        const response = await axiosInstanceAuth.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/${ENDPOINTS.UNREGISTER_TOKEN}`, {
          fcm_token: 'FCM_GUEST_TOKEN',
          session_id: token,
          os_version: platform,
          app_version: browser,
        });
        return response.data;
      }
    }
    return { token, platform, browser };
  } catch (error) {
    console.error('Failed to notify guest:', error);
    throw error;
  }
}

 export const clearGuestSession = () => {
    localStorage.removeItem(STORAGE_KEYS.GUEST_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.GUEST_TOKEN_IV);
  };

 export const hasExistingSession = () => {
    return !!localStorage.getItem(STORAGE_KEYS.GUEST_TOKEN);
  };

export async function loggedUser() {
  try {
      const  token  = await getDecryptedToken();
      const { platform, browser } = getPlatformDetails();

      let response:any;
      if(token){
         response = await axiosInstanceAuth.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/${ENDPOINTS.REGISTER_TOKEN}`, {
        fcm_token: 'FCM_GUEST_TOKEN',
        session_id: token,
        os_version: platform,
        app_version: browser,
      });
      }
      clearGuestSession();
      return response?.data;
  } catch (error) {
    console.error('Failed to notify Logged guest:', error);
    throw error;
  }
}

export async function logOutNotificationUser() {
  try {
      const response = await axiosInstanceAuth.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/${ENDPOINTS.REMOVE_TOKEN}`, {
        fcm_token: 'FCM_GUEST_TOKEN',
      });
      console.log('Logged Guest registered successfully:', response.data);
      notifyGuest();
  } catch (error) {
    console.error('Failed to notify Logged out guest:', error);
  }
}

export function useNotifications() {
  const initializeGuestNotifications = async () => {
    return await notifyGuest();
  };



  return {
    initializeGuestNotifications,
    clearGuestSession,
    hasExistingSession,
    getPlatformDetails,
  };
}

export default useNotifications;