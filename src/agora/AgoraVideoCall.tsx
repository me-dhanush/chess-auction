import AgoraRTC, { AgoraRTCProvider } from "agora-rtc-react";
import { VideoCallRoom } from "./VideoCallRoom";

export const AgoraVideoCall = () => {
  const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
  return (
    <AgoraRTCProvider client={client}>
      <VideoCallRoom />
    </AgoraRTCProvider>
  );
};
