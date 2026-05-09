import type { RootState } from "../../../redux/store";

export const selectNotificationPermission = (state: RootState) =>
  state.notification.permission;

export const selectIsNotificationGranted = (state: RootState) =>
  state.notification.permission === "granted";