import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "katex/dist/katex.min.css";
import "./index.css";
import "./article-landscape.css";
import "./article-portrait.css";
import App from "./App.tsx";

// 라우터가 첫 주소를 읽기 전에 복구용 값만 지운다. 절 이동과 뒤로가기에 값이 남지 않는다.
const startupURL = new URL(window.location.href);
if (startupURL.searchParams.has("__asset_retry")) {
  startupURL.searchParams.delete("__asset_retry");
  try {
    window.history.replaceState(window.history.state, "", startupURL.href);
  } catch {
    // 방문 기록을 수정하지 못하는 환경에서도 본문은 계속 연다.
  }
}

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("App root element was not found");

// 정적 route의 읽기 본문은 React가 실제 DOM을 만든 뒤에만 숨깁니다.
// Script가 차단되거나 첫 render 전에 실패하면 fallback을 그대로 남깁니다.
const revealInteractiveApp = () => {
  if (!rootElement.firstElementChild) return;
  document.documentElement.classList.add("js-enabled");
  observer.disconnect();
};
const observer = new MutationObserver(revealInteractiveApp);
observer.observe(rootElement, { childList: true });

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
revealInteractiveApp();
