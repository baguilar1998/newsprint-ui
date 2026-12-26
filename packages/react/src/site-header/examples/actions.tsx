import {
  Button,
  IconButton,
  SearchIcon,
  SiteHeader,
} from "newsprint-ui";

export default function ActionsExample() {
  return (
    <SiteHeader
      name={<a href="#front">Proof</a>}
      label="Main, with buttons"
      actions={
        <>
          <IconButton label="Search" variant="text">
            <SearchIcon />
          </IconButton>
          <Button>Sign in</Button>
        </>
      }
    >
      <a href="#stories">Stories</a>
      <a href="#works" aria-current="true">
        Works
      </a>
      <a href="#shows">Shows</a>
    </SiteHeader>
  );
}
