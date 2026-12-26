import { SiteFooter } from "newsprint-ui";

export default function ManyLinks() {
  return (
    <SiteFooter name="Proof" label="All pages">
      <ul>
        <li>
          <a href="#about">About us</a>
        </li>
        <li>
          <a href="#visit">Visit</a>
        </li>
        <li>
          <a href="#shop">Shop</a>
        </li>
        <li>
          <a href="#press">Press</a>
        </li>
        <li>
          <a href="#jobs">Jobs</a>
        </li>
        <li>
          <a href="#access">Accessibility</a>
        </li>
        <li>
          <a href="#terms">Terms</a>
        </li>
        <li>
          <a href="#privacy">Privacy</a>
        </li>
      </ul>
    </SiteFooter>
  );
}
