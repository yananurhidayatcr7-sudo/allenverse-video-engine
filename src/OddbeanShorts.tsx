import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

export const OddbeanShorts: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, 20, 850, 899],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7EEDB",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          fontSize: 100,
          fontWeight: "bold",
          color: "#263D3A",
        }}
      >
        ODDbean Tales
      </div>
      <div
        style={{
          fontSize: 42,
          color: "#263D3A",
          marginTop: 30,
        }}
      >
        A little story. A big twist.
      </div>
    </AbsoluteFill>
  );
};
