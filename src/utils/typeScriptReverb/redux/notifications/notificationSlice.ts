import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type PermissionState = "default" | "granted" | "denied";

interface NotificationState {
  permission: PermissionState;
}

const initialState: NotificationState = {
  permission: "default",
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    setPermission(state, action: PayloadAction<PermissionState>) {
      state.permission = action.payload;
    },
  },
});

export const { setPermission } = notificationSlice.actions;
export default notificationSlice.reducer;