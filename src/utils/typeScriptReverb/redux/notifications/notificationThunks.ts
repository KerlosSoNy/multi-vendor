import type { AppDispatch } from "../../../redux/store";
import { setPermission } from "./notificationSlice";

// ─── Request Permission ───────────────────────────────────────────────────────

export const requestNotificationPermission =
  () => async (dispatch: AppDispatch) => {
    if (!("Notification" in window)) {
      console.warn("[Notifications] Browser does not support notifications");
      return;
    }

    // ✅ Already granted — no need to ask again
    if (Notification.permission === "granted") {
      dispatch(setPermission("granted"));
      return;
    }

    // ✅ Already denied — no need to ask again
    if (Notification.permission === "denied") {
      dispatch(setPermission("denied"));
      console.warn("[Notifications] Permission denied by user");
      return;
    }

    // ✅ Ask for permission
    const permission = await Notification.requestPermission();
    dispatch(setPermission(permission as "granted" | "denied" | "default"));
    console.log("[Notifications] Permission:", permission);
  };

// ─── Send Notification ────────────────────────────────────────────────────────

export const sendBrowserNotification =
  (title: string, message: string,image: string) => () => {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") {
      console.warn("[Notifications] Permission not granted:", Notification.permission);
      return;
    }

    try {
      const notification = new Notification(title, {
        body: message,
        icon: image, 
      });

      notification.onclick = () => {
        window.focus();
        notification.close();
      };

    } catch (err) {
      console.error("[Notifications] ❌ Error:", err);
    }
  };