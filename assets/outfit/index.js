export const outfitOptions = [
  {
    id: "outfit-1",
    label: "Outfit 1",
    tooltip: "Casual everyday look",
    swatch: "linear-gradient(135deg, #9fd8c4, #79c7ad)",
  },
  {
    id: "outfit-2",
    label: "Outfit 2",
    tooltip: "Bright and fun style",
    swatch: "linear-gradient(135deg, #ffc7b4, #f4a68b)",
  },
  {
    id: "outfit-3",
    label: "Outfit 3",
    tooltip: "Cool layered look",
    swatch: "linear-gradient(135deg, #aac8ff, #89abf0)",
  },
  {
    id: "outfit-4",
    label: "Outfit 4",
    tooltip: "Soft and playful fit",
    swatch: "linear-gradient(135deg, #d8c8ff, #b9a8ef)",
  },
  {
    id: "outfit-5",
    label: "Outfit 5",
    tooltip: "Warm gradient style",
    swatch: "linear-gradient(135deg, #ffd6a0, #ffb878)",
  },
];

export function OutfitLayer({ id, gender = "female" }) {
  const maleStyles = {
    // Hoodie
    "outfit-1": (
      <>
        <path d="M50 296 Q60 230 116 218 L184 218 Q240 230 250 296Z" fill="#6ab8a0" />
        <path d="M110 218 Q150 252 190 218" fill="#86cbb3" />
        <rect x="136" y="244" width="28" height="52" rx="8" fill="#5aaa90" />
        {/* Hood outline */}
        <path d="M110 218 Q90 200 88 180 Q100 196 116 218" fill="#5aaa90" />
        <path d="M190 218 Q210 200 212 180 Q200 196 184 218" fill="#5aaa90" />
      </>
    ),
    // Polo shirt
    "outfit-2": (
      <>
        <path d="M46 296 Q56 228 110 216 L190 216 Q244 228 254 296Z" fill="#f0a08c" />
        <path d="M118 218 L150 250 L182 218" fill="#ffd3c6" />
        {/* Collar */}
        <path d="M134 216 L150 236 L166 216 L158 212 L150 224 L142 212Z" fill="#e08878" />
      </>
    ),
    // Jacket
    "outfit-3": (
      <>
        <path d="M50 296 Q60 228 114 218 L186 218 Q240 228 250 296Z" fill="#7a9ed8" />
        {/* Lapels */}
        <path d="M114 218 L134 260 L150 240 L166 260 L186 218 L170 214 L150 238 L130 214Z" fill="#5a7ec0" />
        {/* Buttons */}
        <circle cx="150" cy="252" r="3" fill="#4a6aaa" />
        <circle cx="150" cy="268" r="3" fill="#4a6aaa" />
        <circle cx="150" cy="284" r="3" fill="#4a6aaa" />
      </>
    ),
    // Tank top / muscle shirt
    "outfit-4": (
      <>
        <path d="M60 296 Q68 236 112 224 L188 224 Q232 236 240 296Z" fill="#a898db" />
        {/* Wide straps */}
        <path d="M112 224 L120 210 L140 210 L140 224Z" fill="#9888cb" />
        <path d="M188 224 L180 210 L160 210 L160 224Z" fill="#9888cb" />
      </>
    ),
    // Flannel / plaid shirt
    "outfit-5": (
      <>
        <defs>
          <linearGradient id="flannel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0c080" />
            <stop offset="100%" stopColor="#e09858" />
          </linearGradient>
        </defs>
        <path d="M50 296 Q60 230 112 218 L188 218 Q240 230 250 296Z" fill="url(#flannel-grad)" />
        {/* Plaid lines */}
        <line x1="130" y1="218" x2="130" y2="296" stroke="#c07840" strokeWidth="3" opacity="0.4" />
        <line x1="150" y1="218" x2="150" y2="296" stroke="#c07840" strokeWidth="3" opacity="0.4" />
        <line x1="170" y1="218" x2="170" y2="296" stroke="#c07840" strokeWidth="3" opacity="0.4" />
        <line x1="50" y1="248" x2="250" y2="248" stroke="#c07840" strokeWidth="3" opacity="0.3" />
        <line x1="50" y1="272" x2="250" y2="272" stroke="#c07840" strokeWidth="3" opacity="0.3" />
        {/* Collar */}
        <path d="M134 218 L150 238 L166 218" fill="#c07840" opacity="0.6" />
      </>
    ),
  };

  const femaleStyles = {
    // Mint dress / top
    "outfit-1": (
      <>
        <path d="M52 296 Q62 234 114 224 L186 224 Q238 234 248 296Z" fill="#86cbb3" />
        <path d="M108 224 Q150 258 192 224" fill="#a6decf" />
        <rect x="134" y="246" width="32" height="50" rx="10" fill="#79bea8" />
      </>
    ),
    // Crop top + skirt
    "outfit-2": (
      <>
        {/* Crop top */}
        <path d="M90 296 Q94 252 114 240 L186 240 Q206 252 210 296Z" fill="#f7b29f" />
        <path d="M116 242 L150 258 L184 242" fill="#ffd3c6" />
        {/* Skirt flare */}
        <path d="M80 296 Q90 258 114 248 L186 248 Q210 258 220 296Z" fill="#ffc4b0" opacity="0.6" />
      </>
    ),
    // Blouse with collar
    "outfit-3": (
      <>
        <path d="M50 296 Q60 232 114 222 L186 222 Q240 232 250 296Z" fill="#8caeed" />
        {/* Collar bow */}
        <ellipse cx="136" cy="228" rx="12" ry="7" fill="#dbe7ff" />
        <ellipse cx="164" cy="228" rx="12" ry="7" fill="#dbe7ff" />
        <circle cx="150" cy="228" r="7" fill="#aac0f0" />
        {/* Buttons */}
        <circle cx="150" cy="248" r="2.5" fill="#7a9ad8" />
        <circle cx="150" cy="264" r="2.5" fill="#7a9ad8" />
        <circle cx="150" cy="280" r="2.5" fill="#7a9ad8" />
      </>
    ),
    // Sweater
    "outfit-4": (
      <>
        <path d="M48 296 Q58 236 112 224 L188 224 Q242 236 252 296Z" fill="#baa8eb" />
        <path d="M102 260 Q150 234 198 260" stroke="#d8cbf9" strokeWidth="8" fill="none" strokeLinecap="round" />
        {/* Ribbed hem */}
        <path d="M60 284 Q150 278 240 284" stroke="#a898db" strokeWidth="4" fill="none" strokeLinecap="round" />
      </>
    ),
    // Floral / patterned top
    "outfit-5": (
      <>
        <defs>
          <linearGradient id="floral-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd9a8" />
            <stop offset="100%" stopColor="#ffb47f" />
          </linearGradient>
        </defs>
        <path d="M50 296 Q60 234 112 220 L188 220 Q240 234 250 296Z" fill="url(#floral-grad)" />
        {/* Floral dots */}
        <circle cx="120" cy="248" r="5" fill="#f08060" opacity="0.7" />
        <circle cx="140" cy="264" r="4" fill="#e06888" opacity="0.7" />
        <circle cx="160" cy="244" r="5" fill="#f08060" opacity="0.7" />
        <circle cx="178" cy="268" r="4" fill="#e06888" opacity="0.7" />
        <circle cx="130" cy="280" r="4" fill="#f0a060" opacity="0.7" />
        <circle cx="168" cy="282" r="3" fill="#e06888" opacity="0.7" />
      </>
    ),
  };

  const styles = gender === "male" ? maleStyles : femaleStyles;
  return <g>{styles[id] || styles["outfit-1"]}</g>;
}
