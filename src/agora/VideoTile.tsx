interface Props {
  label: string;
  children: React.ReactNode;
}

export const VideoTile = ({ label, children }: Props) => {
  return (
    <div className="video-card">
      {children}
      <span className="video-label">{label}</span>
    </div>
  );
};
