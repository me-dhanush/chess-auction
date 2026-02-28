import { useState, useEffect } from "react";
import {
  useIsConnected,
  useJoin,
  useLocalMicrophoneTrack,
  useLocalCameraTrack,
  usePublish,
  useRemoteUsers,
} from "agora-rtc-react";

export const useAgoraCall = () => {
  const [uid] = useState(() => Math.floor(Math.random() * 1000000));
  const [isCalling, setIsCalling] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const agoraAppId = import.meta.env.VITE_AGORA_APP_ID;

  const [channelName, setChannelName] = useState("test");
  const [token, setToken] = useState<string | null>(null);

  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);

  const isConnected = useIsConnected();

  const { localMicrophoneTrack } = useLocalMicrophoneTrack(isMicOn);
  const { localCameraTrack } = useLocalCameraTrack(isCameraOn);

const fetchToken = async () => {
  try {
    setIsJoining(true); // start joining

    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/generate-token?channelName=${channelName}&uid=${uid}`,
    );

    const data = await response.json();

    if (!data.token) throw new Error("No token received");

    setToken(data.token);

    // IMPORTANT: stop joining BEFORE entering call UI
    setIsJoining(false);
    setIsCalling(true);
  } catch (error) {
    console.error("Error fetching token:", error);
    setIsJoining(false); // stop joining on error
  }
};

  // ✅ Only join when token exists
  useJoin(
    {
      appid: agoraAppId,
      channel: channelName,
      token: token,
    },
    isCalling && !!token,
  );

  usePublish(
    isConnected && localMicrophoneTrack && localCameraTrack
      ? [localMicrophoneTrack, localCameraTrack]
      : [],
  );

  const remoteUsers = useRemoteUsers() ?? [];

  // ✅ Stop joining when connected
  useEffect(() => {
    if (isConnected) {
      setIsJoining(false);
    }
  }, [isConnected]);

  // ✅ Reset when call ends
  useEffect(() => {
    if (!isCalling) {
      setToken(null);
      setIsJoining(false);
    }
  }, [isCalling]);

  return {
    isCalling,
    setIsCalling,
    isJoining, // ✅ NEW
    channelName,
    setChannelName,
    isMicOn,
    setIsMicOn,
    isCameraOn,
    setIsCameraOn,
    isConnected,
    localMicrophoneTrack,
    localCameraTrack,
    remoteUsers,
    fetchToken,
  };
};