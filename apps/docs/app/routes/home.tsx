import "../home/home.css";
import { BreakIt } from "../home/break-it.tsx";
import { Hero } from "../home/hero.tsx";
import { Reasons } from "../home/reasons.tsx";

export default function HomePage() {
  return (
    <div className="page home">
      <Hero />
      <Reasons />
      <BreakIt />
    </div>
  );
}
