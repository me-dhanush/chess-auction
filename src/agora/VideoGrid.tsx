import { LocalUser, RemoteUser, type IAgoraRTCRemoteUser, type ICameraVideoTrack, type IMicrophoneAudioTrack } from "agora-rtc-react";
import { VideoTile } from "./VideoTile";

interface Props {
  localMicrophoneTrack: IMicrophoneAudioTrack | null;
  localCameraTrack: ICameraVideoTrack | null;
  isMicOn: boolean;
  isCameraOn: boolean;
  remoteUsers: IAgoraRTCRemoteUser[];
}

export const VideoGrid = ({
  localMicrophoneTrack,
  localCameraTrack,
  isMicOn,
  isCameraOn,
  remoteUsers,
}: Props) => {
  return (
    <div className="video-grid">
      <VideoTile label="You">
        <LocalUser
          audioTrack={localMicrophoneTrack}
          videoTrack={localCameraTrack}
          cameraOn={isCameraOn}
          micOn={isMicOn}
          playAudio={false}
          style={{ width: "100%", height: "100%" }}
        />
      </VideoTile>

      {remoteUsers.map((user) => (
        <VideoTile key={user.uid} label={`User ${user.uid}`}>
          <RemoteUser user={user} style={{ width: "100%", height: "100%" }} />
        </VideoTile>
      ))}
    </div>
  );
};
