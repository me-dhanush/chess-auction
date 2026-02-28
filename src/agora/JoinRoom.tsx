type Props = {
  channelName: string;
  setChannelName: (v: string) => void;
  onJoin: () => void;
};

export const JoinRoom = ({ channelName, setChannelName, onJoin }: Props) => {
  return (
    <div className="join-wrapper">
      <div className="join-card">
        <h2>Join Room</h2>

        <input
          value={channelName}
          onChange={(e) => setChannelName(e.target.value)}
          placeholder="Enter Channel Name"
        />

        <button disabled={!channelName} onClick={onJoin}>
          Join Room
        </button>
      </div>
    </div>
  );
};
