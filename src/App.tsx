import { Fragment, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import CategoryPage from "@/pages/CategoryPage";
import ArticlePage from "@/pages/ArticlePage";
import DomainPage from "@/pages/DomainPage";
import LegacyRouteRedirect from "@/pages/LegacyRouteRedirect";
import { DOMAIN_META } from "@/content/domains";
import InternalLinkBridge from "@/components/InternalLinkBridge";
import RouteScrollReset from "@/components/RouteScrollReset";
import { STANDALONE_PAGES } from "@/content/standalone-pages";
import { lazyWithReload } from "@/lib/lazy-with-reload";

/**
 * 글 계약 밖의 독립 페이지. 경로 목록은 standalone-pages.ts가 정본이고, 여기서는 경로마다 화면 컴포넌트만 잇습니다.
 * `/cs/ai/map`처럼 세 조각 주소라도 고정 경로라서 `/:category/:article` 동적 라우트보다 먼저 맞습니다.
 */
const STANDALONE_COMPONENTS: Record<string, ReturnType<typeof lazyWithReload>> = {
  "/cs/ai/map": lazyWithReload(() => import("@/pages/AiInferenceMapPage"), "standalone:/cs/ai/map"),
  "/cs/cloud/map": lazyWithReload(() => import("@/pages/NetOpsMapPage"), "standalone:/cs/cloud/map"),
};

/**
 * 대분류 세그먼트는 `:domain` 같은 동적 조각이 아니라 실제 slug로 선언합니다.
 * 동적 조각으로 두면 `/cs/ai`와 예전 주소 `/ai/flash-attention`이 둘 다 두
 * 조각이라 라우터가 구분하지 못합니다.
 */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <InternalLinkBridge />
      <RouteScrollReset />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          {STANDALONE_PAGES.map((page) => {
            const Page = STANDALONE_COMPONENTS[page.path];
            if (!Page) return null;
            return (
              <Route
                key={page.path}
                path={page.path}
                element={
                  <Suspense fallback={<p className="text-muted-foreground animate-pulse">로딩 중...</p>}>
                    <Page />
                  </Suspense>
                }
              />
            );
          })}
          {DOMAIN_META.map((domain) => (
            <Fragment key={domain.slug}>
              <Route
                path={`/${domain.slug}`}
                element={<DomainPage domain={domain.slug} />}
              />
              <Route
                path={`/${domain.slug}/:category`}
                element={<CategoryPage domain={domain.slug} />}
              />
              <Route
                path={`/${domain.slug}/:category/:article`}
                element={<ArticlePage domain={domain.slug} />}
              />
            </Fragment>
          ))}
          {/* 대분류 도입 이전에 공개된 두 조각 주소를 살려 둡니다. */}
          <Route path="/:category" element={<LegacyRouteRedirect />} />
          <Route path="/:category/:article" element={<LegacyRouteRedirect />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
