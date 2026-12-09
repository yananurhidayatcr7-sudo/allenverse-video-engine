import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

export const OddbeanShorts: React.FC = () => {
  const frame = useCurrentFrame();

  const bob = Math.sin(frame / 12) * 14;
  const rotation = Math.sin(frame / 20) * 5;

  const entrance = interpolate(
    frame,
    [0, 25],
    [0, 1],
    { extrapolateRight: "clamp" },
  );

  const blink = frame % 120 < 8 ? 0.15 : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7EEDB",
        justifyContent: "center",
        alignItems: "center",
        opacity: entrance,
      }}
    >
      <div
        style={{
          position: "relative",
          transform: `translateY(${bob}px) rotate(${rotation}deg)`,
        }}
      >
        {/* Leaf */}
        <div
          style={{
            position: "absolute",
            top: -65,
            left: 105,
            width: 35,
            height: 55,
            backgroundColor: "#278C78",
            borderRadius: "100% 0 100% 0",
            transform: "rotate(15deg)",
          }}
        />

        {/* Body */}
        <div
          style={{
            width: 250,
            height: 310,
            backgroundColor: "#E9B94F",
            borderRadius: "48% 48% 45% 45%",
            border: "5px solid #263D3A",
            position: "relative",
            boxShadow: "0 18px 0 rgba(38,61,58,0.12)",
          }}
        >
          {/* Eyes */}
          <div style={{
            position: "absolute",
            top: 95,
            left: 65,
            width: 25,
            height: 32,
            backgroundColor: "#263D3A",
            borderRadius: "50%",
            transform: `scaleY(${blink})`,
          }} />

          <div style={{
            position: "absolute",
            top: 95,
            right: 65,
            width: 25,
            height: 32,
            backgroundColor: "#263D3A",
            borderRadius: "50%",
            transform: `scaleY(${blink})`,
          }} />

          {/* Smile */}
          <div style={{
            position: "absolute",
            top: 145,
            left: 95,
            width: 55,
            height: 25,
            borderBottom: "5px solid #263D3A",
            borderRadius: "50%",
          }} />

          {/* Star */}
          <div style={{
            position: "absolute",
            bottom: 35,
            left: 95,
            fontSize: 55,
            color: "#278C78",
          }}>
            ★
          </div>
        </div>
      </div>

      <div style={{
        position: "absolute",
        bottom: 350,
        fontSize: 65,
        fontWeight: "bold",
        color: "#263D3A",
      }}>
        MEET PIP!
      </div>

      <div style={{
        position: "absolute",
        bottom: 260,
        fontSize: 32,
        color: "#263D3A",
      }}>
        A little bean with big dreams.
      </div>
    </AbsoluteFill>
  );
};
