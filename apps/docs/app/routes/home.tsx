import "../home/home.css";
import { Hero } from "../home/hero.tsx";
import { Parts } from "../home/parts.tsx";
import { Reasons } from "../home/reasons.tsx";

export default function HomePage() {
  return (
    <div className="page home">
      <Hero />
      <Reasons />
      <Parts />
    </div>
  );
}
