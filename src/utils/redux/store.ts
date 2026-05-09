import { configureStore } from "@reduxjs/toolkit";
import logger from 'redux-logger';
import toast from './slices/toast';
import tokenSlice from './slices/tokenSlice';
import addressDialogSlice from './slices/addressDialog'
import userSlice from './slices/userSlice'
import cartSlice from './slices/cart'
import successfullyOrderedSlice from "./slices/successfullyOrdered";
import footerSlice from "./slices/footerSlice";
import mainSLiceDetails  from "./slices/mainSiteDetails";
import OtpPopupSlice  from "./slices/otpPopupSlice";
import typeOfOtpSlice  from "./slices/typeOfOtp";
import  chatSlice  from "../../components/chat/Redux/chatSlice";
import chatRatePopupSlice  from "./slices/chatRateSlice";
import echoReducer from "../typeScriptReverb/redux/echoSlice"
import { echoMiddleware } from "../typeScriptReverb/redux/echoMiddleware";
import notificationReducer from '../typeScriptReverb/redux/notifications/notificationSlice'
const isDev = import.meta.env.VITE_NODE_ENV === "development";


export const store = configureStore({
    reducer: {
        toast: toast,
        addressDialogSlice:addressDialogSlice,
        tokenSlice:tokenSlice,
        userSlice:userSlice,
        cart:cartSlice,
        successfullyOrderedSlice:successfullyOrderedSlice,
        footerSlice:footerSlice,
        webDetails:mainSLiceDetails,
        OtpPopupSlice:OtpPopupSlice,
        typeOfOtpSlice:typeOfOtpSlice,
        chat:chatSlice,
        rateChat :chatRatePopupSlice,
         echo: echoReducer,
            notification: notificationReducer,
    },
    middleware: (getDefaultMiddleware) =>
      isDev
        ? getDefaultMiddleware().concat(logger, echoMiddleware)
        : getDefaultMiddleware().concat(echoMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;