import "@fontsource/archivo/600.css";
import "newsprint-ui/styles.css";
import "newsprint-ui/categories.css";
import "newsprint-ui/themes/bevy.css";
import { createRoot } from "react-dom/client";
import { App } from "./app";

const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
