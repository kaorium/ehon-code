import { Link } from "@void/react";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <div className="site-footer__brand-content">
              <Link href="/" className="site-footer__logo">
                えほんコード
              </Link>

              <p className="site-footer__description">
                絵本のように、楽しく
                <br />
                プログラミングを学ぼう。
              </p>
            </div>
          </div>

          <div className="site-footer__group">
            <h2 className="site-footer__heading">学習する</h2>

            <ul className="site-footer__list">
              <li>
                <Link href="/courses" className="site-footer__link">
                  コース一覧
                </Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__group">
            <h2 className="site-footer__heading">サービス</h2>

            <ul className="site-footer__list">
              <li>利用規約</li>
              <li>プライバシーポリシー</li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <small className="site-footer__copyright">© 2026 えほんコード</small>
        </div>
      </div>
    </footer>
  );
}
