import { LocalUser, RemoteUser } from "agora-rtc-react";
import { useAgoraCall } from "./useAgoraCall";
import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";
import "./VideoCallRoom.css";
import { JoinRoom } from "./JoinRoom";

export const VideoCallRoom = () => {
  const {
    isCalling,
    setIsCalling,
    isJoining,
    channelName,
    setChannelName,
    isMicOn,
    setIsMicOn,
    isCameraOn,
    setIsCameraOn,
    localMicrophoneTrack,
    localCameraTrack,
    remoteUsers,
    fetchToken,
  } = useAgoraCall();

  // 🔥 1. ALWAYS check joining first
  if (isJoining) {
    return (
      <div className="room loading-room">
        <h2>Joining room...</h2>
      </div>
    );
  }

  // 🔥 2. If not calling, show join screen
  if (!isCalling) {
    return (
      <JoinRoom
        channelName={channelName}
        setChannelName={setChannelName}
        onJoin={async () => {
          await fetchToken(); // make sure this sets isJoining properly
        }}
      />
    );
  }

  // 🔥 3. If calling, show video room
  return (
    <div className="room">
      <div className="video-grid">
        {/* Local User */}
        <div className="video-card">
          <LocalUser
            audioTrack={localMicrophoneTrack}
            videoTrack={localCameraTrack}
            cameraOn={isCameraOn}
            micOn={isMicOn}
            playAudio={false}
            className="video-player"
          />
          <span className="video-label">You</span>
        </div>

        {/* Remote Users */}
        {remoteUsers.map((user) => (
          <div key={user.uid} className="video-card">
            <RemoteUser user={user} className="video-player" />
            <span className="video-label">User {user.uid}</span>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="controls">
        <button
          className={`control-btn ${!isMicOn ? "danger" : ""}`}
          onClick={() => setIsMicOn((v) => !v)}
        >
          {isMicOn ? <Mic size={22} /> : <MicOff size={22} />}
        </button>

        <button
          className={`control-btn ${!isCameraOn ? "danger" : ""}`}
          onClick={() => setIsCameraOn((v) => !v)}
        >
          {isCameraOn ? <Video size={22} /> : <VideoOff size={22} />}
        </button>

        <button
          className="control-btn end-btn"
          onClick={() => setIsCalling(false)}
        >
          <PhoneOff size={22} />
        </button>
      </div>
    </div>
  );
};