import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { getDecryptedToken } from "./utils/functions/crypto";


  const token = await getDecryptedToken(); 
  console.log("Token:", token); 

  // To Console Log
  (window as any).Pusher = Pusher;
  Pusher.logToConsole = true; 

  const echo = new Echo({
    broadcaster: "reverb",
    key: "g2s23v1s5piqenuhesef",
    wsHost: "ws.vendorx.shop",
    wsPort: 443,
    wssPort: 443,
    forceTLS: true,
    disableStats: true,
    enabledTransports: ["ws", "wss"],
    authEndpoint: "https://purvexa.vendorx.shop/api/app/v1/broadcasting/auth",
    auth: {
      headers: {
          "X-CSRF-TOKEN":`${token}`,
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Api-Key": `${import.meta.env.VITE_API_KEY}`,
          "Platform-Api-Key": `${import.meta.env.VITE_PLATFORM_API_KEY}`,
          "X-Platform": "web",
          "X-App-Type": "web",
      },
    },
  });

//   const echo = new Echo({
//     broadcaster: "reverb",
//     key: ,
//     wsHost: import.meta.env.VITE_REVERB_HOST as string,
//     wsPort: parseInt(import.meta.env.VITE_REVERB_PORT ?? "8080"),
//     wssPort: parseInt(import.meta.env.VITE_REVERB_PORT ?? "8080"),
//     forceTLS: false,
//     disableStats: true,
//     enabledTransports: ["ws"],
//     authEndpoint: "http://localhost:9000/api/broadcasting/auth",  // ← /api/ prefix
//     auth: {
//         headers: {
//             Authorization: "Bearer 12345",
//             Accept: "application/json",
//         },
//     },
// });
  echo.connector.pusher.connection.bind("connected", () => {
    console.log("✅ Connected! Socket ID:", echo.socketId());
  });

  echo.connector.pusher.connection.bind("error", (err: any) => {
    console.error("❌ Connection Error:", err);
});

export default echo;



