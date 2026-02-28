import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";

interface Props {
  isMicOn: boolean;
  setIsMicOn: React.Dispatch<React.SetStateAction<boolean>>;
  isCameraOn: boolean;
  setIsCameraOn: React.Dispatch<React.SetStateAction<boolean>>;
  onLeave: () => void;
}

export const CallControls = ({
  isMicOn,
  setIsMicOn,
  isCameraOn,
  setIsCameraOn,
  onLeave,
}: Props) => {
  return (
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

      <button className="control-btn end-btn" onClick={onLeave}>
        <PhoneOff size={22} />
      </button>
    </div>
  );
};
