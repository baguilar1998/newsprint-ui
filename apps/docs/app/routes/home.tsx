import "../home/home.css";
import { Hero } from "../home/hero.tsx";
import { NotAnApp } from "../home/not-an-app.tsx";
import { Reasons } from "../home/reasons.tsx";

export default function HomePage() {
  return (
    <div className="page home">
      <Hero />
      <Reasons />
      <NotAnApp />
    </div>
  );
}
