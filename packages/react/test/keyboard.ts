import { server, userEvent } from "vitest/browser";

const isSafariOnMac = server.browser === "webkit" && server.platform === "darwin";

/** Safari on a Mac only moves to buttons with Option and Tab, unless its Tab setting is on. */
export const pressTab = () => (isSafariOnMac ? userEvent.keyboard("{Alt>}{Tab}{/Alt}") : userEvent.tab());
