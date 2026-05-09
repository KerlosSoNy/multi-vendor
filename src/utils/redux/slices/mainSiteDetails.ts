import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


const initialState: {
  details: any;
} = {
  details: {},
};

export const mainSLiceDetails = createSlice({
  name: "mainSLiceDetails",
  initialState,
  reducers: {
    setWebDetails: (state, action: PayloadAction<any>) => {
      state.details = action.payload;
    },
  },
});

export const { setWebDetails } = mainSLiceDetails.actions;
export default mainSLiceDetails.reducer;
