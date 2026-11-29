import { useLayoutEffect } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import MainPage from "./pages/MainPage";
import AboutPage from "./pages/AboutPage";
import WorkPage from "./pages/WorkPage";
import "./App.css";


/* 페이지 이동 시 스크롤 초기화 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


/* 기존 메인 + 어바웃 페이지 */
function HomePage() {
  return (
    <main className="page-container">
      <section className="main-wrapper">
        <MainPage />
      </section>

      <section className="about-wrapper">
        <AboutPage />
      </section>
    </main>
  );
}


/* 페이지 연결 */
function App() {
  return (
    <HashRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;