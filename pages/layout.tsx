import type { ReactNode } from "react";
import { Header } from "../shared/components/Header/Header";
import { Footer } from "../shared/components/Footer/Footer";
import "./global.css";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="app-layout">
      <Header />
      <div className="app-layout__content">{children}</div>
      <Footer />
    </div>
  );
}
