export const accessoriesOptions = [
  {
    id: "accessory-1",
    label: "None",
    tooltip: "No extra accessory",
    swatch: "linear-gradient(135deg, #f5f4f7, #e8e7ee)",
  },
  {
    id: "accessory-2",
    label: "Glasses",
    tooltip: "Stylish glasses",
    swatch: "linear-gradient(135deg, #ccd6e7, #9ba7bf)",
  },
  {
    id: "accessory-3",
    label: "Hair Clip / Cap",
    tooltip: "Fun head accessory",
    swatch: "linear-gradient(135deg, #ffe59a, #ffd06f)",
  },
  {
    id: "accessory-4",
    label: "Bow / Chain",
    tooltip: "Stylish detail",
    swatch: "linear-gradient(135deg, #ffc4dd, #f2a8cd)",
  },
  {
    id: "accessory-5",
    label: "Headphones",
    tooltip: "Music lover headset",
    swatch: "linear-gradient(135deg, #b4d9ff, #82b7f0)",
  },
];

export function AccessoriesLayer({ id, gender = "female" }) {
  const maleStyles = {
    "accessory-1": null,
    // Sunglasses
    "accessory-2": (
      <>
        <path d="M100 152 L136 148 L136 162 L100 162Z" fill="#2a2a3a" rx="4" />
        <path d="M164 148 L200 152 L200 162 L164 162Z" fill="#2a2a3a" rx="4" />
        <rect x="100" y="148" width="36" height="14" rx="5" fill="#2a2a3a" />
        <rect x="164" y="148" width="36" height="14" rx="5" fill="#2a2a3a" />
        <line x1="136" y1="155" x2="164" y2="155" stroke="#2a2a3a" strokeWidth="4" strokeLinecap="round" />
        {/* Shine */}
        <path d="M106 152 Q112 150 118 152" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <path d="M170 152 Q176 150 182 152" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      </>
    ),
    // Baseball cap
    "accessory-3": (
      <>
        <path d="M72 118 Q80 60 150 56 Q220 60 228 118 L228 130 Q200 112 150 108 Q100 112 72 130Z" fill="#f5c842" />
        {/* Brim */}
        <path d="M72 126 Q60 132 56 140 Q80 136 100 130Z" fill="#e0b030" />
        {/* Cap band */}
        <path d="M76 122 Q150 114 224 122" stroke="#e0b030" strokeWidth="5" fill="none" />
      </>
    ),
    // Chain necklace
    "accessory-4": (
      <>
        <path d="M110 232 Q150 248 190 232" fill="none" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 3" />
        <circle cx="150" cy="246" r="5" fill="#d4af37" />
        <circle cx="150" cy="246" r="3" fill="#f0d060" />
      </>
    ),
    // Earbuds
    "accessory-5": (
      <>
        <circle cx="88" cy="158" r="8" fill="#5f74ae" />
        <circle cx="212" cy="158" r="8" fill="#5f74ae" />
        <circle cx="88" cy="158" r="4" fill="#89a2e0" />
        <circle cx="212" cy="158" r="4" fill="#89a2e0" />
        <path d="M88 166 Q88 180 96 184" stroke="#5f74ae" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M212 166 Q212 180 204 184" stroke="#5f74ae" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </>
    ),
  };

  const femaleStyles = {
    "accessory-1": null,
    // Round glasses
    "accessory-2": (
      <>
        <circle cx="118" cy="153" r="20" fill="none" stroke="#5f6c88" strokeWidth="4" />
        <circle cx="182" cy="153" r="20" fill="none" stroke="#5f6c88" strokeWidth="4" />
        <line x1="138" y1="153" x2="162" y2="153" stroke="#5f6c88" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
    // Star clip
    "accessory-3": (
      <polygon
        points="98,86 103,96 114,97 106,104 108,115 98,110 88,115 90,104 82,97 93,96"
        fill="#ffd469"
        stroke="#e7b950"
        strokeWidth="2"
      />
    ),
    // Bow
    "accessory-4": (
      <>
        <ellipse cx="126" cy="92" rx="16" ry="10" fill="#f5afce" />
        <ellipse cx="174" cy="92" rx="16" ry="10" fill="#f5afce" />
        <circle cx="150" cy="92" r="9" fill="#e88db6" />
      </>
    ),
    // Headphones
    "accessory-5": (
      <>
        <path d="M96 120 Q150 64 204 120" fill="none" stroke="#5f74ae" strokeWidth="8" strokeLinecap="round" />
        <rect x="86" y="118" width="18" height="42" rx="8" fill="#89a2e0" />
        <rect x="196" y="118" width="18" height="42" rx="8" fill="#89a2e0" />
      </>
    ),
  };

  const styles = gender === "male" ? maleStyles : femaleStyles;
  return <g>{styles[id] ?? null}</g>;
}
