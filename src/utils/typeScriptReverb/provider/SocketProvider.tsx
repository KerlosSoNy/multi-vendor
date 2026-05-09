import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { connectEcho, subscribeToChannel, unsubscribeFromChannel } from "../redux/echoThunks";
import { selectConnectionState, selectIsConnected, selectLastEventByChannel } from "../redux/echoSelectors";
import { useEffect } from "react";
import { selectIsNotificationGranted } from "../redux/notifications/notificationSelectors";
import { requestNotificationPermission, sendBrowserNotification } from "../redux/notifications/notificationThunks";

export default function SocketProvider() {
    const dispatch = useDispatch<AppDispatch>();
    const Token = useSelector((state: RootState) => state.tokenSlice.token);
    const connectionState = useSelector(selectConnectionState);
    const isConnected = useSelector(selectIsConnected);
    const isNotificationGranted = useSelector(selectIsNotificationGranted);
    const userId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string).id : null
    const channelName = `platform-customers.${import.meta.env.VITE_TENTPREFIX}.${userId}`;
    const lastEvent: any = useSelector(selectLastEventByChannel(channelName));

    useEffect(() => {
        if (Token && !isNotificationGranted) {
            dispatch(requestNotificationPermission());
        }
    }, [Token]);
    useEffect(() => {
        console.log("[SocketProvider] 🔍 State:", {
            Token: !!Token,
            connectionState
        });

        if (!Token) {
            console.log("[SocketProvider] No token yet...");
            return;
        }

        if (connectionState === "idle" || connectionState === "disconnected") {
            console.log("[SocketProvider] Dispatching connectEcho...");
            dispatch(connectEcho(Token));
        }

    }, [Token, connectionState]);


    useEffect(() => {
        const userId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string).id : null
        const channelName = `platform-customers.${import.meta.env.VITE_TENTPREFIX}.${userId}`;
        if (isConnected && Token) {
            dispatch(subscribeToChannel(channelName));
        }

        return () => {
            dispatch(unsubscribeFromChannel(channelName));
        };
    }, [isConnected]);

    useEffect(() => {
        if (!lastEvent) return;
        if (lastEvent) {
            dispatch(sendBrowserNotification(lastEvent?.data?.title, lastEvent?.data?.message, lastEvent?.data?.icon));
        }
    }, [lastEvent]);

    return null;
}