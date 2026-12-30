import fs from "node:fs";
import { cloudTermsSeparated, readingPositions } from "./lib/reading-structure.mjs";
import { loadPublicArticleCatalog } from "./lib/public-article-catalog.mjs";

const strict = process.argv.includes("--strict");
const catalog = await loadPublicArticleCatalog();
const articlePage = fs.readFileSync("src/pages/ArticlePage.tsx", "utf8");
const contractView = fs.readFileSync(
  "src/components/ArticleLearningContract.tsx",
  "utf8",
);
const lessonViz = fs.readFileSync(
  "src/components/viz/ArticleLessonFlowViz.tsx",
  "utf8",
);
const animatedControls = fs.readFileSync(
  "src/components/viz/AnimatedSceneControls.tsx",
  "utf8",
);
const stepViz = fs.readFileSync("src/components/ui/step-viz.tsx", "utf8");
const responsiveVizTable = fs.readFileSync(
  "src/components/viz/ResponsiveVizTable.tsx",
  "utf8",
);
const termBreakdown = fs.readFileSync(
  "src/components/articles/term-breakdown.tsx",
  "utf8",
);
const denseTermFlow = fs.readFileSync(
  "src/components/articles/dense-term-flow.tsx",
  "utf8",
);
const progressiveDetail = fs.readFileSync(
  "src/components/articles/progressive-detail.tsx",
  "utf8",
);
const articleOnboarding = fs.readFileSync(
  "src/components/ArticleOnboarding.tsx",
  "utf8",
);
const articleEntryFlow = fs.readFileSync(
  "src/components/viz/ArticleConceptViz.tsx",
  "utf8",
);
const contentBoundary = fs.readFileSync(
  "src/components/articles/content-boundary.tsx",
  "utf8",
);
const globalStyles = fs.readFileSync("src/index.css", "utf8");
const layoutShell = fs.readFileSync("src/components/Layout.tsx", "utf8");
const sidebar = fs.readFileSync("src/components/Sidebar.tsx", "utf8");
const cloudArticle = fs.readFileSync(
  "src/pages/articles/blockchain/filecoin-onchain-cloud/ModernArticle.tsx",
  "utf8",
);
const viewportSensitiveFiles = [];
const wideVizTableFiles = [];
const collectViewportSensitiveFiles = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) collectViewportSensitiveFiles(path);
    else if (/\.(?:css|ts|tsx)$/.test(entry.name)) {
      const source = fs.readFileSync(path, "utf8");
      if (
        /100(?:d|l)?vh/.test(source) ||
        /(?:^|[\s"'])(?:(?:min|max)-)?h-screen(?:[\s"':]|$)/m.test(source)
      ) {
        viewportSensitiveFiles.push(path);
      }
      if (
        path.includes("/viz/") &&
        source.includes("<table") &&
        /min-w-\[(?:3\drem|[4-9]\drem|[4-9]\d{2}px|[1-9]\d{3}px)/.test(source) &&
        !source.includes("ResponsiveVizTable")
      ) {
        wideVizTableFiles.push(path);
      }
    }
  }
};
collectViewportSensitiveFiles("src");

const { primerIndex, onboardingIndex, bodyIndex, reviewIndex } = readingPositions(articlePage);
const introducedStart = contractView.indexOf("이 글 안에서 처음 설명하는 용어");
const introducedSection = contractView.slice(
  introducedStart,
  contractView.indexOf("개념 그래프", introducedStart),
);

const contract = {
  publicArticles: catalog.length,
  entryGuideBeforeBody:
    onboardingIndex !== -1 && bodyIndex !== -1 && onboardingIndex < bodyIndex,
  primerAfterBody:
    primerIndex !== -1 && bodyIndex !== -1 && bodyIndex < primerIndex,
  primerBeforeReview:
    primerIndex !== -1 && reviewIndex !== -1 && primerIndex < reviewIndex,
  namelessEntryGuide:
    articleOnboarding.includes("<ArticleConceptViz flow={flow}") &&
    articleOnboarding.includes("learning?.entryNote") &&
    articleOnboarding.includes("본문을 읽기 전에 이 글이 답하는 질문") &&
    articleOnboarding.includes("data-article-quick-start"),
  globalEntryFlowMap:
    articleEntryFlow.includes('data-viz="article-entry-flow"') &&
    articleEntryFlow.includes("useAnimatedScenes") &&
    articleEntryFlow.includes("flow.nodes.map") &&
    articleEntryFlow.includes("reducedMotion") &&
    articleEntryFlow.includes("autoPlay: false") &&
    articleEntryFlow.includes("keyboardPlayback: false") &&
    articleEntryFlow.includes('aria-keyshortcuts="ArrowLeft ArrowRight"'),
  reviewAfterBody:
    bodyIndex !== -1 && reviewIndex !== -1 && bodyIndex < reviewIndex,
  newLessonVizMounted: contractView.includes("<ArticleLessonFlowViz"),
  newLessonVizMarker: lessonViz.includes('data-viz="lesson-flow-v4"'),
  interactiveStageControl:
    lessonViz.includes('role="tablist"') && lessonViz.includes("setActive"),
  everyConceptBecomesStep:
    lessonViz.includes("stage.concepts.flatMap") &&
    lessonViz.includes("data-concept-step"),
  definitionIntuitionShapeExampleBoundary:
    lessonViz.includes("data-concept-definition") &&
    lessonViz.includes("data-concept-intuition") &&
    lessonViz.includes("data-concept-shape") &&
    lessonViz.includes("data-concept-example") &&
    lessonViz.includes("data-concept-boundary"),
  sceneBeforeFormalTerm:
    lessonViz.indexOf("먼저 볼 장면") !== -1 &&
    lessonViz.indexOf("이 장면의 개념") !== -1 &&
    lessonViz.indexOf("먼저 볼 장면") <
      lessonViz.indexOf("이 장면의 개념"),
  fiveCutProgressiveReveal:
    lessonViz.includes('["장면", "정의", "형태", "예시", "경계"]') &&
    lessonViz.includes("reveal >= 1") &&
    lessonViz.includes("reveal >= 2") &&
    lessonViz.includes("reveal >= 3") &&
    lessonViz.includes("reveal >= 4"),
  overviewMapAlwaysVisible:
    lessonViz.includes("data-lesson-overview-map") &&
    lessonViz.includes("{candidate.concept.label}") &&
    lessonViz.includes("Always-visible map") &&
    lessonViz.includes("data-concept-storyboard"),
  diagramGrammarNotTextCards:
    lessonViz.includes("data-concept-glyph") &&
    lessonViz.includes("data-shape-legend") &&
    lessonViz.includes('type ShapeKind = "input" | "process" | "decision" | "store" | "state"') &&
    lessonViz.includes("<polygon") &&
    lessonViz.includes("<circle") &&
    lessonViz.includes("<ellipse") &&
    lessonViz.includes("<rect") &&
    lessonViz.includes("<FlowShape") &&
    lessonViz.includes("data-flow-arrow") &&
    lessonViz.includes("data-stage-flow-arrow") &&
    lessonViz.includes("strokeDashoffset"),
  fullExplanationVisibleByDefault: lessonViz.includes("useState(4)"),
  compositionAfterConcepts: lessonViz.includes("data-concept-composition"),
  explanatoryPlayback:
    lessonViz.includes("data-viz-play") &&
    lessonViz.includes("useReducedMotion") &&
    lessonViz.includes("window.setTimeout"),
  stableVizControlMarker:
    animatedControls.includes("data-viz-controls") &&
    lessonViz.includes("data-viz-controls"),
  stableVizControlSize:
    animatedControls.includes("min-h-[6.75rem]") &&
    animatedControls.includes("w-[7.75rem]") &&
    lessonViz.includes("w-[8.5rem]"),
  mobileVizViewportFrame:
    globalStyles.includes("@media (max-width: 39.999rem)") &&
    globalStyles.includes('figure[data-viz="modern"]:has([data-viz-controls])') &&
    globalStyles.includes("height: calc(100svh - 5rem) !important") &&
    globalStyles.includes("overflow-y: auto !important") &&
    globalStyles.includes("overscroll-behavior-y: auto") &&
    globalStyles.includes("touch-action: pan-y"),
  mobileVizIntrinsicSvgSizing:
    globalStyles.includes(
      '[data-viz] [data-viz-canvas] svg[class~="w-full"]',
    ) &&
    globalStyles.includes('[data-viz] > [data-viz-canvas] > svg') &&
    globalStyles.includes(
      '[data-viz="step-flow"] > [data-viz-canvas] > div > svg',
    ) &&
    !globalStyles.includes('[data-viz="step-flow"] svg') &&
    !/^\s*\[data-viz\] \[data-viz-canvas\] svg,\s*$/m.test(globalStyles),
  mobileSceneControls:
    animatedControls.includes("data-viz-mobile-controls") &&
    animatedControls.includes("data-viz-desktop-controls") &&
    animatedControls.includes("justify-end") &&
    animatedControls.includes("min-h-11") &&
    animatedControls.includes('aria-label="이전 장면"') &&
    animatedControls.includes('aria-label="다음 장면"') &&
    animatedControls.includes('className="sr-only"') &&
    globalStyles.includes("[data-viz-controls] button") &&
    globalStyles.includes("overflow-wrap: anywhere"),
  mobileStepControls:
    stepViz.includes("data-step-viz-mobile-controls") &&
    stepViz.includes("grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]") &&
    stepViz.includes("overflow-hidden bg-background") &&
    stepViz.includes("sm:overflow-x-auto") &&
    stepViz.includes("[&_svg]:w-full") &&
    !stepViz.includes("↔ 좌우로 살펴보기"),
  mobileVizTables:
    responsiveVizTable.includes("data-viz-mobile-table") &&
    responsiveVizTable.includes("data-viz-desktop-table") &&
    responsiveVizTable.includes("sm:hidden") &&
    responsiveVizTable.includes("hidden overflow-x-auto sm:block") &&
    responsiveVizTable.includes("[overflow-wrap:anywhere]"),
  allWideVizTablesHaveMobileCards: wideVizTableFiles.length === 0,
  mobileLessonControls:
    lessonViz.includes("data-lesson-mobile-controls") &&
    lessonViz.includes("data-lesson-scroll-region") &&
    lessonViz.includes("data-viz-controls") &&
    lessonViz.includes("relative z-20 min-h-[8.25rem] shrink-0 border-t") &&
    lessonViz.includes("개념별 설명 열기") &&
    lessonViz.includes("min-h-11") &&
    lessonViz.includes(
      "grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)]",
    ),
  viewportCappedVizFrame:
    globalStyles.includes('figure[data-viz="modern"]:has([data-viz-controls])') &&
    globalStyles.includes('figure[data-viz="lesson-flow-v4"]') &&
    globalStyles.includes("calc(100svh - 5rem)") &&
    globalStyles.includes("scroll-margin-top: 4rem") &&
    globalStyles.includes("overscroll-behavior-y: auto"),
  stableMobileViewportUnits: viewportSensitiveFiles.length === 0,
  stableMobileDocumentShell:
    layoutShell.includes('className="min-h-svh bg-background overscroll-none"') &&
    layoutShell.includes('className="sticky top-0 z-50') &&
    !layoutShell.includes('className="fixed top-0') &&
    !globalStyles.includes("@media (max-height:"),
  mobileSidebarTrigger:
    layoutShell.includes("data-mobile-sidebar-trigger") &&
    layoutShell.includes('aria-controls="mobile-category-sidebar"') &&
    layoutShell.includes("aria-expanded={mobileSidebarOpen}") &&
    layoutShell.includes("lg:hidden"),
  mobileSidebarDialog:
    layoutShell.includes("data-mobile-sidebar-dialog") &&
    layoutShell.includes('aria-modal="true"') &&
    layoutShell.includes("data-mobile-sidebar-backdrop") &&
    layoutShell.includes('document.body.style.overflow = "hidden"') &&
    layoutShell.includes('event.key === "Escape"') &&
    layoutShell.includes('event.key !== "Tab"') &&
    // 브라우저의 기본 글꼴 크기를 바꿔도 Tailwind의 lg:hidden과 같은 경계에서 닫힌다.
    layoutShell.includes('window.matchMedia("(min-width: 64rem)")') &&
    layoutShell.includes('desktopMedia.addEventListener("change", onDesktopViewport)') &&
    layoutShell.includes('desktopMedia.removeEventListener("change", onDesktopViewport)') &&
    layoutShell.includes('window.addEventListener("popstate", closeOnTraversal, true)') &&
    layoutShell.includes('window.removeEventListener("popstate", closeOnTraversal, true)') &&
    layoutShell.includes("mobileSidebarCloseRef.current?.focus()") &&
    sidebar.includes("onNavigate?: () => void") &&
    sidebar.includes('event.target.closest("a[href]")'),
  keyboardCutNavigation:
    lessonViz.includes("data-viz-keyboard") &&
    lessonViz.includes('event.key === "ArrowRight"') &&
    lessonViz.includes('event.key === "ArrowLeft"') &&
    lessonViz.includes('aria-keyshortcuts="ArrowLeft ArrowRight Space"') &&
    lessonViz.includes("lesson-flow-keyboard-help"),
  legacySharedVizExcluded: !articlePage.includes("ArticleConceptViz"),
  verticalTermBreakdown:
    termBreakdown.includes("data-term-breakdown") &&
    termBreakdown.includes("data-term-breakdown-item") &&
    termBreakdown.includes("작은 예 ·") &&
    termBreakdown.includes("구분할 것 ·"),
  denseEmphasizedTermsBreakLines:
    termBreakdown.includes("data-term-breakdown-item") &&
    !globalStyles.includes("p:has(> strong:nth-of-type(3))") &&
    !globalStyles.includes('content: "\\A — ";'),
  densePlainTextListsBreakLines:
    articlePage.includes("useDenseTermFlow") &&
    articlePage.includes("articleBodyRef") &&
    denseTermFlow.includes("MutationObserver") &&
    denseTermFlow.includes('split("·")') &&
    denseTermFlow.includes("marker.dataset.termFlowMarker") &&
    globalStyles.includes('p[data-dense-term-flow="true"]'),
  cloudTermsSeparated: cloudTermsSeparated(cloudArticle),
  introducedTermsSingleColumn:
    introducedSection.includes('className="mt-4 grid gap-4"') &&
    !introducedSection.includes("grid-cols-2"),
  progressiveDisclosureAccessible:
    progressiveDetail.includes("<details") &&
    progressiveDetail.includes("<summary") &&
    progressiveDetail.includes("data-progressive-detail") &&
    progressiveDetail.includes("data-progressive-detail-preview") &&
    progressiveDetail.includes("focus-visible:ring-2") &&
    progressiveDetail.includes("group-open:rotate-90"),
  articleScopeProgressivelyDisclosed:
    articleOnboarding.includes("<ProgressiveDetail") &&
    (articleOnboarding.includes("이 글은 어디까지 설명하고") ||
      articleOnboarding.includes("이 글에서 설명하는 범위와 이어 읽을 내용")) &&
    articleOnboarding.includes("learningScope.map") &&
    articleOnboarding.includes("concept.role") &&
    !articleOnboarding.includes('.join(" · ")'),
  editorialBoundaryProgressivelyDisclosed:
    contentBoundary.includes("<ProgressiveDetail") &&
    contentBoundary.includes("이 글의 범위 펼쳐 보기") &&
    (contentBoundary.includes("이 글에서 답하는 것") ||
      contentBoundary.includes("이 글에서 설명하는 내용")) &&
    contentBoundary.includes("이어 읽을 내용") &&
    !contentBoundary.includes("lg:grid-cols-3"),
};

const failures = Object.entries(contract)
  .filter(([key, value]) => key !== "publicArticles" && value !== true)
  .map(([key]) => `읽기 경험 계약 누락: ${key}`);

if (wideVizTableFiles.length) {
  failures.push(
    ...wideVizTableFiles.map((path) => `모바일 카드가 없는 고정 폭 Viz 표: ${path}`),
  );
}

console.log(`읽기 경험 요약: ${JSON.stringify(contract)}`);
if (failures.length) {
  for (const failure of failures) console.error(`- ${failure}`);
  if (strict) process.exitCode = 1;
} else {
  console.log("읽기 경험 검사 통과");
}
