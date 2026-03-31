export const faceOptions = [
  {
    id: "face-1",
    label: "Peach Glow",
    tooltip: "Soft oval with a warm blush",
    swatch: "linear-gradient(135deg, #ffd8b8, #ffc8a2)",
  },
  {
    id: "face-2",
    label: "Golden Honey",
    tooltip: "Round face with honey tone",
    swatch: "linear-gradient(135deg, #f2c28f, #e7ab70)",
  },
  {
    id: "face-3",
    label: "Cocoa Bloom",
    tooltip: "Balanced shape with rich cocoa tone",
    swatch: "linear-gradient(135deg, #c08b62, #a66c42)",
  },
  {
    id: "face-4",
    label: "Rose Beige",
    tooltip: "Rounded cheeks and rosy finish",
    swatch: "linear-gradient(135deg, #f6c7b6, #eaa895)",
  },
  {
    id: "face-5",
    label: "Caramel Soft",
    tooltip: "Gentle jawline with caramel tone",
    swatch: "linear-gradient(135deg, #d29b73, #bf8258)",
  },
];

const tones = {
  "face-1": { skin: "#ffd2b2", blush: "#f7a8a2" },
  "face-2": { skin: "#efbe8d", blush: "#df8e8c" },
  "face-3": { skin: "#b8825d", blush: "#c36f75" },
  "face-4": { skin: "#f2c1af", blush: "#e79596" },
  "face-5": { skin: "#ce986f", blush: "#d7807e" },
};

export function FaceLayer({ id, gender = "female" }) {
  const tone = tones[id] || tones["face-1"];

  if (gender === "male") {
    return (
      <g>
        {/* Ears */}
        <ellipse cx="68" cy="158" rx="13" ry="17" fill={tone.skin} />
        <ellipse cx="232" cy="158" rx="13" ry="17" fill={tone.skin} />
        {/* Square-ish jaw face */}
        <path
          d="M80 80 Q82 56 150 52 Q218 56 220 80 L224 170 Q222 210 200 228 Q175 244 150 244 Q125 244 100 228 Q78 210 76 170Z"
          fill={tone.skin}
        />
        {/* Subtle cheek blush */}
        <ellipse cx="108" cy="178" rx="14" ry="9" fill={tone.blush} opacity="0.25" />
        <ellipse cx="192" cy="178" rx="14" ry="9" fill={tone.blush} opacity="0.25" />
        {/* Nose */}
        <path d="M144 172 Q150 180 156 172" fill="none" stroke="#9d6a5f" strokeWidth="2.5" strokeLinecap="round" />
        {/* Mouth — straight/slight smile */}
        <path d="M132 200 Q150 212 168 200" fill="none" stroke="#8a4f45" strokeWidth="3.5" strokeLinecap="round" />
        {/* Neck */}
        <rect x="130" y="238" width="40" height="30" rx="14" fill={tone.skin} />
      </g>
    );
  }

  // Female face — softer oval
  return (
    <g>
      <ellipse cx="70" cy="160" rx="15" ry="20" fill={tone.skin} />
      <ellipse cx="230" cy="160" rx="15" ry="20" fill={tone.skin} />
      <ellipse cx="150" cy="155" rx="82" ry="96" fill={tone.skin} />
      {/* Rosy blush */}
      <ellipse cx="106" cy="178" rx="14" ry="9" fill={tone.blush} opacity="0.38" />
      <ellipse cx="194" cy="178" rx="14" ry="9" fill={tone.blush} opacity="0.38" />
      {/* Nose */}
      <path d="M148 166 Q150 172 152 166" fill="none" stroke="#9d6a5f" strokeWidth="2.4" strokeLinecap="round" />
      {/* Lips — fuller */}
      <path d="M136 198 Q143 207 150 204 Q157 207 164 198 Q157 194 150 196 Q143 194 136 198Z" fill="#e07a7a" />
      {/* Neck */}
      <rect x="128" y="236" width="44" height="28" rx="16" fill={tone.skin} />
    </g>
  );
}
