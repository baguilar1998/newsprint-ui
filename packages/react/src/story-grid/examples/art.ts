const print = (width: number, height: number, shapes: string) => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${shapes}</svg>`,
  )}`,
  width,
  height,
});

export const quilt = print(
  300,
  300,
  `<path fill="#f6b3c4" d="M0 0h300v300H0z"/>
  <path fill="#171717" d="M0 0h100v100zM100 100h100v100zM200 200h100v100z"/>
  <path fill="#f6d55c" d="M200 0h100v100zM0 200h100v100z"/>
  <path fill="#fff" d="M100 0h100v100zM0 100h100v100zM200 100h100v100zM100 200h100v100z"/>`,
);

export const hills = print(
  480,
  300,
  `<path fill="#a2d3c9" d="M0 0h480v300H0z"/>
  <circle cx="350" cy="90" r="45" fill="#f3a36d"/>
  <path fill="#a3d7b1" d="M0 300a200 170 0 0 1 400 0z"/>
  <path fill="#171717" d="M240 300a160 90 0 0 1 320 0z"/>`,
);

export const stair = print(
  210,
  300,
  `<path fill="#cdcdc6" d="M0 0h210v300H0z"/>
  <path fill="#171717" d="M210 60v240H30v-60h45v-60h45v-60h45V60z"/>
  <path fill="#efb25c" d="M30 40h50v80H30z"/>`,
);

export const fruit = print(
  400,
  300,
  `<path fill="#a9c8f7" d="M0 0h400v300H0z"/>
  <path fill="#cbbca6" d="M0 210h400v90H0z"/>
  <circle cx="130" cy="170" r="65" fill="#f3a36d"/>
  <circle cx="245" cy="180" r="55" fill="#d2dd66"/>
  <circle cx="325" cy="200" r="35" fill="#171717"/>`,
);
