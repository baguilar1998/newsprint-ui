import { Button, Popover, SiteHeader } from "newsprint-ui";

export default function Account() {
  return (
    <SiteHeader
      name={<a href="#front">Proof</a>}
      actions={
        <>
          <Button popoverTarget="account">Account</Button>
          <Popover id="account" label="Your account">
            <ul>
              <li>
                <a href="#saved">Saved stories</a>
              </li>
              <li>
                <a href="#letters">Newsletters</a>
              </li>
              <li>
                <a href="#settings">Settings</a>
              </li>
              <li>
                <button type="button">Sign out</button>
              </li>
            </ul>
          </Popover>
        </>
      }
    >
      <a href="#stories">Stories</a>
      <a href="#works">Works</a>
      <a href="#shows">Shows</a>
    </SiteHeader>
  );
}
