// One drawing for each drink, in the same order as the drinks list
const art = [
  // 0. Zobo: a hibiscus flower
  `<svg viewBox="0 0 100 100">
    <g fill="#ff3d6e" stroke="#ffb3c4" stroke-width="2">
      <ellipse cx="50" cy="26" rx="17" ry="23" />
      <ellipse cx="50" cy="26" rx="17" ry="23" transform="rotate(72 50 50)" />
      <ellipse cx="50" cy="26" rx="17" ry="23" transform="rotate(144 50 50)" />
      <ellipse cx="50" cy="26" rx="17" ry="23" transform="rotate(216 50 50)" />
      <ellipse cx="50" cy="26" rx="17" ry="23" transform="rotate(288 50 50)" />
    </g>
    <circle cx="50" cy="50" r="11" fill="#ffd23f" />
  </svg>`,

  // 1. Chapman: an orange slice
  `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="47" fill="#ffa41b" />
    <circle cx="50" cy="50" r="40" fill="#fff1c9" />
    <circle cx="50" cy="50" r="34" fill="#ffbe2e" />
    <path d="M50 16 V84 M16 50 H84 M26 26 L74 74 M74 26 L26 74" stroke="#fff1c9" stroke-width="4" />
    <circle cx="50" cy="50" r="6" fill="#fff1c9" />
  </svg>`,

  // 2. Kunu: a piece of ginger
  `<svg viewBox="0 0 100 100">
    <path d="M14 62 Q8 45 26 44 Q34 42 36 30 Q38 14 51 18 Q62 22 56 38 Q62 46 74 38 Q90 30 93 46 Q94 60 76 62 Q66 66 68 76 Q70 90 55 88 Q42 86 44 72 Q22 78 14 62 Z"
          fill="#d9a45b" stroke="#7a4f1d" stroke-width="4" />
    <path d="M26 54 Q32 60 30 68 M48 30 Q55 33 56 30 M72 46 Q78 52 76 58 M50 74 Q56 72 62 76"
          fill="none" stroke="#7a4f1d" stroke-width="3" />
  </svg>`,

  // 3. Tigernut: a ridged brown nut
  `<svg viewBox="0 0 100 100">
    <g transform="rotate(30 50 50)">
      <ellipse cx="50" cy="50" rx="30" ry="42" fill="#80491f" stroke="#3b2008" stroke-width="4" />
      <path d="M23 34 Q50 46 77 34 M21 52 Q50 64 79 52 M26 70 Q50 80 74 70"
            fill="none" stroke="#d8ab74" stroke-width="4" />
    </g>
  </svg>`,
];
