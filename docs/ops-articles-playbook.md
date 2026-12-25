# 운영 글 12편 작업 플레이북 (임시 문서, 작업 후 삭제 가능)

작성일 2026-12-12. 대상: 데이터센터 운영 5편과 DevOps 7편. 근거 리서치는
`docs/datacenter-operations-research-2026-12-11/`, `docs/devops-operations-research-2026-12-11/`.
글의 문체·설명 순서의 정본은 `docs/blog-rewrite-contract.md`(특히 1.1, 1.3, 2.1, 3, 7, 7.2)와
`docs/viz-design-standard.md`이며 이 문서와 충돌하면 그쪽이 우선한다. 이 문서는 "배포 파이프라인
(`.github/workflows/deploy-pages.yml`)을 통과시키려면 무엇을 어떤 형식으로 만들고, 무엇을 어떤 순서로
갱신하는가"만 다룬다.

기존 작업자 안내 `docs/coverage-batch-playbook.md`(개념 공백 배치용)와 등록 병합 방식은 같다. 다만 그 문서의
scaffold 뼈대와 "section 4~7개" 권장은 현재 teach-system 순서(S→B→0…7→review, 보통 10절 이상)와 맞지 않으므로
이 문서의 1.2·2.5를 따른다.

참고 예시:
- `git show a99f06155` — `ai/agent-approval-and-sandbox` 한 편 추가(18파일). 공유 정본 파일을 직접 편집한 방식.
- `git show 99442f8c6` — `cloud-linux` 시리즈 6편 추가. 새 subcategory·읽기 경로·커리큘럼·시작 글 지정까지 포함.
- `git show 3ea73b7c2` — 4편 동시 추가. 등록·topology·fingerprint·teach-coverage 장부를 한 커밋에.

---

## 1. 새 글 1편에 필요한 파일과 형식

### 1.1 파일 목록 한눈에

| 구분 | 경로 | 누가 만드나 | 비고 |
|---|---|---|---|
| 본문 조립 파일 | `src/pages/articles/<dir>/<slug>.tsx` | 글 작성자 | `<dir>`은 카테고리 gpu → **`hw`**, cloud → `cloud`. gpu 글의 소스는 `hw/` 아래에 있다 |
| 절 파일(선택) | `src/pages/articles/<dir>/<slug>/Opening.tsx` 등 | 글 작성자 | 본문이 길면 절 묶음별 분리(예: `hw/pcie-blackwell-moe-node-build/`) |
| Viz | `src/pages/articles/<dir>/<slug>/viz/<Name>Viz.tsx` | 글 작성자 | 최소 1개, 실제로는 그림이 안 그려지는 자리마다 |
| 등록 모듈 | `src/content/registrations/<slug>.ts` | 글 작성자 | **gitignore 대상**(`src/content/registrations/`). 병합 후 커밋하지 않는다 |
| 지식 그래프 | `src/content/knowledge-graph.ts` | 병합 스크립트 | `CONCEPTS`·`EDGES` |
| 학습 계약 | `src/content/article-learning.ts` | 병합 스크립트 | `LEARNING` |
| 근거 레일 | `src/content/article-evidence.ts` | 병합 스크립트 | `EVIDENCE` |
| 범위(ContentBoundary) | `src/content/editorial-ownership.ts` | 병합 스크립트 | `OWNERSHIP` — **key는 route가 아니라 slug** |
| 카탈로그 | `src/content/gpu/articlesHw.ts` 또는 `src/content/cloud/articles.ts` | 병합 스크립트 | `CATALOG` |
| topology 판정 | `src/content/article-topology-decisions.ts` | 오케스트레이터 | 판정은 `TOPOLOGY` export로 병합 가능, **fingerprint는 수동** |
| 하위분류·읽기 경로 | `src/content/{gpu,cloud}/index.ts`, `category-reading-paths.ts`, `article-reading-curricula.ts`, `article-guidance.ts` | 오케스트레이터 | 3절 참고 |
| teach 장부 | `docs/teach-system-audit/post-checkpoint-routes.json` | 오케스트레이터 | 수동 추가 |
| 생성물 | `docs/teach-system-audit/current-coverage.json`, `architecture-flow-current.json` | 오케스트레이터 | `--write`로 재생성 |
| baseline(필요할 때만) | `docs/prose-readability-baseline.json`, `docs/calculation-explanation-baseline.json` | 오케스트레이터 | 새 글은 baseline에 들어가지 않게 쓰는 것이 원칙 |
| 작업 기록(관례) | `docs/rewrite-status.md` 끝에 절 추가 | 오케스트레이터 | 감사 대상은 아니지만 예시 커밋들이 모두 남겼다. `post-checkpoint-routes.json`의 `evidence`가 이 절 anchor를 가리킨다 |

`node scripts/scaffold-article.mjs`도 있지만 **그대로 쓰지 말 것**: (1) Viz 뼈대가
`h-[min(32rem,calc(100dvh-15rem))]`를 써서 `audit:reading`의 `stableMobileViewportUnits`(src 전체에서
`100vh`·`100dvh`·`100lvh`·`h-screen` 금지)에 걸린다, (2) 본문 뼈대가 `data-teach-level`·S→B→0…7 순서가 없는
5절 구조다, (3) 링크가 대분류 없는 `/<category>/...` 형식이다. 등록 모듈 뼈대(`registrations/<slug>.ts`)를
얻는 용도로만 쓰고 본문·Viz는 아래 예시를 따른다.

### 1.2 본문 조립 파일 형식 (`a99f06155`의 실제 형식)

```tsx
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import PowerPathViz from "./dc-power-intake-path/viz/PowerPathViz";

/**
 * <글 제목>
 *
 * 근거: docs/datacenter-operations-research-2026-12-11/01-power-intake.md (각 수치의 원문 위치는 그 노트의 출처 목록)
 * 공유 숫자: <층위 0 사례의 숫자 묶음 — 본문·Viz·연습문제·topology sharedGate가 같은 값을 쓴다>
 */
export default function DcPowerIntakePathArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. <실제 사건 장면을 질문으로></h2>
        <div className="prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert">
          <p className="text-lg leading-8">…사건 장면…</p>
          <p className="leading-7">…이 층위에서 멈춰도 되는지 알려 주는 한 문장(고정 문구 금지)…</p>
        </div>
        <ContentBoundary article="dc-power-intake-path" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">…</section>
      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. …</h2>
        <div className="prose …"><p className="text-lg leading-8">질문 한 문장</p></div>
        <PowerPathViz />
        <div className="prose …">…그림 아래에서 숫자의 출처와 곱하는 이유…</div>
      </section>
      {/* why-two(2) → names(3, TermBreakdown) → trace(4, 층위 0의 같은 숫자) → source(5, CitationBlock) →
          comparison(6) → limits(7, ProgressiveDetail) → prediction-questions(review) */}
    </div>
  );
}
```

필수 규약:
- 첫 절 `id="overview"` (없으면 `audit:articles`가 score +2로 실패). 모든 절은 `<section id=… className="scroll-mt-20">`.
- `data-teach-level`은 `S, B, 0, 1~7, review` 순서로 올라가기만 한다(계약 1.3). S·B 필수. 글의 앞 1/5에는 부품 이름(표준 용어)을 쓰지 않는다. 한 절의 새 용어는 3개 이하.
- 층위 0의 사례 숫자를 층위 4에서 그대로 다시 쓴다. 지어낸 값에는 `(가정)`을 붙인다.
- 각 층위 끝에 "여기서 멈춰도 되는가" 문장을 두되 첫머리를 매번 다르게 쓴다(`여기까지 읽으면` 반복 금지).
- 마지막 절은 예측 질문 2~3개, 각 질문 뒤 `(답: N절)`.
- HW·Cloud 실무 글(계약 7.2)은 여섯 증거를 갖춘다: 설계 원장, 실제 명령·설정·API, 정상/고장 출력 예시(`(예시 출력)` 표시), 계산 과정, 실패 추적(증상→원인→격리→복구→재발 방지), 현장 산출물. 1차 자료 5개 이상.
- 첫 화면을 `한 문장 답은`, 제품 정의, 스펙 비교로 열지 않는다. 실제 실패 장면 → 이름 없는 경로와 작은 숫자 → 표준 이름 순서.
- 내부 링크는 `<Link to="/cs/<category>/<slug>#<anchor>">`. gpu·cloud 모두 대분류는 `cs`. 일반 `<a href="/…">` 금지.
- `ContentBoundary article="<slug>"`의 값은 `OWNERSHIP`의 key(slug)와 같아야 한다(타입 오류로 build 실패).
- 사실 검사 뒤 `humanize-korean → ko-natural → 화면 검사` 순서로 마무리한다(계약 1.3). 숫자·고유명사·`(가정)`·`(답: N절)`은 보존한다. 윤문으로 본문이 바뀌면 fingerprint·생성물을 다시 만든다(2.6).
- 공개 글에 회사·제품·프로젝트·서버 이름과 사내 실측을 넣지 않는다(일반 원리만). 국내 공개 사고(판교 2022, 국정자원 2025 등)는 공개 보고서 근거로만.

### 1.3 Viz 형식 (`GateMatrixViz.tsx` 축약)

```tsx
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/** 본문 대응: small-case 절. 숫자는 본문·연습문제와 같다: … */
const SCENES = [/* 장면 데이터 */] as const;
const NOTES = ["장면 1에서 읽을 한 문장", "…"] as const;

export default function PowerPathViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame eyebrow="…" title="그림의 결론 한 문장" description="…(가정) 표시…" note="단순화한 것">
      <div
        id={scene.playbackId}            // 필수: audit:runtime이 useAnimatedScenes 파일에 playbackId가 없으면 실패
        role="group" tabIndex={0} onKeyDown={scene.onKeyDown}
        aria-label="…"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack active={scene.active} scenes={SCENES.map((s, i) => (<div key={i}>…</div>))} />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />   {/* reduced-motion용 정적 목록 */}
      </div>
    </VizFrame>
  );
}
```

금지(정적 검사 `audit:viz`·`audit:reading`, 브라우저 sweep):
- gradient, `shadow-lg/xl/2xl`, `rounded-3xl`, SVG `strokeWidth` > 1.25, SVG `<text>`에 긴 문장, `hsl()` 색(hex만).
- `100vh`·`100dvh`·`100lvh`·`h-screen`(src 어디에도). 높이 상한이 필요하면 `svh`.
- `/viz/` 아래 `<table>`에 `min-w-[3xrem 이상]`이나 `min-w-[400px 이상]`을 주려면 `ResponsiveVizTable`을 써야 한다.
- 장면 전환 시 frame·버튼 bounding box 변화 2px 초과, 390px에서 frame이 viewport보다 큼, canvas 가로 넘침(브라우저 sweep이 잡음). `StableSceneStack`이 모든 장면을 겹쳐 가장 큰 높이로 고정해 준다.
- motion SVG는 `initial={{}}` + `animate={{}}` 분리, 배열 keyframe 금지. SVG 글자 7px 이상.

### 1.4 등록 모듈 형식 (`src/content/registrations/<slug>.ts`)

병합 스크립트(`scripts/merge-registrations.mjs`)는 모듈의 export를 TypeScript AST로 읽어 정본 파일에
upsert한다. 값은 **순수 literal**이어야 한다(함수 호출·변수 참조 불가, `CATALOG.entry.component`만 예외).

```ts
import type { KnowledgeConcept, KnowledgeEdge } from "../knowledge-graph";
import type { ArticleLearningContract } from "../article-learning";
import type { ArticleEvidenceItem } from "../article-evidence";
import type { EditorialBoundary } from "../editorial-ownership";
import type { ArticleTopologyDecision } from "../article-topology-decisions"; // TOPOLOGY를 쓸 때만
import type { Article } from "../types";

export const CONCEPTS: Record<string, KnowledgeConcept> = {
  "dual-feed-shared-cause": {
    id: "dual-feed-shared-cause",              // key와 id 일치
    kind: "concept",                           // concept | method | metric | theorem (theorem이면 proofIdea·counterexample 필수)
    domain: "computer-science",                // 전력·냉각도 기존 글처럼 computer-science. physics·chemistry·biology·earth-science로
                                               // 두면 conceptExplanations에 scientificGrounding(관측량·단위·전제·측정 예·불성립 조건, physics는 기준계까지)이 필수가 된다
                                               // DevOps 쪽은 computer-science 또는 distributed-systems(기존 SLO concept가 이것)
    label: "Dual feed shared cause",           // 전역 유일(대소문자 무시) — 기존 label·alias와 겹치면 audit:graph 실패
    aliases: ["같이 죽는 이중 급전"],           // 이것도 전역 유일
    definition: "20자 이상 정의 …",
    canonicalHref: "/cs/gpu/dc-power-intake-path#why-two",   // 공개 href, 이 글의 실제 section id
  },
};

export const EDGES: KnowledgeEdge[] = [
  // 새 concept마다 1개 이상, reason 20자 이상, (from,to,relation) 중복 금지, self edge 금지
  // relation: prerequisite | produces | optimizes | contrasts | constrains | evaluates | extends | enables
  // 같은 목록(subcategory) 안에서 A의 concept가 B의 assumedKnowledge면 audit:order는 A를 B보다 앞에 요구한다
  { from: "feed-redundancy-capacity-rule", to: "dual-feed-shared-cause", relation: "extends", reason: "…20자 이상…" },
];

export const LEARNING: Record<string, ArticleLearningContract> = {
  "gpu/dc-power-intake-path": {               // route key(대분류 없음)
    entryNote: "…",
    coreIdea: "…",                             // 비면 실패
    assumedKnowledge: [{ id: "feed-redundancy-capacity-rule", role: "…" }],   // entryLevel이 아니면 1개 이상
    introducedHere: [{ id: "dual-feed-shared-cause", role: "…" }],           // 1개 이상, topology 안전 범위 4~8
    conceptExplanations: [
      { id: "dual-feed-shared-cause", sectionId: "why-two",                   // introducedHere마다 정확히 1개
        intuition: "20자 이상", workedExample: "20자 이상", boundary: "20자 이상" },
    ],
    conceptStages: [ { label: "01 …", relation: "…", concepts: ["dual-feed-shared-cause"] } ],  // introducedHere 전부 포함
    exercises: [ /* basic 정확히 6 + advanced 정확히 4. 질문 20자 이상, answerChecklist 2개 이상,
                    requiredConcepts ⊂ (assumed ∪ introduced ∪ stage), sectionId는 본문에 실제 존재 */ ],
    papers: [ /* 선택. 쓰면 problem·contribution·assumptions·evidenceScope·notClaim 각 20자 이상,
                 sectionId(본문의 id="paper-…" anchor) 또는 internalHref 필수 */ ],
  },
};

export const EVIDENCE: Record<string, readonly ArticleEvidenceItem[]> = {
  "gpu/dc-power-intake-path": [
    { kind: "공식 약관", label: "한전 · 기본공급약관 (2026-12-01 시행)", href: "https://…", note: "무엇의 근거인지" },
    // kind는 ArticleEvidenceKind 유니온 값만(타입 오류로 build 실패): 공식 문서, 공식 약관, 공식 법령, 공식 규격,
    // 공식 표준 안내, 공식 보안 권고, 공식 공시, 현장 자료, 핵심 연구, 보충 읽기 …  (src/content/article-evidence.ts 맨 위)
    // ARTICLE_EVIDENCE 자체는 감사 필수는 아니지만 근거 레일에 뜨고, 계약 7.2가 1차 자료 5개 이상을 요구한다
  ],
};

export const OWNERSHIP: Record<string, EditorialBoundary> = {
  "dc-power-intake-path": {                   // slug key — 다른 카테고리 글과도 겹치면 안 된다
    title: "<제목> 글이 소유하는 범위",
    owns: ["…"],
    reuses: [{ label: "명판 전력과 이중 급전", href: "/cs/gpu/datacenter-site-readiness#power-sizing" }],
    evidence: [{ kind: "primary-source", rule: "…" }],   // standard|primary-source|secondary-source|project-measurement|project-claim|model-boundary|selection-boundary
  },
};

export const CATALOG = {
  file: "src/content/gpu/articlesHw.ts",
  after: "nvidia-nca-aiio-study-guide",   // 삽입 위치(선택). hw-ai-cluster 마지막 글 뒤. 2번 글부터는 앞 글 slug
  entry: {
    slug: "dc-power-intake-path",
    title: "…",                                 // 58자 미만 권장
    subcategory: "hw-dc-ops",
    sections: [ { id: "overview", title: "1. …" }, /* 본문 section id와 같은 순서·같은 id */ ],
    component: () => import("@/pages/articles/hw/dc-power-intake-path"),
  } satisfies Article,
};
```

`LEDGER` export는 개념 공백 배치용이므로 이번 작업에서는 쓰지 않는다(쓰면 `docs/concept-coverage-ledger.json`이 바뀐다).

학습 계약의 함정:
- 선수 concept(`assumedKnowledge`)의 정본 글에 learning contract가 있어야 하고, 그 글이 그 concept를 `introducedHere`로 선언해야 하며, `canonicalHref`의 anchor가 그 글 소스에 실제로 있어야 한다. 이 검사는 선수의 선수로 재귀한다(entryLevel 글에서 멈춤).
- `recursiveTeaching: true`는 켜지 않는다. 켜면 선수 사슬의 모든 비입문 글에도 같은 표식이 있어야 해서 남의 글 때문에 실패한다.
- 기존 concept를 다시 정의하지 않는다. `grep -n '"<id 후보>"\|label: "<영문 일부>' src/content/knowledge-graph.ts`로 먼저 찾고, 있으면 `assumedKnowledge`로 재사용한다. 재사용 후보는 4절 표에 있다.
- `introducedHere ≥ 9`, `conceptStages ≥ 7`, section ≥ 8, (closure 1200줄 이상 & concept ≥ 6) 중 하나라도 걸리면 topology가 `split-review`를 내므로 판정(2.5)이 필요하다.

---

## 2. 감사별 요구사항, 로컬 명령, 생성물 갱신

CI(`deploy-pages.yml`)는 아래를 순서대로 돌린다. 모두 **전역 감사**라 다른 글의 회귀도 같이 잡는다.

| # | 명령 | 새 글에 요구하는 것 | 실패 시 대처 |
|---|---|---|---|
| 1 | `npm run lint` | ESLint 통과 | |
| 2 | `npm run audit:learning -- --strict --require-registration --all-articles` | 모든 공개 글에 learning contract. 1.4의 학습 계약 규칙 전부, 전역 그래프 불변식(owner 정확히 1개, href 해석, 고립 node 없음) | 단일 글: `node scripts/audit-learning-contract.mjs --strict --require-registration gpu/<slug>` |
| 3 | `npm run audit:graph -- --strict` | concept key=id, 정의 20자 이상, owner 정확히 1개, href route에 contract 존재, edge 이유 20자 이상, **label·alias 전역 유일**, stage 누락 경고도 strict 실패 | |
| 4 | `npm run audit:formula -- --strict --require-explicit` | `ExplainedFormula`마다 `annotatedFormula`와 `operations` 둘 다. `$$`·`<Math display>`·`<BlockMath>` 금지. `symbol: "\\frac"`처럼 String.raw 없는 홀수 백슬래시 금지 → `String.raw\`…\`` | |
| 5 | `npm run audit:calculations -- --strict` | `<p>` 안에 `숫자×숫자×숫자`, `GB … ÷ 숫자` 같은 고위험 계산이 있으면 **같은 `<section>`** 안에 `CalculationWalkthrough`/`ExplainedFormula`/`NumericPath`(또는 `data-calculation-explained`) **와** `<…Viz`/`<svg`/차트가 둘 다 있어야 한다. baseline에 없는 새 route는 하나라도 걸리면 실패 | `--route=gpu/<slug>`로 위치 확인. baseline 갱신(`--refresh-baseline`)은 전체 파일을 다시 쓰므로 쓰지 말고 본문을 고친다 |
| 6 | `npm run audit:pseudocode -- --strict` | 의사코드는 `AlgorithmBlock`으로. `<pre>`·`CodePanel`에 "의사코드/pseudocode" 금지 | |
| 7 | `npm run audit:articles -- --strict --all-articles` | `id="overview"` 필수, display 수식 금지, gradient·굵은 stroke 금지, "시킨 말/검사를 닫/결과를 버렸" 금지 | |
| 8 | `npm run audit:topology -- --strict` | 2.5 참고 | |
| 9 | `npm run audit:reading -- --strict` | 공통 컴포넌트 계약 + src 전체 viewport 단위 금지 + `/viz/` 넓은 표는 `ResponsiveVizTable` | |
| 10 | `npm run audit:order -- --strict` | 커리큘럼이 있는 subcategory는 모든 글이 정확히 한 번 있어야 함, 같은 목록 안 선수 글이 먼저, 선언한 시작 글이 첫 번째, featured 역순 금지. `cloud-kubernetes*` subcategory는 `kubernetes-learning-tree.ts` 노드도 필요(이번 글은 넣지 않는다) | |
| 11 | `npm run audit:prose -- --strict` | 글 점수 5 미만이어야 baseline 없이 통과. 점수 = 2×(58자 이상이거나 `·/+→` 3개 이상인 h2/h3) + 2×(260자 이상 `<p>`) + 2×(`·` 5개 이상 `<p>`) + 2×(산문 1000자 이상인데 전환어 0개) + max(0, 운영어 수−8). 운영어: artifact, receipt, fixture, fingerprint, snapshot, canonical, release gate | `--route=gpu/<slug>`로 신호 문장 확인 |
| 12 | `npm run audit:korean -- --strict` | 오류 규칙 0건: `~하는 데 있어`, 이중피동(`나뉘어지`·`바뀌어지` 등), `것이 가능`, `의미를 가지`, `배포/검토/테스트…를 진행·수행·실시하`, `을 필요로 하`, `중요한 역할을 하`, `수반`, `기재`, `소요되/소요시간`, `숙지`, `취합`, `송부`, `필히/유관 부서/제반` | `--route=` |
| 13 | `npm run audit:terms -- --strict` | 런타임 포매터가 있어 현재는 사실상 통과(밀집 문단도 자동 줄바꿈). 그래도 220자+`·` 6개 문단은 피한다 | |
| 14 | `npm run audit:term-pairs -- --strict` | `<p>`에서 `A를 X, B를 Y라고 합니다` 같은 쉼표식 복수 대응 금지 | |
| 15 | `npm run audit:architecture-flow -- --strict` | `docs/teach-system-audit/architecture-flow-current.json`이 현재 카탈로그와 바이트 단위로 같아야 함 | `node scripts/audit-architecture-learning-flow.mjs --write` |
| 16 | `npm run audit:teach-coverage -- --strict` | 모든 공개 글이 어떤 장부에 있어야 하고(`post-checkpoint-routes.json`에 추가), `current-coverage.json`이 재생성 결과와 같아야 함 | 장부 추가 후 `node scripts/audit-teach-system-coverage.mjs --write` |
| 17 | `npm run audit:runtime` | `useAnimatedScenes(`를 쓰는 파일에 `playbackId` | |
| 18 | `GITHUB_PAGES=true NODE_OPTIONS=--max-old-space-size=8192 npm run build` | `tsc -b`(타입: `ContentBoundary`의 key, `satisfies` 타입 등) + vite build + 정적 route 생성 | |
| 19 | 브라우저 | `check-article-hash-navigation.mjs`(고정 4개 route라 새 글과 무관) → `sweep-routes.mjs --catalog --entry-only`(공개 글 전부, 1440·390: HTTP, 문서 가로 넘침, KaTeX 오류, viewport 밖 요소, scope map, 본문→복습 DOM 순서, 용어 카드 ≥1개·폭 ≥250px, 입구 흐름, console 오류) → 이전 push 대비 바뀐 글은 `changed-viz-routes.mjs` + 전체 sweep(Viz 장면 넘김 흔들림 ≤2px, frame이 viewport 안, 내부 스크롤 끝 도달, 끝에서 조작부 보임) | |

로컬에서 글 한 편만 빠르게: `scripts/check-article.sh gpu/<slug>` (등록 모듈이 있으면 먼저 병합하고 learning·graph·viz·prose·korean·terms·term-pairs·order를 돌린다), 끝에 `--full`로 formula·topology·`tsc -b --noEmit`까지.

### 2.5 topology 판정과 fingerprint (수동 단계)

- 휴리스틱이 `keep`이 아니면(section ≥ 8 등) `ARTICLE_TOPOLOGY_DECISIONS[route]`가 필요하다. S→B→0…7→review 구조는 보통 10~12절이므로 **12편 모두 판정이 필요하다고 보고 준비**한다.
- 판정 형식:
  ```ts
  "gpu/dc-power-intake-path": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale: "이 글이 묻는 순차적 학습 질문 하나 …",
    sharedGate: "본문·Viz·연습문제가 <층위 0 숫자 묶음>을 같은 값으로 쓰는지로 판정한다.",  // keep이면 필수
  },
  ```
- 판정이 있으면 `ARTICLE_TOPOLOGY_FINGERPRINTS[route]`도 있어야 하고 현재 값과 같아야 한다. fingerprint는 제목·introducedHere id·conceptStages·**import closure의 줄 수·section 수·formula 수·Viz 수**의 해시라서 본문을 한 줄만 고쳐도 바뀐다. 갱신 명령이 없으므로 값을 읽어 직접 넣는다:
  ```bash
  node scripts/audit-article-topology.mjs --json \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s).rows;for(const x of r)if(x.route.startsWith("gpu/dc-")||x.route.startsWith("cloud/devops-"))console.log(`  "${x.route}": "${x.fingerprint}",`)})'
  ```
  출력 줄을 `ARTICLE_TOPOLOGY_FINGERPRINTS` 객체 맨 위에 붙인다(예시 커밋들도 맨 위에 추가).
- **기존 글을 고치면**(예: `datacenter-site-readiness`·`linux-sre-metrics-slo-safe-change`에 새 글 링크 한 줄) 그 글의 topology fingerprint와(목록에 있으면) prose baseline fingerprint도 바뀌어 실패한다. `a99f06155`는 `claw-bash`·`claw-permissions`의 두 값을 함께 갱신했다. prose baseline은 해당 route의 `fingerprint`만 `node scripts/audit-prose-readability.mjs`의 출력/재계산 값으로 손으로 고친다(점수가 오르면 안 된다).

### 2.6 생성물 갱신 순서 (모든 본문·등록이 끝난 뒤, 마지막에 한 번)

1. 등록 병합: `node scripts/merge-registrations.mjs src/content/registrations/*.ts` (또는 `--all`). 멱등.
2. 공유 정의 수동 편집(3.2의 목록): subcategory, 읽기 경로 stage, 커리큘럼, 시작 글, topology 판정.
3. `post-checkpoint-routes.json`에 12개 route 추가.
4. 본문 최종 수정 완료(humanize 포함) — 이후 본문을 고치면 5~7을 다시 한다.
5. topology fingerprint 수동 기입(2.5).
6. `node scripts/audit-architecture-learning-flow.mjs --write`
7. `node scripts/audit-teach-system-coverage.mjs --write`
8. 전체 감사 → build → 브라우저(5절).

prose·calculation baseline은 새 글이 걸리면 본문을 고치는 것이 원칙이다. 꼭 baseline에 넣어야 하면
해당 route 항목만 손으로 추가한다(`--refresh-baseline`은 파일 전체를 현재 상태로 덮어써 다른 글의 회귀를 숨기고,
calculation 쪽은 `generatedAt`까지 바뀐다).

---

## 3. 병렬 작업: 충돌 파일과 "따로 쓰고 한 번에 합치기"

### 3.1 각 작업자가 단독 소유하는 파일 (충돌 없음)

- `src/pages/articles/<dir>/<slug>.tsx`, `src/pages/articles/<dir>/<slug>/**`
- `src/content/registrations/<slug>.ts`
- (선택) 글별 근거 메모 `docs/<묶음>/…`

### 3.2 공유 파일 — 작업자는 직접 편집 금지, 오케스트레이터가 마지막에 한 번

| 파일 | 내용 | 방법 |
|---|---|---|
| `src/content/knowledge-graph.ts` (~88k줄) | concept·edge | merge 스크립트 |
| `src/content/article-learning.ts` (~274k줄) | 학습 계약 | merge 스크립트 |
| `src/content/article-evidence.ts` | 근거 레일 | merge 스크립트 |
| `src/content/editorial-ownership.ts` | ContentBoundary | merge 스크립트 |
| `src/content/gpu/articlesHw.ts`, `src/content/cloud/articles.ts` | 카탈로그 | merge 스크립트(`CATALOG.after`로 순서) |
| `src/content/article-topology-decisions.ts` | 판정 + fingerprint | 판정은 `TOPOLOGY` export로 병합 가능, fingerprint는 수동 |
| `src/content/gpu/index.ts`, `src/content/cloud/index.ts` | 새 subcategory 정의 | 수동 |
| `src/content/category-reading-paths.ts` | stage·featured | 수동 |
| `src/content/article-reading-curricula.ts` | 목록 순서 | 수동 (만들면 그 subcategory의 모든 글이 정확히 한 번 있어야 함) |
| `src/content/article-guidance.ts` | `SUBCATEGORY_STARTS`(선택) | 수동 |
| `docs/teach-system-audit/post-checkpoint-routes.json` | teach 장부 | 수동 |
| `docs/teach-system-audit/current-coverage.json`, `architecture-flow-current.json` | 생성물 | `--write` |
| `docs/prose-readability-baseline.json`, `docs/calculation-explanation-baseline.json` | baseline | 필요할 때만 수동 |
| `docs/rewrite-status.md` | 작업 기록 | 수동 |
| 기존 글(back-link를 넣는 경우) | 링크 한 줄 | 수동 + 2.5의 fingerprint 갱신 |

### 3.3 절차

1. **오케스트레이터 선행 작업(작업자 시작 전, 1커밋)**: 3.2 중 "구조"만 먼저 넣는다 — 새 subcategory 두 개(`hw-dc-ops`, `cloud-devops`), 읽기 경로 stage. 글이 0편인 subcategory는 감사에 걸리지 않는다. 커리큘럼은 **넣지 않는다**(글이 아직 없으면 stale로 실패). 이렇게 해 두면 작업자는 자기 글만 병합해 `check-article.sh`를 돌릴 수 있다.
2. **concept id·label 예약**: 작업자마다 `introducedHere` 후보 id·label·alias 목록을 먼저 제출받아 서로 겹치지 않는지, 기존 그래프와 겹치지 않는지 확인한다(`audit:graph`의 label·alias 전역 유일 규칙이 병렬 작업에서 가장 흔한 충돌이다). 같은 개념을 두 글이 원하면 한 글이 소유하고 다른 글은 `assumedKnowledge`로 쓴다 — 이 경우 읽기 순서상 소유 글이 먼저 와야 한다.
3. **작업자 단계(worktree 분리 권장)**: 자기 파일만 만들고, 자기 worktree에서 `node scripts/merge-registrations.mjs src/content/registrations/<slug>.ts` → `scripts/check-article.sh <route> --full`로 검증한다. 병합으로 바뀐 공유 파일은 **커밋하지 않고 되돌린다**(`git checkout -- src/content/…` 대상 파일만). 제출물은 글 파일 + 등록 모듈(gitignore라 파일 자체를 넘기거나 별도 경로에 복사).
   - 같은 worktree를 공유한다면 merge 스크립트의 잠금(`.merge-registrations.lock`)이 동시 쓰기는 막아 주지만, 다른 작업자의 반쯤 쓴 등록이 섞여 검사가 오염되므로 worktree 분리가 낫다.
   - 서로의 concept를 선수로 쓰는 글(예: DevOps 2가 1의 concept를 `assumedKnowledge`로 참조)은 선행 글의 등록 모듈도 같이 병합해야 검사가 통과한다.
4. **통합 단계(오케스트레이터, 한 worktree)**: 글 파일 전부 복사 → `merge-registrations.mjs` 12개 → 커리큘럼·시작 글 추가 → topology 판정 → `post-checkpoint-routes.json` → 2.6의 4~8.
5. 본문을 다시 고치면 fingerprint·생성물(2.6의 5~7)을 반드시 다시 만든다. 이것이 마지막 단계여야 하는 이유다.

---

## 4. 12편 배치안

### 4.1 위치 판단

- **데이터센터 운영 5편 → `gpu` 카테고리, `hw-basics` 아래 새 하위분류 `hw-dc-ops`("데이터센터 운영")를 `hw-ai-cluster` 다음에 둔다.**
  - 기존 `hw-infra`(8편)는 서버 전력·냉각 원리, 반입 전 현장 준비(`datacenter-site-readiness`), 네트워크·interconnect를 다룬다. 리서치 인덱스가 밝히듯 새 글은 "장비가 들어온 뒤의 운영"이라 질문이 다르고, 8편 목록 뒤에 5편을 섞으면 반입 전/후가 한 목록에서 엇갈린다.
  - `hw-ai-cluster`(설계→호환성→스케줄러→스토리지→랙 전력·냉각→구축·검수)의 마지막 단계가 인수인계라서, 그 다음 단계인 운영을 바로 뒤에 두는 순서가 자연스럽다.
  - 읽기 경로: `category-reading-paths.ts`의 gpu stage `02 · AI 클러스터 구축`의 `subcategories`에 `"hw-dc-ops"`를 추가하고 설명에 "인수 뒤 운영"을 덧붙이거나, 새 stage(`03 · 데이터센터 운영`)를 넣고 뒤 stage eyebrow 번호를 하나씩 민다(`99442f8c6`이 cloud에 Linux를 끼울 때 한 방식). child subcategory는 상위 정렬 검사 대상이 아니라 둘 다 감사는 통과한다.
  - 대안: `hw-infra`에 그대로 넣기(구조 변경 최소). 이 경우 목록이 13편이 되므로 `article-reading-curricula.ts`에 `hw-infra` 커리큘럼을 만들어 기존 8편 뒤에 5편을 고정하는 편이 낫다.
- **DevOps 7편 → `cloud` 카테고리, 새 최상위 하위분류 `cloud-devops`("DevOps 운영")**, 읽기 경로에 `Kubernetes` 다음 stage(`05 · DevOps 운영`)로 넣고 AWS·Azure eyebrow를 06·07로 민다. 새 최상위 subcategory를 stage에 넣지 않으면 정렬상 맨 뒤로 밀린다(`sortSubcategoriesForReading`).
  - `cloud-linux`의 SRE 글(SLO·소진율·canary·drift·toil)과 `cloud-kubernetes-operations`(rollout·PDB·SRE)가 메커니즘·정의를 소유하므로, 새 글은 리서치 인덱스대로 "운영할 때의 판단·비용·사고"를 맡고 정의는 `assumedKnowledge`·링크로 재사용한다.
  - `cloud-kubernetes*`에는 넣지 않는다(`kubernetes-learning-tree.ts` 노드·`reviewStatus`·개념 anchor까지 요구됨).
  - AIOps·AI 보안 운영 2편은 `ai` 카테고리(`ai-agents` 등)에 두는 대안이 있지만, 독자 질문이 "운영 팀이 장애·보안 대응에 AI를 들일 때"라서 DevOps 목록 끝에 두는 편이 읽기 흐름이 이어진다. AI 쪽 정본(`ai/sandbox-deployment-controls#egress`, `ai/agent-control-boundaries#blast-radius`, `ai/agent-approval-and-sandbox`, 프롬프트 인젝션 concept)은 링크·선수로 쓴다.
- 두 묶음 모두 `article-reading-curricula.ts`에 명시 커리큘럼을 둔다(아래 순서). 시작 글을 `article-guidance.ts`의 `SUBCATEGORY_STARTS`에 지정하면 그 글이 목록 첫 번째여야 한다.

### 4.2 데이터센터 운영 (`gpu`, `hw-dc-ops`) — 전기가 흐르는 방향 순서

| 순서 | 제안 slug | 근거 노트 | 다루는 질문 | 재사용할 기존 concept(예) |
|---|---|---|---|---|
| 1 | `dc-power-intake-path` | 01-power-intake | 변전소→수변전→UPS→PDU, 장비마다 왜 있는가, 같이 죽지 않는 이중화, 끄는 것도 설계 | `feed-redundancy-capacity-rule`, `nameplate-versus-sustained-power`(`gpu/datacenter-site-readiness`), `rack-electrical-redundancy-envelope`(`gpu/hw-power-cooling`) |
| 2 | `dc-power-usage-billing` | 02-power-usage-billing | 어디서 재고 얼마를 내는가, 15분 최대수요와 기본요금, PUE, GPU 부하 출렁임 | `server-input-power-heat-balance`, `nameplate-versus-sustained-power` + 1의 concept |
| 3 | `dc-cooling-operations` | 04-cooling-environment-ops | 칠러→냉수→CRAH, 기류, 정전 시 분당 온도 상승, DLC 운영 | `cooling-thermal-resistance-airflow-path`, `card-cooling-type-boundary` + 1·2 |
| 4 | `dc-rack-floor-practice` | 05-rack-floor-practice | 입주·실장·A/B 전원·광 케이블·BMC·번인 | 1의 이중화 concept, `ai-infrastructure-commissioning-acceptance`의 검수 concept |
| 5 | `dc-incident-response` | 03-incident-response-ops | 교대·절차서·장애 통계·시나리오 대응·사례 타임라인(판교·국정자원의 사건 경과는 이 글이 소유하고 1은 링크) | `incident-state-severity-owner`, `incident-recovery-acceptance`(`isms-aml/isms-incident-response`) |

### 4.3 DevOps 운영 (`cloud`, `cloud-devops`) — 코드가 사용자에게 가는 길 순서

| 순서 | 제안 slug | 근거 노트 | 다루는 질문 | 재사용할 기존 concept(예) |
|---|---|---|---|---|
| 1 | `devops-cicd-pipeline-operations` | 01-cicd-pipeline-ops | 러너·캐시·flaky 곱셈·공급망·CI 시크릿 기본값 | `secure-sdlc-release-evidence`(`isms-aml`), `performance-regression-gate` |
| 2 | `devops-deploy-change-management` | 02-deploy-change-management | 변경이 장애 원인, 카나리·플래그·설정 변경·스키마·롤백·승인 | `staged-rollout-canary-gate`, `configuration-drift-detection`(`cloud/linux-sre-metrics-slo-safe-change`), `correlated-change-blast-radius` |
| 3 | `devops-iac-cloud-cost` | 03-iac-cloud-cost | state 락·계정 구조·NAT 곱셈·쿼터·청구서 지연 | `cloud-observability-iac-loop`(`cloud/cloud-reliability-observability-iac`), `blast-radius-least-privilege-boundary` |
| 4 | `devops-observability-oncall` | 04-observability-oncall | 알림 피로·관측 비용·온콜·장애 중 역할·감시 시스템 자체 장애 | `slo-sli-error-budget`, `burn-rate-multiwindow-alert`, `golden-signals-symptom-cause`, `blameless-postmortem`(`cloud/kubernetes-sre-slo-burn-rate-upgrades`) |
| 5 | `devops-expiry-certs-secrets-backup` | 05-time-bombs-certs-secrets-backup | 날짜가 되면 터지는 것: 인증서·시크릿·DNS·시간·백업 복구·EOL | `tls13-secure-channel`(`p2p/tls-fundamentals`), `backup-copy-failure-domain`, `restore-dependency-consistency-point`(`isms-aml/isms-backup-recovery`), `rpo-rto-recovery-loop` |
| 6 | `devops-aiops-incident-automation` | 06-aiops-incident-automation | 알림 소유자 매핑→LLM 원인 분석·평가→운영 권한 안전장치→LLM 서빙 운영 | 4의 concept, `blast-radius-least-privilege-boundary`, `agent-approval-sandbox-separation` |
| 7 | `devops-ai-security-operations` | 07-ai-security-ops | 알림 트리아지·0건과 모름·artifact 방화벽·사내 AI·MCP 권한·프롬프트 인젝션 | `egress-allowlist-enforcement`(`ai/sandbox-deployment-controls`), `direct-vs-indirect-prompt-injection`·`secret-leakage-and-credential-isolation`(`ai/prompt-injection-poisoning-and-data-protection`), 1의 공급망 concept |

slug 12개는 현재 `src/content` 어디에도 없음을 확인했다(2026-12-12). `OWNERSHIP` key가 slug라서 카테고리가 달라도 slug가 겹치면 안 된다.

### 4.4 주제별 주의 (감사·계약과 직접 부딪히는 것)

- 전력·요금·냉각 글은 `kW × 시간 × 원/kWh`, `분당 °C` 같은 3항 곱이 많다. 이런 `<p>`가 있는 `<section>`에는 `CalculationWalkthrough`와 Viz를 **둘 다** 같은 section에 둔다(2절 #5). 계약 3.1도 같은 것을 요구한다(단위가 붙은 한 줄 계산, 가정은 그 계산 줄에).
- DevOps 글은 `artifact`·`snapshot`·`fingerprint`가 주제어라 prose 운영어 점수(8개 초과분)가 쌓이기 쉽다. h2/h3/`<p>`에서 합계 8회 이하로 두거나 "빌드 산출물", "스냅샷 사본"처럼 풀어 쓴다(`TermBreakdown` 등 props 문자열은 세지 않는다).
- `배포를 진행합니다`·`점검을 수행합니다`·`소요 시간`·`기재`는 `audit:korean` 오류다. `배포합니다`, `걸리는 시간`, `적습니다`로 쓴다.
- 법·요금·약관 수치는 관할권(한국)과 확인일을 붙이고(계약 2.6), 원문 문구는 짧게 인용(계약 1.3.1). 국내 소방 기준·KEC·한전 약관 등은 리서치 노트의 "확인 결과" 절이 바로잡은 값을 쓴다.
- 장애 통계(Uptime 등)는 `조사 응답` 성격과 연도를 밝히고 보편 법칙으로 쓰지 않는다(계약 2.2.1).
- 가격·단가는 기준일과 함께 입력값으로 두고, 결론은 임계값 역산으로 낸다(계약 2.8 마지막 항).

---

## 5. 로컬 전체 파이프라인 명령과 소요 시간

```bash
cd /Users/dylan/code/projects/blog-ops-articles
npm ci                                   # node_modules가 이미 있으면 생략

# 정적 감사 (CI와 같은 순서)
npm run lint
npm run audit:learning -- --strict --require-registration --all-articles
npm run audit:graph -- --strict
npm run audit:formula -- --strict --require-explicit
npm run audit:calculations -- --strict
npm run audit:pseudocode -- --strict
npm run audit:articles -- --strict --all-articles
npm run audit:topology -- --strict
npm run audit:reading -- --strict
npm run audit:order -- --strict
npm run audit:prose -- --strict
npm run audit:korean -- --strict
npm run audit:terms -- --strict
npm run audit:term-pairs -- --strict
npm run audit:architecture-flow -- --strict
npm run audit:teach-coverage -- --strict
npm run audit:runtime

# 빌드 (tsc -b 가 큰 content 모듈 때문에 8GB heap 필요)
GITHUB_PAGES=true NODE_OPTIONS=--max-old-space-size=8192 npm run build

# 브라우저 (CI와 같은 /blog 하위 경로 배포 흉내)
npx playwright install chromium          # 처음 한 번
pages_root="$(mktemp -d)"; ln -s "$PWD/dist" "$pages_root/blog"
python3 -m http.server 4173 --bind 127.0.0.1 --directory "$pages_root" >/tmp/blog-pages.log 2>&1 &
node scripts/check-article-hash-navigation.mjs --base http://127.0.0.1:4173/blog
for s in 0 1 2 3; do
  node scripts/sweep-routes.mjs --catalog --shard "$s/4" --entry-only --no-screenshot \
    --base http://127.0.0.1:4173/blog --out "output/playwright/local-catalog/shard-$s" &
done; wait
# 새 글의 Viz 흔들림 검사 (CI는 이전 push와의 diff로 고른다)
node scripts/sweep-routes.mjs gpu/dc-power-intake-path … cloud/devops-ai-security-operations \
  --no-screenshot --base http://127.0.0.1:4173/blog --out output/playwright/local-new
# 또는: node scripts/changed-viz-routes.mjs origin/main HEAD > /tmp/routes.txt
```

### 5.1 측정한 소요 시간 (2026-12-12, 이 worktree의 HEAD `137937d41`, 이 Mac 로컬)

| 단계 | 실측 | 비고 |
|---|---|---|
| `npm run lint` | 119초 | 정적 단계에서 가장 김 |
| `audit:learning --all-articles` | 23초 | |
| 나머지 감사 15개 | 각 0~6초, 합계 약 55초 | 대부분 Vite SSR로 카탈로그를 읽는 시간 |
| 정적 감사 전체 | 약 3분 20초 | HEAD에서 17개 모두 통과(rc=0) |
| `build` (8GB heap) | 193초 | `tsc -b` 대부분. 정적 route 2,130개 생성 |
| sweep `--entry-only` 표본(21 route × 2 viewport) | 39초 | route당 약 1.6초 → 공개 1,012(+12)편을 4조각 병렬로 돌리면 조각당 약 256편 ≈ 7~10분 |
| sweep 전체 검사(장면 넘김 포함) 4 route × 2 viewport | 45초 | route당 약 10초 → 새 글 12편 ≈ 2분 |
| `check-article-hash-navigation.mjs` | 측정 안 함 | 고정 4개 route, 1분 이내로 추정 |

합계: 정적 감사 약 3.5분 + build 약 3.5분 + 브라우저 약 10~12분 = **약 17~20분**(CI 러너는 코어가 적어 더 걸릴 수 있다).
작업 중 반복 확인은 `scripts/check-article.sh <route>`(수십 초)와 새 글만 지정한 sweep으로 충분하고, 전체는 통합 단계에서 한 번 돌린다.
sweep은 `--base`의 서버가 `/blog` 아래에서 `dist`를 내야 하므로 `GITHUB_PAGES=true`로 빌드한 결과를 쓴다(빌드 없이 보려면 `npx vite --port 5199` 후 기본 `--base`).

---

## 6. 시범에서 배운 것 (2026-12-12, `gpu/dc-power-intake-path`)

시범 1편과 사전 단계를 이 worktree에서 실제로 돌린 기록이다. 커밋: 사전 단계 `542f5fe6e`(하위분류·읽기 경로),
시범 글 커밋(이 절과 같은 커밋).

### 6.1 실제로 걸린 것과 해결법

| 어디서 | 무엇이 걸렸나 | 해결 |
|---|---|---|
| 사전 단계 | 걸린 감사 없음. 글 0편인 `cloud-devops`를 subcategory·stage에 넣어도 `audit:order`·`reading`·`architecture-flow`·`teach-coverage`·`topology` 모두 통과 | 커리큘럼(`article-reading-curricula.ts`)과 `SUBCATEGORY_STARTS`는 넣지 않았다. 글이 모이는 통합 단계에서 넣는다 |
| 정적 감사 | 처음부터 끝까지 정적 감사 17개는 한 번도 실패하지 않았다. 대신 **처음부터 규칙에 맞춰 쓴 덕**이므로 아래 6.3의 작성 규칙을 그대로 지킬 것 | — |
| Viz 조작부 | 장면 라벨에 `1. …`처럼 번호를 붙이면 `AnimatedSceneControls`가 `01 ·`을 또 붙여 `01 · 1. 평소`가 된다(감사는 못 잡음, 스크린샷으로 발견) | `labels = SCENES.map((s) => s.label)`로 번호 없이 넘긴다 |
| 로컬 dev 서버 | `npx vite --port 5199`가 이미 다른 체크아웃에서 쓰는 중이었다. 띄운 뒤 sweep은 `console: 403` 으로 실패 — worktree의 `node_modules`가 원본 체크아웃으로 가는 심볼릭 링크라 Pretendard 글꼴이 Vite `fs.allow` 밖으로 잡힌다 | 다른 포트(`--port 5299 --strictPort`)를 쓰고, 403 글꼴 외 항목(Viz 흔들림·넘침)만 dev 서버로 본다. 최종 확인은 `GITHUB_PAGES=true` 빌드 결과물을 `/blog` 아래에서 띄워 sweep한다(5절 명령). 빌드 결과물에는 글꼴이 복사되므로 403이 없다 |
| `check-article.sh` | `gpu/<slug>`의 소스 폴더가 `hw/`라 `src/pages/articles/gpu/<slug>`를 못 찾지만, 스크립트가 `find`로 되찾아 import closure 전체를 viz 감사에 넘긴다 | 조치 불필요 |
| topology | section 10개 → `split-review`. 등록 모듈의 `TOPOLOGY` export로 판정을 병합하고, fingerprint는 2.5의 명령 출력 한 줄을 `ARTICLE_TOPOLOGY_FINGERPRINTS` 맨 위에 붙였다 | 본문을 한 줄이라도 고치면 fingerprint를 다시 뽑는다. 이번에는 Viz 라벨 수정이 줄 수를 바꾸지 않아 값이 그대로였다 |
| 윤문 | `humanize-korean` 스킬은 TSX를 직접 다루지 않아 문단을 뽑아 돌리고 다시 넣는 비용이 크다. 시범에서는 돌리지 않고 문단 단위로 직접 다시 읽었다 | 11편은 글마다 `humanize-monolith`(5,000자 이하)로 절 하나씩 돌리거나, 통합 단계에서 한꺼번에 light 1콜로 돌리고 fingerprint·생성물을 다시 만든다 |

### 6.2 시간 (이 Mac, 2026-12-12 실측)

| 단계 | 걸린 시간 |
|---|---|
| 플레이북·계약·리서치 노트 읽기 | 약 5분 |
| 사전 단계(하위분류 2개·stage 2개, 감사 5개 확인, 커밋) | 약 3분 |
| 본문 4파일 + Viz 3개 작성 | 약 8분 |
| 등록 모듈 작성 + 병합 + `check-article.sh` | 약 3분 (스크립트 자체 약 40초) |
| 브라우저 확인(sweep 1 route 14초 + Viz 스크린샷 6장)과 라벨 수정 | 약 5분 |
| fingerprint·장부·생성물 | 약 2분 |
| 정적 감사 17개 전체 | 약 3.5분 (lint 127초, learning 20초, 나머지 각 1~5초) |
| build + 빌드 결과물 sweep | 아래 6.5 참고 |

에이전트 한 명이 글 1편을 쓰는 데 걸린 순수 작성 시간은 30분 안팎이고, 대부분은 리서치 노트를 읽고 숫자 사례를 고르는 데 들었다.

### 6.3 나머지 11편 작업자에게 주는 지시

**템플릿 경로**
- 본문 조립: `src/pages/articles/hw/dc-power-intake-path.tsx` (절 파일 4개를 fragment로 조립, 머리 주석에 공유 숫자)
- 절 파일: `src/pages/articles/hw/dc-power-intake-path/{Opening,Mechanism,Field,Limits}.tsx` — 절 묶음마다 파일 하나, 각 파일이 `<>…</>`로 `<section>` 여러 개를 반환
- Viz: `src/pages/articles/hw/dc-power-intake-path/viz/{FeedSplitViz,SharedCauseViz,OutageTimelineViz}.tsx` — div 막대·격자만으로 그린 장면형(SVG 없음), 1.3의 뼈대 그대로
- 등록 모듈: `docs/ops-articles-templates/dc-power-intake-path.registration.ts.txt` — `src/content/registrations/<slug>.ts`로 복사해 고친다(등록 폴더는 gitignore라 커밋되지 않으므로 이 사본이 정본 예시). `TOPOLOGY`까지 들어 있다
- cloud 글은 `<dir>`이 `cloud`, `CATALOG.file`이 `src/content/cloud/articles.ts`, `subcategory: "cloud-devops"`, href는 `/cs/cloud/<slug>#…`

**쓰기 전에 정할 것 (30분 중 가장 중요한 10분)**
1. 공유 숫자 묶음 하나: 층위 0에서 세우고 층위 4에서 같은 숫자로 끝까지 따라갈 사례. 시범은 "정격 30A 랙 PDU 두 개, 18A+18A → 36A(120%)"와 "같은 랙의 B쪽 정비 중 정전 한 건"을 한 사례로 묶었다. 지어낸 값은 모두 `(가정)`.
2. 절 구성: `overview(S) → black-box(B) → small-case(0) → why-two(2) → names(3) → trace(4) → source(5) → operations(6) → limits(7) → prediction-questions(review)` 10절. 실무 글의 여섯 증거(7.2)는 operations 절에 몰았다: 감시 설정과 `(예시 출력)` `<pre>` 2개(정상·고장), 실패 추적 `<ol>`(증상→원인→격리→복구→재발 방지), 현장 점검표 `<ol>`.
3. 계산 배치: `숫자 × 숫자` 계산이 나오는 절은 그 `<section>` 안에 `CalculationWalkthrough`와 Viz를 **같이** 둔다(시범은 small-case와 trace). 다른 절의 `<p>`에는 `×`를 쓰지 않는다. `ExplainedFormula`의 `interpretation` 같은 props 안 계산은 감사 대상이 아니었다.
4. 리서치 노트의 "확인 결과" 절부터 읽고, 정정된 값만 쓴다. 노트의 `[경험담]`·`(해석)`·`[벤더]`·`[대체 지표]` 표시는 본문에 `(경험담)`·`(해석)`으로 남긴다. 원문 미확인 주장은 쓰지 않는다(예: 판교 BMS 미감지, 몰드 변압기 단점).

**문장 규칙 (감사를 처음부터 통과하는 법)**
- `<p>` 하나를 **250자 안**으로. 260자 이상 `<p>`가 3개면 `audit:prose` 점수 6으로 실패한다(baseline 없는 새 글은 5 미만이어야 함). 한 문단 = 한 생각으로 쓰면 자연히 지켜진다.
- `<p>` 하나에 `·` 4개까지. h2/h3는 57자 이하, `·/+→` 2개까지.
- 전환어(`하지만`, `따라서`, `즉`, `예를 들어`, `반대로`, `그러면`, `여기서`)가 글 전체에 1개 이상.
- `진행/수행/실시하`, `소요`, `기재`, `수반`, `필요로 하`, `중요한 역할`은 쓰지 않는다. `시험을 돌린다`, `걸리는 시간`, `적는다`.
- 층위 끝 "멈춰도 되는가" 문장의 첫머리를 절마다 다르게(시범: `지금은…`, `큰 흐름은…`, `이제 숫자 두 개가…`, `구조는 여기까지로…`, `켜고 버티는 쪽의…`).
- 앞 1/5(overview·black-box)에는 UPS·ATS·PDU 같은 장비 이름을 쓰지 않고 "배터리를 품은 장치", "콘센트 줄"처럼 하는 일로 부른다. 이름은 names 절의 `TermBreakdown`에서 한꺼번에 붙인다(대응표는 3개 제한 예외).

**등록 모듈 규칙**
- concept id·label·alias는 한국어 label + 영어 alias처럼 짝으로 두면 전역 유일 충돌이 적다. 제출 전 `grep -n 'label: "<후보>"' src/content/knowledge-graph.ts`.
- `introducedHere` 7개, `conceptStages` 4개(≥7이면 split-review 사유가 하나 더 생긴다), 연습문제 basic 6 + advanced 4, `sectionId`는 본문에 실제 있는 id만.
- 선수 concept은 hw 쪽이면 `feed-redundancy-capacity-rule`·`nameplate-versus-sustained-power`(`datacenter-site-readiness`)와 `rack-electrical-redundancy-envelope`(`hw-power-cooling`)가 재귀 검사까지 통과함을 확인했다. **이번 글이 새로 소유한 concept**(아래)은 데이터센터 2~5편이 `assumedKnowledge`로 재사용할 수 있다 — 단 같은 subcategory 안 선수 관계이므로 통합 단계의 커리큘럼에서 이 글이 앞에 와야 한다(`audit:order`).
  - `power-path-shared-cause`(전원 경로의 공통 원인 고장), `dual-feed-continuous-forty-percent`(이중 급전 피드당 40% 운용 한도), `transfer-gap-ride-through`, `utility-intake-circuit-diversity`, `ups-runtime-generator-retry-budget`, `standby-generator-loaded-testing`, `de-energization-scope-map`
  - 4번 글(`dc-rack-floor-practice`)의 A/B 전원은 새 concept을 만들지 말고 `dual-feed-continuous-forty-percent`·`power-path-shared-cause`를 쓴다. 5번 글(`dc-incident-response`)은 `de-energization-scope-map`을 재사용하고 판교·국정자원 경과를 소유한다(이 글은 결론 한두 문장만 썼다).
- 작업자 worktree에서 병합으로 바뀐 공유 파일(`knowledge-graph.ts` 등 6개)은 제출 전에 되돌린다. 제출물은 글 파일 + 등록 모듈 사본.

### 6.4 11편 병렬화 권고

- **데이터센터 2~5편**은 이 글의 concept을 선수로 쓰므로, 작업자 worktree에 이 커밋이 들어 있어야 `check-article.sh`가 통과한다(이 브랜치에서 분기). 2~5편끼리는 서로의 concept을 선수로 쓰지 않도록 배정 단계에서 막으면 네 편을 동시에 돌릴 수 있다. 서로 필요하면 "앞 번호가 소유, 뒤 번호는 링크만"으로 정한다.
- **DevOps 7편**은 데이터센터 글과 concept이 겹치지 않으므로 완전히 병렬. 단 6·7편(AIOps·AI 보안)이 4편(관측·온콜)의 concept을 쓰려면 4편을 먼저 끝내거나, 6·7편은 기존 `cloud-linux`·`ai` concept만 선수로 쓴다.
- 동시 작업자 수: 정적 감사의 대부분이 Vite SSR로 카탈로그 전체를 읽고, lint가 2분이라 한 Mac에서 4~6 worktree가 현실적 상한이다. 작업자에게는 `check-article.sh <route> --full`(약 1~2분)만 돌리게 하고 lint·전체 감사·build·sweep은 통합 단계 한 번으로 미룬다.
- 통합 단계에서 할 일: 등록 모듈 12개 병합 → `article-reading-curricula.ts`에 `hw-dc-ops`(5편)·`cloud-devops`(7편) 순서 → `SUBCATEGORY_STARTS`(선택) → fingerprint 12줄 → `post-checkpoint-routes.json` 12줄 → `--write` 2개 → 전체 감사·build·sweep. 시범 기준으로 통합 단계는 1~1.5시간(대부분 build·sweep 대기).

### 6.5 build와 빌드 결과물 sweep (실측)

- `GITHUB_PAGES=true NODE_OPTIONS=--max-old-space-size=8192 npm run build`: 200초, rc=0, 정적 route 2,132개(시범 글 1편만큼 늘어남).
- 빌드 결과물을 `/blog` 아래에서 띄운 sweep: 새 글 전체 검사(장면 넘김 포함) 1 route × 2 viewport 실패 0, `--entry-only` 4 route(새 글·`datacenter-site-readiness`·`nvidia-nca-aiio-study-guide`·`kubernetes-concept-map`) 실패 0. Viz 3개 모두 장면 넘김 frame·버튼 변화 0px, 390px에서 viewport 안.
- 전체 카탈로그 `--entry-only` sweep(약 10분)은 시범에서 돌리지 않았다. 통합 단계에서 한 번 돌린다.
- 시범 전체 걸린 시간: 11:23 시작 → 11:50경 커밋, 약 30분(build·감사 대기 약 9분 포함).

---

## 7. 회사 흐름 묶음(business-company) 시범에서 배운 것 (2026-12-12, `business/tips-program-flow`)

커밋: 사전 단계 `6e281cfa9`(하위분류·읽기 경로 stage), 시범 글 커밋(이 절과 같은 커밋). 근거 노트는
`docs/company-operations-research-2026-12-12/01~03`(각 노트 끝 "확인 결과" 절 우선).

### 7.1 hw/cloud와 다른 점

| 항목 | hw/cloud(6절) | business-company |
|---|---|---|
| 대분류 | `cs` | **`economics`** |
| 소스 폴더 | `src/pages/articles/hw/`, `cloud/` | `src/pages/articles/business/<slug>.tsx` + `business/<slug>/{Opening,Mechanism,Field,Limits}.tsx`, `viz/` |
| 카탈로그 | `src/content/gpu/articlesHw.ts`, `cloud/articles.ts` | `src/content/business/articles.ts`, `subcategory: "business-company"`, `CATALOG.after`는 앞 글 slug(첫 글은 `supply-chain-bargaining`) |
| route key(LEARNING·EVIDENCE·TOPOLOGY·fingerprint·장부) | `gpu/<slug>`, `cloud/<slug>` | `business/<slug>` (대분류 없음) |
| 공개 href(`canonicalHref`, `<Link to>`, `reuses.href`) | `/cs/gpu/...` | **`/economics/business/<slug>#<id>`** |
| concept `domain` | `computer-science` | **`economics`**(기존 business concept와 같음). physics 등과 달리 `scientificGrounding` 불필요 |
| concept id | 자유 | 묶음 공통 접두사 `biz-`, 글마다 `biz-<짧은 이름>-` (이 글은 `biz-tips-`) |
| 검사 명령 | `scripts/check-article.sh gpu/<slug>` | `scripts/check-article.sh business/<slug> --full` (소스 폴더와 route 앞부분이 같아 find 우회도 필요 없음) |
| 근거 레일 `kind` | 공식 약관·공식 규격 등 | 공고는 `공식 문서`, 법령은 `공식 법령`(유니온에 `공식 공고`는 없다) |
| 근거 링크 | 원문 PDF | 법령은 `https://www.law.go.kr/법령/<법령명>`(띄어쓰기 없이) 형식이 안정적. 공고는 부처 공고 게시판 |
| 기존 business 글 형식 | — | 기존 7편은 `FlowRail`·`ReviewPrompts`·`SourceApplication`(world-systems) 공용 컴포넌트와 `data-stage-bridge` 문단을 쓰지만, 새 묶음은 **6절 시범 형식(절 파일 4개, PROSE 상수, CalculationWalkthrough, TermBreakdown, CitationBlock)** 을 그대로 써도 감사가 모두 통과한다 |

### 7.2 걸린 감사와 해결

- 사전 단계: 글 0편인 `business-company`를 subcategory·stage에 넣어도 order·reading·architecture-flow·teach-coverage·topology 모두 통과. `featuredArticles`와 커리큘럼은 글과 같은 커밋에 넣었다(없는 slug를 featured에 넣지 않으려고).
- 본문·등록: `check-article.sh --full`과 정적 감사 17개가 **첫 실행에 모두 통과**했다. 6.3 문장 규칙(문단 250자 안, `·` 4개 이하, 계산은 CW+Viz가 있는 절에만)을 처음부터 지킨 덕이다.
- 자기 실수 하나: zsh에서 `npm run -s $c`처럼 변수로 명령을 넘기면 단어로 나뉘지 않아 감사가 0초에 rc=1로 끝난다. 감사 반복문은 `bash -c '…'` 안에서 돌린다(감사 실패가 아니다).
- CitationBlock: 공고·법령 원문 문구를 노트에 그대로 옮겨 두지 않았으므로 `<q>` 인용 대신 "조항 위치 + 무엇의 근거인지"만 적었다. 원문 문구를 지어내지 않는다. 문구를 인용하려면 작업자가 원문을 직접 열어 확인한 뒤 짧게 넣는다.
- 장부 상태: 브라우저 sweep을 돌리지 않았으므로 `post-checkpoint-routes.json`에 `pending-full-review`로 넣었다. 통합 단계에서 build·sweep 뒤 `reviewed-local`로 올린다.

### 7.3 이 글이 소유한 concept (나머지 8편이 `assumedKnowledge`로 재사용 가능)

| id | label | 재사용할 글 |
|---|---|---|
| `biz-tips-grant-without-dilution` | 지분을 내주지 않는 정부 출연금 | 투자 라운드·정책금융(지분/부채/출연 비교) |
| `biz-tips-private-first-screening` | 민간 선투자 뒤 정부 연구비 매칭 | 모태펀드·액셀러레이터 |
| `biz-tips-ownership-floor-ceiling` | 창업팀 지분 하한과 투자사 지분 상한 | 투자 계약·캡테이블 |
| `biz-tips-matching-share-budget` | 정부 몫 75%와 회사 몫 25%의 연구비 계산 | 정부 R&D·바우처 |
| `biz-tips-rnd-settlement-recovery` | 국가연구개발비 정산과 회수 대상 | 정부 R&D(주관·참여기관, 비목) |
| `biz-tips-government-royalty-cap` | 정부납부기술료와 상한 | 정부 R&D 성과·사업화 |
| `biz-tips-rejection-cancellation-outcome` | 미선정과 투자 취소 때 남는 것 | 투자 계약 조항 |

선수로 쓴 기존 concept: `working-capital-gap`(`business/business-model-cashflow#need`). 같은 subcategory 안에서 위 concept를
선수로 쓰는 글은 커리큘럼에서 이 글 뒤에 와야 한다(`audit:order`). 이 글은 **일반 희석 계산(프리/포스트머니, 옵션 풀)을 concept로
소유하지 않았다** — 투자 라운드 글이 소유하면 된다. 그 글을 이 글보다 앞에 두려면 이 글이 그 concept를 선수로 쓰지 않으므로 순서 충돌이 없다.

### 7.4 나머지 8편 작업자 지시

**파일**: `src/pages/articles/business/<slug>.tsx`(머리 주석에 근거 노트 절과 공유 숫자) + `business/<slug>/{Opening,Mechanism,Field,Limits}.tsx` + `business/<slug>/viz/*Viz.tsx` 3개 + `src/content/registrations/<slug>.ts`. 템플릿은 `src/pages/articles/business/tips-program-flow*`와 `docs/ops-articles-templates/tips-program-flow.registration.ts.txt`.

**등록 형식**: 7.1 표의 business 열. `CATALOG.file: "src/content/business/articles.ts"`, `subcategory: "business-company"`, `CATALOG.after`는 커리큘럼상 앞 글 slug. concept id는 `biz-<글 약칭>-…`, label은 한국어 + alias는 영어로 짝지어 전역 유일 충돌을 피한다. `TOPOLOGY` 판정 포함(10절이면 split-review).

**배치안(제안, 노트 절 기준)** — 오케스트레이터가 slug·순서를 확정한다.

| 제안 slug | 근거 | 다루는 질문 | 선수 concept 후보 |
|---|---|---|---|
| `equity-round-dilution` | 01 §1·2 | 프리/포스트머니, 옵션 풀, 보통주·RCPS·CB·조건부지분인수계약 | `biz-tips-grant-without-dilution` |
| `investment-terms-stock-options` | 01 §3·4 | 투자계약·주주간계약 조항, 52조의2, 스톡옵션·베스팅·세금 | `biz-tips-ownership-floor-ceiling`, 위 글의 희석 concept |
| `policy-finance-runway` | 01 §6·7·9 | 모태펀드 GP/LP, 보증·정책자금, 런웨이·다운라운드 | `biz-tips-private-first-screening`, `working-capital-gap` |
| `b2b-contract-to-cash` | 02 §1·2·3 | 리드→계약→검수→세금계산서→회수, MSA/SLA, SaaS 매출 인식 | `working-capital-gap`, `gross-net-revenue` |
| `public-procurement-flow` | 02 §4 | 나라장터, 보증금, 지체상금, 과업 변경 | 위 글의 계약 concept |
| `government-rnd-consortium-vouchers` | 02 §5·6 | 주관·공동·위탁기관, 비목, 3책5공, 바우처 | `biz-tips-matching-share-budget`, `biz-tips-rnd-settlement-recovery`, `biz-tips-government-royalty-cap` |
| `corporate-governance-filings` | 03 §1·2 | 정관·이사회·주총·등기 2주·외부감사 기준 | (투자 라운드 글의 신주 발행 concept) |
| `corporate-tax-calendar-credits` | 03 §3·4·5 | 세금 달력, 연구개발 세액공제·연구소, 퇴직급여·4대보험 | `biz-tips-matching-share-budget`(정부 연구비와 세액공제 구분) |

해외 매출(02 §7)과 엑시트(01 §8)는 위 8편에 넣지 못했다. 필요하면 `b2b-contract-to-cash`의 limits·ProgressiveDetail이나 `policy-finance-runway`에 붙인다.

**쓰기 규칙 추가분**
- 항목마다 "왜 그렇게 하나"를 본문에 둔다. 노트에 이유가 없으면 (해석)으로 표시하고 단정하지 않는다(이 글은 3년 인정 기간·간접비 회수·퇴직연금 조건의 이유를 해석으로 표시했다).
- 확인 못 한 값(노트의 "확인 못 한 값" 목록)은 본문 limits 절에 "이번에 원문으로 대조하지 못했다"로 밝힌다.
- 첫 절 둘째 문단에 "법률·세무 자문이 아니라 공고·법령 기준 일반 흐름"이라는 문장을 둔다. 기준일(2026-12-12)과 관할(한국)은 source 절 첫 문단에.
- 회사·개인 실명, 특정 회사 내부 정보는 쓰지 않는다. 사례 회사는 주식 수·금액 모두 (가정).
- 운영 절(6)은 hw/cloud의 여섯 증거를 비즈니스 판으로 바꿔 쓴다: "이 말이 나오면 먼저 확인할 것" `<ol>`, `(예시 출력)` `<pre>` 정상·고장 2개(지분표·장부·달력 등), 실패 추적 `<ol>`(증상→원인→격리→복구→재발 방지), 기간별 점검표 `<ol>`.

**병렬화**: 8편은 서로 다른 노트 절을 쓰므로 concept id 예약(3.3의 2)만 끝내면 4~6 worktree로 동시에 돌릴 수 있다. 이 글의 concept를 선수로 쓰는 `government-rnd-consortium-vouchers`·`corporate-tax-calendar-credits`·`investment-terms-stock-options`는 이 커밋에서 분기한다. `investment-terms-stock-options`가 `equity-round-dilution`의 concept를 쓰면 둘을 같은 작업자에게 주거나 앞 글을 먼저 끝낸다. 통합 단계는 6.4와 같다(커리큘럼 `business-company` 9편, fingerprint 9줄, 장부 9줄, `--write` 2개, 전체 감사·build·sweep).

---

## 8. 쇼츠형 설명(ShortExplainer) 규칙 (2026-12-24, `ai/llm-token-big-picture` 시범)

긴 본문의 보조 그림이 아니라 "그림 + 짧은 설명"만으로 한 질문에 답하는 장면 묶음이다. 컴포넌트는
`src/components/viz/ShortExplainer.tsx`, 데이터 형식은 `short-explainer-types.ts`, 그림-설명 일치 검사는
`short-explainer-check.ts`(브라우저 개발 모드 경고와 감사 스크립트가 같은 함수를 쓴다).

### 8.1 화면 틀

- 어두운 카드 하나에 위→아래: 주제 태그(`tag`)와 장면 참조 코드·장면 번호 / 질문(`question`)과 읽어 주기 버튼 / 진행 막대 /
  제목(`title`) 한 줄 / 부제(`subtitle`) 한 줄 / (확대 장면이면) 경로 표시 / 그림 / 점 범례 / 결론 한 줄(`takeaway`) / 각주(`footnote`).
- 휴대폰(360~430px) 실제 렌더 크기 기준: 장면 제목 20px, 부제 15px, 결론 한 줄 17px, 태그·질문·경로·범례·각주·참조 코드·n/N 14px 이상.
  그림 안 상자 이름 15px, 상자 역할·선·점 라벨·자유 글씨 14px 이상. 카드 안 버튼(참조 코드, 읽어 주기, 이전·재생·다음)은 가로·세로 44px 이상.
  카드와 그 아래 조작부를 합친 높이는 844px 이하(시범 글 최대 822px, 430px 화면). 카드 HTML 글자에는 `data-se-text`(title·subtitle·takeaway·small)를
  달아 렌더 검사가 종류별 기준을 고른다.
- 그림 좌표계는 288×272(세로가 긴 무대)다. 360px 휴대폰에서 그림이 그려지는 실제 폭(약 292px)에 맞춘 값이라 좌표 1 ≈ 화면 1px이고,
  상자 이름 15·나머지 글씨 14로 고정해 가장 좁은 화면에서도 위 기준을 지킨다(데스크톱에서는 그림 폭 최대 360px). 그림은 둥근 상자
  (`nodes`: 이름 + 한 줄 역할), 선(`edges`, 선 옆 라벨), 자유 글씨(`marks`, y는 글줄 가운데)다.
- 상자는 두 칸 격자(`SHORT_COL` x 2·158, 폭 128)와 네 줄(`SHORT_ROW` y 2·76·150·224, 높이 46, 역할 없으면 34)에 둔다. 칸 사이 28은 짧은
  화살표만, 줄 사이 28은 세로 화살표와 그 옆 라벨 한 줄이 들어가는 틈이다. 그래서 라벨이 필요한 흐름은 세로선에 두고, 긴 흐름은
  위 줄 왼쪽 → 오른쪽 → 오른쪽 칸을 내려감 → 대각선이나 아래 줄로 돌아옴처럼 격자 둘레를 돈다(상자 8개까지). 오른쪽 칸 세로선의 라벨은
  무대 밖으로 나가지 않게 `labelSide: "flip"`으로 두 칸 사이에 둔다. 글이 아주 짧은 상자(토큰 1, A 행)만 세 칸(`SHORT_COL3` x 2·104·206,
  폭 80)이나 네 칸 한 줄로 둔다. 상자 이름은 한글 7자, 역할은 9자 안팎이 한계다. 한 줄 넓은 상자(폭 284)는 합쳐지는 결과에 쓴다.
- 선은 기본이 `from → to` 화살표다. 양쪽으로 오가면 `dir: "both"`, 관계만 묶을 때(예: 토큰 A의 K와 V 한 쌍) `dir: "none"`.
  선 라벨은 가로선 위·세로선 오른쪽, 점 라벨은 그 반대편에 선과 수직으로 띄워 놓고, `labelSide: "flip"`으로 뒤집는다.
- 장면마다 내용 전체를 감싸는 상자를 계산해 무대 가운데에 놓고, 상자가 적은 초반 장면은 1.45배까지 키운다. 그래서 장면이 커질수록
  카메라가 뒤로 물러나는 것처럼 보이고, 무대 높이는 그대로다(`short-explainer-layout.ts`).
- 움직이는 점은 두 종류다. 속이 빈 분홍 원 `request`는 작은 요청·제어("읽어 달라"), 속이 찬 하늘색 네모 `payload`는 실제로 옮겨지는 값(K·V 숫자, 가중치)이다.
  묶음 안에 점이 있으면 범례가 자동으로 붙는다. 요청과 값이 같은 선을 오가면 반드시 둘을 나눠 그린다.
- 확대 단계: `diagram.zoom = { path: ["모델", "2층", "어텐션"], origin }`. 큰 그림의 상자 하나를 확대한 내부 그림에 쓰며,
  위쪽에 경로가 표시되고 확대 경로가 바뀐 장면에서만 그 상자 위치(`origin`)에서 커지며 들어온다. 큰 그림만 있는 묶음보다
  "전체 → 한 상자 내부"로 한 번은 들어가는 편이 낫다.
- 동작: 처음 화면에 들어오면 한 번 자동 재생(장면 시간은 narration 길이, 4.2~15초), 이전/다음/일시정지, 진행 막대.
  `prefers-reduced-motion`이면 자동 재생과 점 이동을 끈다. "읽어 주기"는 기본 꺼짐, ko-KR 음성 합성, 실패하면 조용히 넘어간다.
  정적 문서와 JS 없는 화면에서는 `StaticSceneList`가 모든 장면의 제목·narration·결론을 글로 보인다.
- 안정 무대: `StableSceneStack`이 장면을 겹쳐 가장 큰 장면 높이로 고정한다. 장면 버튼 라벨(`label`)에 번호를 붙이지 않는다.
  움직이지 않는 화면(`prefers-reduced-motion`)에서는 같은 선의 점 여럿을 선 위에 나눠 놓아 요청 점과 값 점이 겹치지 않게 한다.
- 장면 참조 코드: 카드 오른쪽 위에 `S-<spec id>-<장면 번호>`(예: `S-kv-cache-3`)가 보인다. 누르면
  `[쇼츠 S-kv-cache-3] D를 넣으면 캐시를 읽습니다`처럼 코드와 장면 제목 한 줄이 복사되고 "복사됨"이 칩 아래에 겹쳐 뜬다(카드 높이는 그대로).
  Claude 세션에서 "이 장면을 더 쉽게 그려줘"처럼 장면을 지목하는 데 쓴다. 그래서 **spec id는 한 번 정하면 바꾸지 않고**, 사이트 전체에서
  유일하며, spec 객체 첫 줄에 문자열 리터럴(`id: "kv-cache"`)로 둔다(참조 찾기 도구가 소스에서 그대로 찾는다). 형식은 소문자 단어를
  하이픈으로 이은 것이고 끝이 숫자 단어면 안 된다(장면 번호와 헷갈림).

### 8.2 쓰는 규칙

- 질문 하나에 장면 3~9개(맨 위 1분 요약은 6~9개, 절마다 3~6개). 장면마다 앞 그림에 요소 하나만 더한다
  (확대 장면이 아닌데 상자가 세 개 이상 늘면 감사 경고).
- `takeaway`는 한 줄 필수, 64자 안. 핵심 숫자·단어만 `**…**`로 강조한다.
- `mentions`: 결론·narration이 이름으로 부르는 대상을 적는다. 하나하나가 결론·narration에 실제로 있어야 하고,
  그 장면 그림의 상자 이름·역할, 선·점 라벨, 자유 글씨, 확대 경로 중 하나에 들어 있어야 한다.
- 자동 검사: 묶음 안 어느 장면에서든 상자 이름으로 그린 말을 다른 장면의 설명이 부르면 그 장면 그림에도 있어야 한다
  (mentions에 빠뜨린 경우를 잡는다). 일부러 글로만 부르는 말은 `textOnly`에 넣고 주석으로 이유를 남긴다 — 시범 글은 0개로 통과했다.
- 장면 데이터는 `*.shorts.ts` 파일에 두고 `<ShortExplainer spec={X} />`의 `X`는 그 파일에서 import한다(감사가 그 밖의 spec을 거부한다).
  React를 import하지 않는 순수 데이터라 node가 바로 읽는다.
- 본문 문단은 그림을 되풀이하지 않고 "왜"와 함정만 쓴다. 계산이 나오는 절은 기존 규칙대로 같은 `<section>`에 `CalculationWalkthrough`를 둔다.

### 8.3 감사

- `npm run audit:short-explainer -- --strict` (`scripts/audit-short-explainer.mjs`, CI에 추가함): spec id 형식·중복·문자열 리터럴, 장면 참조 코드 중복,
  장면 수, 결론 길이·한 줄·강조 짝, 선·점이 없는 상자를 가리키는지, mentions 일치, 자동 검사, 새 요소 경고, 그리고 기하 검사.
  기하 검사는 컴포넌트가 그리는 배치(`layoutShortDiagram`)를 그대로 계산해 글자끼리·글자와 남의 상자 겹침, 상자 이름·역할이 제 상자를
  넘침, 선이 글자나 잇지 않는 상자를 가로지름, 방향이 안 보일 만큼 짧은 화살표, 상자끼리 겹침, 기본 무대보다 큰 내용(줄어들어 기준 미만),
  종류별 최소 글자 크기(상자 이름 15, 나머지 14) 미만, 무대의 30% 미만만 채우는 장면을 오류로 본다. 글자 폭은 넉넉한 추정값이다.
- `node scripts/check-short-explainer-render.mjs <route> --base <url>`: 브라우저가 실제로 그린 결과로 같은 기하 규칙을 360·390·430·1440px의
  모든 장면에 대해 다시 재고, 8.1의 휴대폰 글자 기준(그림·카드 HTML 종류별) 미만·말줄임·넘침, 44px 미만 버튼, 카드+조작부가 화면 높이(844)를
  넘음, 페이지 가로 넘침, 내용이 무대 가운데에서 8% 넘게 쏠림,
  장면 넘김과 참조 코드 복사 때 카드 높이·버튼 위치 2px 초과 변화, 복사된 한 줄 형식을 확인한다. 정적 감사를 통과해도 실제 글꼴 폭 때문에
  겹칠 수 있으므로 쇼츠를 고친 뒤에는 이것까지 0건이어야 한다(dev 서버로 돌려도 된다. 워크트리의 `node_modules`가 다른 체크아웃을 가리키면
  dev 서버가 Pretendard 글꼴을 막아 폭이 달라지므로 `server.fs.allow`에 그 경로를 더한 임시 설정으로 띄운다).
- 기존 감사의 인식: `audit:topology`의 Viz 개수와 `audit:calculations`의 "구조 그림" 판정이 `<…Viz>`·`<svg>`만 보던 것을
  `ShortExplainer`도 세도록 정규식에 한 낱말만 더했다(다른 글의 fingerprint와 결과는 바뀌지 않음). 브라우저 sweep은 `data-viz-canvas`와
  `data-viz-controls`를 그대로 쓰므로 수정 없이 장면 넘김 흔들림·viewport·넘침을 잰다.

### 8.4 언제 무엇을 쓰나

| 상황 | 쓸 것 |
|---|---|
| 구성 요소 사이의 흐름·요청·데이터 이동, "어디서 무엇이 저장·계산되는가", 큰 그림에서 한 상자 안으로 들어가기 | ShortExplainer |
| 글 맨 위 1분 요약, 절마다 짧은 답 | ShortExplainer |
| 막대·격자·표처럼 값의 크기를 비교하는 그림, 시간축 타임라인, 상호작용 입력(슬라이더 등) | 기존 StepViz(`VizFrame` + `useAnimatedScenes`) |
| 장면마다 긴 설명 문단이 꼭 필요한 그림 | 기존 StepViz(쇼츠 틀은 결론 한 줄과 각주만 허용) |

## 9. 질문 흡수 절차 (AI 추론 인프라 큰 그림 지도, 2026-12-24)

지도 페이지 `/cs/ai/map`(`src/pages/AiInferenceMapPage.tsx`, 화면은 `src/pages/ai-map/BigPictureMapPage.tsx`)은 학습자가 던진 질문을 카드와 층으로 쌓아 가는 곳이다. 질문과 수정은 Claude 세션에서
한다. 이슈 링크나 서버 기능은 쓰지 않는다.

### 9.1 원장과 참조 코드

- 원장은 지도마다 자기 폴더의 `cards-*.ts`뿐이다(AI 추론은 `src/content/ai-inference-map/`, 여러 지도는 9.6). 카드 한 장(질문, 별칭, 선수 카드, 더 깊게 링크, 층별 답과 그림)은 한 파일의
  객체 하나에 모여 있다. 카드를 고치면 그 파일 하나만 바뀐다. 칸을 늘리지 않는 한 카드나 층을 더할 때 다른 등록 파일은 건드리지 않는다.
- 칸 정의와 실무 흐름은 `layers.ts`, 독립 페이지 목록(앱 라우트·정적 route·sweep이 함께 읽음)은 `src/content/standalone-pages.ts`다.
- 카드가 많은 칸(클러스터, 측정)은 `layers.ts`의 `parts`로 작은 부분(3~6개)을 두고 카드마다 `part`를 적는다. 화면은 부분마다 제목을 두고
  카드를 묶는다. 카드 파일 안 순서도 부분 순서를 따른다.
- 화면에는 카드마다 `M-<카드 id>`, 층마다 `M-<카드 id>/<쉽게|깊게|그림|기본>` 코드가 작게 보인다. 누르면 이런 한 줄이 복사된다.
  `[지도 M-kv-cache/깊게] GPU 메모리 › KV 캐시 — "KV 캐시에는 언제 무엇이 쌓일까?"`
- **카드 id는 한 번 정하면 바꾸지 않는다.** 참조 코드가 id에서 나오기 때문이다. 문구가 바뀌면 `question`·`concept`만 고치고 예전 질문은
  `aliases`로 옮긴다. `ids.snapshot.json`에 없는 id가 생기면 경고, 스냅샷의 id가 사라지면 오류다. 새 카드를 더한 뒤에는
  `node scripts/audit-inference-map.mjs --update-snapshot`으로 스냅샷에 더한다(지우는 기능은 없다).
- `node scripts/find-ref.mjs <코드 또는 복사한 한 줄>`이 카드·층·그림의 파일:줄과 연결된 쇼츠 spec 위치를 알려 준다.
  쇼츠 장면은 `S-<spec id>-<장면 번호>`(예: `S-kv-cache-2`)로 찾는다.

### 9.2 입력 형식

세션에 들어오는 요청은 `참조 코드 + 한 줄 요청`이다. 요청은 넷 중 하나로 읽는다.

| 요청 | 하는 일 |
|---|---|
| 더 쉽게 | `easy` 층을 더하거나 고친다 |
| 더 깊게 | `deep` 층을 더하거나 고친다. 길어지면 9.3의 ④ |
| 그림 더 자세히 | `zoom` 층(그림 필수)을 더하거나 그 층의 `figure`를 고친다 |
| 틀림 | 기존 글과 공식 문서로 사실을 다시 확인하고 해당 층을 고친다. 출처가 공식 문서면 `source`에 적는다 |

코드 없이 질문만 들어오면 9.3부터 한다.

### 9.3 절차

1. 들어온 말을 질문 단위로 쪼갠다.
2. 질문마다 원장에서 `concept`·`question`·`aliases`를 찾는다(`grep`이나 `find-ref`).
3. 결과에 따라 하나를 고른다.
   - ① 카드도 층도 있다: 그 카드의 `aliases`에 일반화한 질문만 더한다.
   - ② 카드는 있고 층이 없다: 그 카드에 층을 더한다. 기본값은 새 카드가 아니라 기존 카드의 층이다.
   - ③ 카드가 없다: 선수 카드(`prereq`)를 보고 맞는 칸에 새 카드를 만든다. 칸은 3~6장을 유지하고, 넘치면 칸을 부분으로 나눠
     부분마다 1~6장을 둔다. 넣지 못한 후보는 저장소 밖 백로그에 남긴다.
     실무 카드는 칸의 맨 앞에 두고, 명령·옵션·지표 이름은 공식 문서나 기존 글에 있는 것만 쓴다.
   - ④ 카드 한 장으로 닫히지 않는다(층 글이 길이 상한을 넘거나 그림이 여러 장 필요하다): 카드는 짧은 답과 링크로 두고,
     새 글 후보로 보고한다.
4. 다른 칸에도 같은 카드가 필요하면 카드를 복제하지 않고 그 칸의 `alsoSee`에 id를 넣는다(화면에 "→ 이 카드 참고"로 보인다).
5. `npm run audit:inference-map -- --strict`를 돌린다. 화면을 고쳤으면 `npm run check:inference-map-mobile`도 돌린다.

저장소에는 대화 원문과 개인 정보를 넣지 않는다. 일반화한 질문 문장만 `question`·`aliases`에 남긴다. 다른 정리 문서에서 카드를 옮길 때도
회사·제품·서버 이름, 직접 잰 수치, 가격·상품 구성 같은 사업 판단은 넣지 않는다. 숫자는 공식 문서나 기존 글로 확인되는 값과 관계(무엇에 비례)만 쓰고,
공식 문서 근거는 층의 `source`에 단다. 별칭은 그 카드의 답이 실제로 답하는 질문만 넣는다.

### 9.4 감사가 보는 것 (`scripts/audit-inference-map.mjs`)

- id·concept 유일, 질문·별칭이 카드끼리 겹치지 않음, prereq 순환 없음.
- `deeper`·`shorts` 링크가 실제 공개 글이고 `#anchor`가 그 글 소스에 있음, `shorts.spec`이 `*.shorts.ts`에 있음.
- 카드는 한 칸에만 있음(다른 칸은 `alsoSee`만).
- 지식 그래프(`knowledge-graph.ts`)의 개념과 겹치는 카드는 그 정본 글로 링크한다. `owners`로 선언한 개념은 정본 링크가 필수이고,
  선언하지 않아도 카드의 concept·질문·별칭에 개념 이름(두 낱말 이상 조각)이 들어 있으면 같은 요구를 한다. 층 글은 기본 260자,
  나머지 380자 상한이라 정의를 지도에서 다시 쓰지 않는다. 이 탐지는 이름 일치라서 한국어로만 쓴 개념이나 다른 말로 쓴 같은 개념은
  놓친다. `editorial-ownership.ts`의 `owns`는 자유 문장이라 기계로 대조하지 않는다.
- 칸마다 3~6장(부분으로 나뉜 칸은 부분 3~6개, 부분마다 1~6장), 칸과 부분의 첫 카드는 실무, 실무 카드 0장인 칸은 실패,
  실무 흐름(`PRACTICE_FLOW`)이 모든 칸을 엶.
- 그림 형식(흐름 2단계 이상, 비교 2~3열, 그림 확대 층에는 그림 필수)과 id 스냅샷.

### 9.5 지도 그림이 ShortExplainer가 아닌 이유

`audit:short-explainer`는 `<ShortExplainer spec={X} />`의 `X`를 `*.shorts.ts`에서 이름으로 import한 값으로만 받는다. 카드 데이터에서
spec을 골라 넣는(`spec={card.spec}`) 방식은 이 규칙에 걸리고, 규칙을 약하게 하지 않는다. 그래서 지도 카드의 그림은 HTML 상자
(`MapFigureView`, 모바일 글씨 14px 이상)로 그리고, 같은 내용의 쇼츠가 있으면 카드에서 그 글 위치로 링크한다(`shorts: { spec, href }`).
쇼츠를 카드 안에 직접 넣으려면 감사가 받을 수 있는 등록 방식(예: spec 이름표)을 먼저 정해야 한다.

### 9.6 지도가 여러 개일 때 (2026-12-24)

지도는 지금 두 장이다. AI 추론 인프라(`/cs/ai/map`, 원장 `src/content/ai-inference-map/`, 참조 코드 `M-`)와
네트워크·서버 운영(`/cs/cloud/map`, 원장 `src/content/netops-map/`, 참조 코드 `N-`)이다.

- 지도 목록은 `src/content/maps/index.ts`의 `MAPS` 하나다. 지도마다 폴더의 `index.ts`가 `BigPictureMap` 정의(경로, 제목,
  참조 코드 앞머리, localStorage 키, 원장 폴더, 안내 문단, 칸·카드·실무 흐름)를 하나 내보낸다. 페이지(`BigPictureMapPage`),
  감사, find-ref, 모바일 점검이 모두 이 목록을 돈다. 데이터 형식은 `src/content/maps/types.ts`를 함께 쓴다.
- 새 지도를 더할 때: 폴더에 `layers.ts`·`cards-*.ts`·`index.ts`·`ids.snapshot.json`을 만들고, `MAPS`에 한 줄,
  `standalone-pages.ts`에 경로 한 줄(정적 route·sweep·카테고리 링크·글 상단 배너가 여기서 나온다), `App.tsx`의
  `STANDALONE_COMPONENTS`에 화면 한 줄을 더한다. 감사는 지도 경로가 `standalone-pages.ts`에 없으면 실패한다.
- 이미 있는 지도의 경로, 참조 코드 앞머리, localStorage 키, 카드 id는 바꾸지 않는다. 앞머리는 대문자 한 글자 + 하이픈이고
  쇼츠의 `S-`와 겹치지 않는다. 스냅샷은 지도마다 자기 폴더에 있다.
- **카드 id와 concept는 모든 지도를 통틀어 유일하다.** 질문·별칭 겹침 검사도 지도끼리 돈다. 같은 개념이 두 지도에 필요하면
  한 지도만 카드를 갖는다. 주인은 그 개념의 질문이 실제로 생기는 지도다(예: RDMA·RoCE는 AI 추론 지도, spine-leaf·VIP 상태
  검사는 네트워크·서버 운영 지도). 다른 지도는 그 칸의 `alsoSee`에 id를 적어 "→ 이 카드 참고: <지도> 지도 › 칸 › 개념"
  링크로만 보인다. `prereq`도 다른 지도의 카드를 가리킬 수 있다.
- 블로그에 이미 글이 있는 주제는 질문 + 2~3문장 답 + 링크로 가볍게 두고, 없는 주제만 쉽게·깊게·그림 층을 채운다.
  계산이나 경로가 있는 카드는 요청·데이터의 방향이 보이는 그림 층을 둔다.
- 범위를 정할 때는 지시 목록만 보지 말고 그 분야에서 실제로 필요한데 빠진 주제를 찾아 범위표(주제 / 목록에 있었나 /
  블로그에 있나 / 이번에 넣나 / 근거)로 판단한다. 근거는 현업 표준 정도, 인접 칸의 선행 관계, 공식 문서·RFC다.
  넣지 못한 주제는 저장소 밖 백로그에 근거와 함께 남긴다. 지도 하나의 카드는 80~110장 선이다.
- 모바일(360~430px) 크기 기준: 칸 이름·카드 질문 제목 17px(`data-map-size="title"`), 답 본문 16px(`data-map-size="body"`),
  그 밖의 모든 글자(경로, 실무·원리 표시, 진행도, 참조 코드, 소제목, 링크, 그림 안 글자) 14px, 누르는 요소 높이·폭 44px,
  이웃한 누르는 요소 사이 8px 이상. 그림이 14px로 안 들어가면 글자를 줄이지 않고 세로로 쌓거나 두 장면으로 나눈다.
  `npm run check:inference-map-mobile`(모든 지도, `--map <id>`로 하나만)이 이 기준으로 잰다.

---

## 10. 서랍 계층과 깊이 규칙 (2026-12-24)

글이 수십 편인 서랍(소분류)을 한 줄 목록으로 두면 무엇이 먼저이고 무엇이 골라 읽을 글인지 보이지 않는다.
그래서 서랍 안을 단계로 묶고 글마다 깊이를 붙인다. 원장은 `src/content/article-reading-stages.ts` 하나이고,
평평한 읽기 순서(`SUBCATEGORY_ARTICLE_CURRICULA`)는 그 단계를 위에서 아래로 이어 붙여 만든다. 같은 서랍을
`article-reading-curricula.ts`에도 적으면 `audit:order`가 실패한다. 단계 데이터가 없는 서랍은 예전 그대로 동작한다.

### 10.1 실무 먼저

- 서랍의 첫 단계는 **실무 장면**이다. 실제로 하는 일(띄우기, 설정, 측정, 진단, 용량·비용 판단, 장비 구성)과 거기서
  마주치는 증상·결정이 여기에 온다. 내부 동작 단계는 그 뒤에 "왜 그렇게 되는가"로 온다.
- 단계 질문도 실무형으로 쓴다. 예: "서버를 띄우고 요청을 보내면 무엇을 보게 되나?", "메모리가 모자라거나 느릴 때
  무엇을 계산하고 어디를 보나?"
- 선행 개념 순서와 부딪히면 감사를 약하게 하지 않고 이 순서로 푼다.
  1. 실무 진입 글이 요구하는 서랍 안 개념이 1~2개뿐이면 그 개념 글을 실무 단계 맨 앞에 두고 `neededOnly: true`를 붙인다
     (화면에 "필요한 만큼만"으로 보인다. 서랍당 2편 이하).
  2. 그래도 거꾸로 되는 연결은 커리큘럼 머리말의 기존 방식(목록 제약이 아닌 관련 글 링크)으로만 남긴다. 남긴 연결은
     `node scripts/audit-article-reading-order.mjs --stages` 출력의 "역방향 링크"에 전부 나온다. 한 글에서 3개 이상
     거꾸로 되면 그 글은 실무 앞 단계에 두지 않고 내부 동작 뒤의 단계로 보낸다.
  3. 그것으로 풀리지 않으면 그 글을 실무 단계에 넣지 않는다. "실무 진입 글이 없다/부족하다"로 적고 새 글 후보로 남긴다.
- 서랍마다 `practiceEntry`에 실무 진입 글이 충분한지(`sufficient`·`partial`·`none`)와 어떤 장면에서 이 서랍으로
  들어오는지를 적는다. 실무 글이 없으면 이론 글을 억지로 실무로 분류하지 말고 `none`으로 두고, 그 장면을 다루는 다른
  서랍 글을 `links`에 하나 이상 건다. 이때는 실무 단계를 만들지 않는다.

### 10.2 단계

- 서랍당 3~6개. 40편이 넘는 서랍만 7개까지.
- 단계마다 `kind`(`practice` 실무 장면 / `why` 왜 그렇게 되나 / `cases` 사례·참조), 제목, 물음표로 끝나는 한 줄 질문, 글 목록.
- 단계 안 순서는 선행 개념이 먼저다. 앞 단계의 글이 뒤 단계 글의 개념을 요구하면 10.1의 순서로 처리한다.

### 10.3 깊이

| 깊이 | 뜻 | 정하는 기준 |
|---|---|---|
| 뼈대(`backbone`) | 이 서랍을 이해하려면 반드시 읽는 글 | 뼈대만 읽으면 "띄운다 → 잰다 → 병목을 찾는다 → 고친다 또는 키운다"를 할 수 있어야 한다. 이론 글은 실무 장면이 요구하는 것만 넣는다 |
| 가지(`branch`) | 뼈대 뒤에 골라 읽는 글 | 변형, 심화, 특정 상황의 운영 |
| 사례·참조(`reference`) | 특정 제품·모델·시험 대비 | 다른 엔진, 특정 모델 구조·배포, 자격 시험, 개조 장비 |

- 뼈대는 서랍당 **10편 이하**. 뼈대 글에는 선정 근거 한 줄(`reason`)을 반드시 적는다. 사례·참조 단계에는 뼈대를 두지 않는다.
- **뼈대 닫힘**: 뼈대 글이 요구하는 서랍 안 선행 개념은 앞선 뼈대 글이 소유해야 한다(뼈대만 읽는 독자가 가지 글의
  개념을 요구받지 않게). 닫히지 않으면 소유 글을 앞선 뼈대로 올리거나, 올릴 수 없는 이유를
  `BACKBONE_OPEN_PREREQUISITES`에 적는다. 목록에 없는 열린 연결과 이미 닫혔는데 남은 항목은 둘 다 감사 실패다.
  목록의 항목은 "그 글 본문에서 전제를 다시 설명해 닫을 것"이라는 할 일이기도 하다.

### 10.4 새 글을 넣을 때

1. 글이 실제로 하는 일인지(실무), 왜 그렇게 되는지인지(내부 동작), 특정 제품·모델 이야기인지(사례)를 먼저 가린다.
2. 해당 단계에서 그 글의 `assumedKnowledge` 소유 글들 뒤, 그 글의 개념을 요구하는 글들 앞에 넣는다.
3. 깊이는 가지를 기본으로 한다. 뼈대로 올리려면 뼈대 흐름의 어느 칸(띄운다·잰다·찾는다·고친다)을 맡는지 `reason`에
   쓰고, 10편을 넘으면 기존 뼈대 하나를 가지로 내린다.
4. 단계가 12편을 넘거나 한 단계에 실무와 내부 동작이 섞이면 단계를 나눈다(상한은 10.2).
5. `npm run audit:order -- --strict`로 확인한다. 열린 뼈대 선행과 역방향 링크 목록은 `--stages`를 붙이면 나온다.

### 10.5 화면

- 서랍 목록 화면(`/cs/<category>?sub=<서랍>`)은 `src/pages/category/DrawerStageList.tsx`가 단계 제목·질문·글 목록으로 그린다.
  글 카드 앞의 작은 표시가 깊이다(채운 표시 = 뼈대, 실선 = 가지, 점선 = 사례·참조). 뼈대 글에는 선정 근거가 한 줄 붙는다.
- "뼈대만 보기"는 기본이 꺼짐이고 선택은 localStorage(`blog:drawer-backbone-only`)에 남아 다른 서랍에도 이어진다.
  글 번호는 전체 읽기 순서의 번호라 뼈대만 볼 때도 바뀌지 않는다.
- 사이드바와 Locator는 `sortArticlesForReading`을 쓰므로 새 순서를 그대로 따른다.
- 모바일(360~430px) 글자 기준은 실제 렌더 크기로 단계 제목 18px, 단계 질문과 글 카드 제목 16px, 설명 본문 15px,
  그 밖의 보조 글자(번호·종류·깊이 표시·메타·칩·접힌 글 수) 14px 이상이고, 누르는 요소는 높이 44px 이상이다.
  글 카드는 좁은 화면에서 썸네일, 글 성격 설명 문장, 절 제목 미리보기를 접고 "절 N개"만 남긴다(`sm` 이상에서는 그대로 보인다).
  `ArticleCard`는 모든 서랍이 함께 쓰므로 이 기준은 단계가 없는 서랍 목록에도 적용된다.
- 검사: dev 서버를 띄우고 `node scripts/check-drawer-stages-mobile.mjs --base http://localhost:<포트> [--out <폴더>]`.
  단계가 있는 서랍 전부와 단계 없는 서랍 세 곳을 360·390·430px에서 보고, 위 글자·터치 기준과 넘침·잘림·겹침, 토글 동작을 잰다.
  단계 데이터를 새 서랍에 넣으면 스크립트의 `STAGED` 목록에도 추가한다.

### 10.6 카테고리 첫 화면은 책 목차 (2026-12-24)

단계·깊이 표시가 겹겹이라 낯설다는 의견에 따라, 카테고리 첫 화면은 누구나 아는 책 목차 모양으로 연다.
지금은 `ai` 카테고리에만 적용했고 형식은 다른 카테고리에도 그대로 쓸 수 있다.

- 모양: **권 → 부 → 장 → 절(= 글)**. 장 번호는 권 안에서 이어지고(1장, 2장 …) 절은 `3.1`, `3.2`로 센다.
  화면에는 뼈대·가지·단계·서랍·묶음 같은 내부 용어를 쓰지 않는다. 깊이는 책의 관습으로만 나타낸다.
  본문 절은 번호, 더 깊은 글은 접힌 "더 읽기", 특정 제품·모델·실험 글은 접힌 "사례"다.
- 원장은 `src/content/book-toc/` 한 곳이다. `types.ts`가 형식, `<카테고리>.ts`가 내용, `resolve.ts`가 번호를 매겨
  화면·사이드바·감사에 같은 결과를 준다. 장의 절은 세 가지 방법으로 정한다.
  - `list`: 글을 직접 고른다. 분류 경계를 넘어 고를 수 있다. 다른 카테고리 글은 `카테고리/slug`로 적는다.
  - `drawer-stage`: 이미 단계가 매겨진 분류(10.2)의 한 단계를 장으로 옮긴다. 뼈대가 본문 절, 가지가 더 읽기, 사례·참조가 사례가 된다.
    본문 절을 바꾸려면 `main`을, 다른 장에 이미 넣은 글은 `omit`을 적는다. 글 목록을 복사하지 않으므로 단계 원장을 고치면 목차도 따라온다.
  - `drawer`: 분류 하나를 장으로 삼는다. `main`에 적은 글이 본문 절이고 나머지는 읽기 순서대로 더 읽기가 된다.
- 순서는 역사순이나 분류 순서가 아니라 **지금 기준으로 이해하기 좋은 순서**다. 이론 권은 "모델이 하는 일을 먼저 본다 →
  그 계산이 왜 되는가 → 구조를 뜯어 본다 → 어떻게 학습시키나 → 늘리고 바꾸기 → 필요할 때 읽는 주제"로 짰다.
  배경이 되는 주제(예: 순환 신경망)는 마지막 부에 둔다.
- 장은 일렬이 아니라 선행 그래프다. 장마다 `requires`에 먼저 필요한 장을 적으면 화면에 "이 장을 읽기 전에: 2장"으로 나오고,
  `skipIf`는 "이미 안다면: …"으로 나온다. 다른 권의 장도 가리킬 수 있다("1권 7장").
- 권 머리에는 `howToRead`(이 권을 읽는 법 2~4줄)와 `guides`(지도·큰 그림 글 링크)를 둔다. 새 지도가 생기면 `guides`에 더한다.
- 글이 없는 장은 목차에 넣지 않는다. "준비 중" 같은 자리 표시도 쓰지 않고, 빠진 주제는 근거와 함께 작업 기록에만 남긴다.
- 감사(`npm run audit:order -- --strict`의 "책 목차 검사")가 지키는 것: 글·단계·분류·지도 존재, 한 글은 목차에 한 번만,
  장 선행이 돌지 않고 같은 권에서는 앞 장만 가리킴, 권의 첫 장은 실무 장면이나 큰 그림(`opening`),
  장당 본문 절 1~8편, 권의 질문·읽는 법·머리 링크, **카테고리의 모든 글이 목차 어딘가에 속함**.
  그래서 새 글을 등록하면 목차의 장에도 넣어야 감사가 통과한다(`drawer`·`drawer-stage`로 옮긴 장은 자동으로 들어간다).
- 화면: `src/pages/category/BookToc.tsx`. `/cs/<category>`는 "하려는 일로 고르기"와 권 목록(권마다 부 제목까지),
  `?vol=<권 id>`는 그 권의 전체 목차다. 좁은 화면에서는 장이 접힌 채 번호·제목·설명만 보이고 누르면 절이 펼쳐진다.
  펼친 장(`blog:book-toc:<category>:<권>:open`)과 마지막으로 연 절(`blog:book-toc:<category>:last`)을 localStorage에 기억해
  권 목록에 "읽던 곳"을 보여 준다. 기존 분류 목록은 권 목록 아래 "분류별로 보기"로 남기고 주소는 바꾸지 않는다.
- 사이드바(`TopDownCategoryNav`)도 같은 원장으로 권 → 부 → 장 → 절을 그리고, 현재 글이 있는 권과 장을 펴 둔다.
- 모바일 기준(360~430px, 실제 렌더 크기): 권·부 제목 18px, 권의 질문·부 이름·장 번호·장 제목·장 설명·절 제목 16px,
  그 밖의 글자 14px 이상, 누르는 요소 44px 이상, 넘침·잘림 0. `scripts/check-drawer-stages-mobile.mjs`가 권 목록과 권별 목차를
  접힌 상태·모두 펼친 상태로 재고, `--out`을 주면 1440px 화면도 찍는다. 책 목차를 다른 카테고리에 넣으면 스크립트의 `BOOKS`에 추가한다.
- 권 목록의 권 카드에는 그 권의 지도 링크(`guides`의 `page`)가 함께 붙는다. 그래서 책 목차가 있는 카테고리는 첫 화면 맨 위에
  독립 페이지 카드(`StandalonePageLink`)를 따로 두지 않는다. "원 논문·테크 리포트에서 시작하는 글"은 "분류별로 보기" 아래 접힌 구역이다.
- 분류 목록 화면(`/cs/<category>?sub=<분류>`)도 책 목차가 있는 카테고리에서는 `BookDrawerList.tsx`가 그린다.
  그 분류의 글을 목차 순서로 놓고 "N권 M장 제목"(누르면 그 장으로)으로 묶으며, 글 카드에는 절 번호나 "더 읽기"·"사례"만 붙는다.
  보기 전환은 "본문 절만 보기"(`blog:book-main-only`)다. 10.5의 단계·깊이 화면은 책 목차가 없는 카테고리(gpu 등)에만 남는다.
- 글 하단의 "이전 절 / 다음 절"은 `src/components/BookSectionNav.tsx`가 `findBookNeighbors`로 그린다.
  순서는 권 → 장 → 본문 절 → 더 읽기 → 사례이고, 위에 "N권 M장 제목 · 목차에서 보기"가 붙는다.
  다른 카테고리 글이 절로 들어간 경우(gpu 글이 ai 2권의 절)에도 그 책의 순서를 따르고, 어느 목차에도 없는 글에는 아무것도 그리지 않는다.
- 아직 글이 없는 주제는 장을 만들지 않는다. 새 글이 들어갈 장 id는 원장의 해당 권 머리 주석에 적어 두고, 글이 등록되면 그 장의 목록에 한 줄을 더한다.
  본문 절이 하나도 없게 되는 장은 인접 장에 합친다.

## 부록: 절차 글(공개 모델 적응 묶음)의 코드·명령 표기

공개 모델을 내 도메인에 맞추는 절차 글(`model-adaptation-project-map` 등)에는 저장소 지침의 "코드를 본문에 직접 나열하지 않는다"(코드베이스 분석 글용)를 적용하지 않고 1.2의 실무 글 요건을 따른다. 파일 한 줄의 모양·설정·명령은 짧은 조각만 본문에 두고 긴 것은 CodeSidebar로 옮긴다. 실행하지 않은 명령은 실행했다고 쓰지 않고, 출력은 공식 문서에 있는 형태이거나 "예상 형태"라고 밝힌다.

## 부록: 본문 문체 (상시 규칙)

본문과 절 제목은 영어로 쓴 글을 번역한 듯한 문장이 되지 않게 처음부터 한국어로 쓴다. 문장마다 같은 맺음으로 끊고 줄을 바꾸는 습관, "~에는 두 가지 X가 있습니다. A와 B입니다."와 "이 글은 ~합니다" 같은 안내문, 명사로 뭉친 말, 무생물 주어 타동사가 대표적인 문제다. 이어지는 생각은 한 문장 안에서 잇고, 같은 맺음이 세 문장 연달아 나오지 않게 하며, 절 제목도 명사구와 물음을 섞는다. 뜻·숫자·출처 표시는 그대로 두고, 어미만 바꿔 끼우는 것은 고친 것으로 치지 않는다. 자세한 규칙은 `.ops-logs/RULE-prose-korean.md`.

### 평서체 결정 (2026-12-25)

본문은 평서체("~다")로 쓴다. 합니다체를 평서체로 어미만 바꿔 치환하지 않고 문장을 다시 짠다. 본문, 절 제목, 그림 설명문, 쇼츠 자막, 표·카드·콜아웃, 연습문제와 답, 수식 해설, 용어 풀이를 같은 체로 맞추고, 독자에게 묻는 문장("왜 그럴까")과 "~해 보자"는 써도 되며 "~하라"와 "필자는"은 쓰지 않는다. 자세한 규칙은 `.ops-logs/RULE-prose-korean.md` 끝의 "결정" 절.
