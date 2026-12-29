const portrait = (width: number, height: number, shapes: string) => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${shapes}</svg>`,
  )}`,
  width,
  height,
});

export const ines = portrait(
  300,
  400,
  `<path fill="#a9c8f7" d="M0 0h300v400H0z"/>
  <path fill="#171717" d="M75 140a75 75 0 0 1 150 0v110H75z"/>
  <path fill="#f3a36d" d="M125 170h50v90h-50z"/>
  <circle cx="150" cy="150" r="52" fill="#f3a36d"/>
  <path fill="#171717" d="M96 142a54 54 0 0 1 108 0q-62 4-78-30-8 24-30 30z"/>
  <path fill="#fff" d="M20 400a130 160 0 0 1 260 0z"/>`,
);

export const marc = portrait(
  300,
  300,
  `<path fill="#f6d55c" d="M0 0h300v300H0z"/>
  <path fill="#8a5a3c" d="M122 160h56v80h-56z"/>
  <circle cx="150" cy="130" r="58" fill="#8a5a3c"/>
  <path fill="#171717" d="M89 118a61 58 0 0 1 122 0q-10-22-32-22h-58q-22 0-32 22zM94 148a57 52 0 0 0 112 0q-10 14-28 14h-56q-18 0-28-14z"/>
  <path fill="#171717" d="M20 300a130 90 0 0 1 260 0z"/>`,
);

export const tomas = portrait(
  400,
  300,
  `<path fill="#a3d7b1" d="M0 0h400v300H0z"/>
  <path fill="#cbbca6" d="M176 160h48v80h-48z"/>
  <circle cx="200" cy="135" r="55" fill="#cbbca6"/>
  <path fill="#5b5b58" d="M140 122a60 56 0 0 1 116-18q-30 14-62 8-22-4-34 26l-12 8z"/>
  <path fill="#f6b3c4" d="M80 300a120 88 0 0 1 240 0z"/>`,
);
