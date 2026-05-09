import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    chatRate: false,
    chatMenu: false,
    chatBody: false,
    threadId: null,
    status: null,
};

export const chatRatePopupSlice = createSlice({
    name: "chatRate",
    initialState,
    reducers: {
        setChatRatePopup: (state, action) => {
            state.chatRate = action.payload;
        },
        setRateThreadid: (state, action) => {
            state.threadId = action.payload;
        },
        setRateStatus: (state, action) => {
            state.status = action.payload;
        },
        setChatMenuPopup: (state, action) => {
            state.chatMenu = action.payload;
        },
        setChatBody: (state, action) => {
            state.chatBody = action.payload;
        },
    },
});

export const { setChatRatePopup ,setChatMenuPopup,setChatBody,setRateThreadid,setRateStatus} = chatRatePopupSlice.actions;
export default chatRatePopupSlice.reducer;