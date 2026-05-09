// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage, type MessagePayload } from "firebase/messaging";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

const app = initializeApp(firebaseConfig);

export const messaging = getMessaging(app);

export const getMessagingToken = async (): Promise<string | undefined> => {
  try {
    const currentToken = await getToken(messaging, {
      vapidKey: "YOUR_PUBLIC_VAPID_KEY" 
    });

    if (currentToken) {
      console.log("FCM registration token:", currentToken);
      return currentToken;
    } else {
      console.log("No registration token available. Requesting permission to generate one.");
      return undefined;
    }
  } catch (err) {
    console.error("An error occurred while retrieving token:", err);
    return undefined;
  }
};

// Handle incoming messages while the app is in the foreground
export const onMessageListener = (): Promise<MessagePayload> =>
  new Promise((resolve) => {  
    onMessage(messaging, (payload) => {
      console.log("Message received. ", payload);
      resolve(payload);
    });
  });  