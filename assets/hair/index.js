export const hairOptions = [
  {
    id: "hair-1",
    label: "Style 1",
    tooltip: "Classic natural style",
    swatch: "linear-gradient(135deg, #5d3f30, #7a5742)",
  },
  {
    id: "hair-2",
    label: "Style 2",
    tooltip: "Smooth sleek cut",
    swatch: "linear-gradient(135deg, #1f1f24, #383842)",
  },
  {
    id: "hair-3",
    label: "Style 3",
    tooltip: "Playful voluminous look",
    swatch: "linear-gradient(135deg, #9a6037, #b57b52)",
  },
  {
    id: "hair-4",
    label: "Style 4",
    tooltip: "Short and stylish",
    swatch: "linear-gradient(135deg, #8a4455, #a85d71)",
  },
  {
    id: "hair-5",
    label: "Style 5",
    tooltip: "Fun color pop",
    swatch: "linear-gradient(135deg, #5db4a2, #7acbb7)",
  },
];

const colors = {
  "hair-1": "#6c4a39",
  "hair-2": "#2a2a2e",
  "hair-3": "#ad7348",
  "hair-4": "#965467",
  "hair-5": "#68c0af",
};

export function HairLayer({ id, gender = "female" }) {
  const color = colors[id] || colors["hair-1"];

  const maleStyles = {
    // Short side-part
    "hair-1": (
      <>
        <path d="M76 100 Q82 50 150 46 Q218 50 224 100 L224 130 Q200 108 150 104 Q100 108 76 130Z" fill={color} />
        <path d="M76 100 Q90 80 130 88" stroke={color} strokeWidth="10" strokeLinecap="round" fill="none" />
      </>
    ),
    // Slicked back
    "hair-2": (
      <>
        <path d="M72 108 Q78 48 150 42 Q222 48 228 108 L228 128 Q200 100 150 96 Q100 100 72 128Z" fill={color} />
        <path d="M90 72 Q150 60 210 72" stroke={color} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.5" />
      </>
    ),
    // Curly/afro top
    "hair-3": (
      <>
        <circle cx="110" cy="80" r="28" fill={color} />
        <circle cx="150" cy="64" r="32" fill={color} />
        <circle cx="190" cy="80" r="28" fill={color} />
        <ellipse cx="150" cy="108" rx="76" ry="36" fill={color} />
      </>
    ),
    // Buzz cut / fade
    "hair-4": (
      <>
        <path d="M80 112 Q84 56 150 50 Q216 56 220 112 L220 126 Q196 110 150 108 Q104 110 80 126Z" fill={color} />
        <ellipse cx="150" cy="108" rx="70" ry="18" fill={color} opacity="0.6" />
      </>
    ),
    // Spiky / quiff
    "hair-5": (
      <>
        <path d="M80 118 Q86 58 150 50 Q214 58 220 118 L220 136 Q196 112 150 108 Q104 112 80 136Z" fill={color} />
        <path d="M130 80 L138 52 L146 80" fill={color} />
        <path d="M144 76 L152 44 L160 76" fill={color} />
        <path d="M158 80 L166 54 L174 80" fill={color} />
      </>
    ),
  };

  const femaleStyles = {
    // Wavy long
    "hair-1": (
      <>
        <path d="M68 128 Q80 38 152 34 Q225 38 232 132 L232 156 Q212 120 183 116 Q165 112 150 96 Q137 112 118 116 Q88 120 68 156Z" fill={color} />
        <path d="M80 140 Q85 190 108 214" stroke={color} strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M220 142 Q216 190 192 216" stroke={color} strokeWidth="14" strokeLinecap="round" fill="none" />
      </>
    ),
    // Straight long
    "hair-2": (
      <>
        <path d="M64 128 Q74 42 150 34 Q227 42 236 130 L236 188 Q220 160 203 152 Q185 145 170 124 Q160 108 150 88 Q141 109 130 124 Q115 145 96 152 Q80 160 64 188Z" fill={color} />
        <rect x="74" y="170" width="18" height="48" rx="9" fill={color} />
        <rect x="208" y="170" width="18" height="48" rx="9" fill={color} />
      </>
    ),
    // Curly
    "hair-3": (
      <>
        <circle cx="102" cy="82" r="34" fill={color} />
        <circle cx="148" cy="68" r="39" fill={color} />
        <circle cx="196" cy="82" r="34" fill={color} />
        <ellipse cx="150" cy="118" rx="88" ry="46" fill={color} />
      </>
    ),
    // Bob with bangs
    "hair-4": (
      <>
        <path d="M68 120 Q76 48 150 44 Q226 48 232 120 L232 174 Q208 148 184 146 Q170 144 155 130 Q146 144 128 146 Q95 151 68 174Z" fill={color} />
        <path d="M92 94 Q130 124 170 96" stroke="#cf8ea2" strokeWidth="5" opacity="0.32" strokeLinecap="round" />
      </>
    ),
    // Mint/colorful
    "hair-5": (
      <>
        <path d="M68 132 Q76 52 150 42 Q227 52 234 132 L234 154 Q192 120 151 111 Q109 120 68 154Z" fill={color} />
        <path d="M106 64 Q120 88 120 112" stroke="#9be2d4" strokeWidth="8" strokeLinecap="round" />
        <path d="M194 64 Q180 88 180 112" stroke="#9be2d4" strokeWidth="8" strokeLinecap="round" />
      </>
    ),
  };

  const styles = gender === "male" ? maleStyles : femaleStyles;
  return <g>{styles[id] || styles["hair-1"]}</g>;
}
