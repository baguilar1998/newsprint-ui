import { buttonClass } from "newsprint-ui";

export default function LinkThatLooksLikeAButton() {
  return (
    <a
      className={buttonClass({ variant: "main" })}
      href="#visit"
    >
      Plan your visit
    </a>
  );
}
