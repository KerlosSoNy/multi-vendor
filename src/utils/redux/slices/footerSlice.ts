import { createSlice, type PayloadAction } from "@reduxjs/toolkit";



const initialState: {
  footerData: any;
} = {
  footerData: [],
};

export const footerSlice = createSlice({
  name: "footer",
  initialState,
  reducers: {
    setFooterData: (state, action: PayloadAction<any>) => {
      state.footerData = action.payload;
    },
  },
});

export const { setFooterData } = footerSlice.actions;
export default footerSlice.reducer;
