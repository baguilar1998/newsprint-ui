import { Button, Drawer, SiteHeader } from "newsprint-ui";
import { useState } from "react";

export default function MenuExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <SiteHeader
        name={<a href="#front">Proof</a>}
        actions={
          <Button onClick={() => setOpen(true)}>
            Menu
          </Button>
        }
      >
        <a href="#stories">Stories</a>
        <a href="#works">Works</a>
        <a href="#shows">Shows</a>
      </SiteHeader>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Menu"
      >
        <nav aria-label="All sections">
          <ul>
            <li>
              <a href="#stories" aria-current="page">
                Stories
              </a>
            </li>
            <li>
              <a href="#works">Works</a>
            </li>
            <li>
              <a href="#shows">Shows</a>
            </li>
            <li>
              <a href="#interviews">Interviews</a>
            </li>
            <li>
              <a href="#photography">Photography</a>
            </li>
          </ul>
          <ul>
            <li>
              <a href="#newsletter">Newsletter</a>
            </li>
            <li>
              <a href="#about">About Proof</a>
            </li>
          </ul>
        </nav>
      </Drawer>
    </>
  );
}
