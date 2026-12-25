import type { ReactNode } from "react";

const looks = [
  { name: "Newsprint, light", theme: "default", scheme: "light", block: "blue" },
  { name: "Newsprint, dark", theme: "default", scheme: "dark", block: "blue" },
  { name: "Bevy, light", theme: "bevy", scheme: "light", block: "gin" },
  { name: "Bevy, dark", theme: "bevy", scheme: "dark", block: "gin" },
];

export function EveryLook({ children }: { children: (place: string) => ReactNode }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(24rem, 40%)), 1fr))",
        width: "100%",
      }}
    >
      {looks.map(({ name, theme, scheme, block }) => (
        <section key={name} aria-label={name} data-np-theme={theme} data-np-scheme={scheme} style={{ minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              padding: "var(--np-space-8) var(--np-layout-margin) 0",
              font: "var(--np-weight-control) var(--np-text-base) / var(--np-line-height-base) var(--np-font-control)",
              color: "var(--np-color-soft)",
            }}
          >
            {name}
          </p>
          <div style={{ padding: "var(--np-space-6) var(--np-layout-margin)" }}>{children("On the page")}</div>
          <div data-np-block={block} style={{ padding: "var(--np-space-6) var(--np-layout-margin)" }}>
            {children("On a block")}
          </div>
        </section>
      ))}
    </div>
  );
}

export const everyLook = {
  layout: "fullscreen",
  pseudo: { hover: ".is-hover", focusVisible: ".is-focus", active: ".is-pressed" },
};
