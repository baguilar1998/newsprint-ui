import type { CSSProperties } from "react";

/** Every shape is drawn 100 wide around its middle, and a scene places it: x, y, width, height, turn. */
type Place = [x: number, y: number, width: number, height?: number, turn?: number];

const shapes = {
  blue: <path d="M-50-50h100v100H-50z" data-np-block="blue" />,
  pink: <path d="M-50-50h100v100H-50z" data-np-block="pink" />,
  lime: <path d="M-50-50h100v100H-50z" data-np-block="lime" />,
  teal: <path d="M-50-50h100a100 100 0 0 1-100 100z" data-np-block="teal" />,
  green: <path d="M0-50l50 100H-50z" data-np-block="green" />,
  orange: <path d="M-50 25a50 50 0 0 1 100 0z" data-np-block="orange" />,
  yellow: <circle r="50" data-np-block="yellow" />,
  first: <path d="M-50-50h100v100H-50z" />,
  second: <path d="M-50-50h100v100H-50z" />,
  third: <path d="M-50-50h100v100H-50z" />,
  dot: <circle r="50" />,
};

type Shape = keyof typeof shapes;
export type Scene = Partial<Record<Shape, Place>>;

function move([x, y, width, height = width, turn = 0]: Place) {
  return `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${width / 100}, ${height / 100})`;
}

interface WallProps {
  scene: Scene;
  width: number;
  height: number;
}

/** A shape that a scene leaves out shrinks away where it is. */
export function Wall({ scene, width, height }: WallProps) {
  return (
    <svg aria-hidden="true" className="wall" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMaxYMin slice">
      {(Object.keys(shapes) as Shape[]).map((name, index) => (
        <g
          key={name}
          className="wall-shape"
          style={{ transform: move(scene[name] ?? [width / 2, height / 2, 0]), "--order": index } as CSSProperties}
        >
          {shapes[name]}
        </g>
      ))}
    </svg>
  );
}
