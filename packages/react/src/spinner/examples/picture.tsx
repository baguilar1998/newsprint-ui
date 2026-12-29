import { Spinner } from "newsprint-ui";

const place = {
  display: "grid",
  placeItems: "center",
  width: 200,
  aspectRatio: "1",
  background: "var(--np-color-wall)",
};

export default function Picture() {
  return (
    <div style={place}>
      <Spinner
        variant="print"
        hideText
        loadingText="Loading the picture…"
      />
    </div>
  );
}
