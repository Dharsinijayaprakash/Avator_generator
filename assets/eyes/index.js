export const eyesOptions = [
  {
    id: "eyes-1",
    label: "Bright Dot",
    tooltip: "Round cheerful eyes",
    swatch: "radial-gradient(circle at 35% 35%, #ffffff, #8fb6ff)",
  },
  {
    id: "eyes-2",
    label: "Half Moon",
    tooltip: "Smiling crescent eyes",
    swatch: "linear-gradient(135deg, #fcd5ce, #9aa7ff)",
  },
  {
    id: "eyes-3",
    label: "Sparkle Oval",
    tooltip: "Soft oval with shine",
    swatch: "radial-gradient(circle at 35% 35%, #ffffff, #7bb8ff)",
  },
  {
    id: "eyes-4",
    label: "Cool Liner",
    tooltip: "Sharp and stylish expression",
    swatch: "linear-gradient(135deg, #e8f3ff, #7f89d6)",
  },
  {
    id: "eyes-5",
    label: "Sleepy Cute",
    tooltip: "Relaxed and dreamy",
    swatch: "linear-gradient(135deg, #f3dbff, #8ea0d8)",
  },
];

export function EyesLayer({ id, gender = "female" }) {
  const maleStyles = {
    // Round eyes, flat brow
    "eyes-1": (
      <>
        <circle cx="118" cy="152" r="11" fill="#ffffff" />
        <circle cx="182" cy="152" r="11" fill="#ffffff" />
        <circle cx="118" cy="152" r="6" fill="#3a4e9e" />
        <circle cx="182" cy="152" r="6" fill="#3a4e9e" />
        <circle cx="115" cy="149" r="2" fill="#ffffff" />
        <circle cx="179" cy="149" r="2" fill="#ffffff" />
        {/* Flat thick brows */}
        <path d="M104 136 Q118 131 132 136" stroke="#4a3228" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M168 136 Q182 131 196 136" stroke="#4a3228" strokeWidth="4" strokeLinecap="round" fill="none" />
      </>
    ),
    // Squinting / half-closed
    "eyes-2": (
      <>
        <path d="M104 152 Q118 162 132 152" stroke="#3a3050" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M168 152 Q182 162 196 152" stroke="#3a3050" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Straight brows */}
        <path d="M104 138 L132 136" stroke="#4a3228" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M168 138 L196 136" stroke="#4a3228" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </>
    ),
    // Oval eyes
    "eyes-3": (
      <>
        <ellipse cx="118" cy="152" rx="12" ry="9" fill="#ffffff" />
        <ellipse cx="182" cy="152" rx="12" ry="9" fill="#ffffff" />
        <ellipse cx="118" cy="152" rx="6" ry="7" fill="#2e5aaa" />
        <ellipse cx="182" cy="152" rx="6" ry="7" fill="#2e5aaa" />
        <circle cx="115" cy="149" r="2" fill="#ffffff" />
        <circle cx="179" cy="149" r="2" fill="#ffffff" />
        <path d="M104 138 Q118 132 132 138" stroke="#4a3228" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M168 138 Q182 132 196 138" stroke="#4a3228" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </>
    ),
    // Sharp angular
    "eyes-4": (
      <>
        <path d="M104 150 L136 145 L132 160 L104 158Z" fill="#ffffff" />
        <path d="M196 150 L164 145 L168 160 L196 158Z" fill="#ffffff" />
        <circle cx="122" cy="154" r="5" fill="#2d3a7a" />
        <circle cx="178" cy="154" r="5" fill="#2d3a7a" />
        {/* Angular brows */}
        <path d="M104 138 L136 133" stroke="#3a2820" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M196 138 L164 133" stroke="#3a2820" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </>
    ),
    // Tired / droopy
    "eyes-5": (
      <>
        <ellipse cx="118" cy="156" rx="11" ry="6" fill="#ffffff" />
        <ellipse cx="182" cy="156" rx="11" ry="6" fill="#ffffff" />
        <path d="M107 156 Q118 163 129 156" stroke="#5060a0" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M171 156 Q182 163 193 156" stroke="#5060a0" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M104 142 Q118 138 132 142" stroke="#4a3228" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M168 142 Q182 138 196 142" stroke="#4a3228" strokeWidth="3" strokeLinecap="round" fill="none" />
      </>
    ),
  };

  const femaleStyles = {
    // Round with lashes
    "eyes-1": (
      <>
        <circle cx="118" cy="152" r="12" fill="#ffffff" />
        <circle cx="182" cy="152" r="12" fill="#ffffff" />
        <circle cx="118" cy="152" r="7" fill="#4b5fae" />
        <circle cx="182" cy="152" r="7" fill="#4b5fae" />
        <circle cx="115" cy="149" r="2" fill="#ffffff" />
        <circle cx="179" cy="149" r="2" fill="#ffffff" />
        {/* Lashes */}
        <path d="M106 142 Q108 138 110 142" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M112 140 Q114 136 116 140" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M118 139 Q120 135 122 139" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M124 140 Q126 136 128 140" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M170 140 Q172 136 174 140" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M176 139 Q178 135 180 139" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M182 139 Q184 135 186 139" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M188 140 Q190 136 192 140" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Arched brow */}
        <path d="M104 137 Q118 129 132 137" stroke="#66413a" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M168 137 Q182 129 196 137" stroke="#66413a" strokeWidth="3" strokeLinecap="round" fill="none" />
      </>
    ),
    // Crescent smiling
    "eyes-2": (
      <>
        <path d="M102 154 Q118 170 134 154" stroke="#4b3b4f" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M166 154 Q182 170 198 154" stroke="#4b3b4f" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M102 138 Q118 130 134 138" stroke="#7f5f87" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M166 138 Q182 130 198 138" stroke="#7f5f87" strokeWidth="3" strokeLinecap="round" fill="none" />
      </>
    ),
    // Sparkle oval with lashes
    "eyes-3": (
      <>
        <ellipse cx="118" cy="152" rx="13" ry="10" fill="#ffffff" />
        <ellipse cx="182" cy="152" rx="13" ry="10" fill="#ffffff" />
        <ellipse cx="118" cy="152" rx="7" ry="8" fill="#4264b6" />
        <ellipse cx="182" cy="152" rx="7" ry="8" fill="#4264b6" />
        <circle cx="115" cy="149" r="2.5" fill="#ffffff" />
        <circle cx="179" cy="149" r="2.5" fill="#ffffff" />
        {/* Lashes */}
        <path d="M108 143 Q110 139 112 143" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M116 141 Q118 137 120 141" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M124 143 Q126 139 128 143" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M172 143 Q174 139 176 143" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M180 141 Q182 137 184 141" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M188 143 Q190 139 192 143" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
      </>
    ),
    // Liner with cat-eye
    "eyes-4": (
      <>
        <path d="M102 150 L136 145 L132 160 L102 158Z" fill="#ffffff" />
        <path d="M198 150 L164 145 L168 160 L198 158Z" fill="#ffffff" />
        <circle cx="122" cy="154" r="5" fill="#394d96" />
        <circle cx="178" cy="154" r="5" fill="#394d96" />
        {/* Cat-eye flick */}
        <path d="M102 145 Q118 136 136 145 L140 140" stroke="#2d375f" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M198 145 Q182 136 164 145 L160 140" stroke="#2d375f" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
    // Sleepy with lashes
    "eyes-5": (
      <>
        <ellipse cx="118" cy="156" rx="12" ry="7" fill="#ffffff" />
        <ellipse cx="182" cy="156" rx="12" ry="7" fill="#ffffff" />
        <path d="M106 156 Q118 164 130 156" stroke="#6572a6" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M170 156 Q182 164 194 156" stroke="#6572a6" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M102 142 Q118 136 134 142" stroke="#7e5d7e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M166 142 Q182 136 198 142" stroke="#7e5d7e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Lashes */}
        <path d="M108 149 Q110 145 112 149" stroke="#2a1a1a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M116 148 Q118 144 120 148" stroke="#2a1a1a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M124 149 Q126 145 128 149" stroke="#2a1a1a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M172 149 Q174 145 176 149" stroke="#2a1a1a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M180 148 Q182 144 184 148" stroke="#2a1a1a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M188 149 Q190 145 192 149" stroke="#2a1a1a" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </>
    ),
  };

  const styles = gender === "male" ? maleStyles : femaleStyles;
  return <g>{styles[id] || styles["eyes-1"]}</g>;
}
