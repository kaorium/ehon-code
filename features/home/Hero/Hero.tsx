import { Link } from "@void/react";
import { ChevronRight, Play } from "lucide-react";
import mainVisual from "../../../assets/images/home/main-visual.svg";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <p className="hero__tagline">絵本でやさしく学ぶ</p>

        <h1 id="hero-title" className="hero__title">
          コードの世界へ、
          <br />
          絵本をひらこう
        </h1>

        <p className="hero__description">
          むずかしそうな技術も、<span className="hero__phrase">イラストでもっと身近に。</span>
          <br />
          自分のペースで、<span className="hero__phrase">少しずつ学んでいこう。</span>
        </p>

        <Link href="/courses" className="hero__cta">
          <span className="hero__cta-icon" aria-hidden="true">
            <Play size={12} fill="currentColor" strokeWidth={0} />
          </span>
          学習をはじめる
          <ChevronRight size={20} aria-hidden="true" />
        </Link>

        <img className="hero__visual" src={mainVisual} alt="" width={1223} height={690} />
      </div>
    </section>
  );
}
