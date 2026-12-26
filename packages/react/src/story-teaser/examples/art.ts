const print = (width: number, height: number, shapes: string) => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" viewBox="0 0 ${width} ${height}">${shapes}</svg>`,
  )}`,
  width,
  height,
});

export const tide = print(
  480,
  320,
  `<path fill="#f6d55c" d="M0 0h480v320H0z"/>
  <circle cx="340" cy="120" r="62" fill="#fff"/>
  <path fill="#171717" d="M0 190a60 60 0 0 1 120 0 60 60 0 0 1 120 0 60 60 0 0 1 120 0 60 60 0 0 1 120 0v130H0z"/>
  <path fill="#a2d3c9" d="M0 260a60 60 0 0 1 120 0 60 60 0 0 1 120 0 60 60 0 0 1 120 0 60 60 0 0 1 120 0v60H0z"/>`,
);

export const jug = print(
  300,
  300,
  `<path fill="#a9c8f7" d="M0 0h300v300H0z"/>
  <path fill="#f3a36d" d="M0 230h300v70H0z"/>
  <path fill="#171717" d="M95 70h90l20 60v110H75V130z"/>
  <path fill="none" stroke="#171717" stroke-width="14" d="M200 110a42 42 0 0 1 0 84"/>
  <circle cx="250" cy="222" r="24" fill="#d2dd66"/>`,
);

export const loom = print(
  210,
  300,
  `<path fill="#f6b3c4" d="M0 0h210v300H0z"/>
  <path fill="#171717" d="M20 0h20v300H20zM70 0h20v300H70zM120 0h20v300h-20zM170 0h20v300h-20z"/>
  <path fill="#fff" d="M0 40h210v30H0z"/>
  <path fill="#a3d7b1" d="M0 120h210v50H0z"/>
  <path fill="#f3a36d" d="M0 220h210v80H0z"/>`,
);
