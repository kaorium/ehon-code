import { Link } from "@void/react";
import "./Header.css";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__brand">
        <Link href="/" className="site-header__logo">
          えほんコード
        </Link>
        <span className="site-header__tagline">楽しく学べるプログラミング</span>
      </div>

      <nav aria-label="メインナビゲーション">
        <Link href="/courses" className="site-header__nav-link">
          コース一覧
        </Link>
      </nav>
    </header>
  );
}
