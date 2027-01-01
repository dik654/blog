# Blog rewrite status

이 문서는 대화가 압축되거나 작업자가 바뀌어도 현재 범위와 완료 근거를 잃지 않기 위한 ledger다.
완료 표시는 `blog-rewrite-contract.md`의 Definition of Done을 모두 확인한 뒤에만 바꾼다.

### 경력 사례와 연결하는 AI·인프라 학습 경로 (2026-12-01)

- 범위: 판단 모델, 임베딩 파인튜닝, 검색 서빙, 그래프 구축, 런타임 기동, 제조 사례, 전력·냉각의 기존 글 7편. 이번 검토는 공개 글 전체 재검토가 아니다.
- 상태: 본문·근거·목차·복습 문제 반영과 로컬 검수 완료. 공개 반영 여부는 이 변경 커밋의 `Deploy to GitHub Pages` 실행 결과를 확인한다.
- 읽는 순서: 현장 문제 → 평가의 분모 → 선택지 점수 → 검색·학습 → 관계 검증 → 요청 부하와 메모리 → 전력·시설 → 면접에서 판단 설명하기.
- 수정 이유와 출처: `docs/career-learning-research-2026-12-01.md`. 개인 실측 보고서와 경력 문장은 비공개 지원 자료에서 연결했다.
- 검수: 전체 lint, learning(1,012편), graph, formula, calculations, pseudocode, articles, topology, reading, order, prose, Korean, terms, term-pairs, architecture-flow, teach-coverage, runtime 검사 통과. 변경 Viz strict 검사와 SVG 수동 검토도 마쳤다.
- 배포 파일 검증: `GITHUB_PAGES=true NODE_OPTIONS=--max-old-space-size=8192 npm run build` 통과. 이어서 실제 dist로 7개 경로 × 1440px·390px 검사를 진행했고 실패 0이다. 증거는 `/tmp/career-final-browser/2026-12-01T13-58-53/summary.json`에 보관했다. 빌드의 기존 Recharts SSR 크기 경고는 남으며, 해당 7개 경로의 브라우저 콘솔·넘침 오류는 없다.
- 수동 검토: eager 초기화가 모든 지연을 균일하게 만든다는 기존 그림 문구를 바로잡았다. 모바일 기동 도식의 최소 글자 크기를 13.5px로 확보하고, Qdrant 코드 예제의 명암을 확인했다. 새 본문 3개는 한국어 린트 오류·경고 0이다.
- 공개 확인 후 추가 수정: `769b88511`의 배포는 성공했지만 cold hash 진입에서 같은 ID의 정적 본문을 먼저 찾아 이동하는 기존 문제를 발견했다. `ArticleHashAnchor`를 Suspense 본문 안에 두어 실제 본문과 글꼴이 준비된 뒤 이동하게 했다. hash 변경·unmount 때 예약 작업을 취소하고 정적 fallback의 ID는 선택하지 않는다.
- 링크 회귀 검사: `scripts/check-article-hash-navigation.mjs`를 CI에 추가했다. 실제 정적 HTML에서 390px·1440px 각각 직접 진입 4종, hash 변경과 잘못된 fragment 입력을 확인했다. 10개 검사와 후속 build·scoped ESLint가 통과했으며 취소·SSR 동작은 별도 검토자가 확인했다. scroll-margin이 없는 제목도 고정 헤더 아래에 오도록 최소 여백을 적용했다.

### 글만으로 그려지지 않는 자리에 Viz 추가: 전체 진행 (2026-11-07~)

- 공개 글 전체를 라운드로 나눠 진행한다. 글별 상태와 라운드, 본문 의심 사항은 `docs/viz-reader-gap-ledger.json`이 소유한다. 이 문서에는 라운드 요약만 남긴다.
- 라운드 2: 40편, Viz 252개, 3D 1개. 검토자가 수치 오류 14건을 포함해 173건을 고쳤다.
- 라운드 3: 40편, Viz 291개, 3D 0개. 검토자가 수치 오류 14건을 포함해 199건을 고쳤다.
- 라운드 4: 38편, Viz 236개, 3D 0개. 검토자가 수치 오류 9건을 포함해 178건을 고쳤다. 잠자기로 끊긴 2편(ai/region-agnostic-inference-routing, risk/risk-diversification-and-pricing)은 todo로 남겼다.
- 라운드 5: 40편, Viz 114개, 3D 0개. 이미 Viz가 있는 글이 늘어 추가량이 줄었다. 검토자가 수치 오류 3건을 포함해 44건을 고쳤다.
- 라운드 6: 40편, Viz 99개, 3D 0개. 검토자가 수치 오류 3건을 포함해 47건을 고쳤다.
- 라운드 7: 40편, Viz 91개, 3D 0개. 검토자가 수치 오류 3건을 포함해 45건을 고쳤다.
- 라운드 8: 40편, Viz 93개, 3D 0개. 네트워크로 실패한 검토 4건을 다시 돌려 모두 검토했다. 검토자가 수치 오류 6건을 포함해 64건을 고쳤다.
- 라운드 9: 40편, Viz 101개, 3D 0개. 검토자가 수치 오류 2건을 포함해 48건을 고쳤다.
- 라운드 10: 40편, Viz 99개, 3D 0개. 검토자가 수치 오류 3건을 포함해 44건을 고쳤다. 측정 도구가 개발 서버 다시 불러오기에 끊기지 않게 했다.
- 라운드 11: 40편, Viz 102개, 3D 0개. 검토자가 수치 오류 5건을 포함해 53건을 고쳤다.
- 라운드 12: 40편, Viz 95개, 3D 0개. 검토자가 오해 가능 6건과 기준 위반 2건을 고쳤고, 인수 후 사실·모바일 QA에서 6건을 더 고쳤다. 접힌 상세 패널 안의 Viz도 장면 검사를 받도록 캡처 도구를 보완했다.
- 라운드 13: 40편, Viz 99개, 3D 0개. 검토자가 수치 오류 2건을 포함해 50건을 고쳤다.
- 라운드 14: 40편, Viz 112개, 3D 0개. 검토자가 수치 오류 4건을 포함해 49건을 고쳤다.
- 라운드 15: 40편, Viz 75개, 3D 0개. 검토자가 수치 오류 3건을 포함해 46건을 고쳤다.
- 라운드 16: 40편, Viz 71개, 3D 0개. 검토자가 수치 오류 2건을 포함해 37건을 고쳤다.
- 라운드 17: 40편, Viz 75개, 3D 0개. 검토자가 수치 오류 2건을 포함해 37건을 고쳤다.
- 라운드 18: 40편, Viz 86개, 3D 0개. 네트워크로 실패한 검토 8건을 다시 돌렸다. 검토자가 수치 오류 6건을 포함해 55건을 고쳤다. 공용 템플릿 두 곳에 Viz를 넣는 선택 항목을 더했다.
- 라운드 19: 40편, Viz 82개, 3D 0개. 검토자가 수치 오류 6건을 포함해 47건을 고쳤다.
- 라운드 20: 40편, Viz 87개, 3D 0개. 검토자가 수치 오류 5건을 포함해 42건을 고쳤다.
- 라운드 21: 40편, Viz 129개, 3D 0개. 검토자가 수치 오류 5건을 포함해 60건을 고쳤다. 클라우드 자격 글 템플릿에 문단 앞 Viz 선택 항목을 더했다.
- 라운드 22: 40편, Viz 116개, 3D 0개. 검토자가 수치 오류 1건을 포함해 52건을 고쳤다.
- 라운드 23: 40편, Viz 106개, 3D 0개. 검토자가 수치 오류 3건을 포함해 59건을 고쳤다. 하드웨어 도입부와 파생상품 템플릿에 선택 Viz 항목을 더했다.
- 라운드 24: 40편, Viz 114개, 3D 0개. 검토자가 수치 오류 5건을 포함해 62건을 고쳤다.
- 라운드 25: 36편, Viz 75개, 3D 0개. 검토자가 수치 오류 3건을 포함해 39건을 고쳤다. 전체 1,012편 완료.
- 라운드 1: 40편, Viz 245개, 3D 0개. 묶음마다 분리된 검토자가 수치 오류 16건을 포함해 164건을 고쳤다. `global-history/WorldHistoryArticle.tsx`에 문단 앞 Viz를 넣는 선택 항목 `figures`를 더했다.

### 글만으로 그려지지 않는 자리에 Viz 추가: 16편 2차 (2026-11-07)

- 16편을 끝까지 다시 읽어 뒤쪽 절에 빠진 자리를 채웠다. 분리된 검토자가 새 Viz를 본문과 대조했고 수치 오류 3건을 포함한 지적을 반영했다.
- 3D는 위치가 답인 `ai/math-high-dimensional-geometry` 3개에만 남겼다. 범주표, 평면, 배열 축을 3D로 그린 시도는 2D로 바꿨다.
- 본문 변경은 `property/shop-transfer-and-goodwill` 112행 한 곳이다(이력을 확인했을 때 예외 적용이 달라지는 경계). 나머지 15편의 본문 글자는 그대로임을 비교로 확인했다.
- 남은 일: `property/commercial-lease-and-rent` 133행의 증액 설명과 제10조의2 대조, `gpu/cuda-sync-streams` 4절 "그림의 세 번째 장면" 참조가 사이에 든 Viz로 헷갈릴 수 있는 점, 공개 글 전수 검토.

### 글만으로 그려지지 않는 자리에 Viz 추가: 첫 묶음 16편 (2026-11-06)

- 범위: Viz가 드문 16편에 47개, 커버드콜 9~10절에 5개를 더했다. 3D는 이번 묶음에서 0개다. 이 묶음 지시문에 글당 1~3개 안내가 있어 뒤쪽 절 누락 여부를 2차로 다시 읽어야 한다. 전수 검토는 아직 아니다.
- 대상: `markets/funds-etfs-and-etns`, `markets/financial-products-and-claims`, `property/shop-closure-and-restoration`, `property/commercial-lease-and-rent`, `property/land-development-residual`, `property/shop-transfer-and-goodwill`, `crypto/quantum-computing-and-cryptographic-risk`, `crypto/ml-kem-and-noisy-equations`, `ai/math-high-dimensional-geometry`, `ai/math-numerical-precision-stability`, `gpu/amd-gpu-execution-and-hip`, `gpu/cuda-sync-streams`, `economic-history/gold-standard-depression-bretton-woods`, `economic-history/industrial-revolution-wages-and-energy`, `institutions/evidence-measurement-and-causality`, `epistemology/knowledge-belief-and-luck`.
- 검수: 글별 작성자가 390px·1440px 장면 측정과 스크린샷을 확인했다. 작성자와 분리된 검토자가 47개 파일을 본문과 대조해 10건을 찾았고 모두 고쳤다.
- 본문에서 찾았으나 고치지 않은 후보: `ai/math-high-dimensional-geometry` 12절의 깨진 문장, `epistemology/knowledge-belief-and-luck`의 멈춘 시계 "하루에 한 번" 표현, `gold-standard` 8절의 "4절의 장부" 참조, `property/commercial-lease-and-rent`에서 정의되지 않은 확정일자, `property/shop-transfer-and-goodwill` 4절 제목의 "세 사람".

### 글만으로 그려지지 않는 자리에 Viz 추가: 시범 2편 (2026-11-06)

- 요구: 공개 글을 하나씩 읽어 상상이 막히는 자리에 Viz를 넣고, 깊이와 회전이 답의 일부면 three.js 3D로 보인다. 기준은 `viz-design-standard.md` 1.1절과 계약 4장에 병합했다.
- 공통: `src/components/viz/Scene3DCanvas.tsx`. three.js는 화면 근처에서만 불러오고, 화면 밖에서는 프레임을 멈추며, WebGL이 없으면 2D 그림으로 바꾼다.
- `crypto/quantum-key-distribution`: `SiftingRecordsViz`(#case, 12→8→6칸), `PolarizationMeasureViz`(#picture, 3D 측정 장면). 기록 숫자는 표와 같은 `signalRecords.ts`를 쓴다.
- `markets/covered-calls-and-income-funds`: `CoveredCallPayoffViz`(#picture). −700·600·800달러와 손익분기 97은 본문 사례에서 계산했다.
- 검수: 390px·1440px에서 4장면 전환 시 frame과 조작부 위치 변화 0px, 콘솔 오류 0건, 문서 가로 넘침 없음. 3D는 화면 밖 프레임 호출 0회. reduced motion과 WebGL 실패 경로는 코드만 있고 브라우저로 시험하지 않았다.
- 상태: 시범 2편만 끝났다. 공개 글 전수 검토는 시작 전이다.

### 서빙 PCIe·MLA·에이전트 보강 로컬 검증 완료 (2026-11-03)

- **메인 병합과 보류 3건(2026-11-03 오후)**: 메인 커밋 76fdedc8 위로 리베이스했다. 공유 레지스트리 충돌 7곳은 메인 쪽 형식을 살리고 이 브랜치의 새 항목만 붙였으며, 생성 장부 두 개는 `--write`로 다시 만들었다. 그 뒤 C1·A16(4090 출시 게이트 라이선스 단계)과 A17(PCIe 노드의 GPUDirect RDMA 확인과 `NCCL_NET_GDR_READ` 비교)을 반영했다. 감사 17종과 build(NODE_OPTIONS 8192, RSS 6.6GB)가 통과했고, sweep 7 route × 2 viewport는 실패 0이다. 바뀐 Viz 두 개는 390·1440 화면으로 확인했다.

- **요청과 정본 반영**: 사용자 요청은 "왜 그런지 디테일 포함, 블로그에 없는 부분 정리, 모델 구조별 포함"이다. 요청에서 나온 기준 세 가지를 `blog-rewrite-contract.md` 2.8에 먼저 병합했다.
  - 서버 총 처리량과 요청 하나의 속도를 구분하고, 용량은 SLO를 지키는 동시 수로 센다.
  - dense·MoE·GQA·MLA·선형/하이브리드·SWA를 나눠 계산하고, 한 구조의 결론을 다른 구조로 일반화하지 않는다.
  - 하드웨어 가격은 입력값으로 두고 손익분기를 역산한다.
- **근거**: 원자료 검증 원장은 `docs/moe-serving-research-2026-11-03/`이다. 계획은 `05-blog-gap-analysis.md`, 남은 일은 `STATUS.md`에 있다. 작업은 브랜치 `moe-serving-pcie-mla`(기준 `64850e64`)에서 했다.
- **새 글 4편**:
  - `ai/mla-kv-replication-and-decode-context-parallel`은 13절과 장면형 Viz 4개다. MLA latent 576이 TP rank마다 복제되는 이유, 토큰당 70,272 B, DCP와 LSE 병합을 다룬다. rtx6kpro 현장 수치(BF16·DCP1 약 19만 토큰, FP8·DCP8 3,621,504 토큰)를 쓰고 vLLM v0.33.0 원문을 발췌했다.
  - `ai/serving-architecture-matrix`는 7절과 Viz 5개다. 일곱 모델의 Hugging Face config를 직접 열어 다섯 질문에 답한다: 가중치 VRAM, 토큰당 읽는 byte, 에이전트 기록, 병렬화, 네트워크.
  - `ai/agent-serving-slo-and-capacity`는 10절과 Viz 2개다. AA-AgentPerf 방법·티어·결과, 요청 단위 P25 속도와 P95 TTFT, KV 상주와 적중률 붕괴(98.85%→16.78%), 측정 하네스를 다룬다.
  - `gpu/pcie-blackwell-moe-node-build`는 12절과 Viz 4개다. NVLink 없는 8장 노드의 토폴로지, 토큰 시간 예산, 복제본 우선 네트워크, RDMA 검증, RTX 4090 제외 이유를 다룬다. 가격은 넣지 않았다.
- **기존 글 14편**: 절 단위로 사실을 바로잡고 보강했다.
  - "NVLink가 없으면 TP를 줄이고 PP를 늘린다" 규칙을 실측 비교로 교체했다.
  - MoE batch 합집합 식을 추가했다. K2.5 기준 B=64에서 74%다.
  - 그 밖의 보강: TP 동기화 122회, PP는 용량만 늘린다는 점, all2all 백엔드 표, MLA·GQA의 KV 배치, Kimi K3·Qwen3.6의 TP 분할(vLLM 코드 확인), 총 처리량과 요청당 속도의 구분, 손익분기 역산.
- **기존 결함 수정**: 같은 글에서 기준 커밋부터 있던 Viz 결함 4건을 `StableSceneStack`과 모바일 2×2 배치로 고쳤다. 기준 커밋에서도 똑같이 실패하는 것을 확인했다.
  - `KimiAxisViz`: 모바일 frame 1,048px → 824px.
  - `CostCurveViz`: 모바일 버튼 흔들림 4px → 0.
  - `ParallelismStrategyAndPlacementViz`: 데스크톱 버튼 흔들림 31px → 0.
  - `HybridRuntimeFlowViz`: 데스크톱 버튼 흔들림 85px → 0.

  `model-vram-budgeting`의 batch 1 식은 데스크톱에서 52px 넘쳐서 aligned 두 줄로 바꿨다.
- **윤문(humanize-korean v2.3, heavy)**: 새 글 4편의 순수 문단 229개(40,745자)를 대상으로 했다.
  - 처리 순서: 진단 1콜, 청크 8개 병렬 윤문, finalize 1콜.
  - 게이트 exit 0: 문자율 2.7%, P1 `ending_comma_rate` z +5.58 → +1.32(부분 개선), 대구 9 → 4, golden PASS, 문장 터치율 19.5%.
  - finalize가 국소 보정한 3건: 시험 대상이 확정 전제로 바뀐 문장, 원문에 없던 전제, 빠진 비교 대상을 되돌렸다.
  - 오케스트레이터 사실 정정 1건: 하네스 첫째 버그는 동시 1 단계에서 9건 표본이 SLO 실패로 오판된 것이다. 원문의 "고동시성"과 "P25 우연히 낮음"은 사실과 달라 고쳤다.
  - 링크·코드가 섞인 문단 20개는 수동으로 다듬었다(문두 "그래서", 연결어미 쉼표, 안내 문장).
  - 마커 229개, 숫자, 태그, 라틴 토큰을 전수 대조했다. 재삽입 뒤 왕복 추출에서 어긋남은 0이다.
- **ko-natural**: `audit:korean`에서 오류 0, 문맥 검토 0이다.
- **감사·빌드**:
  - 글별 `audit:learning --require-registration` 17편, 바뀐 Viz의 `audit:viz --strict`, CI 플래그와 같은 전역 감사 17개가 모두 exit 0이다.
  - TypeScript는 최대 RSS 7,453,327,360 bytes, production build는 137.08초·최대 RSS 6,754,533,376 bytes다.
  - 정적 public route 2,128개와 no-script 본문 505편(새 글 4편 추가)을 생성했다.
- **브라우저**:
  - `sweep-routes`로 바뀐 경로 17개 × 1,440·390을 검사해 실패 0이다.
  - 새 Viz는 6초 동안 자동 재생되지 않는다. `←`·`→` 키로 장면이 이동하고, reduced-motion에서는 재생이 꺼진다. 모바일 버튼은 50px 이상이다.
  - KaTeX는 질문 → 식 → 해설 순서이고 데스크톱 식 넘침은 0이다. 모바일의 긴 식은 식 안쪽 가로 스크롤로 처리한다.
  - JavaScript를 끈 정적 경로: 4편 모두 본문 약 2만 자와 `(답: N절)` 3개가 보인다. 정적 장면 목록은 4·5·2·4개 Viz에 16·21·9·19장면이다. 조작부는 0, 가로 넘침은 0, console 오류는 0이다. 앱에서는 정적 목록이 보이지 않는다.
- **현재 상태**: `reviewed-production`. main b5a3af0d 배포(GitHub Actions run 41600337980 build·deploy success) 뒤 공개 URL에서 7편(새 글 4편, 4090, RDMA, TP·PP)을 1440·390 화면으로 sweep해 실패 0이었다. 새 글 4편은 JS 없이도 본문이 나오고(한글 1만~1.5만 자), 4090 글의 라이선스 단계와 RDMA 글의 `NCCL_NET_GDR_READ` 문단이 공개 페이지에 렌더링되는 것을 확인했다. 장부의 새 글 4편은 `reviewed-production`으로 올렸다. 첫 배포(run 41599252477)는 수정한 두 글의 topology 지문이 stale이라 `audit:topology --strict`에서 멈췄고, 지문 갱신 뒤 재배포했다.
- **남은 일**:
  - main의 미커밋 작업과 병합해 배포하고, 공개 경로를 다시 확인한다.
  - C1 `hw/consumer-gpu-moe-communication-gap` 출시 게이트 라이선스 단계, A16·A17 `hw/network` 보강은 다른 세션의 미커밋 작업과 겹쳐 보류했다.
  - `hybrid-attention-serving/KVFundamentals.tsx`는 폐기 route의 레거시 파일이라 AGENTS.md에 따라 유지한다(오류 수정은 반영됨).

### 같은 10만 원 요구인데 왜 하나는 법일까요 로컬 검증 완료 (2026-11-01)

- `legal-system/what-makes-law-law`를 가상 도시의 과속 고지서와 공무원의 개인 계좌 요구라는 한 사례로 다시 썼습니다. 결론은 “법적 요구인지는 권한과 절차가 최종 기준까지 이어지는지에서 갈리고, 사람이 미리 행동을 맞출 수 있는지는 공개성·명확성·장래성·집행 일치 같은 법치의 조건에서 갈린다”입니다.
- 법적 효력, 법치의 작동, 도덕적 정당성을 세 가지 질문으로 분리했습니다. 권한 경로가 이어져도 내용의 공정성과 복종할 도덕적 이유는 자동으로 보증되지 않습니다.
- 모든 법적 결정이 일반 문장이어야 한다는 오해를 바로잡았습니다. 판결·허가·고지처럼 한 사람에게 향한 결정도 일반 규칙이 준 권한과 기준 아래에서 내려지면 법적일 수 있습니다.
- 하트의 승인 규칙을 수학적 재귀식처럼 보이게 하던 수식을 제거했습니다. 헌법 위의 비밀 문서가 아니라 법원·의회·행정부의 공직자들이 실제 판단에 공통으로 쓰는 사회적 기준이라고 설명했습니다.
- 풀러의 여덟 원칙을 순서가 있는 의사코드에서 순서 없는 법치 점검표로 바꿨습니다. 이 원칙을 단순 운영 효율로 축소하지 않고 내적 도덕성 논의를 함께 표시했으며, 모든 법의 보편적 필요충분조건처럼 단정하지 않았습니다.
- 두 SVG를 반응형 HTML 장면으로 다시 만들었습니다. 390×844와 1,440×1,000에서 문서와 Viz의 가로 넘침은 0이고 모바일 버튼은 50×50px입니다. 첫 Viz는 장면 전환 전후 높이 749px가 유지되고 화살표는 박스와 분리된 행에 있어 가려지지 않습니다. 콘솔 오류·경고도 0건입니다.
- 선택 ESLint와 article·learning·Viz·pseudocode·formula·calculation·reading·order·prose·Korean·term 감사를 통과했습니다. 전체 build는 이번 글을 통과한 뒤 현재 다른 작업 파일의 `LearningConceptRef` 형식 오류와 `ModernLongestViz`의 정의되지 않은 변수 때문에 중단됐으며, 해당 공유 변경은 덮어쓰지 않았습니다. 현재 상태는 `rewritten-local-verified`입니다.

### 국제 무정부와 협력 로컬 검증 완료 (2026-11-01)

- `governance/international-anarchy`를 해협을 마주 본 A국과 B국의 연례 순찰선 제한이라는 한 사례로 다시 썼습니다. 둘 다 지키면 각각 3, 한 나라만 어기면 위반국 5, 둘 다 어기면 각각 1을 얻는 가상 값으로 최종 집행자의 부재부터 협력의 조건까지 추적합니다.
- 결론은 “위반을 알아채고 대응할 수 있으며, 앞으로의 협력 가치가 한 번의 배신 이익보다 크면 위에서 강제하지 않아도 약속은 설 수 있다”입니다. 무정부·자조·안보 딜레마·국제 제도는 이 결론이 낳는 꼬리 질문 순서로 이름을 붙였습니다.
- `R=3`, `T=5`, `P=1`이면 반복 협력의 문턱은 `(T−R)÷(T−P)=0.5`입니다. `δ=0.3`에서는 계속 지키는 값 4.29가 한 번 어기는 값 5.43보다 작고, `δ=0.8`에서는 15가 9보다 큽니다. 이 숫자는 실제 국가의 이익을 측정한 값이 아닙니다.
- Jervis의 안보 딜레마, Axelrod·Keohane의 무정부 아래 협력, Grieco의 상대적 이득 비판, Putnam의 두 수준 게임을 같은 사례의 다음 질문에 연결했습니다. 국제 제도는 세계 정부가 아니라 관측·대응·반복·사안 연계를 바꾸는 장치로 설명했습니다.
- 세 Viz를 반응형 HTML 장면으로 다시 만들었습니다. 390px에서 문서 가로 넘침은 0이고 조작 버튼은 49.5px입니다. 판정 절차의 장면 1과 4는 모두 1120.640625px로 높이가 같으며, 1,440px에서도 선·수식·의사코드가 가려지지 않습니다. 콘솔 오류와 경고는 0건입니다.
- 선택 ESLint와 관련 strict 감사를 통과했습니다. production build는 8,160개 모듈, 정적 공개 경로 2,120개와 no-script 본문 398편을 생성했습니다. 현재 상태는 `rewritten-local-verified`이며 공개 배포와 운영 확인은 남아 있습니다. 전수 장부는 공개 1,007편 중 검토 738편, 미검토 269편입니다.

### 관료제와 집행 로컬 검증 완료 (2026-11-01)

- `governance/bureaucracy-and-implementation`을 배달 차량 1,000대를 20일 안에 점검하는 한 사례로 다시 썼습니다. 검사관 10명이 쓸 수 있는 시간은 200 검사관·일입니다. 빠른 점검은 1,000대를 끝낼 수 있지만 정밀 점검은 200대가 한계라는 병목에서 출발합니다.
- 같은 사례를 결정→용량→선별 규칙→마지막 검사관의 판단→완료 건수 평가 순서로 추적합니다. 위임, 주인·대리인 문제, 규칙과 재량, 일선 재량, 집행의 표류는 이 경로를 본 뒤에 이름을 붙였습니다.
- 빠른 점검 노력과 정밀 조사 노력이 같은 시간을 두고 다투는 단순 모형을 식의 출발점부터 풀었습니다. `γ=0.5`, `μ=10`에서 완료 보상 `β`가 5→10→15→20으로 오르면 두 노력은 `(0,10)→(6.67,6.67)→(13.33,3.33)→(20,0)`으로 바뀝니다. 이 값은 실제 검사관의 생산성을 측정한 수치가 아닙니다.
- Lipsky의 일선 관료제, Holmström·Milgrom의 다중과업 유인, McCubbins·Noll·Weingast의 행정 절차 통제와 대한민국헌법의 위임 조건을 각각 적용할 수 있는 범위와 함께 연결했습니다.
- 브라우저 검수에서 복습 질문의 잘못된 속성 때문에 본문이 중단되는 런타임 오류를 발견해 고쳤습니다. 390×844의 9개 장면과 1,440×900의 데스크톱 장면은 모두 내부 스크롤과 가로 넘침이 0이고, 모바일 높이를 844→740으로 바꿔도 그림의 top·높이·scrollY가 유지됩니다. 콘솔 오류도 0건입니다.
- 선택 ESLint와 article·learning·calculation·formula·Viz·reading·order·prose·Korean·term strict 감사를 통과했습니다. 현재 상태는 `rewritten-local-verified`이며 공개 배포와 운영 확인은 남아 있습니다.

### 정당과 이익집단 로컬 검증 완료 (2026-11-01)

- `elections/parties-and-interest-groups`를 후보 12명과 쟁점 4개의 48칸이 정당 3개의 12칸으로 줄어드는 한 도시의 사례로 다시 썼습니다. 정당은 선택 비용을 줄이지만 묶음에서 빠진 면허 쟁점까지 해결하지는 않는다는 결론으로 출발합니다.
- 같은 면허에 기업 10곳은 평균 100억 원씩 걸려 있고 시민 5,000만 명은 평균 2,000원씩 부담한다는 설명용 수치로, 집중된 편익과 흩어진 부담이 조직화 차이를 만드는 과정을 보였습니다. 조직됐다는 사실이 자동으로 승리나 정당성을 뜻하지 않는다는 경계도 분리했습니다.
- 1,000억 원의 면허 가치를 놓고 경쟁자가 2·4·10곳일 때 대칭 경쟁의 1인 지출은 250·187.5·90억 원, 총지출은 500·750·900억 원입니다. 이 식은 Tullock 1967 원문의 식이라고 쓰지 않고, 같은 질문을 계산하기 위해 글에서 직접 유도한 단순 모형으로 표시했습니다.
- Downs, Olson, Tullock, Stigler의 이론을 정보 압축→조직화→지대 경쟁→규제 정보 의존 순서로 적용했습니다. 정보 의존은 포획 위험을 높이는 조건이지 특정 규제가 실제로 포획됐다는 증거가 아니라는 한계도 적었습니다.
- 두 Viz를 모바일 전용 카드·막대 장면으로 다시 만들었습니다. 390×844와 1,440×900에서 가로 넘침과 콘솔 오류는 0이고 조작 버튼은 49.5px입니다. 390×740으로 높이가 바뀌어도 읽던 그림의 위치가 움직이지 않습니다.
- 선택 ESLint와 관련 strict 감사를 통과했습니다. 관료제 글과 묶은 production build는 메모리 상한 6GB와 낮은 CPU 우선순위에서 한 번만 실행해 8,159개 모듈, 정적 공개 경로 2,120개와 no-script 본문 395편을 만들었습니다. 현재 상태는 `rewritten-local-verified`이며 공개 배포와 운영 확인은 남아 있습니다.

### 집계의 한계 로컬 검증 완료 (2026-11-01)

- 도입과 절 사이 연결을 문단 단위로 다시 다듬고, 청유형·질문형이 섞이던 본문을 합니다체로 통일했습니다. 독자 화면에 노출되던 `compare(...)`, `condorcet_winner = none` 같은 내부 표기는 한국어 절차와 결과로 바꿨고, 등록 원본과 화면용 학습·근거·범위·목차 데이터도 다시 일치시켰습니다.
- `elections/voting-paradoxes`를 1번 가>나>다, 2번 나>다>가, 3번 다>가>나라는 같은 세 표를 끝까지 따라가도록 다시 썼습니다. 가가 나를, 나가 다를, 다가 가를 각각 2대 1로 이겨 마지막 하나의 순서가 사라진다는 답에서 출발합니다.
- 먼저 붙일 쌍이 승자를 바꾸는 의사일정 효과를 같은 표로 확인합니다. 보르다 점수제의 독립성 문제와 결선투표의 단조성 실패는 핵심 경로를 끊지 않도록 보충 설명으로 옮겼습니다.
- 애로우 정리의 정의역·출력·전원일치·독립성·독재자 부재를 결론 전에 펼쳤습니다. Arrow 1950의 342쪽 Possibility Theorem과 Black 1948의 27~28쪽 논증을 출판사 서지·공개 스캔·SEP의 현대 표준 진술과 대조했습니다.
- 처음 사례의 3번만 다>나>가로 고치면 나가 가와 다를 각각 2대 1로 이깁니다. 이 계산으로 단일정점 선호와 중위 투표자 정리를 새 사례 없이 설명하고, 한 사람의 위반은 보장만 없앨 뿐 언제나 순환을 만든다는 뜻은 아니라는 경계도 분리했습니다.
- 두 Viz를 각각 네 장면으로 다시 만들었습니다. 390×844에서 가로 넘침 0, 조작 버튼 49.5px, SVG 라벨 여섯 개가 모두 경계 안쪽임을 확인했습니다. 모바일 높이를 42rem으로 고정해 390×740과 390×844에서 높이 756px·top 79.8px가 그대로 유지되므로 주소 표시줄 변화가 읽던 위치를 밀지 않습니다.
- 선택 ESLint와 learning·graph·formula·pseudocode·Viz·article·reading·order·prose·Korean·term strict 감사를 통과했습니다. Production build는 220.74초, 최대 RSS 5,803,343,872 bytes, swap 0으로 통과했고 8,159개 module, 정적 공개 경로 2,120개와 no-script 본문 393편을 만들었습니다. 현재 상태는 `rewritten-local-verified`이며 공개 배포와 운영 확인은 남아 있습니다.

### 선거제도 로컬 검증 완료 (2026-11-01)

- 본문과 두 시각화의 문장을 문단 단위로 다시 다듬었습니다. `부품 1`처럼 작업 구조가 드러나는 제목, `위 Viz`, `잘린 몫`, `다음 글이 맡습니다` 같은 번역투·내부 표현을 독자가 바로 이해할 수 있는 말로 바꿨습니다. 학습 안내와 글의 범위를 보여 주는 공통 UI에서도 `정본`, `글이 소유하는 범위`, `내부 해설 경로` 같은 제작 용어를 걷어 냈습니다.
- 봉쇄조항 아래의 표가 다른 정당으로 직접 넘어간다는 오해가 생기지 않도록, 제외된 표는 옮겨 가지 않고 남은 정당의 상대적인 의석 몫이 커진다고 고쳤습니다. 득표율·의석률·최고평균 배분의 수치와 인용 근거는 그대로 유지했습니다.
- 문장 다듬기 뒤 선택 ESLint, `git diff --check`, 글별 strict 검사와 한국어 린트(오류 0·경고 0)를 통과했습니다. 실제 브라우저에서 1,440×900과 390×844의 문서 폭이 viewport와 일치하고 console 오류가 0건임을 다시 확인했습니다. 전체 production build도 8,159개 module, 정적 공개 경로 2,120개, no-script 본문 393편을 생성하며 통과했습니다.
- `elections/electoral-systems`를 9개 선거구의 한 선거로 다시 썼습니다. 세 정당은 44·41·15퍼센트를 얻습니다. 같은 표가 규칙에 따라 9·0·0석, 3·6·0석, 4·4·1석으로 달라집니다. 선거구 크기는 의석을 나눌 수 있는 범위를 엽니다. 배분 공식은 그 범위 안에서 실제 결과를 만듭니다.
- 최고평균 배분은 396·369·135표의 아홉 번째 의석과 다음 탈락 경계까지 펼쳤습니다. 9번째 몫은 369÷4=92.25이고, 10번째 몫은 396÷5=79.2입니다. 기존 Viz가 10번째 경계를 135÷2=67.5로 표시하던 오류를 바로잡았습니다.
- 불비례 지수 계산을 세로 장부로 분리했습니다. 득표율과 의석률의 차이에서 시작해 제곱합 5,042를 구합니다. 이를 반으로 나눈 2,521에 제곱근을 씌우면 50.2입니다. 각 수식 항에는 뜻을 붙였고, 전국 비례 4·4·1석의 약 3.7과 비교했습니다.
- 전체 구조와 최고평균 Viz에 모바일 전용 구성을 넣었습니다. 390×844와 1,440×900에서 모든 장면을 확인했습니다. 조작 버튼은 49.5px이며 키보드 이동과 명시적 재생이 동작합니다. reduced-motion과 내부 스크롤 초기화도 확인했습니다. 문서 가로 넘침과 console 오류는 0건입니다.
- 선택 ESLint와 13개 strict 감사를 통과했습니다. 검사 범위에는 학습 계약, 수식, 계산, Viz, 읽기 순서, 한국어가 들어갑니다. 전역 topology 감사는 다른 글의 기존 검토 후보 때문에 실패했습니다. 이 글의 오류는 보고하지 않았습니다.
- production build는 129.87초에 통과했습니다. 최대 RSS는 6,293,110,784 bytes이고 swap은 0입니다. 정적 공개 경로 2,120개와 no-script 본문 390편을 만들었습니다. 현재 상태는 `rewritten-local-verified`입니다. 공개 배포와 운영 확인은 남아 있습니다.

### Initia MiniEVM 공개 검증 완료 (2026-11-01)

- `blockchain/initia-evm`을 Alice가 sequence 7로 서명한 T7 한 건이 Ethereum RPC, Cosmos Ante, EVM snapshot, queued `MsgSend`와 block commit을 지나는 흐름으로 다시 썼습니다. 성공 경로와 Ante 뒤 실패 경로에서 sequence와 balance가 서로 다르게 남는 이유를 아홉 장면으로 구분했습니다.
- MiniEVM v1.2.19 commit `27e60c548f3e2868f6e6b3cf6456fc9289ce7950`과 의존 Cosmos SDK v0.50.14-initia.3 commit `f62d8dfbcd45c64cbe36b77970e6ed90b9f42617`을 고정했습니다. BaseApp가 Ante cache를 message cache보다 먼저 block working state에 쓰므로, 뒤 실행이 실패해도 block commit 뒤 sequence 8과 balance 100/0이 남을 수 있다는 사실을 source로 바로잡았습니다.
- Commit `6f5f13c7`의 GitHub Pages run `41266700649`가 전체 strict 감사, production build, 공개 1,007편 실브라우저 검사와 배포를 통과했습니다. 공개 1,440×900과 390×844에서 가로 넘침 0, 첫 장면 무자동 재생, 모바일 ArrowLeft 9→8과 49.5px 조작 버튼을 확인했습니다.
- 공개 reduced-motion 경로에서 선택한 8번 장면이 유지되고 재생이 비활성화됩니다. JavaScript 비활성 공개 경로에는 정적 아홉 장면, 전체 본문, sequence 8·balance 90/10 성공과 sequence 8·balance 100/0 실패 결론, 부모 지도 반환이 남고 console 오류는 0건입니다.
- 현재 상태는 `rewritten-production-verified`이며 남은 항목은 없습니다.

### Berachain PoL 로컬 검증 완료 (2026-11-01)

- `blockchain/berachain`을 검증자 V가 만든 H42와 Alice의 Vault A 지분 100/1,000을 따라가는 글로 다시 썼습니다. H42 합의, H43 transaction 0의 `distributeFor(V)`, BeraChef 배분, Reward Vault 시간 적립과 claim을 아홉 장면으로 분리했습니다.
- 기존 글이 현재 구조처럼 설명하던 BGT boost·emission을 바로잡았습니다. 고정한 공식 문서 commit `ec5709d51747490c0a77b765ac026633d4ec438b`에서는 BGT가 2026-07-08에 deprecated되었고 새 Reward Vault emission token은 WBERA입니다. BGT는 잔여 allowance를 정리하는 호환 경로로만 남깁니다.
- BeaconKit v1.4.1 commit `0a91d178147821bb41b7e1de092b0a501236b4ee`, Bera-Reth v1.4.4 commit `aa9bc73ffd49305ce0953c22b38f2affcbdabbd4`와 Berachain contracts snapshot `70e392fc83deec6a34bd11613f2a446eb6266588`을 고정했습니다. 이전 proposer를 쓰는 protocol transaction 생성·위치·hash 검증과 Distributor·BeraChef·RewardVault accounting을 실제 source와 대조했습니다.
- 설명용 source snapshot에서 vault path `1.305 WBERA × 50% = 0.6525 WBERA`, Alice 지분 `0.6525 × 100/1,000 = 0.06525 WBERA`를 확인했습니다. 이 값은 처리량·APR·실제 validator 수익 측정값이나 영구 parameter가 아닙니다.
- 1,440×900에서 문서 가로 넘침이 없고 명시적 재생 전 9초 동안 첫 장면이 유지됩니다. 재생 뒤에는 약 7.6초 간격으로 넘어가며, PoL source dialog의 정확한 경로·한국어 주석과 console 오류·경고 0건을 확인했습니다.
- 390×844에서도 문서 폭과 scroll 폭이 390px이고 보이는 장면 탭과 조작 버튼 높이는 49.5px입니다. 9번 장면을 고른 뒤 ArrowLeft로 8번에 돌아왔고, reduced-motion에서는 선택 상태가 유지되며 재생이 비활성화됩니다.
- JavaScript 비활성 경로에는 조작 버튼 없이 정적 아홉 장면, 전체 본문·확인 질문·부모 지도 반환이 순서대로 남고 console 오류·경고는 0건입니다. 정적 경로 생성은 public route 2,120개와 no-script 본문 389편을 만들었고 최대 RSS는 3,208,675,328 bytes, swap은 0이었습니다.
- 전체 TypeScript와 production build를 Node heap 7GiB에서 순차 실행했습니다. 최대 RSS는 각각 6,080,872,448 bytes와 6,424,379,392 bytes이며 swap은 0입니다. 현재 상태는 `rewritten-local-verified`이고 공개 배포 검증은 남아 있습니다.

### Evmos v20 transaction commit 로컬 검증 완료 (2026-11-01)

- `blockchain/evmos`를 Alice가 nonce 7로 서명한 EIP-1559 transaction T7 한 건이 RPC, Ethereum 전용 ante, EVM StateDB, Cosmos CacheContext와 application Commit을 지나는 흐름으로 다시 썼습니다. RPC hash 반환부터 durable block state까지 아홉 장면으로 구분했습니다.
- Evmos v20.0.0 commit `eca13ef2521a9ef13c32e80b1b147230bdb155b5`를 고정했습니다. `call_tx.go`, mono EVM ante, `ApplyTransaction`, StateDB journal과 ERC-20 IBC middleware를 실제 source와 대조했습니다. 현재 cosmos/evm의 동작으로 일반화하지 않습니다.
- 설명용 fixture에서 effective gas price는 `min(30, 20+3)=23`입니다. `30,000×23=690,000`을 먼저 걷고, gas 21,000을 쓴 뒤 `9,000×23=207,000`을 돌려줘 net fee는 483,000입니다. 성공한 T7의 최종 상태는 Alice 516,990, Bob 10, sequence 8입니다.
- EVM REVERT는 value·storage·log branch를 합치지 않지만 유효한 transaction이 사용한 gas 비용과 sequence 증가는 남습니다. StateDB.Commit, tmpCtx commit과 application Commit의 parent state를 분리했으며, IBC receive·acknowledgement·timeout은 로컬 Ethereum receipt과 다른 생명주기로 표시했습니다.
- 1,440×900에서 document overflow 0, 첫 장면에서 ArrowRight 0→1, 직접 선택한 Block commit 장면과 receipt note, console 오류·경고 0건을 확인했습니다. 390×844에서도 document overflow 0이고 장면 탭과 조작 버튼은 50px이며 ArrowLeft 9→8이 동작합니다.
- Reduced-motion에서는 선택한 장면이 유지되고 자동 재생이 비활성화됩니다. JavaScript 비활성 실제 브라우저에는 조작 버튼 없이 정적 아홉 장면, 690,000→207,000 계산, REVERT 경계, IBC 생명주기와 부모 지도 반환이 남습니다.
- 기본 Node heap에서는 TypeScript가 RSS 4,437,884,928 bytes에서 OOM이 났습니다. 해당 build 한 번에만 heap 6GiB를 주어 다시 통과했고 최종 실행은 145.64초, 최대 RSS 5,715,214,336 bytes, swap 0입니다. 현재 상태는 `rewritten-local-verified`이고 공개 배포 검증은 남아 있습니다.

### CometBFT 전체 구조 로컬 검증 완료 (2026-10-31)

- `blockchain/cometbft`를 높이 40의 node에 도착한 Alice→Bob 10 transaction 한 건으로 다시 썼습니다. RPC 수신, CheckTx, proposal, prevote, precommit, FinalizeBlock과 Commit h41을 여덟 장면에서 추적합니다.
- CheckTx OK, +2/3 precommit, application result와 durable state를 서로 다른 receipt로 분리했습니다. P2P·mempool·consensus·ABCI application·BlockExecutor와 stores 중 누가 각 상태를 쓰는지도 함께 표시했습니다.
- CometBFT v0.40.0의 content commit `0880b4d378f347ab16e54ec677ff50d803f37d62`를 고정했습니다. `mempool/clist_mempool.go`, `consensus/state.go`, `state/execution.go`와 같은 commit의 ABCI++·consensus 규격을 대조했습니다. 코드 패널은 원문에서 핵심 분기만 줄여 옮긴 발췌라고 명시했습니다.
- 1,440×900에서 8개 장면, owner marker와 네 receipt를 확인했습니다. 6초 동안 장면 5가 자동으로 바뀌지 않았고, 좌우 키·명시적 재생·코드 패널과 `Escape` 닫기가 동작합니다.
- 390×844에서 document 폭과 scroll 폭은 모두 390px이고 live 본체는 약 716px입니다. JavaScript 비활성 경로에는 live UI 대신 정적 여덟 장면, 전체 본문, 고정 source와 부모 지도 반환이 남습니다. Reduced-motion에서는 재생이 비활성화되고 수동 선택은 유지됩니다.
- 관련 strict 감사와 전체 TypeScript·production build를 통과했습니다. TypeScript 최대 RSS는 6,552,649,728 bytes, Vite build는 4,431,609,856 bytes, 정적 경로 생성은 약 1.60GB이며 swap은 0입니다. 정적 public route 2,120개와 no-script 본문 378편을 생성했습니다.
- 현재 상태는 `rewritten-local-verified`입니다. 전수 장부는 공개 1,007편 중 검토 721편, 미검토 286편입니다. GitHub Pages 배포와 공개 경로 재검증은 남아 있습니다.

### Commonware P2P 공개 검증 완료 (2026-10-31)

- `blockchain/commonware-crypto-p2p`를 Alice가 channel 7의 설명용 payload `m7`을 보내고 Bob Receiver가 `(Alice public key, m7 bytes)`를 반환하는 한 건으로 다시 썼습니다. Authenticated session, Alice local submission, Bob의 node-local receipt와 durable application acceptance를 서로 다른 상태로 분리했습니다.
- Commonware v2026.9.0 commit `d476a2361ce6840d2b9d0aa6fb30a924429046d4`를 고정했습니다. `cryptography` handshake, encrypted stream listener, authenticated router·relay·peer actor·channel register와 official overflow test를 실제 Rust source와 대조했습니다. 이전 글의 `Rejected`를 `Feedback` variant처럼 읽히게 할 수 있던 설명도 현재 계약에 맞게 바로잡았습니다.
- 현재 시각 100,000ms, max age 5,000ms, synchrony bound 2,000ms에서 timestamp 허용 범위는 `[95,000, 102,000)ms`입니다. `max_peers=2`와 `burst_size=2`에서 channel inbox capacity는 4이고, 다섯 번째 새 enqueue는 `Rejected`입니다. 처리량과 지연은 측정하지 않았습니다.
- 1,440×900에서 중간 session 확정 장면, 마지막 Application 수신 장면과 ArrowLeft 8→7을 확인했습니다. CodeSidebar의 고정 source·한국어 주석·닫기가 정상이고 console 오류·경고는 0건입니다.
- 390×844에서 document 폭과 scroll 폭이 모두 390px입니다. 제목은 `handshake · channel · quota` 단위로만 줄이 바뀌고, actor 지도를 2열로 배치해 698.4px 높이의 장면·상태·설명·조작부가 한 viewport에 들어옵니다. Reduced-motion에서 재생은 비활성화되고 수동 이동은 유지됩니다.
- JavaScript 비활 390×844 trailing-slash 경로는 live 조작부 없이 정적 여덟 장면, 전체 본문·확인 질문·부모 지도 반환을 순서대로 표시합니다. 첫 화면과 마지막 결론을 실제 브라우저에서 확인했고 console 오류·경고는 0건입니다.
- TypeScript·production build와 학습·시각화·수식·계산·의사코드·본문·topology·읽기 순서·문장·한국어·용어 감사를 통과했습니다. Production build 최대 RSS는 6,039,961,600 bytes, 정적 경로 생성 최대 RSS는 1,582,120,960 bytes이고 swap은 모두 0입니다. 공개 route 2,120개와 no-script 본문 366편을 생성했습니다.
- Commit `62791dc2edd8a34493ceb7ea0777caa65fe338e0`의 GitHub Pages run `41080463264`에서 전체 strict 감사, production build, 공개 1,007편의 데스크톱·모바일 실브라우저 검사와 배포가 통과했습니다. 공개 경로는 1,440×900과 390×844에서 가로 넘침이 없고 첫 장면이 자동으로 바뀌지 않았습니다. 키보드로 중간 로컬 접수와 마지막 Application 수신 장면까지 이동했습니다. Reduced-motion에서는 재생이 비활성화되고 수동 이동은 유지됐습니다. JavaScript 비활성 경로에는 정적 여덟 장면과 전체 본문이 남았습니다. 현재 상태는 `rewritten-production-verified`이며, 전수 장부는 공개 1,007편 중 검토 710편, 미검토 297편입니다.

### Commonware Broadcast 공개 검증 완료 (2026-10-31)

- `blockchain/commonware-broadcast`를 설명용 digest `d7`을 따라가는 글로 다시 썼습니다. Bob이 먼저 구독하고 Alice가 같은 descriptor를 보내는 한 사례입니다. 로컬 접수, 네트워크 전송, typed item 수신, cache 잔류와 업무 승인을 서로 다른 상태로 구분했습니다.
- Commonware v2026.9.0 commit `d476a2361ce6840d2b9d0aa6fb30a924429046d4`를 고정했습니다. Actor의 `Feedback`과 `Broadcaster` trait을 확인했습니다. Buffered ingress와 Engine의 peer update·decode 경로를 실제 Rust source와 대조했습니다. Waiter·cache 경로도 확인했습니다. 현재 계약과 맞지 않던 `Response` peer 목록 예제는 제거했습니다.
- A와 B의 peer deque가 `d7`을 함께 참조하면 count는 2입니다. A에서 밀려난 뒤에는 1이어서 item을 유지하고, B에서도 밀려 0이 될 때 shared item을 제거합니다. 이 값은 cache reference 수이지 quorum이나 durable replica 수가 아닙니다.
- 1,440×900에서 문서 가로 넘침이 없고, 재생 중 중간 network 장면과 마지막 업무 판단 장면을 확인했습니다. 일시정지 뒤 그림에 초점을 두고 오른쪽 화살표를 눌러 6→7→8 장면으로 이동했습니다. 코드 패널에는 고정한 source와 한국어 주석이 함께 보이며 console 오류·경고는 0건입니다.
- 390×844에서도 문서 폭과 scroll 폭이 모두 390px입니다. 시각화와 조작부가 본문 폭 안에 들어오며, reduced-motion에서는 보이는 재생 버튼이 비활성화되고 수동 이동은 유지됩니다.
- JavaScript 비활성 trailing-slash 경로에는 조작 버튼 없이 정적 여덟 장면과 전체 본문이 남습니다. 이전 Simplex와 다음 Storage도 표시합니다. 정적 public route는 2,120개, no-script 본문은 365편입니다.
- TypeScript는 작업 단위 Node heap 6GB에서 최대 RSS 5,920,096,256 bytes를 썼습니다. Production build의 최대 RSS는 6,006,718,464 bytes이며 swap은 0입니다. 기본 힙에서 TypeScript가 약 4.5GB에 V8 OOM으로 끝난 기록도 남겼습니다. 전역 heap 설정은 바꾸지 않았습니다.
- 같은 GitHub Pages run `41080463264`에서 전체 strict 감사, production build, 공개 1,007편의 데스크톱·모바일 실브라우저 검사와 배포가 통과했습니다. 공개 경로는 1,440×900과 390×844에서 가로 넘침이 없고 첫 장면이 자동으로 바뀌지 않았습니다. 키보드로 마지막 업무 판단 장면까지 이동했습니다. Reduced-motion에서는 재생이 비활성화되고 수동 이동은 유지됐습니다. JavaScript 비활성 경로에는 정적 여덟 장면과 전체 본문이 남았습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Commonware Storage 공개 검증 완료 (2026-10-30)

- `blockchain/commonware-storage`를 Alice=10·Bob=15 두 update와 `batch-7` 한 건이 stage, merkleize, ancestry 확인, apply, sync와 Current proof로 이어지는 흐름으로 다시 썼습니다. Candidate root, visible DB state, durable state와 proof를 같은 완료 상태로 합치지 않았습니다.
- Commonware v2026.9.0 commit `d476a2361ce6840d2b9d0aa6fb30a924429046d4`를 고정했습니다. QMDB·Current 문서와 실제 Rust source에서 branch-scoped batch, stale sibling, MMR location, activity bitmap, `commit()`과 `sync()`의 recovery 차이를 대조했습니다. 이전 버전의 공통 `Persistable` trait 설명은 현재 근거로 사용하지 않았습니다.
- 11 leaves를 `1011₂=8+2+1`로 나눠 peak 3개와 node `2×11−3=19`개를 계산했습니다. MMR inclusion은 과거 operation 포함, Any는 과거 value, Current는 activity bit가 1인 현재 value를 묻는 서로 다른 증거입니다.
- 실제 커리큘럼 순서가 `전체 구조 → Simplex → Broadcast → Storage → 인증 P2P`인데 locator가 Broadcast를 건너뛰고 Tusk로 나가던 문제를 고쳤습니다. Simplex의 다음 글, Storage의 이전·다음 글과 본문 링크를 공개 사이드바 순서에 맞췄습니다.
- 1,440×1,000에서 여덟 장면을 모두 선택하고 ArrowLeft와 Space 재생·일시정지, 문서 가로 넘침 0과 console 오류·경고 0을 확인했습니다. 390×844에서도 여덟 장면 모두 가로 넘침이 없고 좁은 탭에 외부·batch·write·root·검사·apply·sync·proof 이름을 표시합니다.
- 모바일 제목은 `QMDB` 중간에서 끊기지 않도록 구분자 주변에 줄바꿈 지점을 만들었습니다. Reduced-motion에서는 재생 버튼이 비활성화되고 수동 이동은 유지됩니다.
- JavaScript 비활성 390×844 trailing-slash 경로에는 live 조작부 대신 정적 여덟 장면, 전체 본문, 이전·다음 글과 부모 지도 반환이 남습니다. 정적 읽기 목록에 이 글을 추가해 public route 2,120개와 no-script 본문 364편을 생성했습니다.
- 전체 build는 Node heap 8GB에서 통과했고 최대 RSS는 6,593,150,976 bytes, swap은 0이었습니다. 큰 build 구간만 고메모리 모드로 전환한 뒤 다시 저메모리 모드로 돌아왔습니다.
- Commit `e001b0cd3ae51e218d1742d53f9261229194d291`의 GitHub Pages run `41065417427`에서 전체 감사, build, 공개 1,007편 브라우저 검사와 배포가 통과했습니다. 공개 Storage 경로는 1,440×1,000과 390×844에서 가로 넘침이 없고 제목·이전 Broadcast·다음 P2P 경로가 맞습니다. Reduced-motion에서는 재생이 비활성화되고, JavaScript 비활성 경로에는 정적 8장면과 전체 본문이 남습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Commonware Simplex 공개 검증 완료 (2026-10-30)

- `blockchain/commonware-simplex`를 부모 글의 `hash(encode(Random(42)))` 한 건이 proposal, 세 notarize vote, notarization, validator별 Application certification, local journal sync, 세 finalize vote와 finalization certificate로 이어지는 흐름으로 다시 썼습니다.
- Commonware v2026.9.0 commit `d476a2361ce6840d2b9d0aa6fb30a924429046d4`를 고정했습니다. `N3f1` quorum, certificate 조립, certification request/result, finalize gate, journal-before-notify와 channel 오류 replay 경로를 실제 Rust source와 대조했습니다.
- `n=4, f=1`에서 `q=2f+1=3`, 두 3인 quorum의 교집합 하한 `2q-n=2`를 계산했습니다. Notarization, validator-local certification, journal durability, finalization과 Application state commit을 서로 다른 상태로 분리했습니다.
- `certify=false` 또는 timeout은 nullify quorum과 `next_term_start(v)`로 이어집니다. `RecvError`는 false로 바뀌지 않으며 restart/replay 뒤 certification을 다시 요청합니다. 실제 source가 구분하는 두 실패 경로를 하나의 거절로 합치지 않았습니다.
- 1,440×1,000에서 장면 2·7, ArrowLeft 7→6, ArrowRight 6→7, Space 재생·일시정지와 상태 유지를 확인했습니다. 390×844에서는 문서 폭과 scroll 폭이 모두 390px이고 live 시각화의 내부 scroll과 하단 아이콘 조작부에 가로 넘침이 없습니다.
- Reduced-motion에서는 재생이 비활성화되고 수동 이동은 유지됩니다. JavaScript 비활성 trailing-slash 경로에는 조작 버튼 없이 정적 여덟 장면, 수식, 전체 본문과 부모 지도 반환이 남습니다.
- 정적 fallback을 `<noscript>`에만 의존하지 않도록 바꿨습니다. JavaScript가 실제 실행될 때만 `js-enabled` class로 정적 본문을 숨기므로, Chrome의 사이트별 스크립트 차단에서도 빈 화면 대신 읽을 수 있는 본문이 남습니다.
- 전체 TypeScript·Vite production build·정적 경로 생성을 순차 실행했습니다. 최대 RSS는 각각 5,975,064,576 bytes, 4,245,323,776 bytes, 1,535,393,792 bytes이고 swap은 모두 0입니다. 정적 public route 2,120개와 no-script 본문 363편을 생성했습니다.
- Commit `e001b0cd3ae51e218d1742d53f9261229194d291`의 GitHub Pages run `41065417427`에서 전체 감사, build, 공개 1,007편 브라우저 검사와 배포가 통과했습니다. 공개 Simplex 경로는 1,440×1,000과 390×844에서 가로 넘침이 없고 이전 전체 구조·다음 Broadcast 경로가 맞습니다. Reduced-motion에서는 재생이 비활성화되고, JavaScript 비활성 경로에는 정적 8장면과 전체 본문이 남습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Commonware 전체 구조 공개 검증 완료 (2026-10-30)

- `blockchain/commonware-deep-dive`를 설명용 `Random(42)` 블록 원문 한 건이 indexer 보관 확인, digest 제안, 원문 재조회·검증, Simplex finalization과 certificate 기록 응답으로 이어지는 흐름으로 다시 썼습니다. Runtime·Application·Indexer·Simplex·인증 P2P의 책임을 여덟 장면에서 같은 객체로 추적합니다.
- Commonware v2026.9.0 commit `d476a2361ce6840d2b9d0aa6fb30a924429046d4`와 같은 commit의 `examples/bridge`를 고정했습니다. Validator wiring, indexer stream, P2P channel 0·1·2, Application mailbox와 `PutBlock`·`GetBlock`·`PutFinalization` 분기를 실제 source와 대조했습니다.
- 블록 원문, `hash(encode(block))` digest와 Simplex certificate를 서로 다른 상태로 분리했습니다. `Success(true)`는 다음 Application 동작을 여는 관찰값이며 disk durability, 별도 Application state root나 client success까지 증명하지 않습니다. 예제에 없는 잔액 실행과 release parity 가정을 기존 본문에서 제거했습니다.
- 1,440×1,000에서 문서 폭 1,440=1,440, live 시각화 664×582.2px이고 장면 4·6·8을 수동으로 확인했습니다. Group 키보드는 7→6, 조작 버튼에 초점이 있을 때 ArrowLeft는 장면을 바꾸지 않고 Enter는 6→7로 이동했습니다. 재생은 3.5초 뒤 0→1로 진행하고 일시정지 뒤 같은 상태를 유지했습니다.
- 390×844에서 문서 폭 390=390, live 시각화 338.5×787.5px이며 여덟 장면 탭과 세 조작 버튼은 모두 49.5px입니다. 4.5초 동안 첫 장면이 유지되고 장면 8을 수동으로 선택했으며 가로 넘침과 console 오류·경고는 없습니다.
- Reduced-motion에서는 재생이 비활성화되고 실행 중 animation은 0건이며 수동 이동은 유지됩니다. JavaScript 비활성 390×844 경로는 HTTP 200, live 영역 0개, 정적 여덟 장면, 11개 본문 section과 부모 지도 반환을 표시합니다.
- CodeSidebar는 1,100×1,000px 안에 표시되고 첫 초점, 세 조작점 focus trap, Escape 닫기, opener focus 반환과 body scroll 복구를 확인했습니다. 관련 strict 감사와 선택 ESLint, 전체 TypeScript, production build를 통과했습니다. Build는 정적 public route 2,120개와 no-script 본문 362편을 만들었고 최대 RSS는 6,605,864,960 bytes, swap은 0이었습니다.
- Commit `bd8b9a35`의 GitHub Pages run `41044404433`이 전체 strict 감사, production build, 공개 1,007편의 데스크톱·모바일 실브라우저 검사와 배포를 통과했습니다. 공개 경로에서 1,440×1,000과 390×844의 문서 폭 일치, 장면 탭 클릭·ArrowRight 이동, console 오류·경고 0건을 확인했습니다. Reduced-motion은 실행 중 animation 0건과 수동 장면 이동을 유지하고, JavaScript 비활성 공개 경로에는 정적 흐름·전체 본문·부모 지도 반환이 남습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Prysm Engine API 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-engine-api`를 설명용 parent `H₀`, 8-byte build handle `P₁`, execution payload `E₁`, beacon block `B₁` 한 건으로 다시 썼습니다. `forkchoiceUpdated` build 요청, `getPayload` 회수, block 포함, `newPayload` 실행 판정과 선택된 execution head 반영을 여덟 장면에서 끝까지 추적합니다.
- OffchainLabs Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`과 Ethereum Execution APIs v1.0.0-beta.7 commit `5aebdfdd45cadeb723be4bd45b4611b71c8b1c85`를 고정했습니다. Proposal payload ID cache, method version 선택, PayloadStatus와 optimistic·invalid 처리, FCU pointer ordering과 JWT `iat` 경계를 실제 source와 대조했습니다.
- JSON-RPC 전송 성공, execution `VALID`, consensus의 canonical block 선택과 finality를 서로 다른 상태로 분리했습니다. `SYNCING`·`ACCEPTED`는 확정 전 상태이고, `INVALID`는 `latestValidHash`를 기준으로 branch를 정리합니다. Timeout·401·unknown payload ID는 PayloadStatus가 아니라 transport·Engine error 경계입니다.
- 390×844에서 document 폭 390=390, 8개 장면 버튼은 각각 49.5px이고 가로 넘침이 없습니다. `forkchoiceUpdated`는 임의 글자 위치가 아니라 camelCase 경계에서만 줄을 바꿉니다. 장면 8 선택, 키보드 ArrowLeft로 8→7 이동, 2.5초 무자동 재생을 확인했습니다.
- Reduced-motion에서는 실행 중 animation 0건이고 수동 장면 선택은 유지됩니다. 1,440×1,000에서도 장면 0이 자동으로 바뀌지 않으며, CodeSidebar의 최종 폭·본문 scroll 복구와 console 오류·경고 0건을 확인했습니다.
- JavaScript 비활성 390×844 production preview에서 live 조작부 대신 정적 여덟 장면, 전체 본문, 확인 질문과 부모 지도 반환이 보입니다. ESLint와 production build를 통과했고, Engine API를 정적 본문 목록에 추가한 뒤 no-script 본문은 361편이 됐습니다.
- Commit `bd8b9a35`의 GitHub Pages run `41044404433`이 전체 strict 감사, production build, 공개 1,007편의 데스크톱·모바일 실브라우저 검사와 배포를 통과했습니다. 공개 Engine API 경로의 HTTP 200, 1,440×1,000 문서 폭 일치와 전체 본문을 다시 확인했습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Prysm Beacon API 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-beacon-api`를 `GET /eth/v1/beacon/states/head/root` 한 요청으로 다시 썼습니다. Go ServeMux의 직접 REST 등록, JSON middleware, `StateRoot(head)`, `State(head)`, optimistic mode, state-derived block root, finality와 JSON 응답을 여덟 장면에서 같은 설명용 A·Sₐ·Bₐ로 추적합니다.
- OffchainLabs Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`과 Ethereum Beacon APIs v4.0.0 commit `88fc9402c6a1821b6e9ae4e3b8ae0a22f1141203`을 고정했습니다. 기존 글의 REST→gRPC gateway 설명과 validator duty 혼합 구조를 제거하고, REST route와 gRPC service가 각각 `http.ServeMux`와 `grpc.Server`에 등록되는 실제 경계를 source로 대조했습니다.
- `StateRoot(head)`는 `HeadBlock().StateRoot()`를, `State(head)`는 `HeadState()`를 읽습니다. `execution_optimistic`은 현재 head mode를 다시 묻고, `finalized`는 state의 latest block header에서 만든 block root를 기준으로 판정합니다. 같은 `head`를 묶는 snapshot token이 전달되지 않는다는 사실은 source에서 확인했지만 A→B reorg 중 혼합 응답은 아직 재현하지 않았으므로 `[A]` 검증 대상으로 남겼습니다.
- 학습용 source excerpt에서 실제 구현에 없던 축약 helper 이름을 제거했습니다. 생략한 genesis·checkpoint·root·slot 분기는 명시하고, head 경로와 400·404·500 error mapping은 고정 commit의 실제 분기와 같은 순서로 보존했습니다.
- 390×844에서 document 폭 390=390, figure 354×829.6px이며 8번 reorg 장면의 `HeadState B`와 미측정 표시가 보입니다. 조작 버튼은 49.5px이고 reduced-motion의 실행 중 animation은 0건입니다. 코드 패널의 첫 초점, 본문 스크롤 잠금, Tab trap, Escape 닫기와 opener focus 반환도 확인했습니다.
- 1,440×1,000에서 document 폭 1,440=1,440, figure 711×978.7px이며 6.2초 동안 장면 0이 유지되고 console 오류는 0건입니다. Production build는 8,106개 module, 정적 public route 2,120개와 no-script 본문 360편을 만들었고 최대 RSS는 6,056,099,840 bytes, swap은 0입니다.
- JavaScript 비활성 390×844 production preview에서 trailing slash 경로가 HTTP 200으로 열리고, live 조작부 대신 정적 여덟 장면·전체 본문·확인 질문·부모 지도 반환이 순서대로 보이는 것을 확인했습니다.
- 직전 `b34fc978`의 Pages run `41031126431`은 `teach-coverage` 장부가 최신 상태와 어긋나 build 전에 중단됐습니다. 이번 Beacon API 장부와 함께 coverage를 다시 생성한 뒤 상태 재구성 변경도 함께 재배포합니다.
- Commit `5e559a26`의 Pages run `41034819898`이 전체 감사·production build·공개 브라우저 검사를 통과했습니다. 공개 390×844에서 폭 390=390, 3초 무자동 재생과 console 오류·경고 0건을 확인했고, JavaScript 비활성 공개 경로에서도 정적 전체 본문을 다시 확인했습니다.

### Prysm 상태 재구성 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-state-cache`를 target block root `0x105…`의 post-state를 찾는 한 호출로 다시 썼습니다. Hot LRU 32·epoch-boundary FIFO 8·DB full-state 조회, target summary, 같은 branch의 ancestor state 100, block `[102, 105]` replay와 신뢰 경계를 여덟 장면으로 연결했습니다.
- OffchainLabs Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`과 Ethereum consensus-specs commit `aa16bb4c156184e9548a997d53efaf2a228a6304`를 고정했습니다. `StateSummary`에는 target slot·root만 있고 anchor나 replay path가 없으며, `blocksAncestryQuery`가 descendant→parent로 모은 배열을 reverse해 과거→현재 순서로 반환함을 source로 대조했습니다.
- State 100→102의 per-slot 2회와 102→105의 3회로 slot step은 5회, stored block transition은 2회입니다. 이는 호출 횟수이지 latency·I/O 측정값이 아닙니다. 일반 cache get은 Copy를 반환하지만 NoCopy는 read-only shared object이며, initial sync의 mutable 경로는 별도 예외입니다.
- `SaveState`는 epoch-start state를 epoch FIFO에 먼저, persistent summary를 다음, hot cache를 마지막에 넣습니다. State-generation replay는 이미 검증되어 저장된 block을 전제로 signature와 post-state root 비교를 반복하지 않습니다. Cache hit를 canonicality·head·finality로 확대하지 않았습니다.
- 1,440×1,000에서 document 폭 1,440=1,440, article 711px, live 시각화 664×743px이며 가로 넘침과 console 오류가 없습니다. 390×844에서는 document/body 폭 390=390, figure 354×808px, live 시각화 338.5×531.5px이며 전체 상태 지도와 조작부가 한 화면 높이에 들어옵니다.
- 6초 동안 장면 0이 유지되고 ArrowRight로 0→1, 수동으로 순서·Replay·신뢰 경계 장면을 확인했습니다. Reduced-motion에서는 실행 중 animation 0건입니다. Source dialog의 첫 초점, body scroll lock, Tab trap, Escape 닫기와 opener focus 반환도 확인했습니다.
- 학습 계약·지식 그래프·수식·계산·의사코드·본문·topology·읽기 순서·문장 호흡·한국어·용어·architecture-flow·coverage·runtime 감사, ESLint와 `git diff --check`를 통과했습니다. Production build는 8,103개 module, 정적 public route 2,120개와 no-script 본문 359편을 만들었고 최대 RSS는 6,600,998,912 bytes, swap은 0입니다. JavaScript 비활성 390×844 경로도 HTTP 200, 가로 넘침 0, live 영역 숨김, 정적 8장면·전체 본문·확인 질문·부모 지도 반환을 확인했습니다.
- Commit `5e559a26`의 Pages run `41034819898`이 전체 감사·production build·공개 브라우저 검사를 통과했습니다. 공개 390×844에서 폭 390=390, 3초 무자동 재생과 console 오류·경고 0건을 확인했고, JavaScript 비활성 공개 경로에서도 정적 전체 본문을 다시 확인했습니다.

### Prysm BeaconDB 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-beacon-db`를 설명용 slot 64의 경쟁 Block A `0x8a…31`과 Block B `0x2f…b9`가 저장·조회·정리되는 한 사례로 다시 썼습니다. 입력, transaction 밖 준비, block·index commit, root/slot 조회, 별도 state/checkpoint commit, cache 경계와 historical pruning을 여덟 장면으로 연결했습니다.
- Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`과 bbolt v1.4.3을 고정했습니다. `SaveROBlocks` 한 transaction에 들어가는 것은 block 원본과 slot·parent index이며, `SaveStates`와 `SaveFinalizedCheckpoint`는 각자 다른 `db.Update`를 사용한다는 사실을 source excerpt로 대조했습니다.
- Block 한 건은 primary mapping 1개와 secondary mapping 2개, 합계 3개 logical mapping을 바꿉니다. 이 값은 disk page write나 fsync 횟수가 아닙니다. `BlockRootsBySlot(64)`은 두 후보 root를 반환할 수 있지만 canonical head를 고르지는 않습니다.
- 현재 source는 `db.Update` error를 cache loop보다 먼저 검사하지 않는 경로와 pruning callback의 context 취소 시 `nil` 반환 경로를 가집니다. 실제 cache-only read와 부분 prune 여부는 미측정으로 남기고 fault-injection test 없이 확정하지 않았습니다. Gloas payload envelope도 별도 pruning 과제입니다.
- 1,440×1,000에서 5.5초 무자동 재생, 장면 0→1→4→5→7, 문서 가로 넘침과 console error 0을 확인했습니다. 390×844에서는 시각화 높이를 1,357px에서 822.6px로 줄여 한 viewport 높이 안에 들어오게 했고, 핵심 상태 지도·선택 장면 설명·조작부를 함께 유지했습니다.
- Reduced-motion에서는 실행 중 animation이 0건이고 수동 이동은 유지됩니다. Source sidebar는 dialog 첫 초점, body scroll lock, Tab 순환, Escape 닫기와 원래 버튼 초점 복귀를 확인했습니다. JavaScript 비활성 390×844 production 경로에는 visible live 영역·button 없이 정적 여덟 장면, 전체 본문·근거·확인 질문·부모 지도 반환이 남습니다.
- 전체 build는 8,098개 module과 정적 public route 2,120개, no-script 본문 358편을 만들었고 최대 RSS는 6,442,795,008 bytes, swap은 0입니다.
- Commit `a6ab8d27`의 GitHub Pages run `41027456743`이 모든 정적 감사, production build와 공개 1,007편 데스크톱·모바일 브라우저 검사를 통과했습니다. 공개 BeaconDB 경로에서 6초 무자동 재생, ArrowRight 0→1, 390×844 가로 넘침 0, reduced-motion 실행 animation 0건, console 오류·경고 0건과 JavaScript 비활성 정적 8장면·전체 본문을 다시 확인했습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Prysm 동기화 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-sync`를 checkpoint origin slot 96, local HeadSlot 100, peer finalized target 128, local current slot 140 한 사례로 다시 썼습니다. Checkpoint anchor, finalized 구간, current 구간, 네 lookahead range, blockchain receiver와 live gossip 전환을 여덟 장면에서 같은 식별자로 추적합니다.
- Ethereum consensus-specs v1.7.0-beta.4 commit `aa16bb4c156184e9548a997d53efaf2a228a6304`와 Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`을 고정했습니다. Checkpoint state·block의 내부 짝 확인은 provider 신뢰와 다르고, queue의 `stateSent`는 blockchain service의 HeadSlot 변경과 다르다는 경계를 실제 source excerpt로 대조했습니다.
- 설명용 range 101–104, 105–108, 109–112, 113–116을 사용했습니다. 109–112가 먼저 도착해도 앞 range가 처리될 때까지 `dataParsed`에 머물며, 앞 range가 invalid이면 HeadSlot 100과 live gossip의 `ValidationIgnore`를 유지한 채 peer evidence를 남기고 재시도합니다. 처리 시간과 throughput은 측정하지 않았습니다.
- 1,440×1,000 production 렌더에서 12.5초 동안 장면 0이 유지됐고, 키보드로 0→1을 이동했습니다. 390×844에서는 순서·전환·실패 장면의 HeadSlot·range FSM·gossip 상태가 함께 바뀌며 문서 가로 넘침과 console 오류가 없습니다.
- 첫 모바일 검사에서 live 장면 높이가 883px로 viewport보다 길어 조작부가 아래로 밀렸습니다. 장면 내용만 628px 내부 영역에서 스크롤하고 조작부는 화면 아래에 고정되도록 고쳤습니다. 내부 scroll 191px 끝에서 설명 마지막 줄까지 보이고, 조작부 bottom은 844.5px로 유지됩니다.
- Reduced-motion에서는 장면 0, 실행 중 animation 0건과 재생 비활성화를 확인했습니다. JavaScript 비활성 390×844 정적 경로는 HTTP 200이며 live 영역 없이 정적 여덟 장면, 전체 본문, 근거와 부모 지도 반환을 표시합니다.
- 공통 `CodeSidebar`에는 dialog 의미, 첫 초점, Tab 초점 순환, `Escape` 닫기, 본문 스크롤 잠금과 원래 버튼으로의 초점 복귀를 추가했습니다. Checkpoint origin source에서 패널 가로 넘침 0과 실제 v7.3.1 경로를 확인했습니다.
- 학습 계약·지식 그래프·수식·계산·의사코드·본문·topology·읽기 순서·문장 호흡·한국어·용어·architecture-flow·coverage·runtime 감사를 통과했습니다. 최종 build는 8,098개 module과 정적 public route 2,120개, no-script 본문 357편을 만들었고 최대 RSS는 6,616,989,696 bytes, swap은 0입니다.
- Commit `cbb0879a`의 GitHub Pages run `41022423596`이 전체 정적 감사, production build, 공개 1,007편의 데스크톱·모바일 실브라우저 검사와 배포를 통과했습니다. 공개 경로에서 6초 무자동 재생, 장면 0→1, 390×844 가로 넘침 0, console error 0, reduced-motion 실행 animation 0건과 JavaScript 비활성 전체 본문을 다시 확인했습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Prysm Finality 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-finality`를 current epoch 11, 갱신 전 current justified checkpoint epoch 10, old bits `0001`, current target participation 64/96 한 사례로 다시 썼습니다. Unique effective balance, 정수 2/3 경계, `0001→0010→0011`, epoch 10 finalization, fork-choice prune와 weak-subjectivity local verification을 여덟 장면으로 연결했습니다.
- Ethereum consensus-specs v1.7.0-beta.4 commit `aa16bb4c156184e9548a997d53efaf2a228a6304`와 Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`을 고정했습니다. 기존의 합성 구현 코드를 없애고 target participation balance, bit shift, checkpoint 선택, state write, fork-choice prune와 verifier의 실제 source excerpt를 분리했습니다.
- `3×64=2×96=192`, `3×63=189<192`, 충돌 quorum의 `64+64−96=32`를 확인했습니다. 새 current justified checkpoint는 epoch 11이지만 finalization pattern이 고르는 값은 갱신 전 epoch 10 checkpoint라는 상태 순서를 시각화했습니다.
- 1,440×1,000, 1,024×768, 390×844 production 렌더에서 가로 넘침과 console 오류·경고가 없습니다. 12초 동안 장면 0이 유지됐고 키보드로 0→4→6→7을 이동했습니다. Reduced-motion에서는 장면 0과 0.000001초 duration을 확인했습니다.
- JavaScript 비활성 390×844 정적 경로에는 live 장면과 조작부 없이 정적 여덟 장면, 전체 본문, 근거·확인 질문과 부모 지도 반환이 남습니다. Finality route를 정적 읽기 목록에 등록해 no-script 본문은 356편입니다.
- 학습 계약·지식 그래프·수식·계산·의사코드·본문·topology·읽기 순서·문장 호흡·한국어·용어·architecture-flow·coverage·runtime 감사를 통과했습니다. 전체 build는 8,094개 module과 정적 public route 2,120개를 만들었고 최대 RSS는 6,749,650,944 bytes, swap은 0입니다.
- Commit `be6a2a00`의 GitHub Pages run `41017052676`이 정적 감사, production build, 공개 1,007편의 데스크톱·모바일 브라우저 전수 검사와 배포를 통과했습니다. 공개 경로에서 HTTP 200, 12.5초 무자동재생, 가로 넘침 0, console 오류 0, reduced-motion 첫 장면 유지와 JavaScript 비활성 정적 여덟 장면을 다시 확인했습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Prysm Fork Choice 공개 검증 완료 (2026-10-30)

- Commit `f2c5da18`의 GitHub Pages run `41012220043`이 전체 정적 감사, production build, 공개 1,007편의 데스크톱·모바일 실브라우저 검사와 배포를 통과했습니다.
- 공개 `blockchain/prysm-forkchoice`를 1,440×1,000과 390×844에서 다시 열어 가로 넘침과 console 오류가 없음을 확인했습니다. 12초 동안 장면 0이 유지됐고 키보드로 0→4→6→7을 이동했을 때 boost, subtree weight와 head가 함께 바뀌었습니다.
- Reduced-motion에서는 장면 0과 0.000001초 duration을 확인했습니다. JavaScript 비활성 390×844 경로에는 live 영역 없이 정적 여덟 장면과 전체 본문이 남습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Prysm Block 제안 로컬 검증 완료 (2026-10-30)

- `blockchain/prysm-block-proposal`을 Fulu slot 353의 제안자 17이 duty를 확인하고 RANDAO를 보내 parent `P352` 위에 후보를 조립한 뒤, state root 계산·서명·slashing protection·전파까지 넘기는 한 흐름으로 다시 썼습니다. 번호와 root·payload 이름은 설명용 fixture이며 실제 chain과 측정값이 아닙니다.
- consensus-specs v1.7.0-beta.4 commit `aa16bb4c156184e9548a997d53efaf2a228a6304`와 Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`을 고정했습니다. 기존 Phase 0의 8-bit `255` proposer 식을 제거하고, Fulu hot path의 `proposer_lookahead`와 Electra식 16-bit random value 사전 계산을 실제 코드와 대조했습니다.
- Validator client가 완성 block을 먼저 서명한 뒤 `SlashableProposalCheck`로 EIP-3076 history를 확인·갱신하는 순서, local payload와 선택적 builder bid의 경계, pool operation을 선택적으로 제거하는 state-root 재계산의 최대 3회 제한을 코드 패널에서 확인할 수 있게 했습니다.
- 1,440×1,000과 390×844 production 렌더에서 문서 폭과 시각화 폭, 조립 중간 장면, 조작부와 내부 글자 겹침을 확인했습니다. 두 화면 모두 가로 넘침과 console 오류·경고가 없습니다. 2.5초 동안 자동 진행하지 않고 ArrowRight로 장면 0→1이 이동합니다.
- Reduced-motion에서는 실행 중 animation이 0건이고 수동 이동은 유지됩니다. JavaScript 비활성 390×844 정적 경로에도 질문, 정적 여덟 장면, 공식 근거 두 개, 결론과 전체 본문이 남습니다.
- 관련 학습 계약·지식 그래프·수식·계산·본문·읽기 순서·문장 호흡·한국어·용어·topology·runtime 감사를 통과했습니다. `NODE_OPTIONS=--max-old-space-size=8192 npm run build`는 정적 public route 2,120개와 no-script 본문 354편을 만들었고 최대 RSS는 6,736,756,736 bytes, swap은 0입니다. 기본 4GB heap에서는 TypeScript가 약 4.55GB RSS에서 OOM이 발생했습니다. 공개 배포와 공개 경로 재검증은 남아 있습니다.

### Prysm Block 처리 로컬 검증 완료 (2026-10-30)

- `blockchain/prysm-block-processing`을 slot processing이 만든 Fulu pre-state 352에 signed block 352 하나를 적용하는 사례로 다시 썼습니다. 입력, consensus·Engine 병렬 검증, ordered transition, operations, state root·BLS·data availability, Engine status, optimistic 후보 등록을 여덟 장면으로 연결했습니다.
- consensus-specs v1.7.0-beta.4 commit `aa16bb4c156184e9548a997d53efaf2a228a6304`, Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`, Execution APIs v1.0.0-beta.7 commit `5aebdfdd45cadeb723be4bd45b4611b71c8b1c85`를 고정했습니다. CL의 payload 문맥 검사와 EL의 EVM 실행 판정, 후보 등록과 head 선택을 분리했습니다.
- 실제 Prysm 코드에서 `validateExecutionAndConsensus`의 errgroup 경계, Fulu pre-Gloas handler 순서, Electra operations, `engine_newPayloadV4`, `InsertNode`, optimistic 해제와 INVALID 후손 제거를 바로 열어 볼 수 있게 했습니다. Slot 352·proposer 17·SYNCING은 설명용 fixture이며 처리 시간은 미측정입니다.
- 1,440×1,000과 390×844 production 렌더에서 여덟 장면을 모두 전환해 frame·control 흔들림, 문서·시각화 가로 넘침, 내부 잘림과 console 오류가 없음을 확인했습니다. 첫 모바일 검사에서 장면별 높이가 27px 움직이는 문제를 찾아 장면·상태·설명 영역의 높이를 고정한 뒤 재검사를 통과했습니다.
- 첫 장면은 사용자 입력 전 자동 재생되지 않고 좌우 키로 0→1→0 이동합니다. reduced-motion에서도 첫 장면이 유지됩니다. JavaScript 비활성 390×844 정적 경로에는 여덟 장면 label과 전체 본문이 남고 가로 넘침이 없습니다.
- 전체 TypeScript와 production build, 학습 계약·지식 그래프·수식·계산·의사코드·본문·topology·읽기 순서·문장 호흡·한국어·용어·runtime 감사를 통과했습니다. TypeScript 최대 RSS는 6,238,142,464 bytes, build 최대 RSS는 6,363,807,744 bytes이며 swap은 0입니다. 정적 public route는 2,120개, no-script 본문은 353편입니다. 공개 배포와 공개 경로 재검증은 남아 있습니다.

### Prysm Epoch 처리 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-epoch-processing`을 slot 351의 Fulu state가 epoch 경계를 지나 slot 352 직전 state가 되는 한 사례로 다시 썼습니다. Fork dispatch, finality, 보상·패널티, validator queue, rotation, output과 실패 경계를 여덟 장면으로 연결했습니다.
- consensus-specs v1.7.0-beta.4 commit `aa16bb4c156184e9548a997d53efaf2a228a6304`와 Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`을 고정했습니다. Fulu는 Electra pipeline을 먼저 실행한 뒤 proposer lookahead를 추가하며, 다른 fork의 단계는 섞지 않았습니다.
- 설명용 active 96·target 64에서 `3×64=2×96=192`이므로 justification threshold를 통과합니다. 다만 finalization은 기존 justification bits와 checkpoint 간격을 더 확인합니다. Base reward 100·source weight 14/64·participation 64/96의 실수식은 14.58…이고, 실제 정수 연산 결과는 14입니다. Churn 64에서 deposit 40을 처리하면 24가 남아 다음 32는 queue에 유지됩니다.
- 1,440×1,000 production 렌더에서 여덟 장면 버튼, 세 경계, 다섯 pipeline stage, 상태 변화·설명·조작부가 한 화면에 들어옵니다. Finality 장면과 실제 source sidebar를 확인했고 문서 가로 넘침과 console 오류·경고는 없습니다.
- 390×844에서는 현재 장면 하나만 중앙에 표시합니다. Production의 64px 상단 내비게이션까지 포함하면 조작부가 화면 아래로 밀리는 문제를 발견해 모바일 장면 영역의 빈 높이를 48px 줄였습니다. 글자 크기와 설명은 유지했습니다.
- 학습 계약·지식 그래프·수식·계산·의사코드·본문·topology·읽기 순서·문장 호흡·한국어·용어·architecture-flow·coverage·runtime 검사를 통과했습니다. Production build는 8,090개 module과 정적 public route 2,120개, no-script 본문 352편을 만들었고 최대 RSS는 5,740,363,776 bytes, swap은 0이었습니다.
- Commit `e6fd6013`의 GitHub Pages run `41003092025`가 모든 정적 감사, production build, 공개 1,007편의 데스크톱·모바일 실브라우저 검사와 배포를 통과했습니다. 공개 경로를 다시 열어 HTTP 200, 가로 넘침 0, console 오류 0, reduced-motion 첫 장면 유지와 JavaScript 비활성 정적 본문을 확인했습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Prysm Slot 처리 로컬 검증 완료 (2026-10-30)

- `blockchain/prysm-slot-processing`을 Block 30 적용 뒤의 state가 빈 Slot 31·32를 지나 Block 33 직전 state가 되는 한 사례로 다시 썼습니다. Target guard, per-slot state·block root, zero header backfill, epoch 경계, slot 증가, fork upgrade와 SkipSlotCache를 아홉 장면으로 연결했습니다.
- consensus-specs v1.7.0-beta.4 commit `aa16bb4c156184e9548a997d53efaf2a228a6304`와 Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`을 고정했습니다. 기존 메타데이터의 restart-capable replay receipt는 실제 구현에 없으므로 제거했습니다. SkipSlotCache는 시작 slot과 latest header root를 key로 쓰는 process-local LRU 8이며 재시작 뒤 남는 protocol 장부가 아닙니다.
- c=30, t=33, E=32에서 per-slot step은 3번, epoch transition은 1번입니다. H=8,192에서 slot 30 root는 index 30에 기록됩니다. Target 도달은 Block 33을 적용할 pre-state일 뿐 block validity·head·finality를 뜻하지 않습니다.
- 390×844에서 문서 폭 390=390, live 시각화 폭 334px, 장면별 높이 545.7~577px입니다. 아홉 장면 모두 가로·내부 오버플로가 없고 조작부는 50px입니다. 11초 무자동 재생과 ArrowRight 0→1 이동을 확인했습니다.
- 1,440×1,000에서는 live 시각화 폭 664px, 장면별 높이 703~748px이며 가로·내부 오버플로와 console 오류·경고가 없습니다. 실제 ProcessSlotsCore·ProcessEpoch source sidebar도 열어 경로와 줄 주석을 확인했습니다. Reduced-motion에서는 실행 중 animation 0건, 재생 비활성·수동 이동을 확인했습니다.
- JavaScript 비활성 390×844 정적 경로에는 조작부 없이 부모 지도, 정적 아홉 장면, 전체 본문, 확인 질문과 부모 지도 반환이 남습니다. Static registry를 갱신해 no-script 본문은 351편입니다.
- 학습 계약·지식 그래프·수식·계산·본문·읽기·문장 호흡·한국어·읽기 순서 검사와 production build를 통과했습니다. Build는 8,090개 module과 정적 public route 2,120개를 생성했고 최대 RSS는 6,339,280,896 bytes, swap은 0이었습니다. 공개 배포와 공개 경로 재검증은 남아 있습니다.

### Prysm BeaconState 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-beacon-state`를 parent state A를 B로 복사하고 validator index 5 balance만 32 ETH에서 31 ETH로 바꾸는 한 사례로 다시 썼습니다. State ID별 multi-value 값, dirty field·element, element 5→chunk 1, Balances field root와 top-level state root를 여덟 장면으로 연결했습니다.
- Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`과 consensus-specs v1.6.1 commit `5fa6edcca8ab4cf548653e6680b17b9d3e04d225`를 고정했습니다. 기존의 ‘첫 write에 balances 전체를 복사하는 COW’ 설명은 현재 `MultiValueBalances` 구현과 맞지 않아 state ID별 값 분리 설명으로 교체했습니다.
- 390×844에서 문서 폭 390=390, live 시각화 폭 334px, 장면별 높이 691.7~709.7px입니다. 여덟 장면 모두 가로·내부 오버플로가 없고 조작부는 49.5px입니다. 11초 무자동재생과 ArrowRight 0→1 이동을 확인했습니다.
- 1,440×1,000에서는 live 시각화 664×876.2px가 화면 안에 들어오며 가로·내부 오버플로와 console 오류가 없습니다. Reduced-motion에서는 실행 중 animation 0건, 재생 비활성·수동 이동을 확인했습니다.
- JavaScript 비활성 390×844 정적 경로에는 조작부 없이 부모 지도, 정적 여덟 장면, 전체 본문, 확인 질문과 부모 지도 반환이 남습니다. Static registry를 갱신해 no-script 본문은 350편입니다.
- 선택 ESLint, TypeScript, 학습 계약·지식 그래프·수식·계산·본문·읽기·문장 호흡·한국어·용어·읽기 순서·runtime 감사와 production build를 통과했습니다. Build는 8,087개 module과 정적 public route 2,120개를 생성했고 최대 RSS는 약 6.31GiB, swap은 0이었습니다.
- Commit `310c63b9`의 GitHub Pages run `40990076524`가 전체 감사·build·공개 아티클 실브라우저 검사·배포를 통과했습니다. 공개 1,440×1,000과 390×844 경로에서 가로 넘침·장면 내부 잘림·console 오류가 없고 키보드 이동이 동작합니다. Reduced-motion은 실행 중 animation 0건과 수동 이동을 유지하며, JavaScript 비활성 모바일 경로에는 직속 부모·질문·정적 여덟 장면·전체 본문이 남습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Prysm SSZ·BLS 공개 검증 완료 (2026-10-30)

- `blockchain/prysm-ssz`와 `blockchain/prysm-bls`를 값 하나와 직전 Object Root 하나에서 출발해 SSZ bytes·root·proof, BLS signing root·point validation·pairing·aggregate·batch 경계까지 이어지는 학습 경로로 배포했습니다.
- Commit `d8697992`의 GitHub Pages run `40985847333`이 전체 감사, production build, 공개 글 실브라우저 검사와 배포를 통과했습니다.
- 공개 BLS 경로는 390×844에서 문서 폭 390=390, live 시각화 334×752.8px, 11초 무자동 재생과 ArrowRight 0→1 이동을 확인했습니다. 1,440×1,000 reduced-motion 경로에서는 실행 중 animation 0건, 수동 이동 유지와 console 오류·경고 0건을 확인했습니다.
- 공개 SSZ 경로는 제목·본문과 문서 폭 1,280=1,280, console 오류·경고 0건을 다시 확인했습니다. 두 글의 현재 상태는 `rewritten-production-verified`입니다.

### Reth ExEx canonical 변화·파생 상태 로컬 검증 완료 (2026-10-30)

- `blockchain/reth-exex`를 old canonical 103~105가 common ancestor 102 뒤의 new 103′~105′로 바뀌는 reorg 하나로 다시 썼습니다. Notification, WAL, manager 전달, extension rollback·apply, FinishedHeight, retention, backpressure와 재시작까지 아홉 장면으로 연결했습니다.
- Reth v2.8.1 commit `d763342fa185e4e90ee79dc65f6a5706168b0bcb`을 고정했습니다. `ExExNotification`, `ExExContext`, manager buffer, `FinishedHeight`, WAL finalization과 with-head restart stream을 실제 source excerpt로 대조했습니다.
- Manager의 `delivered`는 per-ExEx channel에 notification을 넣었다는 뜻입니다. 파생 데이터와 `ExExHead`의 durable commit은 extension이 소유합니다. A가 new 105′, B가 102까지 완료했다면 common FinishedHeight는 102이며, WAL 정리는 모든 head hash의 canonicality를 확인하고 finalized header 104와 다시 최솟값을 취합니다.
- 느린 extension은 용량 1인 channel부터 막습니다. Manager의 기본 1,024-item buffer가 차면 capacity가 0이 되고 upstream `send_async`도 기다립니다. 재시작은 저장한 `ExExHead` hash의 canonicality를 확인하고 필요한 inverse notification과 canonical backfill을 적용한 뒤, 그동안 보관한 live reorg를 순서대로 이어서 전달합니다.
- Production 390×844에서 문서 폭은 390px이고 시각화 334×743.6px 전체가 고정 header 아래 화면 안에 들어옵니다. 1,440×1,000에서는 시각화가 664×752.5px이며 두 화면 모두 가로 넘침과 console 오류·경고가 없습니다. 11초 동안 자동 재생하지 않았고 키보드로 장면 0→1이 이동했습니다.
- Reduced-motion에서는 재생이 비활성화되고 실행 중 animation은 0건이며 수동 이동은 유지됩니다. JavaScript 비활성 390×844 경로는 live 영역을 숨기고 정적 아홉 장면, 재시작 결론과 9,273자의 전체 본문을 폭 390 안에 표시합니다.
- 전체 TypeScript와 production build를 통과했습니다. Build는 8,100개 module과 정적 public route 2,120개를 생성했고 최대 RSS는 약 6.28GB, swap은 0이었습니다. 정적 registry에 경로를 추가한 뒤 no-script 본문은 346편입니다. GitHub Pages 배포와 공개 경로 재검증은 남아 있습니다.

### Reth RPC 경계 공개 검증 완료 (2026-10-30)

- `blockchain/reth-rpc`를 공개 `eth_getBalance(A, latest)` 요청과 JWT 인증 `engine_newPayloadV4` 요청이 같은 실행 클라이언트의 서로 다른 입구로 들어가는 한 사례로 다시 썼습니다. 공개 조회, 후보 검증, `forkchoiceUpdated`, 후속 공개 조회까지 아홉 장면으로 연결했습니다.
- Reth v2.8.1 commit `d763342fa185e4e90ee79dc65f6a5706168b0bcb`과 Execution APIs commit `03911ffc053b8b806123f1fc237184b0092a485a`를 고정했습니다. 공개 transport module, StateProvider 선택, JWT-before-dispatch, V4 field 검증과 consensus engine 전달을 실제 source excerpt로 대조했습니다.
- `newPayload`의 `VALID`는 후보 실행 유효성 판정이며 canonical head 선택이 아닙니다. 별도 `forkchoiceUpdated`가 block 1,001을 head로 반영하기 전에는 첫 공개 조회가 A=100 ETH를 읽고, 반영 뒤 후속 조회가 설명용 값 89.999958 ETH를 읽도록 경계를 나눴습니다.
- 잘못된 JWT, 공개 listener의 method-not-found, fork version·field 오류, 계정 부재의 0과 historical state 제공 실패를 각각 발생한 경계의 다른 결과로 분리했습니다. 방화벽·rate limit·SLO·secret rotation 같은 대상 환경의 운영 판단은 개념 글에 섞지 않았습니다.
- 390×844 production 화면에서 문서 폭은 390px이고 모바일 조작부는 49.5×49.5px입니다. 키보드로 장면 0→1이 이동했고 11초 동안 자동 재생하지 않았습니다. Reduced-motion에서는 재생이 비활성화되고 실행 중 animation은 0건입니다. JavaScript 비활성 직접 경로에는 조작 버튼 없이 부모 지도·정적 아홉 장면·전체 본문이 남습니다.
- 1,440×1,000 production 화면에서 문서 폭은 1,440px이고 두 listener lane과 축약 조작 라벨에 중간 글자 줄바꿈·가로 넘침이 없습니다. Console 오류와 경고는 0건입니다.
- 전체 TypeScript와 production build를 통과했습니다. Build는 8,108개 module, 정적 공개 경로 2,120개와 no-script 본문 345편을 생성했고 최대 RSS는 약 6.42GB, swap은 0이었습니다. 전수 장부는 검토 689편·미검토 318편입니다.
- Commit `31981e45`의 GitHub Pages run `40901121815`가 전체 감사·build·배포를 통과했습니다. 공개 390×844 경로에서 문서 폭 390=390, 키보드 0→1, 11초 무자동 재생, reduced-motion animation 0건과 JavaScript 비활성 정적 아홉 장면을 다시 확인했습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Helios 설정·운영 검증 로컬 완료 (2026-10-29)

- `blockchain/helios-config`를 설명용 실행 `run-17` 하나가 base·TOML·CLI 설정 병합, builder 조립, checkpoint 선택, consensus sync와 Service readiness를 거쳐 rollback 가능한 배포 후보가 되는 흐름으로 다시 썼습니다.
- Helios 0.12.0 commit `2af9b41887e069144ee56cd710f3ddca195473f8`을 고정했습니다. `Config::from_file`, Network profile, `EthereumClientBuilder`, `HeliosClient`, `ConsensusClient`, FileDB와 fallback 구현을 실제 source excerpt로 대조했습니다.
- Base 8,545·TOML 9,545·CLI 10,545에서는 뒤의 provider가 같은 key를 덮어써 10,545가 남습니다. 구현은 최종값의 provenance를 보존하지 않으므로 launch receipt는 `[A]` 운영 제안으로 분리했습니다.
- JSON-RPC task와 consensus sync는 겹쳐 시작될 수 있습니다. Socket listening, 내부 `Synced`, initial block 확보와 Service traffic admission은 서로 다른 상태이며, 배포 플랫폼이 readiness와 rollback을 소유하도록 정리했습니다.
- FileDB는 정확히 32 bytes만 checkpoint로 읽고, malformed·read 실패 시 network default로 돌아갑니다. Save는 truncate+write이며 atomic rename·fsync가 보이지 않습니다. External fallback의 최신 epoch·최다 root 선택도 protocol trust가 아니라 availability signal로 제한했습니다.
- 1,440×1,000 production 화면에서 document 폭은 1,440px이고 8.2초 동안 장면 0이 유지됐습니다. ArrowRight로 0→1이 이동했고 console 오류·경고는 0건입니다. 390×844에서는 document 폭 390px, 조작 버튼 49.5×49.5px이며 코드 패널을 열어도 문서 전체 폭은 늘어나지 않습니다.
- Reduced-motion에서는 재생 버튼이 비활성화되고 실행 중 animation은 0건입니다. JavaScript 비활성 모바일·데스크톱 화면에는 조작 버튼 없이 정적 일곱 장면, 직속 부모 지도, 결정·확인 질문·반환 절과 전체 본문이 남습니다.
- 관련 strict 감사와 `git diff --check`, 전체 TypeScript와 production build를 통과했습니다. Build는 8,108개 module, 정적 공개 경로 2,118개와 no-script 본문 340편을 생성했고 최대 RSS는 약 6.46GB, swap은 0이었습니다. 공개 배포와 공개 경로 재검증은 남아 있습니다.

### Helios JSON·SSZ 경계 검증 로컬 완료 (2026-10-29)

- `blockchain/helios-types`를 HTTP JSON 한 건이 검증 후보가 되는 경로로 다시 썼습니다. JSON decode부터 `GenericUpdate` 후보 반환까지 일곱 장면으로 연결했습니다. 중간에는 Base·Electra 선택, 고정 branch, Merkle proof와 BLS signature 검증이 있습니다.
- 기존 글은 HTTP 응답이 fork별 SSZ binary로 도착하는 것처럼 설명했습니다. Helios 0.11.1은 response bytes를 `serde_json::from_slice`로 읽습니다. JSON은 전송 표현이고 SSZ tree root와 branch는 consensus commitment입니다. 두 책임을 본문과 그림에서 분리했습니다.
- Helios 0.11.1 commit `204c998a927348e1c000a664f08d5b37b1b0d924`을 고정했습니다. `HttpRpc`, fork별 update 타입, proof fold와 `verify_generic_update`를 대조했습니다. Consensus-specs v1.6.1 mainnet의 slot·epoch·period도 다시 계산했습니다. Slot 11,649,024는 epoch 364,032이며, 해당 epoch은 period 1,422에 속합니다.
- 1,440×1,000에서는 document 폭 1,440px, figure 711×851px이고 장면 0이 8초 동안 유지됐습니다. 390×844에서는 document 폭 390px, live group 334×292px이며 세 조작 버튼은 50×50px입니다. 두 화면 모두 가로 넘침과 console 오류·경고가 없습니다.
- Reduced-motion에서는 재생 버튼이 비활성화되고 실행 중 animation은 0건입니다. 수동 이동은 유지됩니다. JavaScript 비활성 화면에는 정적 7장면과 확인 항목 5개가 남습니다. 직속 부모 지도, return-map과 전체 본문도 그대로 보입니다.
- 관련 strict 감사, 선택 파일 ESLint, TypeScript와 production build를 통과했습니다. 빌드는 8,100개 module과 2,118개 정적 공개 경로를 만들었습니다. No-script 본문은 339편이며 최대 RSS는 약 6.60GB, swap은 0이었습니다. 공개 배포와 공개 경로 재검증은 남아 있습니다.

### Helios Execution RPC 검증 로컬 완료 (2026-10-29)

- `blockchain/helios-execution`을 검증된 block `H`에서 contract `A`의 slot `5`를 읽는 `eth_call T` 한 건으로 다시 썼습니다. Block pinning, access-list hint, ProofDB miss, 같은 `H`의 proof 보충, 같은 입력 재실행과 output 반환을 일곱 장면으로 연결했습니다.
- Access list는 상태를 믿게 하는 근거가 아니라 proof 요청을 줄이는 힌트입니다. State 신뢰는 block `H`에 고정한 account·storage proof가 만듭니다. `StateMissing`은 보충 가능한 상태 부족으로, invalid proof와 contract revert·halt는 서로 다른 종료 경계로 분리했습니다.
- Helios 0.11.1 commit `204c998a927348e1c000a664f08d5b37b1b0d924`의 `EthereumEvm`, `ProofDB`, `Node`, `RpcExecutionProvider`와 receipt proof를 고정했습니다. 다섯 Rust 코드 패널은 표시한 원문 줄 범위와 byte 단위로 정확히 일치합니다.
- 기존 글의 고정 10% gas margin 설명을 제거했습니다. 이 release의 estimate path는 같은 local transaction 경로의 `result.gas_used()`를 반환합니다. Estimate 성공은 미래 head의 상태, transaction 포함이나 finality를 보장하지 않습니다.
- State 조회는 state root, log는 receipts root와 receipt bytes, raw transaction 제출은 broadcast 응답이라는 서로 다른 근거를 사용합니다. Call 결과를 inclusion으로, receipt inclusion을 finality로, provider hash를 peer propagation으로 확대하지 않습니다.
- 1,440×1,000에서 document 폭 1,440px, figure 711×763px이고 장면 0이 9초 동안 유지됐습니다. 390×844에서는 document 폭 390px, figure 354×671px, live group 334×363px이며 ArrowRight로 0→1이 이동했습니다. 가로 넘침과 console 오류·경고는 0건입니다.
- Reduced-motion에서는 실행 중 animation이 0건이고 재생 버튼만 비활성화되며 수동 이동은 유지됩니다. JavaScript 비활성 직접 경로에는 조작 버튼 없이 정적 일곱 장면, 직속 부모 지도, 반환 절과 전체 본문이 남습니다.
- 전체 TypeScript와 production build, 학습 계약·지식 그래프·수식·계산·의사코드·글 구조·topology·읽기 순서·문장 호흡·한국어·용어·architecture-flow·coverage·runtime 검사를 통과했습니다. Build는 8,096개 module, 2,118개 정적 공개 경로와 no-script 본문 338편을 만들었고 최대 RSS는 약 6.63GB, swap은 0이었습니다. 공개 배포와 공개 경로 재검증은 남아 있습니다.

### Helios state proof 공개 검증 완료 (2026-10-29)

- `blockchain/helios-state`를 검증된 execution block `H`에서 주소 `A`의 slot `5`가 값 `7`이 되는 한 요청으로 다시 썼습니다. Block hash 고정, state root `R`의 account proof, account가 확인한 storage root `S`의 slot proof, code hash 확인, 검증 후 cache와 typed Account 반환을 일곱 장면으로 연결했습니다.
- 현재 Helios source는 account leaf를 직접 decode해 RPC field와 비교하지 않습니다. RPC의 nonce·balance·storage hash·code hash로 expected `TrieAccount`를 만들고 RLP-encode한 뒤 Alloy trie verifier에 전달합니다. Empty value의 exclusion proof와 잘린 proof, proof 성공과 current head·finality를 서로 다른 경계로 분리했습니다.
- Helios commit `43a8c9f3cdda41a6f383c4db41d9a83f102638b1`의 `execution/proof.rs`, `providers/rpc.rs::get_account`, `cache/state.rs`를 고정했습니다. Account `(address, block_hash)`, storage `(storage_hash, slot)`, code `code_hash`의 서로 다른 유효 범위와 검증 뒤 insert 순서를 실제 코드 패널로 대조했습니다.
- 1,440×1,000 production 화면에서 document 폭 1,440px, figure 711×753px이고 8.2초 동안 장면 0이 유지됐습니다. 390×844에서는 document 폭 390px, figure 354×604px, live 장면 334×291px이며 ArrowRight로 0→1이 이동했습니다. 두 화면 모두 가로 넘침과 console 오류가 없습니다.
- Reduced-motion에서는 재생 버튼이 비활성화되고 실행 중 animation이 0이며 수동 이동은 유지됩니다. JavaScript 비활성 390×844 직접 경로에는 조작 버튼 없이 정적 일곱 장면, 직속 부모 지도, 반환 절과 전체 본문이 남습니다.
- 전체 ESLint·TypeScript와 학습 계약·지식 그래프·수식·계산·글 구조·topology·읽기 순서·한국어·용어·runtime 검사를 통과했습니다. Production build는 8,091개 module, 2,118개 정적 공개 경로와 no-script 본문 337편을 생성했고 최대 RSS는 약 6.75GB, swap은 0이었습니다. Commit `25ea8cd98db9c75bfdbd02389461cd0551de4c8c`의 GitHub Pages run `40765476208`이 전역 감사, production build, 공개 1,006편 실브라우저 검사와 배포를 통과했습니다. 공개 경로도 데스크톱·모바일·키보드·reduced-motion·JavaScript 비활성 상태에서 다시 확인했으며 현재 상태는 `rewritten-production-verified`입니다.

### Helios Store update 공개 검증 완료 (2026-10-29)

- `blockchain/helios-update`를 검증된 `u-8193` 하나가 메모리 Store `T0`을 `T1`으로 바꾸는 개념 글로 다시 썼습니다. 후보 보존, optimistic 전진, full apply, committee 교대, checkpoint 반환을 일곱 장면으로 연결했습니다.
- Optimistic threshold `342>max(380,400)/2=200`과 full apply `3×342=1026≥2×512=1024`를 서로 다른 판정으로 분리했습니다. Period `0→1`에서는 `K1`을 current, `K2`를 next로 옮기며, slot `8192 mod 32=0`에서는 checkpoint root를 반환합니다.
- Helios source commit `43a8c9f3cdda41a6f383c4db41d9a83f102638b1`을 고정했습니다. `apply_update`와 `force_update`·`is_better_update`·`safety_threshold` 발췌가 원문과 정확히 일치하는지 확인하고, memory Store 변경을 disk durability나 restart 복구로 확대하지 않았습니다.
- 390×844에서는 장면별 figure가 354×622~733px이고 조작부는 약 49.5px입니다. 1024×900에서는 본문 폭에 맞춰 축약 장면을 사용해 figure 높이를 1,039px에서 678px로 줄였습니다. 1440×1000에서는 전체 field 지도를 유지하며 세 화면 모두 가로 넘침과 내부 잘림이 없습니다.
- 9.2초 동안 자동 재생되지 않았습니다. 명시적 재생 뒤 약 8.8초에 한 장면만 전진하고 일시정지 상태를 유지합니다. Reduced-motion은 재생과 Space를 막되 좌우 키 이동을 유지하며, 안정화 뒤 실행 중 animation은 0건입니다.
- JavaScript 비활성 390×844·1440×1000 직접 경로는 HTTP 200, visible live 요소·버튼 0개, 정적 7장면, 직속 부모 지도·반환 절과 전체 본문을 제공합니다. Production build는 8,088개 module, 2,118개 정적 공개 경로와 no-script 본문 336편을 생성했고 최대 RSS는 약 6.76GB, swap은 0이었습니다.
- 전체 ESLint와 학습 계약·지식 그래프·수식·계산·글 구조·topology·읽기 순서·문장 호흡·한국어·용어·architecture-flow·coverage·runtime 감사를 통과했습니다. Commit `c9a12b1e`의 GitHub Pages run `40757101377`이 production build, 공개 1,006편 실제 브라우저 검사와 배포를 통과했습니다. 공개 Helios root·bootstrap·consensus·update 경로는 390×844에서 폭 일치와 console 오류 0건을 확인했고, update는 1440×1000·reduced-motion·JavaScript 비활성 정적 7장면까지 다시 확인했습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Helios Consensus update 검증 로컬 완료 (2026-10-29)

- `blockchain/helios-consensus`를 Store `T0`와 update `u-8193` 하나를 끝까지 추적하는 개념 글로 다시 썼습니다. 입력 고정, slot·period 확인, 두 Merkle branch, K1 집계 서명, 342-position supermajority와 memory Store `T1` 적용을 여섯 장면으로 연결했습니다.
- 서명 통과, 2/3 참여, optimistic 전진과 finalized 전진을 각각 다른 판정으로 분리했습니다. Sync committee는 512명의 고유 validator가 아니라 512개 position이며 같은 validator가 중복될 수 있다는 경계도 Ethereum consensus-specs v1.6.1에 대조했습니다.
- Helios source commit `43a8c9f3cdda41a6f383c4db41d9a83f102638b1`을 고정했습니다. `consensus_core.rs` lines 132–365와 `consensus.rs`의 `sync`·`advance` 발췌가 원문과 정확히 일치하는지 확인했습니다. 이 코드의 memory Store 적용을 disk commit이나 restart 복구로 확대하지 않았습니다.
- 1,440×1,000에서 8.5초 동안 자동 재생되지 않았고, ArrowRight로 0→5 이동한 뒤 ArrowLeft로 돌아왔습니다. Space 재생은 8.2초 간격으로 진행되고 일시정지 뒤 상태가 유지됩니다. 1,024×900과 390×844에서도 문서·시각화에 가로 넘침이나 잘림이 없습니다.
- Reduced-motion에서는 실행 중 animation이 0건이고 수동 이동이 유지됩니다. JavaScript 비활성 직접 경로는 HTTP 200이며 visible live 장면·버튼 0개, 정적 6장면, 9개 본문 절, 직속 부모 지도와 `return-map`을 남깁니다.
- 선택 ESLint, TypeScript, production build와 관련 strict 감사를 통과했습니다. Build는 8,087개 module과 2,118개 정적 공개 경로를 만들었고 최대 RSS는 약 6.70GB, swap은 0이었습니다. GitHub Pages 배포와 공개 경로 재검증은 남아 있습니다.

### 데이터 가용성 개념·실무 분리 공개 검증 완료 (2026-10-29)

- `blockchain/da-theory`는 `concept`, 새 `blockchain/da-validation`은 `practice`로 분리했습니다. 개념 글은 원본 D0~D3을 설명용 (8,4) 코드의 P4~P7까지 늘리고, D1·P4·P6·P7을 표본으로 받아 조각 증거를 확인한 뒤 원본을 복원하는 한 흐름을 추적합니다. 실무 글은 같은 조각을 base와 candidate에 재생해 숨김·지연·잘못된 proof·wrong parity·중복 응답·재시작과 rollback을 판정합니다.
- 조각 진위성, 인코딩 유효성, 네트워크 가용성과 실행 유효성을 분리했습니다. EIP-4844는 전체 sidecar 수신, PeerDAS는 blob 행의 1차원 확장과 data column, Celestia 계열은 행·열을 모두 확장한 2차원 square라는 차이를 같은 비교 화면에 표시했습니다.
- Ethereum consensus-specs v1.6.1 Fulu DAS core와 EIP-4844·EIP-7594, Celestia App v10.5.0 data square layout을 고정했습니다. 4÷8=1/2, 추가 공간 1, blob 4096×32=131072 bytes, 설명용 표본 실패 확률 (1−1/2)^10=1/1024를 가정과 함께 확인했습니다. 대상 환경의 bandwidth·CPU·memory·복구 시간은 `[M] 미측정`입니다.
- 1,440px과 390×844에서 두 글의 문서 가로 넘침은 0입니다. 8.2초 동안 자동 재생되지 않았고 키보드로 0→1 이동했습니다. 모바일 live 본체는 개념 334×467px, 실무 334×392px이며 조작부는 50×50px입니다. Reduced-motion에서는 실행 중 animation이 0건이고 수동 이동은 유지됩니다.
- Production build는 8,074개 module을 처리했습니다. 정적 public route 2,116개와 no-script 본문 330편을 생성했습니다. JavaScript 비활성 390px·1,440px 화면에서 두 글 모두 문서 폭이 viewport와 같고, live 요소는 0개이며 정적 7장면과 전체 본문이 남습니다.
- 선택 ESLint, 학습 계약·지식 그래프·수식·계산·글 구조·topology·읽기 순서·문장 호흡·한국어·용어·architecture-flow·coverage strict 감사와 `git diff --check`를 통과했습니다. Commit `f72ac838139c1d528e3e3f8d1881fd4638bb9dd3`의 GitHub Pages run `40736327225`에서 전역 감사, production build, 공개 글 브라우저 검사와 배포가 모두 통과했습니다. 공개 개념·실무 경로를 390×844에서 다시 열어 HTTP 200, 문서 폭 390=390, 부모 지도와 console 오류 0건을 확인했습니다. 현재 두 글의 상태는 `rewritten-production-verified`입니다.

### Reth 네트워크 개념·실무 분리 로컬 검증 완료 (2026-10-29)

- `blockchain/reth-net`은 `concept`, 새 `blockchain/reth-net-validation`은 `practice`로 분리했습니다. 개념 글은 endpoint 하나가 후보에서 ECIES·Hello·공통 `eth/67`·Status를 거쳐 active session이 되는 과정을 추적합니다. 실무 글은 같은 peer·capability·Status·message fixture를 base와 candidate에 독립 재생해 종료 이유, slot·queue 회수와 rollback을 비교합니다.
- Reth v2.8.1 commit `d763342fa185e4e90ee79dc65f6a5706168b0bcb`과 Ethereum devp2p snapshot `2c19a28b25c29487773ad6b07243e290fa8d65ec`을 고정했습니다. 로컬 `{69,67,66}`과 상대 `{68,67,66}`은 정확한 교집합 `{67,66}`에서 `eth/67`을 고릅니다. Status는 genesis·version·chain·Fork ID를 확인하며 상대 head나 이후 transaction의 유효성을 보장하지 않습니다.
- 1,440×1,000에서 8초 동안 장면 0이 유지되고 명시적 재생 뒤 10초 간격으로 이동했습니다. 키보드 이동, 70×88px 장면 버튼, 문서 가로 넘침 0과 console 오류·경고 0건을 확인했습니다.
- 390×844에서 개념 live 본체는 334×437px, 실무 본체는 334×410px입니다. 개념 그림의 세 카드가 세로로 쌓여 조작부를 가리던 문제를 같은 행의 로컬·검사·상대 구조로 바꿨습니다. 두 그림 모두 canvas 내부 세로·가로 넘침이 없고 모바일 조작부는 50×50px입니다.
- Reduced-motion에서는 실행 중 animation이 0건이고 재생만 비활성화되며 수동 0→1 이동은 유지됩니다. 대상 환경의 latency·CPU·memory·복구 시간은 `[M] 미측정`이며 실무 결정은 아직 `proposed`입니다.
- JavaScript 비활성 trailing-slash 정적 경로는 두 글 모두 문서 가로 넘침 0, visible live 장면·버튼 0개, 정적 장면 7개, 직속 부모 지도와 `return-map`을 제공합니다.
- 선택 ESLint, learning·knowledge graph·article·reading-order 감사를 통과했습니다. Production Vite build는 8,069개 module을 처리해 통과했습니다. 전체 `tsc -b`는 작은 화면 수정에도 저장소 전체 1,004편의 타입 그래프를 다시 훑어 약 5.5GB까지 올라가므로, 이미 통과한 타입 검사와 반응형 CSS 재검증을 분리했습니다.
- 최종 전역 감사와 GitHub Pages 공개 경로 검증은 남아 있습니다.

### Reth Precompile 개념·실무 분리 로컬 검증 완료 (2026-10-29)

- `blockchain/reth-precompiles`는 `concept`, 새 `blockchain/reth-precompiles-validation`은 `practice`로 분리했습니다. 개념 글은 주소 `0x02`에 `abc` 3바이트와 precompile frame gas 100을 보낸 한 CALL을 따라 Prague registry, SHA-256 비용 72, 32바이트 output과 frame gas 28까지 추적합니다. 실무 글은 같은 corpus를 base와 candidate에 독립 재생해 registry·gas·vector·backend·fault·rollback receipt를 비교합니다.
- Reth v2.8.1 commit `d763342fa185e4e90ee79dc65f6a5706168b0bcb`과 revm-precompile·revm-handler 43.0.3을 고정했습니다. 미등록 주소의 `Ok(None)`, gas 71의 `PrecompileOOG`, malformed ecRecover의 성공·빈 output과 provider error를 서로 다른 경계로 구분했습니다. 대상 환경의 처리량과 복구 시간은 `[M] 미측정`입니다.
- 1,440×1,000에서 8.2초 동안 장면 0이 유지되고 키보드로 0→6까지 이동했습니다. 개념 조작부는 65px, 실무 조작부는 87.5px이며 문서 가로 넘침과 production console 오류·경고는 0건입니다.
- 390×844에서는 두 figure가 354×754px 안에 들어옵니다. 개념 live 본체는 334×557px, 실무 live 본체는 334×484px입니다. 세로로 쌓여 잘리던 실행 단계와 Base·candidate 비교를 모바일 상태 레일과 병렬 비교로 바꿨고, 49.5px 조작부까지 canvas 안에 남습니다.
- Reduced-motion에서는 실행 중 animation이 0건이고 재생만 비활성화되며 수동 0→1 이동은 유지됩니다. JavaScript 비활성 trailing-slash 정적 경로는 두 글 모두 HTTP 200, visible live 장면·버튼 0개, 정적 장면 7개, 직속 부모 지도와 전체 본문을 제공합니다.
- 학습·article·knowledge graph·읽기 순서·architecture-flow·coverage strict 감사, 선택 ESLint와 TypeScript·production build를 통과했습니다. TypeScript 최대 RSS는 약 5.90GB, Vite build는 약 4.27GB, 정적 생성은 약 1.43GB였고 swap은 0이었습니다. 공개 GitHub Pages 경로 검증은 남아 있습니다.

### Reth Block Execution 개념·실무 분리 공개 검증 완료 (2026-10-29)

- `blockchain/reth-block-execution`은 `concept`, 새 `blockchain/reth-block-execution-validation`은 `practice`로 분리했습니다. 개념 글은 Alice→Bob→Carol의 두 송금을 부모 상태, fork-aware EVM 환경, pre·transaction·post 실행, `BlockExecutionResult`·`BundleState` 반환과 별도 사후 검증까지 추적합니다. 실무 글은 같은 입력을 base와 candidate에 재생해 REVERT, invalid transaction, fork 경계, commitment 불일치, crash·reorg와 rollback을 판정합니다.
- Reth v2.8.1 commit `d763342fa185e4e90ee79dc65f6a5706168b0bcb`, Alloy EVM 0.39.0과 revm-database 43.0.1을 고정했습니다. `Executor::execute`가 output validation을 하지 않는 경계, cache miss에서 backing database를 읽는 `BundleState`, gas·receipt·request·BAL·state root 검증을 분리했습니다.
- 설명용 두 거래는 각각 21,000 gas, base fee 1 gwei, tip 0입니다. 최종 잔액은 Alice 6.999979, Bob 0.999979, Carol 2 ETH이고 cumulative gas는 42,000, base-fee burn은 0.000042 ETH입니다. 대상 네트워크의 측정값이 아닙니다.
- 390×844와 1,440×1,000에서 두 경로의 문서·전체 장면 가로 넘침은 0입니다. 8.2초 동안 자동 재생되지 않았고 ArrowRight로 0→1이 이동했습니다. 모바일 조작부는 49.5px이며, 긴 장면에서 각주 뒤로 가려지던 결함을 발견해 canvas 하단에 고정했습니다.
- Reduced-motion에서는 실행 중 animation이 0건이고 재생만 비활성화되며 수동 키보드 이동은 유지됩니다. JavaScript 비활성 trailing-slash 정적 경로에는 직속 부모 지도, 개념 8장면·실무 7장면과 전체 본문이 남습니다.
- 선택 파일 ESLint와 학습·계산·수식·문장 호흡·한국어·용어·topology·읽기 순서 감사를 통과했습니다. TypeScript 최대 RSS는 약 6.51GB, Vite build는 약 4.29GB였고 swap은 0이었습니다. Build는 8,072개 module, 정적 public route 2,110개와 no-script 본문 324편을 생성했습니다.
- GitHub Pages run `40708092733`이 commit `faf45551a720e6b48537e86269cb087ed3d61e02`의 strict 감사, production build, 공개 1,002편 브라우저 검사와 배포를 통과했습니다. 공개 개념·실무 경로에서 1,440×1,000과 390×844의 가로 넘침이 0이고, 8.2초 동안 장면 0이 유지되며 ArrowRight로 0→1이 이동했습니다. 모바일 조작부는 49.5px입니다. Reduced-motion에서는 실행 중 animation이 0건이고 수동 이동은 유지되며, 콘솔 오류와 경고는 0건입니다. 현재 두 글의 상태는 `rewritten-production-verified`입니다.

### Reth Payload Builder 개념·실무 분리 공개 검증 완료 (2026-10-28)

- `blockchain/reth-payload-builder`는 `concept`로 정리했습니다. 새 `blockchain/reth-payload-builder-validation`은 `practice`입니다.
- 개념 글은 `forkchoiceUpdated` 요청 하나를 끝까지 추적합니다. 먼저 attributes를 검증하고 8-byte `payloadId`를 만듭니다. 반복 build, 거래 선택과 EVM 실행을 거쳐 `getPayload` 결과에 도달합니다. 실무 글은 같은 입력을 base와 candidate에 넣습니다. 한 경계씩 장애를 추가해 결과, 복구와 rollback을 비교합니다.
- Reth v2.8.1과 source commit `d763342fa185e4e90ee79dc65f6a5706168b0bcb`을 고정했습니다. 기존 글이 전제하던 txpool generation snapshot은 이 구현의 계약이 아닙니다. Parent와 attributes는 job에 고정되지만 각 build attempt는 현재 txpool iterator를 다시 얻습니다. `payloadId`에도 txpool 내용이나 candidate value가 들어가지 않습니다.
- 설명용 거래 세 건의 effective tip과 실제 gas를 고정했습니다. 값은 차례로 `3 gwei×21,000`, `2 gwei×40,000`, `4 gwei×30,000`입니다. Candidate local value는 `63,000+80,000+120,000=263,000 gwei`입니다. 대상 네트워크의 수익이나 처리량을 측정한 값은 아닙니다.
- 두 글은 개념 위치와 실무 anchor를 같은 locator에서 보여 줍니다. 개념 글의 일곱 장면은 요청에서 resolve까지 상태 변화를 추적합니다. 실무 글의 여섯 장면은 입력 고정, 소유권, 기준선, 장애 비교, 복구와 ADR 판정을 보여 줍니다. 두 시각화 모두 자동으로 시작하지 않습니다.
- 390×844와 1,440×1,000에서 두 경로의 가로 넘침은 0입니다. 8초 동안 자동 재생되지 않았고 ArrowRight로 장면 0→1이 이동했습니다. 모바일 조작부는 약 49.5px이며, reduced-motion에서는 실행 중인 animation이 0건이고 수동 이동은 유지됩니다. JavaScript를 끈 화면에도 개념 7장면과 실무 6장면, 부모 지도와 전체 본문이 같은 순서로 남습니다.
- 학습 계약·지식 그래프·글 구조·읽기 순서와 topology 감사가 통과했습니다. 문장 호흡·한국어·용어·runtime·architecture-flow·coverage strict 감사도 통과했습니다. TypeScript 검사의 최대 상주 메모리는 약 6.40GB입니다. Production build는 약 6.62GB였고 swap은 0이었습니다. Build는 8,066개 module, 정적 public route 2,108개와 no-script 본문 322편을 생성했습니다.
- GitHub Pages run `40696961751`이 commit `611f10545bccad3dd39eb3830e634c97e0937e83`의 전역 strict 감사, production build, 공개 1,001편 실제 브라우저 검사와 배포를 통과했습니다. 공개 390×844·1,440×1,000 경로에서 두 글 모두 가로 넘침과 console 오류가 0이고, 8초 무자동재생, ArrowRight 장면 0→1과 49.5px 모바일 조작부를 다시 확인했습니다. Reduced-motion은 실행 중 animation 0건이고 수동 이동을 유지합니다. JavaScript 비활성 공개 화면에도 개념 7장면·실무 6장면, 학습 지도와 전체 본문이 남습니다. 현재 두 글의 상태는 `rewritten-production-verified`입니다.

### Reth Blob Reorg 재주입·정리 공개 검증 완료 (2026-10-28)

- `blockchain/reth-blob-reorg-release`를 old canonical block 100에서 빠진 Blob transaction T₀가 local sidecar S₀와 hash H₀로 다시 결합하고, 새 canonical state에서 재검사된 뒤 block 101의 finality로 정리되는 한 흐름으로 다시 구성했습니다. T₀·S₀·H₀와 block 100·100′·101은 모두 설명용 fixture입니다.
- 기존 글이 실제 구현에 없는 `sidecar receipt`, `generation`, local miss 뒤 network fetch를 재주입 조건처럼 설명하던 부분을 제거했습니다. Reth v2.8.1과 source commit `d763342fa185e4e90ee79dc65f6a5706168b0bcb`을 고정하고, old−new transaction hash 차집합, `get_blob`, `try_from_eip4844`, canonical state update, external reinsertion, tracker 교체와 finality cleanup을 exact source excerpt로 대조했습니다.
- 일곱 장면은 요청 없이 자동으로 진행되지 않습니다. 390×844에서는 문서 폭 390px, 모든 장면의 내부 넘침 0, 약 49.5px 조작부와 키보드 0→1 이동을 확인했습니다. 1440×1000에서는 문서 가로 넘침 0, 664×627px 시각화와 실제 source sidebar를 확인했습니다. Reduced-motion은 실행 중 animation 0건이며 재생만 비활성화하고 수동 이동은 유지합니다. JavaScript 비활성 화면에도 부모 지도, 현재 질문, 일곱 정적 장면과 본문이 같은 순서로 남습니다.
- 학습 계약·지식 그래프·글 구조·읽기 순서·topology·문장 호흡·한국어·용어·runtime·architecture-flow·coverage strict 감사를 통과했습니다. TypeScript 전체 검사의 최대 상주 메모리는 약 6.52GB, production build와 정적 생성은 약 1.45GB였고 swap은 0이었습니다. Build는 8,057개 module, 정적 public route 2,106개, no-script 본문 320편을 생성했습니다.
- GitHub Pages run `40690657290`이 commit `6c994885f29bec05441121ea26b32e890e2f451a`의 strict 감사, production build, 공개 글 브라우저 검사와 배포를 통과했습니다. 공개 390×844 경로에서 가로 넘침 0, 8초 무자동재생, 49.5px 조작부와 키보드 0→1 이동을 확인했습니다. 공개 1,440×1,000 경로도 가로 넘침과 console 오류·경고가 0입니다. Reduced-motion은 실행 중 animation 0건이고 수동 이동이 유지되며, JavaScript 비활성 화면에는 부모 지도, 질문, 일곱 정적 장면과 전체 본문이 남습니다. 현재 상태는 `rewritten-production-verified`입니다.

### Reth EIP-1559 개념·실무 분리 공개 검증 완료 (2026-10-27)

- `blockchain/reth-eip1559`은 `concept`, 새 `blockchain/reth-eip1559-validation`은 `practice`로 분리했습니다. 개념 글은 parent gas limit 30M·used 18M·base fee 20 gwei와 Alice의 max fee 40·priority cap 3·actual gas 25,000을 고정해 target 15M, 다음 base fee 20.5 gwei, burn 512,500 gwei, beneficiary 75,000 gwei와 총 587,500 gwei를 한 흐름으로 추적합니다.
- 기존 설명용 합성 코드와 과거 crate 경계를 제거했습니다. Reth v2.8.1 `d763342fa185`와 그 release가 고정한 Alloy EIPs·Consensus v2.5.0을 기준으로 ChainSpec의 parameter 선택, Alloy의 정수 계산, payload·consensus·TxPool의 소비 경계와 canonical header의 상태 소유권을 구분했습니다.
- 실무 글은 같은 parent와 transaction corpus를 target·fork·custom parameter·정수 rounding·transaction cap·receipt accounting 경계에서 재생합니다. Payload 작성, header 검증과 TxPool 유지 경로의 exact wei 결과가 모두 같고 binary·ChainSpec rollback 뒤 fixture가 다시 통과해야 채택할 수 있습니다. 대상 환경의 성능·복구 결과는 없으므로 상태는 `proposed`, 수치는 `[M] 미측정`입니다.
- 사이드바의 원본 목록과 커리큘럼 목록이 달라 EIP-1559이 TxPool 앞에 보이던 문제를 고쳤습니다. 이제 모든 내비게이션 표면이 `TxPool 개념→검증→EIP-1559 개념→검증→EIP-4844` 순서를 사용합니다. 자동 크기 바닥괄호가 KaTeX의 잘못된 SVG 경로를 만들던 문제도 고정 크기 괄호로 바꿔 콘솔 오류 4건을 없앴습니다.
- Production build는 8,038개 module과 정적 public route 2,106개, no-script 본문 315편을 생성했습니다. 최종 빌드의 최고 RSS는 약 6.72GB이고 swap은 사용하지 않았습니다. 정적 생성 과정에는 기존 Recharts의 width·height 경고 한 건이 남지만 이번 두 경로의 브라우저 콘솔에는 오류와 경고가 없습니다.
- 1,440×1,000과 390×844에서 두 경로 모두 가로 넘침 0, 여섯 장면의 의도 전 정지와 키보드 순서, 50×50px 모바일 조작부를 확인했습니다. 모바일 시각화는 754px 안에 들어옵니다. Reduced-motion에서는 재생이 비활성화되고 수동 이동은 유지되며 실행 중인 animation은 0건입니다. JavaScript 비활성 상태에서는 두 경로 모두 HTTP 200, live 장면·조작부 0개, 정적 장면 6개와 부모 지도 반환을 제공합니다. GitHub Pages run `40440119067`은 commit `a6d770f8`의 strict 감사, production build, 공개 1,000편 실제 브라우저 검사와 배포를 통과했습니다. 두 공개 경로에서 HTTP 200, 데스크톱·모바일 가로 넘침 0, 의도 전 장면 0 유지와 키보드 0→5 이동을 다시 확인했습니다.

### Reth TxPool 개념·실무 분리 공개 검증 완료 (2026-10-27)

- `blockchain/reth-txpool`은 `concept`, 새 `blockchain/reth-txpool-validation`은 `practice`로 분리했습니다. 개념 글은 canonical nonce 7인 Alice의 T7·T8과 Bob의 T4를 따라 validation, 네 subpool, sender-head ordering, canonical commit과 reorg 재주입을 설명합니다. 실무 글은 같은 거래 corpus와 head 일정을 공격 입력·fee 변화·restart·resource pressure에서 재생하고 rollback과 ADR까지 연결합니다.
- 기존 글의 합성 코드와 Pending·Queued·BaseFee 세 서브풀 설명을 제거했습니다. Reth v2.8.1의 `validate/eth.rs`, `pool/state.rs`, `pool/best.rs`, `pool/mod.rs`, `pool/txpool.rs`, `maintain.rs`를 고정해 stateless→provider→stateful 검증, Valid·Invalid·Error, Pending·BaseFee·Queued·Blob, sender별 다음 nonce unlock과 old-only transaction 재검증을 실제 구현 경계에서 확인합니다.
- Valid는 transaction이 pool에 보관 가능하다는 판정이며 곧바로 Pending이나 block 포함을 뜻하지 않습니다. Ordering policy는 priority만 계산하고 `BestTransactions`가 sender dependency를 지킵니다. Reorg 때는 예전 block 거래를 그대로 되살리지 않고 새 canonical state를 먼저 적용한 뒤 external validation 경로로 다시 넣습니다.
- Replacement 식의 10%와 40→44 gwei, 3→3.3 gwei는 설명용 local policy입니다. Ethereum consensus 상수나 실제 배포 설정으로 일반화하지 않습니다. 실무 글은 Reth release·ChainSpec·PoolConfig·head schedule·raw corpus·runtime을 고정하고 transaction hash별 outcome·subpool reason·replacement·builder yield·canonical event receipt를 남기도록 했습니다.
- 대상 환경에서 fault recovery와 성능을 실행하지 않았으므로 실무 결정은 `proposed`, latency·throughput·memory 결과는 `[M] 미측정`입니다. Invalid 삽입, sender nonce 순서 훼손, memory bound 초과 또는 안전한 rollback 부재가 한 번이라도 나타나면 기각하도록 했습니다.
- 선택 파일 ESLint와 learning·article·Viz·pseudocode·calculation·formula·graph·reading·order·runtime·topology·문장 호흡·한국어·용어 검사가 통과했습니다. Production build는 8,043개 module과 공개 정적 경로 2,104개를 생성했고, 최고 RSS는 약 6.28GB이며 swap은 사용하지 않았습니다. 1,440×1,000과 390×844에서 두 route 모두 document overflow·console error·layout shift가 없었고 모바일 조작부는 50×50px을 확보했습니다. 8.2초 동안 자동 재생하지 않았으며, focus한 Viz에서 `←`·`→` 장면 이동과 reduced-motion의 재생 비활성·animation 0건을 확인했습니다. JavaScript를 끈 trailing-slash 정적 경로는 HTTP 200으로 열렸고, 실시간 장면과 조작부는 숨긴 채 장면 6개·본문 절·`return-map`을 390px 문서 폭 안에서 읽을 수 있었습니다. GitHub Pages run `40433467328`은 commit `aa841d13`의 strict 감사, production build, 999편 실제 브라우저 검사와 배포를 통과했습니다. 공개 개념·실무 경로에서 데스크톱·모바일·키보드·reduced-motion·JavaScript 비활성 상태와 console 오류 0건을 다시 확인했습니다.

### Reth Pipeline 개념·실무 분리 공개 검증 완료 (2026-10-27)

- `blockchain/reth-pipeline`은 `concept`, 새 `blockchain/reth-pipeline-validation`은 `practice`로 분리했습니다. 개념 글은 checkpoint 99에서 target 250까지 threshold 64로 진행하는 한 stage를 따라 dependency 순서, 100..163·164..227·228..250 batch, provider commit과 250→140 역순 unwind를 설명합니다. 실무 글은 같은 fixture를 execute 전·commit 전후·invalid input·reorg·prune 경계에서 중단하고 output·checkpoint·state root를 대조하는 release gate를 설계합니다.
- 기존 글이 stage output commit과 checkpoint marker 저장 사이에 독립적인 공개 틈이 있다고 설명한 오류를 고쳤습니다. Reth v2.8.1 runner는 stage output을 RW provider에 쓴 뒤 새 checkpoint를 같은 provider transaction에 저장하고 commit합니다. `post_execute_commit`은 그 뒤 호출되는 hook이며 durable checkpoint owner가 아닙니다.
- 기본 stage 순서는 선택적 ERA1 뒤 Headers·Bodies, Sender Recovery·Execution, Merkle unwind·Account/Storage Hashing·Merkle execute, lookup·history·prune·finish로 고정했습니다. 첫 stage는 전체 target을 받고 다음 stage는 바로 앞 stage checkpoint를 target으로 받습니다. Checkpoint는 stage progress이며 consensus finality나 downloaded head가 아닙니다.
- 실제 v2.8.1 `stage.rs` L74–84·L241–308과 `pipeline/mod.rs` L365–463·L486–554를 본문 주장 옆 코드 패널에서 열 수 있게 했습니다. 범위 계산, Stage trait, output·checkpoint commit, prune 확인과 역순 unwind를 링크만이 아니라 고정 source excerpt로 대조합니다.
- 실무 글은 release·source SHA·feature, stage set·threshold·prune, chain fixture, 저장 snapshot, filesystem과 runtime을 한 manifest에 고정합니다. Golden receipt는 Reth 내장 단일 형식이라고 주장하지 않고 실험에서 만들 증거 묶음으로 표시했습니다. 대상 장비의 측정값은 없으므로 상태는 `proposed`, 성능과 복구 결과는 `[M] 미측정`입니다.
- 시각화·학습 계약·글 구조·pseudocode·TypeScript·production build와 `git diff --check`가 통과했습니다. Build는 8,053개 module, 정적 공개 경로 2,102개, no-script 본문 311편을 생성했고 최대 RSS는 약 6.35GB, swap은 0이었습니다.
- 1,440×1,000에서 개념·실무 글의 코드 패널이 실제 file path, line 범위, 주석과 source를 표시했고 문서·패널 가로 넘침과 console 오류는 0건입니다. 390×844에서는 문서와 live 시각화가 390=390·334=334이고 코드 패널도 389=389입니다. reduced-motion에서는 재생이 비활성화되고 장면 키보드 이동은 유지됩니다. 네이티브 JavaScript 비활성 컨텍스트에서는 두 경로 모두 HTTP 200, live 장면·조작부 0개, 정적 단계 6개, 문서 폭 390=390입니다. GitHub Pages run `40433467328`과 공개 두 경로의 HTTP 200을 확인했습니다.

### Reth Provider 개념·실무 분리 공개 검증 완료 (2026-10-27)

- `blockchain/reth-provider`는 `concept`, 새 `blockchain/reth-provider-validation`은 `practice`로 분리했습니다. 개념 글은 영속 tip 995와 memory 996~1,000이 공존할 때 H1000의 account A와 slot K를 한 시점으로 읽는 과정을 추적합니다. 실무 글은 flush overlap·partial persistence·reorg·prune·missing evidence·restart를 같은 hash query에 재생해 변경을 채택할지 판단합니다.
- 기존 글의 `block/root/storage generation/overlay revision` 합성 view handle과 v2.2.0 BundleState 중심 설명을 제거했습니다. Reth v2.8.1의 실제 `StateProviderFactory`, `BlockchainProvider`, `OverlayStateProvider`, `ConsistentProvider`를 기준으로 latest·historical·pending 선택, retained memory→history→pending source, memory head→DB snapshot 획득 순서와 key별 overlay precedence를 설명합니다.
- Account가 overlay에서 삭제된 경우와 overlay에 기록이 없는 경우, storage slot의 zero 의미를 구분했습니다. History fallback은 `NotYetWritten`·`InChangeset`·`InPlainState`로 나누고 정상 absence, `StateAtBlockPruned`, 있어야 할 changeset 누락을 같은 `None`으로 합치지 않습니다.
- 실무 글은 Reth v2.8.1/SHA, Storage V1/V2, prune·persistence 설정, block hash fixture, filesystem과 workload를 한 run manifest에 고정합니다. 정확성·restart·rollback을 통과한 run에서만 query latency·CPU·I/O·RTO를 비교하며 대상 환경의 측정값이 없으므로 상태는 `proposed`, 결과는 `[M] 미측정`입니다.
- 학습 계약 997편, 지식 그래프 4,475개 concept·6,892개 relation, 수식·계산·pseudocode·article topology·읽기 순서·문장 호흡·한국어·용어·architecture-flow·coverage·runtime·시각화 검사가 통과했습니다. Production build는 8,060개 module과 정적 공개 경로 2,100개, no-script 본문 309편을 만들었고 최대 RSS는 약 5.93GB, swap은 0이었습니다.
- 1,440×1,000에서 두 글 모두 7.2초 동안 자동 진행되지 않았고 키보드로 중간 장면과 복구 장면을 이동했습니다. 390×844에서는 문서 폭 390=390, 시각화 폭 334=334이고 가로 넘침이 없습니다. reduced-motion에서는 재생이 꺼지고 수동 이동은 유지됩니다. JavaScript 비활성 상태에서는 두 경로 모두 HTTP 200, live 장면 0개, 정적 장면 6개이며 console 오류는 0건입니다. GitHub Pages run `40433467328`과 공개 두 경로의 HTTP 200을 확인했습니다.

### Reth Storage V2 개념·실무 분리 공개 검증 완료 (2026-10-27)

- `blockchain/reth-db`는 `concept`, 새 `blockchain/reth-db-validation`은 `practice`로 분리했습니다. 개념 글은 블록 1,000의 실행 결과가 static files·RocksDB·MDBX로 나뉜 뒤 한 가시 지점으로 읽히는 과정을 추적합니다. 실무 글은 V1→V2 migration, phase별 중단, 복구, rollback과 채택 조건을 별도 실험 계약으로 다룹니다.
- 기존 글에서 table·cursor·static file을 각각 설명하던 구조를 실행 결과→저장 위치 분류→세 backend 준비→순차 commit→중단 뒤 재조정→일관된 읽기의 여섯 장면으로 바꿨습니다. 세 저장소를 하나의 원자적 transaction처럼 읽을 여지도 제거했습니다. Reth v2.8.1의 정상 경로는 static files를 finalize하고 RocksDB batch를 반영한 뒤 MDBX transaction을 마지막에 commit하며, MDBX의 checkpoint가 독자에게 보이는 persistent frontier가 됩니다.
- 복구는 모든 불일치를 같은 방향으로 처리하지 않습니다. Static files와 RocksDB가 MDBX보다 앞서면 visible tip에 맞춰 자르지만, RocksDB가 뒤처지면 unwind와 rebuild가 필요합니다. Static files가 필요한 immutable range보다 뒤라면 정상으로 가장하지 않고 중단합니다. 읽기 경로는 in-memory head를 먼저 고정한 뒤 database snapshot을 열어 memory와 disk 범위 사이의 빈 구간을 막습니다.
- 실무 글은 Reth v2.8.1 release와 source SHA, MDBX·static files·RocksDB·chain 자료를 한 manifest에 고정합니다. 보존한 V1을 oracle로 두고 changesets·receipts·indices·StorageSettings 전환·old table cleanup·pipeline rebuild 경계에서 격리된 사본을 중단합니다. 대상 환경의 migration 시간과 성능 수치는 없으므로 결론은 `proposed`, 측정 결과는 `[M] 미측정`으로 남겼습니다.
- 학습 계약, 지식 그래프, 글 구조, topology, 읽기 순서, 한국어, 용어, 수식·계산·pseudocode, runtime, coverage와 architecture-flow 검사가 통과했습니다. Production build는 8,065개 module과 정적 공개 경로 2,098개, no-script 본문 307편을 만들었습니다.
- 1,440×1,000에서 두 글 모두 문서 가로 넘침과 console 오류가 없고 여섯 장면의 commit·recovery·migration 경계를 확인했습니다. 390×844에서는 개념 그림 높이 360~616px, 실무 그림 360~378px이며 문서와 그림에 가로 넘침이 없습니다. 명시적 재생 전에는 장면 01이 유지되고 키보드 이동과 reduced-motion의 비활성 재생이 동작합니다. JavaScript 비활성 화면은 두 글 모두 live 장면 0개, 정적 장면 6개, 문서 폭 390=390입니다. GitHub Pages run `40433467328`과 공개 두 경로의 HTTP 200을 확인했습니다.

### MDBX 개념·실무 분리 공개 검증 완료 (2026-10-27)

- `blockchain/mdbx-internals`는 `concept`, 새 `blockchain/mdbx-validation`은 `practice`로 분리했습니다. 개념 글은 mmap·Copy-on-Write·MVCC·page 회수·DUPSORT만 설명합니다. 실무 글은 고정한 release와 sync 계약을 중단·재실행하고 복구·성능·rollback 근거를 남기는 방법을 다룹니다.
- 개념 글은 reader R1이 txid 100의 `p1 → p8 → p42`를 읽는 동안 writer 101이 `p2 → p18 → p52`를 만든 뒤 새 meta를 공개하는 한 사례를 추적합니다. Meta visibility와 stable-media durability를 분리하고, R1이 끝난 뒤에만 old pages를 재사용할 수 있는 이유를 같은 page graph로 설명합니다.
- 실무 글은 source SHA, build options, sync mode, filesystem, storage cache, map geometry, operation trace와 oracle digest를 한 manifest에 고정합니다. 같은 write의 정상 기준선을 만든 뒤 data page·meta·sync 경계에서 격리된 candidate process를 중단하고, reopen generation과 logical rows를 독립 oracle에 대조합니다. 대상 환경의 측정값이 없으므로 상태는 `proposed`로 남겼습니다.
- 근거는 MDB 논문과 2026년 8월 9일 공개된 libmdbx v0.14.3의 고정 source `f7a3a93`, 같은 release의 `mdbx.h`로 나눴습니다. Process kill 결과를 정전 결과로 확대하지 않고, sync mode·reader lag·map-full·DUPSORT API의 존재도 대상 환경의 복구 성능으로 해석하지 않았습니다.
- 1,440×1,000에서 두 글의 문서와 여섯 장면에 가로 넘침·내부 clipping·console 오류가 없습니다. 명시적 재생 전 장면 01이 유지되고, 키보드 이동과 6.8초 장면 간격, 일시정지 뒤 상태 유지가 동작합니다. 390×844에서는 문서 폭 390=390, 시각화 폭 334=334이며 실무 장면을 722~789px로 줄여 하단 아이콘 조작부까지 한 흐름에서 볼 수 있습니다.
- reduced-motion에서는 재생이 비활성화되고 수동 이동은 유지됩니다. JavaScript 비활성 390×844에서는 두 글의 live 장면을 숨기고 여섯 정적 장면·직속 부모·본문·지도 반환을 같은 순서로 표시합니다. KaTeX의 긴 underbrace SVG가 정적 문서 폭을 늘리던 문제는 no-script 수식 컨테이너와 SVG의 overflow 경계를 고쳐 해결했습니다.
- 학습 계약, 지식 그래프, topology, 읽기 순서, 문장 호흡, 한국어, 용어, architecture-flow, coverage와 runtime 감사를 통과했습니다. Production build는 8,069개 module, 정적 공개 경로 2,096개, no-script 본문 305편을 만들었고 최대 RSS는 약 6.45GB, swap은 0이었습니다. GitHub Pages run `40397969215`에서 995편 실제 브라우저 검사와 배포가 성공했습니다. 공개 두 경로를 1,440×1,000·390×844, 키보드, reduced-motion과 JavaScript 비활성 상태로 다시 확인했고 가로 넘침과 console 오류는 0건이었습니다.

### B+ tree 개념·실무 분리 공개 검증 완료 (2026-10-27)

- `blockchain/bplus-tree`는 4,096바이트 page 예산에서 key 35 조회, range 35~62, 삽입 25의 overflow와 split, parent downlink가 없는 실패까지 한 page graph로 추적하는 개념 글로 다시 썼습니다. 출시 판단과 운영 검증은 새 `blockchain/bplus-index-validation` 실무 글로 분리했습니다.
- 실무 글은 manifest에 비교 조건을 고정하고, candidate와 독립 oracle에 같은 연산을 재생한 뒤 경계 입력·중간 종료·재시작 대조를 거쳐 정확성 통과 run에서만 비용을 재는 순서로 구성했습니다. 실제 측정값이 없으므로 상태는 `proposed`이고 결과는 미측정으로 남겼습니다.
- 일반 B+ tree의 redistribution·merge와 PostgreSQL nbtree의 삭제 정책을 구분했습니다. Bayer·McCreight 원 논문, Comer의 개관, PostgreSQL 18 공식 문서, PostgreSQL 18.6 고정 source `724edf9`와 `amcheck` 문서를 역할별로 대조했습니다.
- 1440×1000 production preview에서 두 글 모두 6.5초 동안 자동 진행되지 않았고 ArrowRight로 장면이 이동했습니다. 390×844에서는 문서 폭 390=390, 시각화 폭 334=334이며 모든 장면의 가로 넘침과 clipping이 0입니다. 모바일 실패 비교와 상태 소유자 표는 같은 정보를 더 짧은 이동 거리로 읽도록 별도 레이아웃을 사용합니다.
- reduced-motion에서는 재생이 비활성화되고 수동 이동은 유지됩니다. JavaScript 비활성 390×844에서는 live 장면을 숨기고 여섯 단계의 정적 설명, 직속 부모 지도, 같은 트랙의 이웃 글과 본문을 그대로 제공합니다. 프로덕션 콘솔 오류는 0건입니다.
- ESLint, 8GB TypeScript, production build와 article·visual·learning·graph·formula·calculation·reading·order·prose·한국어·용어·runtime·topology·coverage·architecture-flow strict 감사를 통과했습니다. 빌드는 8,065개 module, 2,094개 정적 공개 경로와 303편의 no-script 본문을 만들었고 최대 RSS는 약 6.35GB, swap은 0이었습니다. GitHub Pages run `40390238268`에서 995편의 실제 브라우저 검사와 배포가 성공했습니다. 공개 두 경로를 390×844·1,440×1,000과 JavaScript 비활성 상태에서 다시 열어 HTTP 200, 여섯 장면, 가로 넘침 0, 부모 지도 반환과 console 오류 0을 확인했습니다.

## 2026-10-27 · Reth 값과 바이트: Alloy·RLP (로컬 검수 완료, 배포 대기)

- `blockchain/reth-alloy-primitives`를 값 종류를 나열하는 글에서 주소 생성 한 건을 바이트 단위로 추적하는 개념 글로 다시 썼습니다. 공식 예시의 발신 주소 `0xb20a...E1d0`와 nonce 1이 타입 검사, RLP 필드 인코딩, 23바이트 목록, 정확한 복원, Keccak-256, CREATE 주소 `0xe33c...aa99`로 이어지는 여섯 장면을 본문보다 먼저 배치했습니다.
- Reth v2.8.1이 고정한 alloy-primitives 1.6.1과 alloy-rlp 0.3.16, ruint 1.18.0의 실제 구현을 발췌해 기존 설명용 합성 소스를 교체했습니다. Address 길이, RLP 구조, 양의 정수의 최소 표현, `decode_exact`의 남은 바이트 검사, 해시 입력 경계를 서로 다른 책임으로 구분했습니다.
- U256은 내부의 작은 조각 순서와 외부 직렬화 바이트 순서를 분리해 설명했습니다. 같은 Keccak-256 도구가 CREATE에서는 마지막 20바이트를 주소로 고르고 Bloom에서는 2,048비트 중 세 위치를 고른다는 차이도 한 입력의 해석 규칙으로 연결했습니다.
- 1440×1100에서 6.5초 동안 자동 재생되지 않고, ArrowRight로 0→5 이동한 뒤 마지막에서 멈추며 Space 재생·일시정지가 동작합니다. 여섯 장면의 시각화 높이는 동일하고 console 오류는 없습니다. 390×844에서는 문서와 시각화 폭이 각각 390=390, 334=334이며 가로 넘침이 없습니다.
- reduced-motion에서는 재생을 막고 수동 장면 이동을 유지합니다. JavaScript 비활성 390×844에서는 동적 화면과 조작 버튼을 숨기고 여섯 정적 장면, 정확한 RLP·주소, 복습 질문과 부모 지도 반환을 같은 순서로 제공합니다. 이 검수에서 no-script 문서의 비활성 동적 영역과 버튼을 전역으로 숨기는 정적 생성 규칙도 보강했습니다.
- 글 단위 strict 검사, 선택 파일 ESLint, TypeScript, production build가 통과했습니다. 빌드는 8,055개 module과 정적 공개 경로 2,090개를 만들었고 최대 RSS는 약 6.74GB, swap은 0이었습니다. `blockchain/reth-chainspec`의 직전 GitHub Pages 실행이 끝난 뒤 현재 글을 커밋·배포하고 공개 경로를 다시 확인합니다.

## 2026-10-27 · Reth 체인 규칙과 첫 상태 (로컬 검수 완료, 배포 대기)

- `blockchain/reth-chainspec`을 같은 체인 번호 777을 쓰는 두 설정이 왜 다른 첫 상태와 블록 판단을 만들 수 있는지 추적하는 개념 글로 다시 썼습니다. Alice의 설명용 초기 잔액 100→101과 후보 블록 시각 999→1,000→1,001을 이용해 입력 고정, 첫 상태 계산, 초기값 변경, 경계 직전, 경계 도달, 판단 공유를 여섯 장면으로 연결했습니다.
- Reth v2.8.1과 그 버전이 고정한 alloy-hardforks 0.4.11 소스를 대조했습니다. 예전 글의 BTreeMap 단정을 제거하고, 순서를 보존하는 하드포크 목록과 조회용 맵을 구분했으며 TTD 판정을 `saturating_sub` 비교까지 내려가 설명했습니다. Fork ID는 EIP-6122 Final을 근거로 genesis hash와 이미 통과한 fork 값의 관계를 확인했습니다.
- ChainSpec을 출시 설정표가 아니라 체인 정체성, 첫 상태, 규칙 변경 경계를 실행 구성요소가 함께 읽는 규칙 묶음으로 설명했습니다. 출시·롤백 판단은 개념 글에서 제거하고, Reth와 alloy-hardforks의 실제 소유 저장소를 코드 패널에서도 분리했습니다.
- 1440×1100에서 후보 시각 999와 1,000의 규칙 전환, 마지막 장면 정지, 키보드 이동을 확인했습니다. 390×844에서는 문서와 시각화에 가로 넘침이 없고 본체가 약 721px 안에 들어갑니다. reduced-motion은 자동 진행을 막으며, JavaScript 비활성 390×844에서는 동적 화면을 숨기고 여섯 장면의 정적 순서·공식 근거·부모 지도 반환을 유지합니다.
- 글 단위 검사와 production build가 통과했습니다. 전수 strict 감사와 공개 GitHub Pages 경로 확인은 이번 배포 단계에서 마무리합니다.

## 2026-10-26 · 벡터 검색에서 IVF·PQ까지 (로컬 검수 완료, 배포 대기)

- `ai/vector-search-and-ann-indexes`를 q-17 ‘배터리 충전 오류’가 100만 개 문서에서 doc-104를 찾는 한 경로로 다시 썼습니다. 같은 좌표 → 전수 비교 → IVF 구역 선택 → PQ 코드 → top-k 반환을 다섯 장면과 본문에서 같은 식별자로 추적합니다.
- IVF는 `nlist=1,000`, `nprobe=10`일 때 중심 1,000회와 후보 10,000회를 합쳐 11,000회, 전수 비교 대비 약 90.9분의 1이라는 설명용 계산을 보입니다. PQ는 768차원 float32 벡터 3,072바이트를 `m=8`, `k=256`의 8바이트 코드로 바꿉니다. 384배는 코드만 비교한 값이며 전체 저장소나 실제 지연의 개선값이 아닙니다.
- 벡터 DB가 원본·메타데이터·색인 생명주기를 맡고, 벡터 색인이 후보를 비교하는 구조라는 책임 경계를 분리했습니다. 정규화하지 않은 내적이 같은 방향의 긴 벡터를 앞세우는 계산과 IVF·PQ가 각각 만드는 실패도 별도 시각 자료로 연결했습니다.
- FAISS v1.15.1의 `IndexIVF.h`와 `ProductQuantizer.cpp`, Product Quantization 원 논문을 대조했습니다. 현재 릴리스 구현보다 좁았던 bit 수 단정을 제거하고, 위키의 개념 설명과 고정 릴리스의 구현 근거를 구분했습니다.
- 390×844·1024×900·1440×1000에서 문서 가로 넘침이 0이고, 자동 재생 없이 키보드로 장면이 이동합니다. reduced-motion은 다섯 장면을 정적으로 보여 줍니다. JavaScript 비활성 390×844에서도 HTTP 200, 정적 장면 5개, 본문 9,816자, doc-104와 실패 경계가 남고 동적 조작부는 보이지 않습니다.
- 선택 파일 ESLint와 관련 strict 감사를 통과했습니다. production build는 Vite 8,032개 module·정적 public route 2,090개·no-script 본문 286편을 만들었고 최대 RSS는 약 6.74GB, swap은 0이었습니다. 전수 장부는 검토 632편·미검토 360편이며 공개 경로 검증은 GitHub Pages 배포 뒤 진행합니다.

## 2026-10-26 · 모델 등록에서 실제 실행까지 (로컬 화면 검수 완료, 정적 배포 검증 진행 중)

- `ai/model-artifact-registry`를 run-27 → 실행 기록과 모델 파일 → 필수 파일 4개 검사 → Champion을 고정 버전 v21로 해석 → promotion-84 승인 → v17·v21 Canary → 실제 endpoint 대조의 한 경로로 다시 구성했습니다. 모든 이름·digest·시각·트래픽 비율은 설명용 가정입니다.
- 변경 가능한 Champion 별명만 승인 기록에 남기지 않고 당시의 v21과 bundle digest·정책 revision·승인자·시각을 고정합니다. 배포 뒤에는 READY 상태만 보지 않고 모델 버전·모델 파일·container·설정 digest를 승인 기록과 각각 대조합니다.
- 본문보다 먼저 기록·검사·승인·배포·대조의 다섯 장면을 배치했습니다. 390×844에서는 모든 장면이 523px canvas 안에 들어가고 문서 가로 넘침·박스 이탈이 0이며 조작 버튼은 50×50px입니다. 1024×900에서도 다섯 장면의 높이가 같고 가로 넘침이 없습니다.
- 축소 모션에서는 재생 조작부 없이 다섯 장면의 제목과 결론을 정적 순서로 모두 제공합니다. 조작 버튼에 초점을 둔 채 ArrowRight를 누르면 상위 시각화까지 이벤트가 전파되어 장면이 두 번 이동하던 공용 키보드 결함도 `useAnimatedScenes`에서 막았습니다.
- MLflow v3.17.1 Model Registry 문서, MLflow Backend·Artifact Store 문서, Databricks Unity Catalog·Model Serving 공식 문서를 역할별로 대조했습니다. 제품 기능의 존재를 대상 환경의 복구·무결성·배포 일치 증거로 확대하지 않았습니다.
- 선택 파일 ESLint와 learning·article·viz·formula·calculation·graph·reading·order·prose·한국어·용어·용어쌍·runtime strict 감사를 통과했습니다. TypeScript 검사는 최대 RSS 약 6.38GB, production build는 8,031개 module·정적 public route 2,090개·no-script 본문 284편·최대 RSS 약 6.70GB로 끝났고 둘 다 swap은 0이었습니다.
- JavaScript 비활성 390×844 production preview에서 HTTP 200, 다섯 장면의 정적 순서, run-27·promotion-84·canary·READY와 다음 글 결론이 남고 문서 가로 넘침이 없음을 확인했습니다. GitHub Pages 공개 경로 검증은 아직 남았으며 AI systems 장부에서는 `reproducible-ml-execution` 한 글이 미검토 상태입니다.

## 2026-10-26 · 출시 정책 선택과 독립 승인 (로컬 검수 완료, 배포 대기)

- `ai/metric-selection-protocol`을 학습 → 측정 → 선택 → 고정 → 승인의 다섯 상태로 다시 구성했습니다. C17·C24·C29의 학습 손실은 후보 생성 기록일 뿐이며, validation에서는 학습 산출물·행동 기준·실행 설정을 묶은 P17·P24-H·P24-L·P29 정책을 같은 조건으로 비교합니다.
- 최저 집단 recall 0.80 이상과 p95 100ms 이하를 필수 기준으로 고정했습니다. P17과 P24-L만 통과하고, 비용이 각각 38·42이므로 P17을 선택합니다. 선택 뒤에는 policy-grid-v4·P17·C17·기준 0.62·단일 실행·자료 버전·표본 조건·최종 승인 경계를 release-27 기록에 잠급니다.
- 독립 최종 자료 outer-v3의 설명용 가정은 전체 20만 건, 한 사례당 요청 한 번입니다. 혼동행렬 TP 102·FN 18·FP 50·TN 830에서 전체 recall은 0.85이고, 최저 언어 집단은 4,100/5,000=0.82, Wilson 95% 하한은 약 0.8091입니다. 비용은 1,000건당 41·bootstrap 95% 상한 42.2, 지연은 같은 profile을 4만 건씩 5회 실행해 p95 96ms·계층 bootstrap 95% 상한 99ms라는 가정입니다.
- 독립 Opus 검토 두 차례에서 전체 recall을 최저 집단 recall로 잘못 부른 부분, 비용 구간의 단위, bootstrap 단위, 모바일 표의 비용 근거, 지연의 실행 간 변동과 95% 표기를 찾아 고쳤습니다. 별도 계산으로 Wilson 하한과 비용 상한을 다시 검산했습니다.
- 390×844 프로덕션 미리보기에서는 다섯 장면 모두 479×316 영역 안에서 세로·가로 넘침이 0입니다. 1440×1000에서는 중복 설명과 두 줄 조작부 때문에 생기던 내부 스크롤을 제거해 다섯 장면 모두 558×655 영역에 맞췄습니다. 7.2초 무자동재생, ArrowRight 01→05, console 오류 0을 확인했습니다.
- reduced-motion에서는 다섯 장면과 결론이 정적 순서로 남고 실행 중 애니메이션과 조작 버튼이 0개입니다. JavaScript 비활성 390×844에서도 제목·부모 지도·P17 선택·outer-v3 승인과 전체 정적 본문 12,924자가 남고 문서 가로 넘침이 없습니다.
- 전체 build는 Vite 7.3.1 기준 8,029개 module, 정적 public route 2,090개, no-script 본문 283편을 생성했습니다. 최대 RSS는 약 6.48GB, swap은 0이었습니다. 전수 장부는 검토 629편·미검토 363편이며 AI 묶음에는 `model-artifact-registry`, `reproducible-ml-execution` 두 글이 남았습니다. 공개 경로 검증은 GitHub Pages 배포 뒤 진행합니다.

## 2026-10-26 · 검색·추천 평가 흐름 (로컬 검수 완료, 배포 대기)

- `ai/ranking-metrics`를 목록 → 판정 → 질의별 채점 → 사용자 집단 집계의 실제 의존 순서로 다시 구성했습니다. ‘서울 야간 소아과’의 기존 결과 `[A3,B0,C2]`와 후보 결과 `[D?,A3,C2]`를 네 장면과 본문 전체에서 유지합니다.
- RR과 MRR을 분리하고 관찰 깊이를 `k=3`으로 통일했습니다. D를 관련도 3으로 추가 판정한 뒤 기존 시스템은 RR 1·Recall@3 2/3·NDCG@3 약 0.658, 후보 시스템은 RR 1·Recall@3 3/3·NDCG@3 1.000입니다.
- D 판정 전 IDCG 약 8.893과 판정 후 IDCG 약 12.916을 모두 계산했습니다. 기존 목록이 그대로여도 새 관련 문서 때문에 이상적 분모가 커져 점수가 0.956에서 0.658로 내려가는 원인을 명시했습니다.
- 드문 검색어는 기존 `[E1,F0]`과 후보 `[F0,E1]`로 연결했습니다. head 99회·tail 1회에서 질의 종류별 NDCG 평균은 기존 0.829가 후보 약 0.816보다 높지만, 요청 횟수별 평균은 후보 약 0.996이 기존 약 0.661보다 높습니다.
- scikit-learn 1.9.1 공식 문서, NIST `trec_eval` 고정 커밋 `35cf096`, Järvelin·Kekäläinen 원 논문을 대조했습니다. Opus 독립 검토 두 번에서 발견한 RR/MRR 혼동, 판정 순서, Recall@3 오류, IDCG 원인과 tail 사례 단절을 반영했습니다.
- 390×844·1440×1000 프로덕션 미리보기에서 문서·시각화 가로 넘침과 console 오류가 0입니다. 7초 무자동재생, ArrowRight 장면 01→02, reduced-motion 마지막 장면·실행 중 animation 0, JavaScript 비활성 HTTP 200·정적 네 장면·가로 넘침 0을 확인했습니다. 전체 build는 8,028개 module, 정적 public route 2,090개, no-script 본문 280편을 생성했고 최대 RSS는 약 5.74GiB, swap은 0이었습니다. 공개 경로 검증은 GitHub Pages 배포 뒤 진행합니다.

## 2026-10-26 · 회귀 지표 의사결정 (로컬 검수 완료, 배포 대기)

- `ai/regression-metrics`를 평가 설계의 직속 자식으로 연결하고, 배송 지연 네 건 `[0,0,0,100]`을 기록 → 비용 → 목표 중심값 → 예측 구간의 네 장면으로 본문보다 먼저 보여 줍니다. 기존 글에서 서로 달랐던 잔차·확률 분포·시각화 예시를 하나로 통일했습니다.
- 예측 0분은 MAE 25·RMSE 50, 예측 25분은 MAE 37.5·MSE 1875·RMSE 약 43.30입니다. 같은 기록에서 MAE가 중앙값 0분을, 제곱 비용이 평균 25분을 고르는 이유를 수식과 연습문제까지 같은 값으로 맞췄습니다.
- `[0,30]`은 포함률 75%·폭 30분, `[0,100]`은 포함률 100%·폭 100분입니다. 네 건에서는 90% 기준을 정밀하게 검증할 수 없다는 표본 경계를 명시했습니다. 모든 수치는 설명용 가정이며 실제 서비스 측정값이 아닙니다.
- scikit-learn 1.9.1 공식 문서와 Koenker·Bassett의 Regression Quantiles 원 논문을 다시 확인했습니다. 제품 문서의 정의와 모집단 이론을 대상 서비스의 실측 성능으로 확대하지 않았습니다.
- 390×844·1440×1000 production preview에서 문서·시각화 가로 넘침과 console 오류가 0입니다. 6.8초 무자동재생, ArrowRight 장면 01→02→04, reduced-motion 마지막 장면, JavaScript 비활성 HTTP 200·정적 네 장면·가로 넘침 0을 확인했습니다.
- 전체 production build는 8,027개 module, 정적 public route 2,090개, no-script 본문 279편을 생성했습니다. 최대 RSS는 약 6.80GB이고 swap은 0이었습니다. 공개 경로 검증은 GitHub Pages 배포 뒤 진행합니다.

## 2026-10-26 · 예측 시점 정보 경계 (로컬 검수 완료, 배포 대기)

- `ai/prediction-time-feature-availability`의 첫 화면을 평가 계약의 직속 자식으로 연결하고, 환자 `p-17`의 10시 예측 한 건을 요청 → 도착 → 판정 → 재현의 네 장면으로 본문보다 먼저 보여 줍니다. 사건이 09:50에 일어났어도 결과가 10:20에 도착했다면 10시 입력에서는 제외된다는 경계를 같은 원본 ID로 추적합니다.
- 입력 마감 `10:00 Asia/Seoul`과 로그 위치 `8420`, 원본 ID, 누락 규칙 버전을 함께 남깁니다. 같은 벽시계 시각의 순서를 스냅숏 위치로 고정하고, SQL과 수식이 사건 시각뿐 아니라 실제 도착 시각까지 제한하도록 맞췄습니다. 모든 식별자와 수치는 설명용 가정입니다.
- Feast `v0.66.0`의 버전 고정 공식 문서에서 기본 시점 일치 결합과 `filter_by_created_timestamp`의 차이를 확인했습니다. BigQuery ML 공식 문서의 대상별 입력 마감 조회도 함께 대조했으며, 제품 기능의 존재를 대상 환경의 데이터 품질 증거로 확대하지 않았습니다.
- 390×844·1440×1000 production preview에서 문서·시각 자료 가로 넘침과 console 오류가 0입니다. 실제 focus 대상의 ArrowRight 장면 01→02, reduced-motion 마지막 장면, JavaScript 비활성 HTTP 200·정적 본문·가로 넘침 0을 확인했습니다.
- 학습 위치·읽기 순서·topology·TypeScript·production build를 통과했습니다. 공개 경로 검증은 GitHub Pages 배포 뒤 진행합니다.

## 2026-10-26 · 멀티에이전트 실행 계약 (로컬 검수 완료, 배포 대기)

- `ai/multi-agent-implementation`의 첫 화면에 직속 부모인 delegation 개념, 현재 실행 계약, 같은 경로의 앞뒤 글을 표시했습니다. 배포 후보 `RELEASE-42` 한 건이 단일-agent 기준선 → 세 작업 분리 → worker receipt → 합류 판정을 지나는 네 장면을 본문보다 먼저 보여 줍니다.
- 첫 배포가 문장 호흡 감사에서 멈춘 뒤, LangGraph와 CrewAI의 긴 제목을 줄이고 상태 합치기·재실행·중복 방지·제조 안전 경계를 짧은 문단으로 나눴습니다. 영어를 나열하던 개요도 실행 상태·작업자 계약·결과 합치기처럼 역할이 드러나는 한국어로 고쳤으며, 전역 문장 감사의 신규 재검토 항목을 0개로 만들었습니다.
- 모바일에서는 현재 장면에 필요한 영역만 표시합니다. 마지막 장면은 필수 receipt 3/3, 파일 식별값 충돌 없음, 전역 validator 통과와 publish 가능 여부가 한 화면에 들어옵니다. 영어 단독 단계명은 기준선·분리·결과·합류로 바꿨습니다.
- LangGraph는 2026-10-26 공식 문서와 1.2.17 릴리스, CrewAI는 버전 고정 문서 1.15.30을 다시 확인했습니다. Framework가 보장하는 기능과 이 글이 제안하는 receipt·join 감사 계약은 구분했습니다.
- 390×844·1440×1000에서 문서·시각 자료 가로 넘침, frame·control 이동, console 오류가 모두 0입니다. ArrowRight 장면 01→02, reduced-motion 마지막 장면, JavaScript 비활성 정적 본문을 확인했습니다.
- 학습·article·topology·읽기·문장 호흡·runtime·한국어 감사와 8GB production build를 통과했습니다. 최종 빌드는 8,025개 module과 정적 public route 2,090개를 만들었고 no-script 본문은 278편입니다. 전수 장부는 검토 626편·미검토 366편입니다. 공개 경로 검증은 배포 뒤 진행합니다.

## 2026-10-26 · LoRA 개념·실무 분리 (로컬 검수 완료, 배포 대기)

- 기존 `ai/lora-finetuning` 한 글에 섞여 있던 저랭크 변화량의 원리와 데이터·복구·배포 판단을 분리했습니다. 개념 글은 7B frozen base와 20M adapter의 한 학습 step을 따라가며 base forward는 남고 gradient·optimizer state·저장량은 주로 adapter 쪽에서 줄어드는 이유를 닫습니다.
- 새 `ai/lora-training-and-release` 실무 글은 chat template·token·loss mask, 1,800번째 update에서의 checkpoint 재개, 정확한 base·tokenizer lineage, unmerged·merged·merged+requantized artifact의 승인 조건을 다룹니다. 여러 adapter를 동시에 서빙하는 문제는 기존 `multi-adapter-serving` 정본으로 넘겼습니다.
- 도메인 적응 부모 지도에 개념과 실무를 별도 노드로 등록하고, 실무 노드가 사용하는 세 개의 정확한 개념 anchor를 표시했습니다. 카탈로그·읽기 순서·학습 계약·지식 그래프·근거·편집 소유권도 두 글의 책임에 맞춰 나눴습니다.
- 새 LoRA 장면 그림과 지식 증류 그림의 내부 루트를 `높이 100% + 라이브 장면 스크롤 + 하단 조작부 고정` 구조로 고쳤습니다. 390×844와 1440×1000의 세 경로 검사에서 frame·조작부 이동, 문서·canvas 가로 넘침, 수식·console 오류가 모두 0이었습니다.
- ArrowRight 장면 01→02 이동, reduced-motion의 마지막 장면 고정·재생 비활성, JavaScript 비활성 정적 본문을 확인했습니다. 정적 본문 등록은 272편에서 274편으로 늘었습니다. 학습·그래프·topology·읽기 순서·런타임·수식·계산·한국어·용어·의사코드·시각 자료 감사와 선택 파일 ESLint, 8GB TypeScript, production build가 통과했습니다. 빌드는 8,021개 module과 정적 public route 2,090개를 생성했습니다.
- 보호 대상으로 지정된 `AutoencoderRoundTripViz.tsx`의 SHA-256은 `a76cf06f9042fb7785f152b52d19da42989af146054685063aff41dfe7e29ad9`로 그대로입니다. GitHub Pages 배포와 공개 경로 재검증은 아직 남았습니다.

## 2026-10-26 · 지식 증류 기초 (로컬 검수 완료, 배포 대기)

- `ai/knowledge-distillation`을 고정 teacher → 신호 경로 선택 → student objective → student 단독 평가의 한 흐름으로 다시 검수했습니다. 기존 그림이 soft target과 feature bridge를 직렬 단계처럼 보이게 하던 오류를 고쳐, 공유 class의 logit 경로와 대응 hidden의 feature 경로가 서로 다른 선택지임을 한눈에 보이게 했습니다.
- Logit 차이 4에서 `T=1` odds 약 54.6, `T=2` odds 약 7.4를 추적하고, 큰 T에서 soft-target gradient가 약 `1/T²` 규모로 줄어 `T²`를 곱하는 이유를 미분 단계로 보강했습니다. Forward KL과 reverse KL은 설명용 가정 `q=(.5,.5)`, `p=(.99,.01)`에서 약 1.61과 0.64로 달라짐을 표시했습니다.
- Hinton 등의 원 논문 arXiv:1503.02531에서 `T²` 근거와 MNIST·speech 실험 범위를, FitNets arXiv:1412.6550에서 hint/guided layer와 regressor의 차원 정렬을 원문 PDF로 대조했습니다. 논문 실험값과 24층·1024차원, 12층·384차원 같은 설명용 가정은 분리했습니다.
- 390×844에서 문서 가로 넘침 0, 첫 시각화 352×693px, 49.5px 조작부와 `ArrowRight` 장면 1→2 전환을 확인했습니다. 1440×1000에서는 첫 시각화 709×537px, 모든 시각화 가로 넘침과 console 오류 0을 확인했습니다. reduced-motion은 마지막 장면에서 정지하고 실행 중 animation이 0이었습니다.
- JavaScript 비활성 390×844에서도 제목·부모 지도·네 전달 경로·네 정적 장면·수식·student 단독 평가·부모 지도 반환이 남습니다. 8GB 상한 전체 production build는 8,018개 module과 정적 public route 2,088개를 생성했고 최대 RSS 약 6.54GB, swap 0으로 통과했습니다. 공개 경로 검증만 남았습니다.

## 2026-10-26 · GraphRAG 검색 경로 (작성·검수·배포 완료)

- 앞 글의 `kg-v43`을 그대로 받아 Community Report 생성, q-882 Local, q-883 Global, q-884 DRIFT, 결정적 N-hop traversal 경계를 한 사례로 다시 구성했습니다. 과거 글이 Microsoft GraphRAG Local Search를 hop-limited BFS처럼 설명하던 부분은 v3.3.0의 entity mapping과 mixed-context 조립 경로로 교체했습니다.
- 설명용 graph는 node 5개·edge 4개입니다. 원래 두 community 분할의 modularity `0.21875`와 E401을 옮긴 분할의 `-0.03125`를 검산했습니다. Local의 8,000-token 기본 예산은 text unit 50%, community report 25%, local entity·relationship·covariate 25%로 나뉘며, 보편적인 품질 보장이 아니라 v3.3.0의 설정 기본값임을 구분했습니다.
- 주 흐름 6장면과 네 상세 그림 19장면을 자동 재생 없이 구성했습니다. 390×844에서는 문서 폭 390px, canvas 352px, 장면 group 307px가 각각 scrollWidth와 clientWidth가 같았고, 1440×1000에서는 1440px·709px·646px로 같았습니다. 25장면을 모두 넘기며 가로 넘침과 장면 누락이 없음을 확인했습니다.
- 모바일에서 아래 조작부를 누른 뒤 이전 내부 스크롤 위치가 남아 다음 장면의 윗부분이 가려지는 공통 결함을 찾았습니다. 장면이 바뀔 때 해당 시각화의 직계 canvas만 맨 위로 복원하도록 `useAnimatedScenes`를 수정했고, 25장면 모두 `scrollTop=0`을 확인했습니다.
- ArrowRight 키보드 이동, 7초 무자동재생, reduced-motion의 재생 비활성, JavaScript 비활성 정적 장면 목록을 확인했습니다. 과거 장부에는 no-JS 검증 완료로 적혀 있었지만 실제 정적 본문 등록 목록에서 GraphRAG가 빠져 있던 모순도 고쳐, no-script 본문이 271편에서 272편으로 늘었습니다.
- 정적 감사와 production build를 통과했습니다. 빌드는 8,018개 module, 정적 public route 2,088개를 생성했고 최대 실제 RSS는 약 6.79GB, swap은 0이었습니다. GitHub Pages run 40250385347이 commit `5eca3316`에서 성공했습니다. 공개 390×844 경로에서 제목·kg-v43·q-882·부모 지도 반환, 문서 가로 넘침 0, console 오류 0, ArrowRight 장면 전환과 50×50px 조작부를 확인했습니다. JavaScript 비활성 공개 경로에서도 전체 정적 장면과 결론이 남았으며 검사 뒤 Playwright 프로세스를 모두 종료했습니다.

## 2026-10-26 · RAG 문맥 조립과 평가 (로컬 검수 완료, 배포 대기)

- `rag-context-assembly-and-evaluation`을 앞 글의 q-732 검색 기록에서 이어지는 한 경로로 다시 구성했습니다. d-17·d-04 선택, 출처 경계를 보존한 문맥 조립, 세 주장 생성, 지표 계산과 `claim-3`의 첫 실패 귀속을 같은 요청·문서 ID로 추적합니다.
- 전체 4,096토큰에서 시스템·대화 1,024토큰과 출력 예약 1,024토큰을 뺀 근거 예산 2,048토큰, 실제 선택 1,200토큰을 설명용 가정으로 표시했습니다. 최종 문맥의 context recall·precision은 1.0, 세 주장 중 두 주장만 지지된 faithfulness는 약 0.67이며 answer relevance는 판정기를 실행하지 않아 미측정으로 남겼습니다.
- RAGAS 2023의 faithfulness·answer relevance·context relevance와 Ragas v0.4.3 문서의 context precision·recall을 시점과 입력별로 분리했습니다. Lost in the Middle, 원 RAG, CRUX의 수치는 각 논문의 모델·데이터셋·지표 범위에만 귀속하고 서로 성능 순위로 비교하지 않았습니다.
- 첫 그림은 인계·선택·조립·생성·측정·귀속의 여섯 상태를 자동 재생 없이 보여 줍니다. 390×844에서는 폭 352px와 높이 491~502px, 1440×1000에서는 폭 709px와 높이 682px 안에 모든 장면이 들어가며 가로 넘침이 없습니다. 키보드 이동, 6.2초 수동 재생, reduced-motion의 마지막 정적 상태를 확인했습니다.
- 글별·전역 strict 감사, ESLint와 production build를 통과했습니다. 빌드는 8,014개 module, 정적 public route 2,088개, no-script 본문 270편을 만들었고 최대 실제 RSS는 약 6.66GB, swap은 0이었습니다. JavaScript 비활성 390×844 경로에서도 직속 부모 지도·여섯 정적 장면·본문 절·Knowledge Graph 다음 글 링크가 남는 것을 확인했으며 GitHub Pages 공개 경로 검증만 남았습니다.

## 2026-10-26 · 질의 변환과 적응형 검색 (로컬 검수 완료, 배포 대기)

- `query-transformation-and-adaptive-retrieval`을 tenant-a의 q-732 한 건으로 다시 묶었습니다. “그거 자꾸 풀려”를 직전 대화에서 XR-17B 모바일 앱의 로그인 유지 문제로 복원하고, 첫 검색의 근거 0/2를 확인한 뒤 설정 만료와 보안상 최대 연장 시간으로 질문을 나눠 d-17·d-04를 찾고 2/2에서 멈춥니다.
- 질의 다시 쓰기·분해·HyDE·step-back을 모두 실행하는 기법 목록이 아니라, 누락 원인이 가리키는 변환만 고르는 선택 문제로 바꿨습니다. HyDE의 가상 문서는 검색용 중간 표현일 뿐 답의 사실 근거가 아니며, step-back 논문의 reasoning 결과를 검색 recall 향상으로 확대하지 않았습니다.
- Self-RAG는 학습된 생성 모델의 reflection token이 판정을 소유하고, CRAG는 외부 retrieval evaluator가 임계 구간과 교정 동작을 고릅니다. 두 구성요소가 같은 상태를 쓰는 것처럼 보이던 설명을 판정 위치와 유일한 writer 기준으로 분리했습니다.
- 근거 2/2라서 멈춘 `sufficient`와 최대 반복 수에 닿아 멈춘 `max_iter`를 서로 다른 종료 이유로 기록합니다. 원 질문·복원 맥락·변환된 질문·후보 ID·판정기 버전·반복 횟수까지 trace에 남겨 나중에 오답 경로를 재구성할 수 있게 했습니다.
- 핵심 그림은 자동 시작과 반복을 끄고, 명시적 재생 뒤 6.2초 간격으로 여섯 장면을 진행합니다. 1440×1000에서는 711×864, 390×844에서는 354×754로 장면 높이가 고정되며 가로 넘침과 글자 잘림이 없습니다. 키보드 좌우·Space, 50×50 모바일 조작부, reduced-motion의 마지막 정적 상태와 console 오류·경고 0을 확인했습니다.
- JavaScript 비활성 390×844에서는 여섯 장면과 종료 결론이 같은 순서의 정적 목록으로 남고 재생 조작부가 숨겨집니다. 글별 strict 감사·ESLint·8GB production build를 통과했으며, 빌드는 8,012개 module과 정적 public route 2,088개, no-script 본문 269편을 만들었습니다. GitHub Pages 공개 경로 검증만 남았습니다.

## 2026-10-26 · 검색과 재정렬 (공개 검수 완료)

- `retrieval-ranking-funnel`을 tenant-a의 `XR-17B 로그인 유지 시간 늘리기` 질의 한 건으로 다시 묶었습니다. 권한이 있는 검색 범위 → BM25·밀집 벡터 후보 → RRF → 재정렬 범위 → 교차 인코더 → 평가 기록을 여섯 장면에서 같은 문서 ID로 추적합니다.
- 기존 그림은 권한 밖 문서 `d-91`에 검색 순위를 준 뒤 차단해, 권한 필터를 검색 전에 적용한다는 본문과 모순됐습니다. 새 그림은 `d-91`을 첫 장면에서 검색 범위 밖으로 제외하고 이후 점수·캐시·재정렬 입력에 나타나지 않게 고쳤습니다.
- `k=60`인 설명용 RRF 계산은 `d-17=1/61+1/62=0.03252`, `d-22=1/65+1/64=0.03101`, `d-04=1/61=0.01639`로 맞췄습니다. 문서 ID·점수·평가값은 설명용 가정이고 대상 환경의 지연과 비용은 미측정으로 남겼습니다.
- 직속 부모인 RAG 전체 지도, 현재 검색·재정렬 영역, 후보·깊이·정교화·평가·반환의 여섯 위치와 다음 글을 한 locator에 연결했습니다. 글 목록에도 기존에 빠져 있던 후보 깊이·지연 상호작용·순위 평가 절을 추가했습니다.
- 첫 그림은 자동 재생과 반복을 끄고 명시적 재생 뒤 장면당 6.2초를 사용합니다. 390×844의 여섯 장면은 514px 캔버스, 1440×1000은 704px 캔버스 안에 내부 스크롤과 잘린 요소 없이 들어가며, 키보드 이동·reduced-motion을 확인했습니다.
- 글별 strict 감사, 한국어 검사, ESLint, topology 감사와 8GB production build를 통과했습니다. 빌드는 8,010개 module과 정적 public route 2,088개를 만들었고 최대 상주 메모리는 약 6.72GB, swap은 0이었습니다. JavaScript 비활성 390×844에서도 부모 지도·여섯 정적 장면·네 본문 절·지도 반환이 남습니다. GitHub Pages run 40238545026 성공 뒤 360px 공개 경로에서 HTTP 200, 가로 넘침 0과 page error 0을 확인했습니다.

## 2026-10-26 · RAG 문서 수집과 청킹 (공개 검수 완료)

- `rag-ingestion-and-chunking`을 `policy-v17 → element e-037 → chunk c-8f31 → index-v42` 한 건의 경로로 다시 구성했습니다. 원문 revision·권한 접수, 구조와 위치 보존, 고정·의미 경계, 검색용 문맥 보충, staging 검증과 alias 교체를 같은 provenance로 연결했습니다.
- 길이 1,000 token, size 500, overlap 50의 설명용 가정에서 시작점 0·450·900과 chunk 3개를 계산했습니다. 설명용 수치와 Anthropic이 공개한 해당 실험의 검색 실패율을 구분했으며, 모든 문서에서 같은 개선 폭이 난다고 일반화하지 않았습니다.
- 첫 그림은 본문보다 먼저 여섯 상태를 보여 줍니다. 자동 시작과 반복은 없고, 명시적 재생 뒤 3.2초에는 첫 장면을 유지하며 6.5초 뒤 다음 장면으로 넘어갑니다. 키보드 이동, 화면 이탈 정지, reduced-motion의 마지막 정적 상태와 JavaScript 비활성 장면 목록을 제공합니다.
- 처음 브라우저 검사에서 모바일 본문 622px가 공통 캔버스 515px보다 커 첫 단계와 조작부가 잘리는 문제를 찾았습니다. 필드 세 개를 한 행으로 묶고 모바일 여백을 줄여, 여섯 장면 모두 390×844의 514px 캔버스 안에 내부 스크롤 없이 들어가도록 고쳤습니다.
- 글별·전역 strict 감사, ESLint, 8GB TypeScript와 production build를 통과했습니다. 빌드는 8,009개 module, 정적 public route 2,088개, no-script 본문 267편을 만들었고 최대 상주 메모리는 약 6.53GB였습니다. 390×844·1024×900·1440×1000과 JavaScript 비활성 390×844를 확인했습니다. GitHub Pages run 40238545026 성공 뒤 360px 공개 경로에서도 HTTP 200, 가로 넘침 0과 page error 0을 확인했습니다.

## 2026-10-26 · AI 모델 경량화 17 파이프라인 (로컬 검수 완료, 배포 대기)

- `ai/compression-pipeline`을 양자화·가지치기·지식 증류의 정확한 개념 앵커에서 시작하는 실무 글로 다시 구성했습니다. 배포 기준 → 메모리 예산 → 단계 순서 → 동일 조건 비교 → 승인·롤백을 한 경로로 따라가며 결과를 모델 경량화 지도에 되돌려 놓습니다.
- 24GB device에서 고정 16GB를 뺀 뒤 요청당 1GB인 동시 요청 상한 8을 계산합니다. 설명용 네 후보는 quality loss·memory·p95를 같은 workload에서 비교하며, 실제 모델·GPU·SLO가 없으므로 최종 기법과 수치는 `[A]`·미측정으로 남겼습니다.
- Release spec, recipe와 입력 digest, artifact digest, benchmark receipt, release pointer의 권위 원장·writer·reader·reconciler·실패 조건·복구 증거를 분리했습니다. 의사 YAML은 같은 기준이 후보 생성부터 release pointer까지 어떻게 전달되는지 보여 줍니다.
- 첫 시각 자료는 고정된 기준·후보 벤치·release pointer 안에서 상태만 다섯 장면으로 바꿉니다. 자동 재생과 반복을 끄고, 명시적 재생·키보드 이동·화면 이탈 정지·재진입 상태 유지·reduced-motion 최종 상태를 확인했습니다.
- ESLint·8GB TypeScript·production build를 통과했습니다. 390×844·1024×900·1440×1000에서 문서와 8개 시각 자료의 가로 넘침·잘림이 0이었고, JavaScript 비활성 390×844에서도 제목·네 절·다섯 장면·locator·지도 반환이 남았습니다. GitHub Pages 공개 경로 검증은 배포 뒤 진행합니다.

## 2026-10-26 · AI 대조 학습 05 지도 대조학습 (로컬 검수 완료, 배포 대기)

- `ai/supervised-contrastive-learning`을 신발 원본 A·B와 가방 원본 C에서 두 view씩 만든 여섯 입력으로 다시 썼습니다. A₁의 self를 제외하고 A₂·B₁·B₂를 positive로 모은 뒤, 지수 점수 8·4·2·1·1에서 공통 분모 16과 식 (2)의 anchor loss 1.386을 끝까지 계산합니다.
- 기존 글은 two-view batch인데도 C₁의 positive set이 빈다고 설명했습니다. 실제로는 paired view C₂가 남으므로 이를 바로잡고, 빈 positive 집합은 one-view 변형이나 custom sampler에서만 생기는 경계로 분리했습니다. 같은 오류가 되돌아오지 않도록 부모 지도 요약도 함께 수정했습니다.
- 네 시각화는 원본→view, self·positive·negative mask, 지수 점수→확률→negative log→평균, 식 (2)·(3)의 target weight 차이를 각각 네 장면으로 보여 줍니다. 자동 재생과 반복은 끄고 키보드와 장면 버튼으로만 이동합니다.
- NeurIPS 2020 원문 §3.2와 식 (2)~(6)을 대조했습니다. Table 1 수치는 ImageNet·ResNet-50·batch 6144라는 저자 실험 범위로 제한했으며, 다른 domain의 성능으로 일반화하지 않았습니다.
- article·learning·graph·formula·calculation·pseudocode·Viz·한국어 감사, ESLint, 8GB TypeScript와 production build를 통과했습니다. 1440×1000과 390×844에서 네 시각화의 01→04 키보드 이동, 가로 넘침 0, reduced-motion 04/04 정지, JavaScript 비활성 정적 본문을 확인했습니다. 전수 장부는 검토 588편·미검토 403편입니다.

## 2026-10-25 · AI Batch 45 이미지 분류 데이터 경계 (로컬 검수 완료, 배포 대기)

- 이미지 분류 묶음을 데이터 경계·표현과 비용·학습 단계·확률과 판정의 네 영역으로 고정하고, 첫 글에 직속 부모·현재 영역·같은 트랙의 이웃 글을 보여 주는 공통 locator를 추가했습니다.
- `product-17` 원본 한 장과 세 crop을 끝까지 추적합니다. 파일별 분리로 같은 상품이 학습·검증 양쪽에 남는 실패를 먼저 보여 주고, 같은 `source_id`를 가진 파일 전체를 한 split으로 옮긴 뒤 group 교집합이 0인지 검사합니다.
- 첫 시각 자료는 명시적 재생 뒤 다섯 장면을 한 번만 진행하고 마지막에서 멈춥니다. 키보드 이동을 지원하며 reduced-motion에서는 자동 진행을 막습니다. JavaScript가 없으면 다섯 장면의 제목과 결론을 같은 순서의 정적 목록으로 제공합니다.
- scikit-learn 1.9.1 GroupKFold 문서와 Pineau 등의 재현성 보고 논문을 역할별로 대조했습니다. 임의의 성능 수치는 만들지 않았고, group 경계·split digest·class map·transform·seed를 비교 조건으로 남기는 범위만 설명했습니다.
- 전체 strict 감사, 8GB 상한 production build, 1440x1000·390x844, 키보드, 마지막 장면 정지, reduced-motion, JavaScript 비활성 390x844를 확인했습니다. 공개 URL 검증과 같은 묶음의 나머지 세 글 검수가 남았습니다.

## 2026-10-25 · AI Batch 44 Laya 결정 모델 (로컬 검수 완료, 배포 재시도 대기)

- `ai/laya-system1-decision-model`을 청구 문의 하나에 `choice`·`score`·`noul` 질문을 붙이는 장면에서 시작해, checkpoint 선택 → 입력 시퀀스 → marker 점수 → 보정된 확률 답을 따라가도록 다시 구성했습니다. 상위 Gateway가 맡는 LLM·업무 전환과 Laya Router가 맡는 checkpoint 선택도 별도 책임으로 구분했습니다.
- GitHub `v0.4.15` 릴리스와 고정 tag의 routing 문서·README, 보관한 `432312b` 코드, 외부 평가 논문 arXiv 2610.02267을 따로 대조했습니다. 제작사 벤치마크와 독립 평가를 한 순위표로 합치지 않았고, `head_max_len`을 실제 head 길이로 오해했던 설명을 `512 - 실제 head - 1` 계산으로 바로잡았습니다.
- 첫 시각 자료는 다섯 상태의 소유자와 출력이 실제로 바뀌는 장면으로 만들었습니다. 자동 반복 없이 5초마다 한 장면씩 진행하고 마지막에서 멈춥니다. 데스크톱에서는 전체 경로를 한눈에 보고, 모바일에서는 8px짜리 다섯 칸 대신 읽을 수 있는 세로 단계 흐름을 사용합니다.
- 관련 strict 감사와 ESLint, 8GB 상한 TypeScript·production build를 통과했습니다. 1440×1000과 390×844에서 page overflow 0, 깨진 이미지 0, 키보드 좌우 이동, 마지막 장면 정지, 49.5px 조작부를 확인했습니다. reduced-motion에서는 재생을 막고 수동 장면 선택은 유지합니다.
- 검수 장부를 `reviewed-local`로 올리고 정적 본문 허용 목록에 추가했습니다. JavaScript 비활성 390×844에서 전체 14개 절·다섯 단계 정적 목록·마지막 부모 지도 반환을 확인했으며 조작 버튼은 노출되지 않았습니다. 첫 배포는 최종 소스 변경 뒤 토폴로지 지문이 달라 strict 감사에서 중단됐고, 실제 지문으로 갱신한 뒤 재배포를 기다리고 있습니다.

## 2026-10-25 · AI Batch 43 Agent Skill (작성·검수 완료, 배포 대기)

- `ai/skills-anatomy`를 CI 수정 요청 하나의 metadata 선택→SKILL.md 전체 로딩→필요 자료→기존 권한 안의 실행→결과 검증 경로로 재작성했습니다.
- OpenAI 공식 문서에서 바로 확인되지 않는 metadata 비율·문자 수 상한과 제품별 local scope 일반화를 제거하고, Skill·Tool·MCP server·Plugin의 책임을 현재 문서 기준으로 분리했습니다.
- 첫 시각 자료를 본문보다 먼저 배치하고 모바일에서는 큰 SVG 대신 읽을 수 있는 3열 상태 지도를 제공합니다. 자동 재생 없이 여섯 장면을 키보드와 버튼으로 이동하며, reduced-motion에서는 정지 상태를 유지합니다.
- 관련 strict 감사, 8GB TypeScript 검사와 production build를 통과했습니다. 390×844·1440×1000에서 overflow·조작부 겹침·console 오류 0을 확인했고, JavaScript 비활성 production preview에서도 여섯 단계와 결론이 모두 보입니다. 화면 근거는 `output/playwright/ai-skills-anatomy-batch-43/summary.json`입니다.
- 이전 GitHub Pages 실행이 진행 중이어서 새 변경은 아직 원격 배포하지 않았습니다.

## 2026-10-24 · Kubernetes 재귀 학습 묶음 (완료)

- 공개 Kubernetes 글 10편을 공통 정본 `kubernetes-learning-tree.ts`에 등록했습니다. 전체 지도와 Controller·Scheduler/Node·자원·Pod 상태·스토리지·패킷 경로·교체/확장은 `concept`, 요청 경로 실습과 SRE/변경 판단은 `practice`입니다. 별도 `reference` 글은 현재 공개 경로에 없습니다.
- 각 글의 locator가 직속 부모 영역, 현재 질문, 같은 트랙의 앞뒤 글을 같은 데이터에서 읽습니다. 실무 글은 실제 본문에 존재하는 절 anchor만 출발점으로 사용하며 strict 읽기 순서 감사가 공개 경로 누락, 미검토 상태, 사라진 anchor를 실패로 처리합니다.
- 중요한 가정과 계산은 설명 문단보다 먼저 보이도록 바꿨습니다. Controller 반올림·Job backoff, Allocatable·CPU quota·eviction, PVC binding·노드 장애, 종료 예산·PDB·HPA, error budget·burn rate·toil·postmortem을 정적 도식 또는 의미 있는 장면 변화로 먼저 보여 줍니다.
- 장면 애니메이션은 자동 재생과 반복을 끄고 키보드 좌우 이동과 Space 재생을 지원합니다. 화면을 벗어나거나 탭이 숨으면 정지하며, 다시 보인다는 이유만으로 재개하지 않습니다. reduced-motion에서는 재생을 막되 장면 선택은 유지합니다.
- Vite SPA의 구조적 한계로 JavaScript를 끄면 모든 글이 사라지던 문제를 확인했습니다. Kubernetes 10편만 빌드 시 React 본문을 정적 markup으로 다시 렌더링해 각 공개 경로의 `noscript`에 넣었습니다. JavaScript가 없을 때도 같은 절 순서·가정·수식·결론이 보이며 인터랙션만 제외됩니다.
- Chromium으로 10편을 390×844와 1440×1000에서 열어 문서·article·시각화 overflow가 없음을 확인했습니다. 키보드 이동, 화면 이탈 정지, 재진입 상태 유지, reduced-motion을 별도로 검증했고, production preview의 JavaScript 비활성 390×844에서도 10편 모두 H1·전체 절·본문과 폭 390을 확인했습니다.
- strict 읽기 순서, article·learning·formula·calculation·reading·prose·한국어·용어쌍·architecture-flow·pseudocode 감사, ESLint, 12GB heap TypeScript, production build, `git diff --check`를 통과했습니다. JavaScript 비활성 정적 본문은 `audit:runtime` 계약에 고정했습니다.

## 2026-10-18 · ETH 블롭·Robinhood Chain·Hyperliquid 최신 사실 대조 (완료)

- 오래된 작업공간을 정본으로 삼지 않고 `origin/main`의 최신 커밋 `6efd2e51`에서 별도 복구 작업공간을 만들었다. 기존 원격 서버·NFS 작업공간의 미커밋 파일은 덮어쓰거나 삭제하지 않았다.
- Robinhood Chain의 chain ID 4663·46630, Ethereum blob 사용, 결제 단계와 Stock Token 권리는 현재 공식 문서와 일치했다. EIP-8070은 `Review`에서 `Last Call`로 바뀌었고 검토 마감은 2026-11-01이다. Glamsterdam 메타 EIP에서 Networking 항목으로 분리돼 있으며 메인넷 활성화 시각은 아직 비어 있다.
- Hyperliquid의 기본 무기한 계약 수수료, 청산의 유지 요구액 2/3 backstop, CCTP 권장과 legacy bridge deprecated, HIP-4의 완전 담보·초기 메인넷 범위는 현재 공식 문서와 일치했다. HIP-3은 DEX별 기본 담보 계산·주문장·설정을 유지하지만, 자격을 갖춘 자산에 cross margin을 켤 수 있고 한번 켜면 되돌릴 수 없다는 현재 조건을 본문에 보강했다.
- 공식 자료로 현재 사실을 대조했으며 처음 요청에 첨부됐다는 `message.txt` 원문은 복구되지 않았다. 따라서 원문의 문장별 대조를 했다고 주장하지 않고, 공개한 사실 주장은 공식 1차 자료만으로 검증한다.
- 선택 글 learning·article·graph·formula·calculation·한국어·용어·Viz 감사와 전역 reading 감사가 모두 통과했다. `NODE_OPTIONS=--max-old-space-size=8192 npm run build`도 통과해 7,861개 모듈을 빌드하고 정적 public route 2,086개와 404 fallback을 만들었다. 기본 4GB Node heap에서는 TypeScript가 OOM으로 끝나지만, 저장소의 GitHub Pages workflow와 기존 검증 기록도 같은 8GB 기준을 사용한다.
- Chromium으로 세 글을 390×844와 1440×1000에서 열었다. 6개 조합 모두 수평 overflow·깨진 이미지·console/page 오류가 0이었고, 2026-10-18 근거 문구와 EIP-8070 Last Call·HIP-3 cross margin 보강이 실제 DOM에 나타났다. 모바일의 상세 설명 펼치기 상호작용도 닫힘→열림으로 바뀌었다.
- 남은 운영 단계: 최신 커밋을 원격에 올리고 GitHub Pages의 공개 URL에서 같은 문구와 응답을 확인한다. 원격 작업 서버의 blog 작업공간은 기존 dirty 작업공간을 건드리지 않고 이번 복구 작업공간으로 연결한 뒤 Workstream 완료 증거를 기록한다.

## 2026-10-04 · 기존 공개 글 전체 teach-system 개선 (진행 중)

- 사용자 요청: AI 글 등을 포함해 기존 공개 글에서 teach-system으로 개선되지 않은 글을 모두 찾아 개선한다. 별도 활성 goal로 진행한다.
- 기준선: commit `737c243b`, 공개 정본 799편. 이전 799편 화면 검사는 이해 중심 설명 순서의 전수 검수와 구분한다.
- 실제 공개 entry와 import된 본문을 읽어 적용 여부를 판정하고, 글별 사례·원문 적용·한계·예측 질문과 근거 anchor를 기록한다. 자동 탐색은 후보를 찾는 도구이며 최종 판정을 대신하지 않는다.
- 기존 유도·코드·근거를 유지하며 설명을 재구성하고, 본문·목차·학습 계약·개념 경로·문장·화면·빌드·배포 검증까지 이어간다.
- 첫 통합 묶음 19편: AI 기초 4·에이전트 6·암호/EVM 3·회로 6의 본문과 학습 계약·목차를 통합했다. 해당 19편 learning strict 통과. 회로 6편은 기초6+심화4의 답 누락을 보충했고 390/1440 화면 12회·절 번호·anchor·예측 질문을 검수했다. 전체 799편 완료를 뜻하지 않는다. 글별 상태는 `docs/teach-system-audit/`에 남긴다.

- 철학 핵심 질문 6편을 주제순으로 추가했다. 부품을 바꾼 자전거, 창고 문과 강제, ‘은행 앞’과 상환 약속, 통증 8점, 공연 100명의 평가, 한 주 100시간을 각각 끝까지 추적해 정체성·자유의지·언어·의식·미학·삶의 의미를 설명한다. 18개 새 개념·18개 관계, 글마다 10개 절·핵심 도식 3개·기초6+심화4·원전 또는 학술 개관 2개를 연결했다. MIT·Stanford·Yale 과정, OpenStax 공개 교재와 금융투자교육원·MIT Sloan의 파생상품 과정을 대조한 `curriculum-coverage-standard.md`를 추가해 철학·파생상품의 얕은 부분과 빈칸을 다음 작성 순서로 고정했다. 전체 공개 글 829편의 learning·graph·formula·article·topology·reading·order·prose·Korean 감사와 production build(정적 route 1,760개), 로컬 및 운영 새 경로 390/1440 화면 각 16회가 통과했다. 커밋 `a6fb2f2a`, Pages 실행 `37496216863` 배포가 성공했으며 전체 기존 글 검수 목표는 계속 진행 중이다.

- 파생상품을 `무차익 가격 → 청산·증거금 → 옵션 복제 → 그릭스·변동성 → 금리파생 → 권유·설명·기록`의 여섯 편으로 확장했다. 현물100·복제비용103·선물108, 증거금12→4→12, 콜의 20/0 복제, 그릭스 하루 근사, 10억원 FRA의 약500만원, 수출1억달러와 매도의무2억달러를 각 글에서 끝까지 추적한다. MIT Sloan, CME, CFTC, OIC, OCC, 금융소비자보호법과 금융투자교육원 과정을 대조했고 18개 새 개념·18개 관계와 글마다 기초6+심화4를 등록했다. 공개 글은 835편, 누적 실제 검토는 291편이며 남은 기존 글은 544편이다. 전체 goal은 계속 진행한다.

- 다음 통합 범위는 누적 43편(AI 기초10·AI 시스템12·암호/체인9·회로/소자/반도체12)이다. 동일 숫자 사례·실제 원문·조건과 답 경로를 재구성하고, 공식 코드로 표시했던 재구성 파일은 고정 원본과 라이선스로 교체했다. 43편 learning strict·390/1440 화면 86회 오류0·TypeScript build 검사를 통과했다. 전역 수식 1,421개는 모두 명시적 연산 주석을 갖춘다. 전체 목표는 진행 중이며 이번 변경은 아직 배포하지 않았다.

- 누적 67편을 실제 본문 기준으로 검토했다. 54편은 설명 흐름과 실제 원문 적용을 재작성했고, 13편은 기존 설명의 사례·추적·한계가 충분함을 확인해 유지했다(양자 위험 글의 논문 버전·부등호 교정 포함). 학습 계약 67편, 390/1440 화면 134회 오류0을 확인했다. 커밋할 index만 별도 디렉터리에 복사해 TypeScript 참조 프로젝트 검사와 전역 문장 호흡 검사(재검토0)를 통과시켰다. 전체799편 목표와 빌드·배포·운영 확인은 계속 진행 중이다. `checkpoint-67.json`에 이번 범위와 남은732편을 명시했다.

- 누적 86편의 실제 본문 검토를 마쳤다(설명 재작성 63편, 기존 흐름 유지와 부분 교정 23편). 학습 계약 86편 strict, 390/1440 화면 172회 최종 오류0, 커밋할 index의 별도 TypeScript·문장 검사를 통과했다. GPIO 초기화·인터럽트 소거 순서와 실제 SDK 코드를 보강했고, AA·blob 요금의 원본 코드를 대조하며 그래프 잘림을 수정했다. 기존 AA의 비용·서명 해시·조합 수 설명은 새 절에서도 유지한다. `checkpoint-86.json`에 남은713편과 미배포 상태를 기록했다. 이어지는 미분·검증 설계 글은 다음 통합 묶음으로 진행한다.

## 2026-10-04 · 요청 대비 누락 보강 (작성·검수·배포 완료)

- `teach-system`의 S/B/0–7 설명 순서와 `humanize-korean`을 적용했다. 기존 세계 이해 29편을 작은 숫자 사례→이름 없는 구조→한 경로 추적→실제 원문 적용→한계의 10단계로 다시 썼다.
- 19편을 신설해 공개 정본이 780편에서 799편이 됐다. 기존 50편의 학습 계약도 갱신했다. 의미 비교에서 기존 학습 등록과 개념의 삭제는 0이었다. [학습 변경 목록](world-systems-learning-changes.json), [개념 변경 목록](world-systems-concept-changes.json).
- 점포 일상 운영, 금융 청구권·커버드콜·유동화·레포, 인구·문화·근거·자원, AMD·HBM, 월드모델, Robinhood Chain·Glamsterdam, ZK 비용, 양자 계산·ML-KEM·양자내성 서명·QKD가 신규 19편이다. 기존 관련 정본은 중복 생성 없이 심화했다.
- ETF의 하루 목표·괴리·ETN 신용 위험, 차입과 마진콜, 커버드콜의 상승 제한·하락 노출·분배금/총수익을 실제 설명서와 계산으로 확인했다. [금융상품 29개 주제 검수표](financial-products-coverage-audit.md).
- 250개 국가·통계 지역 탐색에 관측 연도·결측을 보존했다. 각 나라의 법률을 모두 설명했다는 주장은 하지 않는다. 검증된 점포 영상·전사만 출처로 남겼다.
- AI·GPU·Web3·ZK·양자 암호의 최신 공식 문서·논문·실제 코드 고정본을 대조했다. 장치 성능 재현이나 모든 기존 문장의 전면 재검증과는 범위를 구분했다. 상세 근거는 [요청별 누락 검수표](world-systems-gap-audit.md)의 분야별 보고서에서 확인한다.
- 공개 799편을 390/1440에서 열어 수업 안내→본문→복습, 용어 카드 폭, page·수식·SVG 넘침, console을 검사했다. 발견된 공통 도식·코드 패널·개별 차트 결함을 수정하고 재검사했다. [전역 화면 결과](audits/public-route-browser-2026-10-04.json).
- 최종 strict 감사·ESLint·TypeScript·production build를 통과했다. `cbd83f6f`의 [Pages 배포 37152378400](https://github.com/dik654/blog/actions/runs/37152378400) 성공 후 신규 19편과 주요 기존 12편을 운영 주소의 두 화면 폭에서 62회 열어 오류 0을 확인했다. 운영 JS·CSS는 로컬 최종 빌드와 일치했다. [통합 검증 보고서](world-systems-validation-2026-10-04.md).

## 2026-10-03 · 세계의 사업·자산·제도 흐름 (10월 4일 추가 검수로 종료)

- 범위: [29편의 질문과 경계](world-systems-series-outline.md), [점포 영상 조사 기록](retail-youtube-research.md). 기존 전자·소자·반도체·임베디드 40편과 이어지는 경제·금융·생활 기반 글이다.
- [x] 29편의 공개 route와 category·domain 읽기 경로를 등록했다. 숫자 가정, 행위자별 돈·권리·위험 그림, 기초 6·심화 4문제, 공식 근거, concept owner·edge를 연결했다.
- [x] 입지·공사·임대차·영업양도·폐업·원상복구를 연결했다. 당시 영상 세 편 검증 주장은 10월 4일 재검수에서 정정했다. 확인되지 않은 근거는 제거하고 실제 확인 범위를 [최종 영상 검증](retail-video-verification-2026-10-04.md)에 기록했다.
- [x] 한국 외 관할권의 차이를 각 글에 기록했고 국가 비교 글에서 7개 장부를 공통 질문으로 삼았다. 38개 재사용 링크를 점검해 잘못된 두 route를 수정했다.
- [x] graph 3,765 concepts·6,040 relations·780 registered articles, learning 780/780, article·topology·reading-order·terms·prose·formula·Viz 감사, TypeScript·ESLint·production build 통과. 정적 public route 1,641개.
- [x] 29편 각각에 실제 1차 자료의 짧은 구절, 첫 숫자 사례에 대한 적용, 절 사이의 멈춤 문장 3개와 답변 절을 가리키는 예측 질문 2개를 넣었다. 점포 4편과 파생상품·국가 비교 표본을 읽으며 출처 문구의 적용 범위와 숫자 연결을 재확인했다.
- [x] Playwright Chromium으로 새 글 29편을 390×844와 1440×1000에서 총 58회 열어 overflow·KaTeX·console·Viz 오류 0건 확인. 결과: `output/playwright/sweep/2026-10-03T14-48-33/summary.json`. 공사·옵션 글의 양쪽 화면도 스크린샷으로 확인했다.
- [x] 공개 후 추가 검토에서 시장 서사 글의 `매출을 할인해 가격을 설명`한 오류를 찾았다. 주주에게 남는 연간 현금 100→150, 할인율 10%→8%의 영구 지속 가정을 밝혀 평가액 1,000→1,875로 계산하고, 실제 첫해 105와 구분했다. 본문·학습 문제·topology 사례를 함께 수정한 뒤 해당 route를 390/1440 화면에서 재검사했다.
- [x] 10월 4일 29편 전부를 독립 10단계로 재작성했다. 화면 절 번호, 목차, 기초·심화 문제와 예측 질문의 답 절을 함께 맞추고 본문·화면 검수를 완료했다.

## 공통 기반

- [x] 작성 정본: `docs/blog-rewrite-contract.md`
- [x] Viz 정본: `docs/viz-design-standard.md`
- [x] 수식 component: `ExplainedFormula`
- [x] Viz 정적 검사: `npm run audit:viz`
- [x] article 계약 감사: `npm run audit:articles`
- [x] 선수 개념·학습 질문·논문 해설 감사: `npm run audit:learning`
- [x] 전역 concept owner·canonical path·relation·stage 감사: `npm run audit:graph -- --strict`
- [x] 모든 새 concept가 정확히 한 canonical article에서만 정의되고 `canonicalHref`의 article과 owner가 일치하는지 검사하는 전역 감사
- [x] 기초과학 concept의 관측량·단위/차원·모델 전제·측정 예·한계와 물리 좌표계 누락을 막는 `scientificGrounding` 감사
- [x] 공개 catalog 전체를 대상으로 concept·stage·실제 import closure·제목 병렬 주제를 계산하는 `audit:topology` 추가

### 2026-08-27 · 전역 article topology CRUD 재검토

- [x] 기준선 564개 공개 route에서 휴리스틱으로 잡힌 43개 글을 실제 학습 질문·canonical ownership·근거·exercise 기준으로 `keep / split / merge / rename / delete` 판정하고 decision fingerprint를 등록
- [x] Qwen 한국어 일관성에서 Smoothie weight editing과 한국어 reasoning post-training을 독립 정본으로 이동하고 기존 anchor를 summary redirect로 보존
- [x] RAG 전체 pipeline에서 BM25·HNSW·RRF·cross-encoder candidate funnel을 독립 정본으로 이동하고 ingestion·grounding·evaluation arc와 분리
- [x] MPC에서 Shamir secret sharing과 Paillier cryptosystem의 독립 유도·보안 전제를 별도 정본으로 이동하고 MPC/DKG 글은 조합 경계만 소유
- [x] CUDA 기초와 ISMS security-infra 제목을 실제 단일 학습 arc에 맞게 개명하고 이전 slug는 유지
- [x] 공개 article contract의 유일한 material failure인 `gpu/cfd-finite-volume-gpu`의 overview anchor 계약을 수정
- [x] Claude adversarial review의 채택·기각과 원문 재검토 결과를 decision journal에 기록
- [x] 전역 topology·article·learning·graph·formula·Viz·build와 390/1440 변경 route 검증
- [x] GitHub Pages 재배포와 production route 확인

- 구조 변경 뒤 공개 article은 569개다. 새 정본은 `smoothie-qwen-weight-editing`, `qwen-korean-reasoning-posttraining`, `retrieval-ranking-funnel`, `shamir-secret-sharing`, `paillier-cryptosystem` 다섯 개이며, 세 parent는 독립 수업의 본문·문제·concept owner를 비우고 경계 설명과 연결만 남겼다.
- `audit:topology --strict`는 현재 `keep 529 / split-review 40`이며 모든 후보가 reviewed/implemented decision과 fingerprint를 가진다. `keep`에는 하나의 학습 arc뿐 아니라 동일 fixture에서 correctness·failure·cost·rollback을 판정하는 `sharedGate`가 필수다.
- Pages workflow는 build 전에 learning·graph·formula·article·topology·reading strict audit를 각각 실행한다. 따라서 다음 편집자가 local audit를 생략해도 stale topology fingerprint와 owner/learning/formula 계약 위반은 배포를 막는다.
- Claude 1차 검토의 invalid relation, parent learning 중복, dead link, stale label, missing gate, physical ownership, orphan legacy 지적을 반영했다. 2차 검토에서 남은 MPC catalog label과 import되지 않는 Go/Viz/data 파일까지 정리했으며 삭제 파일은 Git 이력에서 복구할 수 있다.
- `audit:learning` 569/569, graph 2,468 concepts·3,743 relations·invariant failure 0, formula explicit 1,176/1,176, article/topology/reading/Viz/terms 감사, ESLint와 production build가 통과했다. Build는 576개 static public route와 404 fallback을 생성했다.
- Playwright로 11개 변경 route를 390×1000·1440×1000에서 총 22회 검사했다. HTTP·heading·본문 길이·기초/심화 문제·paper path·document/Viz/formula/SVG overflow·KaTeX·console·request failure가 모두 0건이었고 Shamir route는 1440×1000·390×844 screenshot을 육안 확인했다.
- commit `7e5233e9`의 [Pages run 32992353156](https://github.com/dik654/blog/actions/runs/32992353156)에서 여섯 strict audit·production build·artifact upload·deploy가 모두 통과했다. 운영 주소 `https://dik654.github.io/blog/`에서 같은 11개 route를 390/1440으로 다시 22회 검사해 실패·console/network error 0을 확인했고, `/crypto?sub=mpc`의 새 Shamir·Paillier 정본 label과 기존 label 제거도 확인했다.

### 2026-08-24 · 전역 Viz 오류·명시 수식 주석 backlog 종료

- [x] 공개/legacy Viz 정적 감사의 실제 오류 830건을 0건으로 정리. 413개 파일의 `strokeWidth` 812건을 1.2로 통일하고 gradient 12건·oversized radius 5건·heavy shadow 1건을 flat 표현으로 교체
- [x] 임계 구간의 의미가 있던 Aave health factor·Maker collateral ratio·network segmentation은 gradient를 단색으로 뭉개지 않고 경계가 분명한 구간별 band로 교체
- [x] 공개 562개 글의 `ExplainedFormula` 1,170개 모두 실제 원식 fragment를 쓰는 `annotatedFormula`와 explicit `operations`를 갖도록 전환. 전환 대기 771개/529 files를 0으로 닫고 raw display·unsafe KaTeX escape도 0 유지
- [x] `scripts/migrate-formula-annotations.mjs`를 추가해 `String.raw`의 raw TeX, 등식 우변·합·곱·비율·판정, 기존 term/idea 문맥을 이용한 migration을 dry-run→KaTeX parse→write 순서로 수행. 행렬·cases·dynamic config는 safe fallback 또는 직접 annotation으로 처리
- [x] Article strict material violation 0. Viz가 없는 text-first 글 60개는 score 1 review hint이며 계약상 strict 실패가 아님을 재확인
- [x] Topology strict 통과: 562 routes 중 keep 519, split/rename review 43. 이 43건은 section·line·concept 수 기반의 CRUD 검토 queue이며 현재 canonical owner·learning path 오류는 아님
- [x] Formula require-explicit, article, Viz, learning 562/562, graph 2,438 concepts·3,699 relations·invariant 0, topology, reading, terms, TypeScript, diff-check 통과
- [x] Production build 통과. Playwright Chromium으로 공개 562 route × 390/1440 = 1,124 viewport를 실제 로드해 HTTP·heading·page/Viz/formula/SVG text overflow·KaTeX parse·explicit operation·console/page error를 검사했고 기능 실패와 console error/warning이 모두 0임을 확인. `vllm-serving`의 FOCUS 전환도 `개념 3/11 · 컷 5/5` → `개념 4/11 · 컷 1/5`로 회귀 검증했으며 Motif 3 desktop·ARIMA mobile을 육안 확인. Pages 재배포는 이 ledger 변경과 함께 수행

### 2026-08-15 · 아티클 경계를 고정값이 아닌 CRUD 대상으로 재개방

- [ ] 공개 route 전부를 `keep / create / split / merge / rename / delete` 관점으로 재검토하고, 독립 수업을 한 글에 압축한 route의 concept owner·본문·문제·근거를 실제 새 route로 이동
- [ ] 이전 URL을 보존하는 redirect·alias 계약과 orphan link 감사를 추가하고 split·merge·rename·delete마다 자동 검사
- [ ] 모든 `ExplainedFormula`가 generic fallback이 아니라 식의 실제 항과 연산 의도를 명시한 `annotatedFormula`·`operations`를 갖도록 전역 전환
- [x] 첫 분리 사례 `/ai/model-vram-budgeting`을 범용 VRAM 정본으로 만들고 Qwen 글은 Qwen-specific architecture 적용 예만 소유하도록 중복 축소. Public catalog 391, graph 2,309 concepts·3,390 relations·owner/invariant 0, selected learning·route·Viz·build 통과
- [x] RLHF 한 글에 섞여 있던 DPO·Constitutional AI·ORPO·KTO를 독립 public route로 분리하고 `/ai/rlhf`는 reward model·online PPO만 소유하도록 축소. 다섯 route 모두 topology `keep`, exact 6+4, explicit operation-annotated formula, 신규 keyboard Viz와 selected strict audit 통과
- [x] MCP의 protocol core·primitive·transport·production operation을 독립 public route로 분리하고 Claw MCP 구현 사례와 소유권을 분리. 네 route 모두 topology `keep`, 새 prerequisite edge 5개, exact 6+4, operation-annotated formula, 자동 재생·키보드 Viz와 selected strict audit 통과
- [x] 서버 network 한 글에 섞여 있던 workload·Ethernet, PCIe·NVLink, RDMA·RoCE, GPU collective를 네 독립 public route로 분리하고 canonical owner·evidence·선행 relation을 새 경계에 맞게 이동. 다섯 기존 수식은 항별 연산 의도를 직접 표시하고, 네 route 모두 도형 기반 자동 재생·키보드 Viz와 390/1440 실브라우저 검수를 통과
- [x] 활성화 함수 한 글의 11개 독립 concept을 기초 함수·rectifier·smooth/gated FFN 세 route로 분리하고 canonical owner·evidence·exact 6+4를 이동. `negative-slope → self-normalization → smooth gate` 비교 edge를 추가하고, 11개 수식 모두 연산 의도 주석·도형 기반 자동 재생/키보드 Viz로 교체
- [x] 지식 증류 한 글을 고전 logit/feature·cross-tokenizer sequence·student-visited on-policy·generation self-distillation 네 route로 분리. Synthetic provenance·self-generation·stop-gate concept 3개와 relation 6개를 새로 만들고 canonical owner·evidence·exact 6+4를 새 경계로 이동
- [x] 새 네 글의 수식 11개를 모두 domain-specific `annotatedFormula`와 explicit operation으로 작성하고, 공통 operation card의 KaTeX 두 줄 주석 간격·수직 padding을 전역 보강. 도형 기반 4장면 Viz는 화살표 키·Space·자동 재생을 지원하며 390/1440에서 page·Viz·KaTeX overflow와 console error 0을 확인
- [ ] 현재 전역 잔여량: public catalog 442, topology `split-review` 72·`rename-or-split-review` 2, explicit formula 156/1,082·전환 대기 926. 휴리스틱 후보는 본문 학습 질문을 확인한 뒤 실제 CRUD하며 필요한 concept·relation도 함께 확장한다.

### 2026-08-15 · WEBCAT · Ethereum future roadmap · binary-field proving · permissioned RWA markets

- [x] WEBCAT을 HTTPS·SRI·CSP와 구분하고 signed manifest → transparency log → browser local verification의 정의·형태·실패 경계를 새 정본 글과 자동 재생 Viz로 설명
- [x] Ethereum future roadmap을 post-quantum·privacy/verifiability·native rollup·spec simplification 축으로 나누고 현재 배포/채택 검토/연구 방향/실험 결과 상태로 표시
- [x] Poseidon의 ZK-friendly primitive 선택과 Binius/Flock의 conventional-hash-friendly proving 전환을 binary field 선수 개념·reduced/full-round security margin·조건부 benchmark 경계와 함께 연결
- [x] Uniswap v4 Permissioned Pools의 adapter·hook·position manager·router를 정의부터 쌓고 RWA legal claim·DvP·issuer allowlist 책임과 연결
- [x] 신규 3 route 각 기초6+심화4 역검사, graph/evidence/editorial 정합성 완료. Global learning 389/389, graph 2,299 concepts·3,364 relations·invariant 0, selected article/Viz, route tests, tsc·production build·diff-check 통과. Playwright 6 routes×390/1440에서 page·Viz·KaTeX overflow 0, console error/warning 0이며 자동 장면 전환과 모바일 다단 주석 수식을 육안 확인

### 2026-08-15 · CUDA fusion·Megakernel 바닥 지식 보강

- [x] `/gpu/cuda-perf-analysis`에 kernel launch·HBM 중간값에서 시작해 register live range·spill·occupancy를 먼저 설명하고 작은 fusion과 Megakernel을 구분
- [x] Unfused → small fusion → Megakernel pressure → FlashAttention tile → persistent work queue를 도형과 재생으로 보여 주는 신규 Viz, 32/64/128/255 registers/thread별 resident warp 계산 Viz 추가
- [x] Fusion ROI와 register-limited residency 식을 모바일 3행 식으로 나누고 각 곱·나눗셈·합·차의 의도를 KaTeX underbrace로 직접 주석 처리했으며 FlashAttention을 IO-aware tile fusion 사례로 연결
- [x] 신규 canonical concepts 4개·relation 12개, 기초6+심화4, CUDA 12.8.1·FlashAttention·Persistent Threads evidence를 갱신. Learning 386/386, graph 2,283 concepts·3,343 relations·invariant 0, article/Viz/formula/reading strict, tsc·production build·diff-check 통과. Playwright 390/1440에서 page·모든 Viz·KaTeX overflow 0, style 위반 0, console error/warning 0이며 장면 탭·자동 재생·128 registers→16/64 warps 상태 전환을 실제 확인

### 2026-08-14 · 개념별 수업 흐름·수식 연산 주석·설명형 애니메이션

- [x] 공개 386개 글 모두 본문 전에 실제 개념명·단계 연결이 항상 보이는 overview map과 `익숙한 장면 → 용어 이름과 정의 → 앞뒤 형태 → 작은 예 → 실패 경계` 스토리보드를 렌더하고, 재생 시에는 이를 5컷으로 설명하도록 변경
- [x] overview map을 텍스트 카드 목록에서 입력(평행사변형)·처리(원)·판정(마름모)·기록(원통)·상태(둥근 사각형) 도형과 SVG 화살표를 쓰는 흐름도로 교체하고, 선택한 개념의 Before → Now → Next도 같은 도형 문법으로 확대. 재생 중에는 점선 연결이 진행 방향으로 이동
- [x] 공통 수업 Viz에 이전·다음·재생·일시정지와 진행률을 추가하고, `prefers-reduced-motion`에서는 자동 전환과 motion을 비활성화
- [x] 처음 설명하는 용어와 선수 개념 카드를 모두 단일 열·본문 폭으로 바꿔 긴 설명이 좁은 다단 카드에 갇히지 않도록 교정
- [x] `ExplainedFormula` 1,037개 모두에 KaTeX `underbrace` 연산 의도 영역을 추가하고, 도메인 식은 `annotatedFormula`·`operations`로 실제 항의 곱·합·mask 이유를 식 안에서 직접 설명할 수 있게 확장
- [x] `String.raw` 없이 작성되어 JS escape에 노출됐던 KaTeX 기호 141개를 정상화하고, 동일 오류의 재유입을 `audit:formula --strict`에서 차단
- [x] `filecoin-onchain-cloud`를 dataset record, period state, payment rail 순으로 다시 정의하고 period 판정·rail ledger 갱신·최종 서비스 조합을 각각 재생 가능한 신규 Viz로 구현
- [x] 모바일 가로표로 남았던 BFT 비교축·합의 계열·Tendermint lock trace를 새 반응형 카드 Viz로 교체해 390px에서 가로 스크롤 제거
- [x] Playwright Chromium으로 386 route × 390/1440 = 772회 실제 본문 로드 검사: 개념 탭 3,437회 클릭, 수식 2,114회·연산 의도 4,586개·재생 컨트롤 778개 확인, page/Viz/KaTeX/console/page error 0
- [x] 5컷 재생 교정 뒤 390px에서 386 route를 다시 검사해 수업 Viz가 onboarding·본문보다 먼저 오고 page/Viz 폭·console error가 모두 0임을 확인
- [x] 도형 흐름 최종형을 Playwright로 공개 386 route × 390/1440 = 772 viewport 재검사: overview 도형 3,437개, 확대 도형 1,158개, 단계 1,797개와 단계 연결선 1,411개를 확인했고 누락·폭 넘침·console/page error 0

### 2026-08-14 · 용어 밀집 문단을 세로 설명으로 전환

- [x] `TermBreakdown` 공용 컴포넌트를 추가해 `용어 한 줄 → 상세 설명 → 작은 예 → 다른 필드와의 경계`를 본문 폭의 세로 목록으로 렌더
- [x] `filecoin-onchain-cloud`의 네 service 기록, dataset generation 12개 필드, store/addPieces receipt, period state 3개 값, payment rail 5개 항목을 장문 나열에서 세로 설명으로 전환
- [x] 굵게 표시한 용어가 한 문단에 세 개 이상 직접 등장하는 기존 문단 260개는 전역 article style에서 각 용어가 `— 용어`로 새 줄을 소유하도록 보강
- [x] 강조 markup이 없는 fixture·receipt·benchmark 목록도 전역 렌더 단계에서 가운데점마다 실제 줄을 나누고 `—` 항목으로 표시하도록 보강
- [x] 실제 공개 import closure 2,640개 파일을 검사하는 `audit:terms`를 추가하고 현재 `filecoin-onchain-cloud`의 밀집 문단 후보가 0임을 확인
- [x] Playwright 390px 전역 재검사에서 공개 386 route의 실제 렌더 문단 265개·용어 996개에 줄바꿈 규칙이 적용되고 page overflow·style 누락·console error가 모두 0임을 확인
- [x] plain-text 후보가 있는 168 route를 브라우저 35개 단위의 새 세션으로 재검사해 문단 227개·항목 1,360개가 실제 줄바꿈되고 overflow·invalid marker·console error가 0임을 확인
- [ ] 줄바꿈은 전역 적용됐지만, 그중 실제 새 개념 소개인 문단은 fixture 목록과 분리해 `TermBreakdown` 또는 문단별 정의 절로 계속 전환

## 새 learning contract 기준으로 다시 열어 둔 글

기존의 내용·수식·Viz 검수를 통과했더라도, 핵심 논문이 둘 이상인 전문 글은 선수 개념·학습 결과·논문 내부 해설 경로를 다시 확인한다. 특히 선수 개념은 현재 category에서 멈추지 않고 수학·통계·물리·컴퓨터 구조 등 실제로 필요한 기초까지 재귀적으로 따라간다. 정본 글·anchor·초심자 설명이 비어 있거나 `entryLevel` 글에 닿기 전에 순환하면 상위 글도 완료로 보지 않는다.

이후 범위를 전체 블로그로 확장했다. 2026-08-14 현재 실제 공개 카탈로그의 고유 article route 386개 전부에 Knowledge graph와 learning contract가 등록되어 미등록 글은 0개다. 386개 모두 새 DoD의 정확한 기초 6개+심화 4개와 본문·근거 anchor까지 strict audit를 통과했으며, 이전 문제 수 기준으로 남아 있던 구계약도 0개다. Audit는 파일시스템의 source folder나 public alias를 별도 article route로 중복 집계하지 않고 `src/content/index.ts`의 실제 공개 카탈로그를 분모로 사용하며, 새 route가 추가되면 분모도 함께 갱신한다. 또한 같은 concept를 두 글이 동시에 새 개념으로 소유하거나 concept의 `canonicalHref`가 실제 owner와 어긋나거나 새 concept가 relation edge 없이 고립되면 해당 글을 완료로 처리하지 않는다. 현재 2,283개 concept·3,343개 relation은 정본 owner 중복·경로 불일치·dangling/self/duplicate edge·고립 node가 모두 0개이며 `audit:graph --strict`를 통과한다. 완료된 정본·응용 글의 상세 근거는 아래 한 곳에서 관리한다.

### 읽기 경험 재구성 및 실제 공개 closure 감사

- [x] Learning contract 전체가 본문 앞에서 수천 px를 차지하던 순서를 `짧은 수업 안내 → 실제 본문 → 용어·개념 그래프·연습문제 복습 → 근거`로 재구성
- [x] 각 단계에 연결 문장과 작은 worked example을 노출해 정의·수식 목록이 아니라 본문으로 들어가는 설명 경로로 표시
- [x] “이 글 안에서 처음 설명하는 용어”의 중첩 4열 효과를 제거하고, 본문 크기·긴 행간의 넓은 카드로 교체
- [x] Learning·article·Viz 전역 audit를 public catalog의 실제 import closure 기준으로 강화해 미참조 legacy sibling 파일이 anchor나 Viz 통과 증거가 되지 않게 함
- [x] 강화된 closure 감사에서 발견된 `ai/backprop-optimization`의 Loss·Softmax·Cross-entropy 실제 렌더 누락을 복구
- [x] Playwright Firefox로 공개 386 route × 390/1440 = 772회 검사: 수업 안내→본문→복습 순서, 용어 카드 폭 250px 이상, page·Viz·formula·SVG overflow와 application console failure 0

### 재귀 선수 지식 경로 — 현재 닫힌 기반

- [x] `벡터·내적·norm`: scalar에서 시작해 projection·Cauchy–Schwarz의 증명 아이디어와 반례까지 연결
- [x] `함수·미분·gradient`: 함수 합성·극한·derivative·local linearity·chain rule·partial derivative·Jacobian·gradient·subgradient를 수치 예와 문제로 연결
- [x] `확률·조건부확률·기댓값·분산`: outcome·event·conditional probability·확률 chain rule과 random variable·expectation·variance·sample mean·큰 수의 법칙을 sequence model과 mini-batch gradient까지 연결
- [x] `최적화·convexity·수렴`: objective·minimizer·convexity·smoothness·strong convexity·condition number·convergence theorem의 전제와 반례를 연결
- [x] `지수·로그`: 반복 곱셈·역함수·곱의 로그·밑 변환을 surprisal과 likelihood가 읽히는 entry-level 수학 경로로 연결
- [x] `복소수·회전·Euler 공식 → DFT·FFT`: radian·단위원·복소평면·수렴급수·roots of unity에서 sampling·window·Cooley–Tukey·STFT·convolution theorem까지 연결
- [x] `문자·Unicode·UTF-8 → Tokenizer`: bit·byte·code point·grapheme·normalization·offset 좌표에서 BPE·WordPiece·SentencePiece/Unigram·checkpoint compatibility까지 연결
- [x] `행렬·rank·SVD → 분포 의미론 → Word2Vec → BERT`: linear map·orthonormal basis·truncated SVD에서 count/prediction embedding·contextual encoder·retrieval 경계까지 연결
- [x] `Image tensor → CNN`: local cross-correlation·weight sharing·spatial geometry·translation equivariance·theoretical/effective receptive field·dilation·depthwise 분해·task output 계약까지 연결
- [x] `확률·likelihood → 생성 모델 지도 → VAE`: density/sampling tractability에서 latent marginalization·ELBO·change of variables·adversarial ratio·score를 나누고, amortized inference·reparameterization·Gaussian KL·posterior collapse·IWAE·VQ-VAE까지 연결
- [x] `미분·확률 → ODE/SDE·수치적분 → Diffusion`: initial-value problem·Euler error/stability·Heun NFE·Brownian √Δt에서 DDPM noise/score·reverse SDE·probability-flow ODE·flow matching·latent diffusion·CFG까지 연결
- [x] `Activation functions`: 미적분 정본을 선수로 삼아 step·포화·ReLU·SELU·smooth gate·SwiGLU의 서로 다른 문제와 비용을 구분
- [x] `Backpropagation`: chain rule·Jacobian 정본을 VJP·reverse mode·fan-out accumulation·batched linear backward로 확장
- [x] `Optimizer`: stochastic estimate·gradient accumulation·EMA·raw moment·bias correction·adaptive preconditioning·AdamW를 확률과 최적화 정본에서 확장
- [x] `RNN → LSTM → Seq2Seq → Attention`: recurrent state와 시간축 gradient에서 시작해 gated memory·conditional sequence·autoregressive decoding·differentiable memory read까지 연결
- [x] `Cross-entropy → Attention → Transformer → SFT → RLHF`: log·expectation에서 likelihood objective를 만들고, softmax·attention read·language-model policy와 response-token supervision을 거쳐 preference update까지 선수 경로를 연결
- [x] `Autoregressive decoding → KV cache → GQA → hybrid allocator → admission`: token당 cache shape와 layer별 보존 길이·runtime group·요청 분포를 동시성 결정으로 연결
- [x] Knowledge graph 전용 `audit:graph --strict`: 2,283개 concept·3,343개 relation의 owner·canonical path·edge·고립·화면 stage coverage 통과
- [x] 공개 catalog 386개 글은 모두 canonical owner·anchor·entry-level 재귀 선수 경로·기초 6개+심화 4개 coverage 통과
- [x] 이전 learning contract 40개를 정확한 6+4 문제와 article-only 역검사 기준으로 재개방해 보완
- [x] 확률·통계 기반 글은 optimizer 소비 경로에서 필요한 범위까지 첫 canonical closure 완료
- [ ] 물리·컴퓨터 구조 기반 글은 실제 소비 글을 이관하면서 필요한 node부터 같은 방식으로 계속 확장. 분산 시스템은 process·failure·safety/liveness → SMR → permissionless PoW·PoS까지 첫 정본 경로를 닫음

- [x] Foundations·NLP: ARIMA·ECOD·LSTM time-series를 포함한 공개 catalog learning contract 재검수 완료
- [x] Generative: 생성 모델 전체 지도·deterministic autoencoder·VAE·GAN·Diffusion을 새 learning contract 기준으로 재검수
- [x] Practical ML: data augmentation·imbalanced data·GBDT·tabular/sequence modeling·transfer learning·LR scheduling·regularization·image/video/multiview·contrastive/sentence embedding·quantization·pruning·distillation·RAG·LoRA
- [x] LLM·Agents: Open-R1·ViT·YaRN·Agentic patterns·hybrid attention serving·SAE·vLLM speculative decoding 재검수 완료
- [x] From scratch: DeZero autodiff·neural-network layer·stateful layer를 고정 수치 예와 Rust ownership·resume release gate까지 재검수
- [x] 저장소 진입 지침: `AGENTS.md`

## 검수 완료한 우선 페이지

### AI / RLHF · DPO · CAI · ORPO · KTO learning contract 보강

- [x] 약어보다 먼저 feedback schema·policy update·online/offline이라는 핵심 아이디어를 제시하고 policy·SFT·preference optimization의 최소 정의를 서론에 보강
- [x] 선수 개념과 본문에서 처음 설명할 용어를 분리하고 각 canonical 기초 글로 연결
- [x] 다 읽은 뒤 답할 수 있어야 하는 질문 5개에 확인 기준과 본문 anchor를 연결
- [x] InstructGPT·PPO·DPO·CAI·ORPO·KTO 여섯 논문 모두 원문과 내부 paper reading note를 양방향으로 연결
- [x] Learning contract 등록·outcome anchor·paper explainer anchor를 검사하는 `audit:learning --strict --require-registration` 추가
- [x] desktop 1440px / mobile 390px에서 learning contract·논문 경로·수식 6개·Viz overflow 없음 확인 및 production build 통과
- [x] 지수/로그·cross-entropy·Transformer·독립 SFT 정본을 선수 글로 등록해 RLHF까지의 재귀 경로를 entry-level 글까지 닫음

### AI / 지수·로그 → Cross-entropy → Transformer → SFT

- [x] 지수/로그를 무선수 정본 글로 추가하고 반복 곱셈·역함수·곱의 로그·밑 변환을 수치 예와 기초/심화 문제로 연결
- [x] Cross-entropy의 surprisal·entropy·empirical risk·maximum likelihood·KL을 지수/로그·확률 정본에서 재귀적으로 연결
- [x] Transformer의 token embedding·position signal·attention visibility·scaled dot-product attention·residual/normalization·scaling law를 독립 concept node로 등록
- [x] SFT를 RLHF의 하위 절이 아닌 독립 정본 글로 만들고 demonstration·response-only loss mask·teacher forcing·exposure bias·packing boundary·독립 평가를 보강
- [x] FLAN·Self-Instruct·InstructGPT SFT 및 Transformer·Pre-LN·GLU·scaling 근거를 내부 해설 anchor와 연결
- [x] 1440px·390px Playwright에서 5개 글의 raw display 수식 0개, page overflow 0을 확인하고 SFT response-mask Viz의 모바일 고정 폭을 responsive grid로 수정
- [x] `audit:learning` 15개 재귀 경로, 대상 `audit:viz`, production build와 `git diff --check` 통과

### AI / LLM harness engineering

- [x] Model proposal과 runtime의 authorization·execution·observation 책임을 분리하고, 자연어 요청 → run contract → evaluation → regression → control-flow 선택의 top-down 흐름으로 재작성
- [x] Prompt·context·harness·loop·graph를 직선 계보로 제시하지 않고 2023–2026 공개 논의의 병목 이동과 용어의 불확실성을 구분
- [x] Objective·context·authority·artifact·verifier·recovery의 여섯 계약과 idempotency·receipt·checkpoint·rollback·escalation을 보강
- [x] Final artifact뿐 아니라 trajectory·side effect·operational budget을 평가하고 production trace를 재현 case·regression suite로 바꾸는 절차를 보강
- [x] OpenAI harness 사례·Anthropic workflow/agent 및 long-running harness·LangChain loop engineering 원문을 visible evidence로 연결하고 일반화 범위를 제한
- [x] 기초/심화 문제 10개와 canonical concept 10개를 실제 learning contract에 등록하고 artifact·trajectory·effect·budget Boolean acceptance 수식을 질문·아이디어·기호·전제·해석 순서로 연결
- [x] 고정 폭 control-flow 표를 flat responsive ledger로 바꿔 390px에서 가로 스크롤 없이 workflow·agent loop·checkpoint·loop stack을 비교
- [x] 구형 animated SVG·StepViz·중복 data 14개를 제거하고 flat responsibility·history·run contract·evaluation·iteration·control-flow Viz 8개로 교체
- [x] desktop 1440px / mobile 390px에서 Viz·canvas·페이지 overflow 없음과 렌더 간격을 확인하고 production build 통과

### AI / Context engineering · RAG entry · memory · compaction

- [x] Prompt 작성법에서 시작하지 않고 한 inference가 실제로 읽는 token state → selection·injection·compaction·isolation → instruction/data/enforcement → RAG provenance → working/long-term memory → source별 budget·position 평가·cache 경계의 top-down 흐름으로 보강
- [x] Output reserve를 먼저 확보하는 source별 context token 장부를 질문·아이디어·기호·전제·해석 순서의 설명형 수식으로 추가
- [x] Lost in the Middle·MemGPT 원 논문과 Anthropic context engineering·context management 공식 자료의 문제·기여·전제·claim 한계를 본문 anchor에 연결
- [x] 기초/심화 문제 10개와 canonical concept 9개를 등록하고 RAG 구현 세부·하네스 권한·compaction 구현 정본을 중복하지 않고 링크로 재사용
- [x] 기존 Viz의 표현 방식은 유지하면서 1.5px 선을 1.2px로 정리하고 SVG text bounding box·gradient·shadow를 1440px와 390px 실제 렌더에서 확인
- [x] desktop 1440px / mobile 390px에서 수식 1개·Viz 15개·논문 anchor 4개·page/Viz/formula overflow 없음·gradient/shadow 0·console warning/error 0을 확인

### AI / Agentic patterns · ReAct · plan · reflection · multi-agent

- [x] 패턴 이름 나열 대신 observable state → model proposal → runtime authorization/execution → typed observation → state update → verified exit의 최소 loop에서 시작하는 top-down 흐름을 확정
- [x] Agent state transition 수식을 질문·아이디어·기호·전제·해석 순서로 작성하고 model policy와 runtime authority가 같은 권한으로 합쳐지지 않음을 명시
- [x] Plan을 문장 목록이 아닌 dependency·artifact·owner·status·evidence state로 만들고, observation 기반 invalidation·feedback-grounded reflection과 무한 retry를 구분
- [x] Delegation artifact ownership과 manager/handoff user-facing state ownership, hook·skill·guardrail·verifier의 실행 시점·권한을 canonical concept로 분리
- [x] 기초/심화 문제 10개와 canonical concept 9개, ReAct·Reflexion·Anthropic/OpenAI 공식 가이드·agent eval 5개 reading anchor를 연결
- [x] desktop 1440px / mobile 390px에서 수식 1개·Viz 11개·논문 anchor 5개·page/Viz/formula/SVG text overflow 없음·gradient/shadow 0·console warning/error 0을 확인

### AI / Agent Skills anatomy · authoring · loading · evaluation

- [x] Tool·Skill·Plugin 책임 경계에서 시작해 trigger metadata → resource layout → progressive disclosure → invocation → permission → evaluation → scope·distribution으로 내려가는 초심자용 top-down 흐름으로 재작성
- [x] OpenAI Build skills 공식 문서의 현재 SKILL.md 구조, 초기 목록 2%/8,000 characters budget, explicit·implicit invocation, repository·user·admin·system discovery와 Plugin 배포 경계를 확인일과 함께 반영
- [x] Canonical concept 9개와 기초/심화 문제 10개를 등록하고 trigger precision·recall을 질문·아이디어·기호·전제·해석이 있는 설명형 수식으로 연결
- [x] 기존 카드·directory·process·scope table의 표현 방식은 유지하면서 gradient·shadow·색면 의존을 제거하고 얇은 선·넓은 여백·responsive grid의 flat Viz 5개로 현대화
- [x] desktop 1440px / mobile 390px에서 수식 1개·Viz 5개·공식 근거 anchor 1개·page/Viz/formula/text overflow 없음·console warning/error 0을 확인하고 production build 통과

### AI / MCP 2026-07-28 protocol

- [x] Adapter 비유에서 시작해 host·client·server → stateless request·discovery·explicit handle → primitive contract → transport·MRTR·cancel·subscription → authorization·retry·deprecation으로 내려가는 초심자용 top-down 흐름으로 재작성
- [x] Initialize/session 중심의 legacy 설명을 현행 요청별 namespaced `_meta`, server가 구현하는 `server/discover`, protocol 밖 explicit application handle 구조로 교체
- [x] Tool·Resource·Prompt의 control model을 구분하고 JSON Schema 2020-12, `structuredContent`, `resultType=complete/input_required`, `isError`, protocol error, deterministic list·`ttlMs`·`cacheScope`를 연결
- [x] stdio와 POST-only Streamable HTTP, 필수 routing header·body consistency, request-scoped SSE cancellation과 `subscriptions/listen`의 수명 차이를 반영
- [x] Canonical concept 15개와 기초/심화 문제 10개, MCP 2026-07-28 specification·changelog·Tools·Streamable HTTP 공식 자료의 문제·기여·전제·claim 한계를 내부 anchor로 연결
- [x] 기존 10개 Viz의 표현 방식을 유지하면서 gradient·색면 card·두꺼운 line을 제거하고 flat responsive ledger·sequence·comparison으로 현대화
- [x] desktop 1440px / mobile 390px에서 Viz 10개·paper anchor 4개·page/Viz/learning panel/code overflow 없음·console warning/error 0을 확인하고 production build 통과

### AI / Prompt engineering — request contract · ICL · reasoning · output validation

- [x] 기법 이름을 나열하기 전에 입력·출력·성공 조건·evidence boundary·검증으로 이루어진 request contract를 제시하고 system·developer·user·tool 계층과 prompt 내부 delimiter의 책임 차이를 설명
- [x] Zero-shot·few-shot을 별도 마법처럼 다루지 않고 in-context learning의 demonstration selection·coverage·order sensitivity·calibration 문제로 연결
- [x] Chain-of-thought가 정답률을 높이는 조건과 설명의 faithfulness를 분리하고, self-consistency의 answer marginalization을 질문·아이디어·기호·전제·해석 순서의 설명형 수식으로 보강
- [x] Structured output을 JSON처럼 보이는 문자열이 아니라 parse → schema → domain → policy 검증을 통과해야 하는 consumer contract로 설명하고 grammar-constrained generation 정본으로 연결
- [x] GPT-3 few-shot·Chain-of-Thought·Self-Consistency·Calibrate Before Use·CoT faithfulness 다섯 논문의 문제·핵심 기여·전제·claim 한계를 내부 reading anchor로 연결
- [x] Canonical concept 12개와 기초/심화 문제 10개를 등록하고 prompt·structured output·reasoning 설명이 다른 글에 중복되지 않도록 editorial owner를 확정
- [x] 구형 StepViz·중복 data/support 17개를 제거하고 기존 비교·흐름 표현을 유지한 flat responsive Viz 15개로 현대화
- [x] desktop 1440px / mobile 390px에서 Viz 15개·설명형 수식 1개·paper anchor 5개·page/Viz/formula overflow 없음·gradient/shadow/thick border 0·console warning/error 0을 확인

### AI / XML prompting — delimiter · serialization · parser · security

- [x] XML tag를 만능 prompt 기법이 아니라 instruction·untrusted data·example·output의 역할을 표시하는 delimiter이자 선택 가능한 serialization으로 정의하고 runtime authorization과 분리
- [x] Root·start/end tag·proper nesting·attribute quote·reserved character escaping·CDATA 경계를 XML을 처음 보는 독자도 따라갈 수 있는 작은 예제로 설명
- [x] 여러 document·few-shot example을 container와 stable ID로 묶고 citation reference·uniqueness·referential integrity를 application/schema validator에 연결
- [x] XML로 조건·반복·tool 실행을 흉내 내지 않고 candidate만 반환한 뒤 runtime이 branch·retry·permission·side effect를 결정하는 책임 경계를 확정
- [x] Size/frame → strict parse → allowlist/schema → domain/evidence → policy → typed result의 소비자 pipeline과 error별 bounded retry·abstention·human review를 보강
- [x] W3C XML 1.0의 well-formed·DTD-valid 의미, Python XML vulnerability와 OWASP XXE의 DTD·external entity·resource exhaustion 방어를 공식 근거 4개와 내부 해설 anchor로 연결
- [x] Canonical concept 10개와 기초/심화 문제 10개를 등록하고 prompt engineering·grammar-constrained generation·sandbox security 정본과 중복 소유권을 분리
- [x] 구형 StepViz·Data·Parts·Steps 지원 파일 15개를 제거하고 기존 의미를 유지한 flat responsive Viz 10개만 남김
- [x] desktop 1440px / mobile 390px에서 Viz 10개·paper anchor/internal link 4개·page/Viz/canvas/descendant overflow 없음·gradient/shadow/thick border 0·console warning/error 0을 확인

### AI / Agent frameworks — direct loop · durable state · recovery · migration

- [x] 제품 이름 나열 대신 환불 요청의 조회 → 정책 확인 → 승인 대기 → refund API → receipt 검증을 공통 사례로 두고 direct SDK loop에서 framework runtime이 필요해지는 실패 경계까지 top-down으로 재작성
- [x] ReAct를 private reasoning 공개가 아니라 Decide → Act → Observe → Verify의 외부 검증 가능한 state transition으로 설명하고 model proposal과 runtime authorization·effect 실행을 분리
- [x] LangChain integration과 LangGraph orchestration 책임, State·Node·Edge·field reducer, checkpointer의 thread snapshot과 store의 cross-thread data를 초심자용 예제로 연결
- [x] Checkpoint와 replay를 구분하고 refund API 성공 직후 crash 사례에서 stable idempotency key·effect receipt·status lookup으로 duplicate side effect를 막는 복구 계약을 보강
- [x] LangGraph·LlamaIndex·AutoGen AgentChat/Core·CrewAI Crew/Flow를 marketing feature 수가 아니라 state scope·persistence·interrupt·data integration·team·deployment·version 요구사항으로 비교
- [x] ReAct 원 논문과 framework 공식 문서 6개를 문제·기여·전제·근거 범위·하지 않는 주장까지 보이는 내부 anchor 7개로 연결
- [x] Canonical concept 6개와 기존 agent/harness/multi-agent 정본 관계 edge, 기초/심화 문제 10개, paired failure-injection evaluation·checkpoint migration·canary·rollback 계약을 등록
- [x] 기존 5개 Viz의 표현 의도는 유지하면서 `VizFrame` 기반 flat responsive ledger로 현대화하고 gradient·shadow·굵은 선·과한 radius를 제거
- [x] desktop 1440px / mobile 390px에서 Viz 5개·page/Viz/canvas/descendant overflow 없음·gradient/shadow/thick border 0·console warning/error 0을 확인

### AI / Claude Code — workspace harness · context · permission · checkpoint

- [x] 제품 기능 목록 대신 로그인 실패 재현 → workspace·instruction 발견 → model proposal → permission·hook 판정 → tool execution → observation → deterministic test → checkpoint·보고의 한 실행 흐름으로 top-down 재작성
- [x] Claude model의 제안과 Claude Code host의 authorization·effect execution을 분리하고, 내부 추론을 요구하지 않는 observable loop trace로 설명
- [x] CLAUDE.md·auto memory·session context·compaction의 작성자·수명·재주입 범위를 구분하고 ancestor launch load·nested lazy load·compaction 후 root 재주입을 현재 공식 문서와 연결
- [x] Subagent를 agent 수 확대가 아니라 별도 context와 input·tool authority·artifact ownership·completion evidence를 가진 typed handoff로 정의
- [x] Built-in tool·Skill·MCP·subagent의 선택 기준, tool registry·permission·hook·verification의 책임, deny→ask→allow와 PreToolUse non-bypass를 분리
- [x] Checkpoint가 direct file edit만 추적하고 Bash·대부분의 subagent edit·external effect·symlink/hardlink·Git transaction은 복구하지 않는 범위를 failure injection으로 검증
- [x] 현행 Claude Code 공식 문서 7개를 문제·기여·version/environment 전제·근거 범위·하지 않는 주장까지 보이는 anchor로 연결하고 오래된 tool/hook 개수·YOLO 명칭·근거 없는 방어율을 제거
- [x] Canonical product concept 6개와 기존 harness/context/MCP/Skill/security 정본 edge, 기초/심화 문제 10개, paired before/after trace·version canary·rollback 계약을 등록
- [x] 기존 Viz 표현 의도를 유지한 `VizFrame` 기반 flat responsive Viz 4개로 현대화하고 desktop 1440px / mobile 390px에서 page/Viz/canvas/descendant overflow 0·gradient/shadow/thick border 0·console warning/error 0을 확인

### AI / Qwen 한국어 일관성 — 진단 · smoothing · SFT/RL · runtime guard

- [x] 외국 문자가 보인다는 신고를 그대로 오류로 세지 않고 reasoning/final mismatch·정상 번역·인용·고유명사·code·수식 예외와 model/template/sampling provenance로 먼저 분류
- [x] Code point·script·grapheme·normalization·tokenizer token을 분리하고 hidden state → lm_head logit → vocabulary 전체 softmax → sampling의 초심자용 선택 경로를 보강
- [x] Prompt를 weight 변경이나 runtime enforcement로 오해하지 않도록 기본 한국어와 번역·인용 예외를 함께 둔 policy와 paired evaluation 경계를 설명
- [x] Smoothie-Qwen의 Unicode·broken token·n-gram risk, `S(r)`의 끝값·단조성·수치 예, lm_head row scaling과 음수 logit·tied weight·softmax coupling 반례를 `ExplainedFormula` 2개로 연결
- [x] 한국어 SFT의 response-token loss와 current-policy rollout RL을 분리하고 composite reward·Dr.GRPO group-centered advantage·oracle judge 충돌/오판 경계를 `ExplainedFormula` 2개로 설명
- [x] Qwen3 공식 발표·Smoothie 논문/구현·한국어 SFT/RL 논문 4개를 문제·기여·실험 전제·근거 범위·비주장까지 보이는 anchor로 연결하고 논문 숫자를 단일 snapshot으로 제한
- [x] Checker의 script 관찰과 judge의 의도 판정, calibration/independent holdout, bounded retry·축약 응답·human review를 분리
- [x] Canonical concept 8개와 기존 Unicode/tokenizer/softmax/SFT/GRPO/evaluation 정본 edge, 기초 6개·심화 4개 문제, canary·rollback 계약을 등록
- [x] 기존 표현 의도를 유지한 flat responsive Viz 7개와 mobile ledger를 390px·1440px에서 확인하고 page/Viz/formula overflow 0·gradient/shadow/thick border 0·console warning/error 0을 확인

### AI / OpenClaw — Gateway · session · runtime · sandbox

- [x] Telegram의 “월말 보고서 초안을 만들어 줘” 한 건을 채널 수락 → Agent 선택 → 대화 상태 → 실행 접수 → runtime → tool 효과 → 최종 상태 → 원래 대화 전달까지 아홉 단계로 추적했습니다.
- [x] Binding은 접근 권한을 부여하지 않고 이미 허용된 메시지의 Agent만 고른다는 점, DM scope는 별도로 transcript를 고른다는 점을 분리했습니다. `main`·`per-channel-peer`·검증된 `identityLinks`의 상태 변화를 같은 그림에서 비교합니다.
- [x] Provider·model·runtime·channel을 별도 책임으로 나누고, `agent`가 즉시 돌려주는 `runId`·`acceptedAt`, 같은 `runId`의 `agent.wait` 결과, 외부 전달 증거 `sourceReplyDelivered`를 서로 다른 시계로 설명합니다.
- [x] Tool 제안·allow/deny·sandbox 실행 위치·외부 효과 증거·답장 전달을 다섯 상태로 나눴습니다. Tool 결과만으로 외부 시스템 변경까지 증명되지 않는 경우에는 조회 결과나 별도 멱등성 키가 필요하다고 밝혔습니다.
- [x] 현행 공식 문서에서 확인되지 않은 Pi migration·auto fallback·resource discovery 설명을 제거했습니다. Gateway architecture, agent bindings, session, runtimes, agent loop, channel routing, sandbox, retry, security와 안정 릴리스 `v2026.10.7`을 2026-10-25 기준으로 대조했습니다.
- [x] 직속 부모인 에이전트 제어 경계 지도에서 출발해 네 경로를 설명한 뒤 같은 부모로 결론을 돌려보냅니다. 개념 글에는 환경별 설치·canary·rollback 결정을 넣지 않고 연결된 실무 글로 넘겼습니다.
- [x] 시각화 4개를 1440×1000과 390×844에서 확인했습니다. 가로 overflow와 console error는 0이고, 모바일 첫 그림은 아홉 줄을 3×3 전체 지도와 현재 단계 상세로 바꿔 높이를 911px에서 506px로 줄였습니다.
- [x] 재생은 4.6~5.2초마다 한 장면만 이동하며 화면 이탈 시 멈추고 재진입만으로 재개되지 않습니다. ArrowRight·Space와 49.5px 이상의 모바일 조작부를 확인했고, reduced-motion에서는 재생만 비활성화됩니다.
- [x] 8GB 상한 production build가 TypeScript·Vite 7,914개 모듈·정적 경로 2,088개를 통과했습니다. GitHub Pages 실행 `40159279340`도 build·991개 공개 글 browser 검사·deploy를 모두 통과했습니다. 공개 URL을 1440×1000과 390×844에서 다시 열어 문서 overflow와 깨진 이미지가 없음을 확인했고, reduced-motion에서는 네 재생 버튼이 모두 꺼지며 JavaScript 비활성 화면에서도 아홉 단계 요청 경로와 `sourceReplyDelivered` 결론이 남았습니다.

### AI / Agent 개발 기록 — artifact · Changelog · ADR · Lessons

- [x] 빈 compaction 결과가 기존 profile을 덮어쓴 고정 사례에서 시작해 raw artifact → 검증된 Changelog → 장기 decision ADR → 재사용할 Lesson의 조건부 흐름을 top-down으로 재작성
- [x] 같은 사건을 세 문서에 복제하지 않고 “무엇을 관찰했나·언제 달라졌나·왜 골랐나·지금 어떤 원칙을 적용하나”라는 질문마다 정본 하나와 stable evidence link를 두는 소유권을 확정
- [x] Changelog를 raw commit dump와 분리하고 날짜/version·사람이 이해할 결과·verification·evidence link·Unreleased 경계를 Keep a Changelog의 공개 범위 안에서 설명
- [x] ADR의 context·options·decision·consequences와 accepted/implemented/deployed·superseded 상태를 분리하고 같은 decision driver로 세 storage option을 비교
- [x] Lesson에 rule·scope·정상 exception·evidence·verification·revisit 조건을 넣고 production incident의 timeline·impact·owner action을 소유하는 Postmortem과 구분
- [x] Agent 초안의 artifact 존재·digest·접근 권한·secret/PII redaction·verifier receipt·사람 승인 경계를 보강하고 evidence 없는 인과·수치·완료 claim을 차단
- [x] Canonical concept 8개와 기존 provenance·artifact·verifier 정본 edge, 기초 6개·심화 4개 문제, Keep a Changelog·Nygard ADR·Google SRE Postmortem reading 3개를 등록
- [x] 기존 5개 Viz의 표현 의도를 유지한 flat responsive ledger로 현대화하고 390px·1440px에서 page/Viz/text overflow·gradient·shadow·thick border·console warning/error 0을 확인한 뒤 production build를 통과
- [x] 단일 글만 있는 소분류는 sidebar뿐 아니라 category page에서도 바로 해당 아티클로 이동하도록 direct navigation을 적용

### AI / Claw Code 전체 아키텍처 — 독립 공개 재구현 · 책임 경계 · parity

- [x] 제품 기능·crate 개수 나열 대신 로그인 401 오류의 요청 → session/coordinator → provider stream → registry/permission → workspace edit → deterministic test → response 경로를 고정 사례로 두고 top-down으로 재작성
- [x] Claw Code를 Anthropic Claude Code·OpenAI Codex의 비공개 내부 구조와 분리하고, pinned commit `b71afddae100ced324457337925a694686b8fef2`의 독립 공개 Rust 재구현·비제휴·비실서비스용 경계만 project claim으로 유지
- [x] Runtime state owner, provider/tool adapter, permission enforcement와 artifact ownership을 분리하고 moving `main`·오래된 `PARITY.md`의 crate·scenario·LOC 숫자를 현재 완결성 근거로 사용하지 않도록 제한
- [x] Python companion/reference를 universal oracle로 보지 않고 observable contract·canonicalization·byte/semantic comparison·intentional divergence/ADR 경계를 설명
- [x] Truncated SSE·malformed JSON·permission deny·partial write·test failure를 failure injection으로 연결하고 deterministic parity → provider contract → sandbox/filesystem integration → E2E canary·rollback의 layered verification을 구성
- [x] Canonical concept 8개와 기존 harness·observation/action loop·capability·typed observation·exit state·verification·provenance 정본 edge, 기초 6개·심화 4개 문제, pinned project/공식 근거 5개를 등록
- [x] 기존 7개 Viz의 표현 의도를 유지한 flat responsive sequence/ledger로 현대화하고 390px·1440px에서 page/Viz overflow·gradient·shadow·thick border·console warning/error 0을 확인한 뒤 production build를 통과

### AI / Claw tool system — registry · validation · permission · extension

- [x] 제품 기능 목록 대신 로그인 401 원인 조사 → read/search → 최소 edit → deterministic test라는 고정 사례로 model proposal부터 session observation까지 top-down으로 재작성
- [x] Built-in·plugin·runtime definition을 합칠 때 canonical name·source·schema·permission hint를 보존하고 duplicate name을 last-write-wins로 덮어쓰지 않는 registry 계약을 설명
- [x] JSON Schema의 구조 검증, typed/domain validation, argument별 canonical effect, actor/workspace authorization을 서로 다른 판정으로 분리
- [x] Lookup → parse → effect classification → permission enforcement → executor → typed result의 우회 불가능한 순서와 deny-before-effect를 보강
- [x] 현재 pinned implementation의 문자열 result와 success·stable error·truncation·artifact·effect receipt를 가진 hardening 목표를 분리해 구현 과장을 차단
- [x] Plugin과 MCP의 공통 model-facing surface와 서로 다른 discovery·credential·transport·restart lifecycle을 나누고 schema/executor generation race를 평가 계약으로 추가
- [x] 독립 read/search만 병렬화하고 edit와 test는 dependency·effect receipt를 따라 직렬화하는 DAG, deadline·cancel·partial effect·retry 경계를 설명
- [x] Canonical project concept 8개와 기존 schema·capability·typed observation·idempotency·verification 정본 edge, 기초 6개·심화 4개 문제, pinned/공식 근거 anchor 5개를 등록
- [x] 기존 6개 Viz의 표현 의도를 유지한 flat responsive ledger/sequence로 현대화하고 390px·1440px에서 page/Viz overflow·gradient·shadow·thick border·console warning/error 0을 확인

### AI / Claw permissions — policy · approval · enforcement

- [x] 권한 mode 목록보다 로그인 401 조사에서 read/search → edit 승인 → deterministic test라는 한 요청을 따라 model proposal과 host enforcement를 분리
- [x] Outer authority ceiling → permission mode → subject rule → approval lifetime → executor의 우회 불가능한 판정 순서를 top-down으로 설명
- [x] Pinned 구현의 5개 mode, exact/prefix/any subject matcher, no-prompter deny, Prompt deferral seam과 built-in dispatch 전 optional enforcer 경계를 반영
- [x] Approval ledger의 scope·actor·executor·expiry·use count·상태 전이와 standalone in-memory module이라는 실제 한계를 분리
- [x] Action digest·TOCTOU 재검증·policy generation receipt·crash reconciliation을 현재 구현 사실이 아닌 desired hardening 계약으로 표시
- [x] Canonical project concept 8개와 generic authorization·trajectory/effect evaluation 정본 edge, 기초 6개·심화 4개, pinned/공식 evidence 6개를 등록
- [x] 기존 표현 의도를 유지한 flat responsive Viz 3개와 learning map을 390px·1440px에서 확인하고 page/Viz/descendant overflow·gradient·shadow·thick border·console warning/error 0을 확인

### AI / Claw session — durable record · turn · fork · lifecycle

- [x] 채팅 배열이 아니라 로그인 401 조사·수정·test의 typed message·tool correlation·runtime state를 다시 이어갈 durable identity로 세션을 top-down 재작성
- [x] Pinned JSONL session record·snapshot과 revisioned event/view hardening을 분리하고 현재 구현을 완전한 event store로 과장하지 않음
- [x] User message 저장 → provider stream 조립 → tool permission·execution → tool result 저장이라는 pinned 순서와 explicit turn transaction/runtime generation snapshot gap을 구분
- [x] Tool side effect와 result persistence 사이 crash의 ambiguous completion을 stable operation identity·receipt·status lookup·reconciliation 문제로 연결
- [x] Pinned fork의 message·compaction·prompt history 복사와 desired base revision·별도 workspace·three-way merge·재검증 계약을 분리
- [x] Workspace fingerprint namespace, explicit session ref validation, JSONL append와 temp-file atomic snapshot의 실제 범위·durability 한계를 보강
- [x] Create·load·save·fork·delete·resume command와 desired pause·resume·shutdown lifecycle state machine을 서로 다른 근거 수준으로 표시
- [x] Canonical project concept 8개와 기존 checkpoint·idempotency·artifact lineage 정본 edge, 기초 6개·심화 4개 문제, pinned/generic evidence anchor 6개를 등록
- [x] 기존 4개 Viz를 flat responsive ledger로 현대화하고 실제 페이지의 learning map을 포함한 Viz 5개를 390px·1440px에서 page/Viz/descendant overflow·console warning/error 0으로 확인

### AI / Claw compaction — trigger · heuristic summary · recovery · verification

- [x] “긴 대화를 알아서 요약한다”는 기능 소개 대신 로그인 오류 조사에서 무엇을 보존하고 무엇을 줄일지 결정하는 trigger → select → summarize → verify → recover 흐름으로 top-down 재작성
- [x] Pinned `compact.rs`를 LLM·typed fact compressor로 과장하지 않고 role/tool/recent request/pending keyword/file/current-work와 160자 timeline을 조합하는 heuristic snapshot으로 설명
- [x] 별도 `summary_compression.rs`의 line normalization·dedupe·prefix priority·budget helper와 session compaction caller를 분리하고 존재하지 않는 `SummaryCompressor` 연결을 제거
- [x] Manual·automatic·error recovery trigger의 입력·budget·실패 경로를 나누고, recovery가 error-string heuristic과 4→2→1→0의 최대 네 round를 쓴다는 pinned 범위를 명시
- [x] Glob health probe는 runtime liveness 신호일 뿐 semantic fidelity 검사가 아님을 밝히고, preserved fact·pending action·tool correlation·effect receipt를 확인하는 desired hardening과 구분
- [x] Tool call/result pair, 두 번 compaction한 summary의 flatten merge, line budget, adversarial fail-closed, crash reconciliation과 1·3·5 paired release fixture를 본문만으로 풀 수 있도록 보강
- [x] Canonical project concept 8개·relation edge 15개, 기초 6개·심화 4개 문제와 pinned source evidence anchor 4개를 등록
- [x] 기존 표현 의도를 유지한 flat responsive Viz 6개와 learning map을 390px·1440px에서 확인하고 page/Viz/descendant overflow·gradient·shadow·thick border·console warning/error 0을 확인

### AI / Activation functions — ReLU 이후 선택지

- [x] 서로 다른 문제를 푸는 activation과 gated FFN을 분리
- [x] Leaky/PReLU, ELU/SELU, GELU/SiLU, SwiGLU 수식 의도와 비교 전제 설명
- [x] 주요 수식 6개 설명 순서 DOM 확인
- [x] desktop 1440px / mobile 390px overflow 확인
- [x] 함수·미분·chain rule·subgradient 선행 경로와 기초/심화 문제 7개를 learning contract로 연결
- [x] 실제 렌더 경로의 구형 고정 좌표 SVG를 flat curve·gradient·role·decision Viz로 교체하고 사용되지 않는 legacy Viz 묶음 제거
- [x] display 수식 10개가 모두 `ExplainedFormula` 내부에 있고 7개 핵심 논문 내부 해설 anchor가 존재함을 Playwright로 확인

### AI / RNN

- [x] state transition, unroll, language model, BPTT 순서로 심화
- [x] lossy state, Jacobian product, TBPTT와 clipping의 역할 구분
- [x] 주요 수식 8개 설명 순서 DOM 확인
- [x] desktop 1440px / mobile 390px overflow 확인

### AI / Perceptron

- [x] score·hyperplane·perceptron update·XOR 모순·linear collapse 설명
- [x] 실제 article entry가 import하는 Viz 5개를 flat style로 교체하고, 렌더되지 않는 legacy 보조 파일과 현재 사용 경로를 구분
- [x] 주요 수식 5개 설명 순서 DOM 확인
- [x] desktop 1440px / mobile 390px overflow 확인

### AI / Diffusion models

- [x] Gaussian forward → noise/score target → reverse SDE·probability-flow ODE → flow matching → backbone·latent·CFG의 top-down 흐름으로 재작성
- [x] ODE·SDE 용어를 바로 가정하지 않고 initial-value problem·Euler error/stability·Heun NFE·Brownian √Δt를 다루는 선수 정본 글을 새로 연결
- [x] Forward closed form·noise objective·Gaussian score·reverse SDE·probability-flow ODE·flow matching·CFG 수식 7개를 설명형 순서로 이관
- [x] DDPM·Score-SDE·Flow Matching·U-Net·LDM·CFG 원 논문 6개를 본문 reading anchor와 evidence contract에 연결
- [x] 새 concept 11개와 기초/심화 문제 7개로 score coefficient·marginal/path·step/NFE·latent reconstruction ceiling을 검사
- [x] gradient·겹친 arrow card·가로 고정 solver 표를 flat responsive Viz 7개로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·본문 내부 overflow 없음과 console error 0 확인

### AI / Deterministic autoencoder

- [x] 쉬운 복사를 막는 제약이라는 핵심 아이디어에서 encoder–latent–decoder·loss·PCA 조건·활용·변형으로 내려가는 top-down 흐름으로 재작성
- [x] Forward mapping·숫자 예시·MSE·chain rule·linear AE/PCA·anomaly score·denoising objective 수식 7개를 `ExplainedFormula`로 이관
- [x] Deterministic AE·undercomplete bottleneck·identity degeneracy·reconstruction objective·linear AE/PCA·denoising·sparsity·anomaly score·MAE를 canonical concept graph에 등록
- [x] 기초/심화 문제 7개로 shape 계산·MSE·memorization 진단·PCA 전제·corruption target·threshold·variant 선택을 검사
- [x] Deep autoencoder·linear AE/PCA·denoising AE·MAE 원 논문 4개를 본문 reading anchor와 evidence contract에 연결
- [x] 실제 렌더 경로의 구형 SVG 7개를 flat responsive Viz로 교체하고, import되지 않던 legacy Steps·Data·SVG 복제 파일 28개 제거
- [x] desktop 1440px / mobile 390px에서 수식 7개·Viz 12개·논문 anchor 4개·페이지 overflow 없음과 console error 0 확인

### AI / Data augmentation

- [x] Sample 수 늘리기가 아니라 deployment variation·target map·split·evaluation을 설계하는 top-down 입구로 재작성
- [x] Augmented empirical risk·affine annotation·normalization·Mixup·CutMix 수식 5개를 `ExplainedFormula`로 이관
- [x] Label-preserving transform·target map·affine annotation·input normalization·Mixup·CutMix·tabular validity·evaluation boundary를 canonical graph에 등록
- [x] 기초/심화 문제 7개로 task별 invariance·좌표 동기화·fixture·soft target·area 반례·temporal leakage·production gate를 검사
- [x] RandAugment·Mixup·CutMix·Albumentations 근거 4개를 본문 reading anchor와 evidence contract에 연결
- [x] 기존 나열형 카드 Viz 5개를 parameter→input/target→validity와 train/validation/robustness/TTA lane이 보이는 flat Viz로 재구성
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 7개·논문 anchor 4개·페이지 overflow 없음과 console error 0 확인

### AI / Imbalanced classification

- [x] Minority 비율보다 score ranking→probability calibration→threshold decision→operational outcome을 먼저 구분하는 top-down 입구로 재작성
- [x] SMOTE interpolation·focal loss·cost-sensitive threshold·precision/recall·Fβ 수식 5개를 `ExplainedFormula`로 이관
- [x] Prevalence·ranking/decision/calibration·fold-local resampling·SMOTE·weighted risk·focal modulation·cost threshold·confusion metric·PR base-rate 관계·calibration을 canonical graph에 등록
- [x] Precision의 prevalence dependence를 theorem과 proof idea·counterexample로 명시하고 기초/심화 문제 7개로 계산·leakage·noise·운영 보고를 검사
- [x] SMOTE·Focal Loss·PR/ROC 관계·Calibration 원 논문 4개를 본문 reading anchor와 evidence contract에 연결
- [x] 기존 나열형 카드 Viz 4개를 split pipeline·loss axis·policy search·evaluation stack이 보이는 flat Viz로 재구성
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 6개·논문 anchor 4개·페이지 overflow 없음과 console error 0 확인

### AI / Feature engineering

- [x] Column 기법 목록 대신 prediction entity·cutoff·event/available time에서 출발하는 point-in-time top-down 입구로 재작성
- [x] Feature availability·cutoff·target leakage·fold-local statistic·cross-fitted target encoding·interaction·point-in-time aggregation·selection ablation·training-serving skew를 canonical graph에 등록
- [x] Cutoff feature 함수·standardization·cross-fitted target encoding·interaction slope·rolling count·permutation importance 수식 6개를 `ExplainedFormula`로 이관
- [x] 기초/심화 문제 7개로 available time·세 종류 leakage·z-score·target encoding·interaction·aggregation SQL 계약·grouped ablation/parity를 검사
- [x] Leakage in Data Mining·CatBoost·Feature Selection 원 논문 3개를 본문 reading anchor와 evidence contract에 연결
- [x] 기존 나열형 카드 Viz 6개를 cutoff timeline·fold masking·conditional slope·window boundary·evidence loop가 보이는 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 6개·Viz 7개·논문 anchor 3개·페이지 및 내부 텍스트 overflow 없음과 console warning/error 0 확인

### AI / Gradient boosting

- [x] 작은 decision tree의 piecewise-constant output에서 functional negative-gradient update로 내려가는 초심자용 top-down 입구로 재작성
- [x] Decision tree·functional boosting·shrinkage/early stop·XGBoost second-order gain/histogram·LightGBM GOSS/EFB/leaf-wise·CatBoost ordered/symmetric tree·비교 계약을 canonical graph에 등록
- [x] Tree output·pseudo-residual update·XGBoost gain·GOSS correction·ordered gradient 수식 5개를 `ExplainedFormula`로 이관
- [x] 기초/심화 문제 7개로 leaf output·squared/logistic pseudo-residual·split gain·GOSS/EFB·ordered prefix·공정 비교 계약을 검사
- [x] Friedman GBM·XGBoost·LightGBM·CatBoost 원 논문 4개를 본문 reading anchor와 evidence contract에 연결
- [x] 기존 기능 카드 Viz 5개를 숫자 boosting round·G/H split·growth allocation·ordered prefix·비교 예산표가 보이는 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 7개·논문 anchor 4개·페이지와 내부 텍스트 overflow 없음 및 console warning/error 0 확인

### AI / VAE

- [x] likelihood에서 ELBO로 내려가는 top-down 흐름과 AE 차이 보강
- [x] reparameterization·ELBO·diagonal Gaussian KL·AE objective 수식 4개 설명 순서 이관
- [x] Amortized inference·posterior family·pathwise gradient·rate–distortion·posterior collapse·latent usage·IWAE·VQ-VAE를 concept graph와 기초/심화 문제 7개로 연결
- [x] AEVB·IWAE·lagging inference·VQ-VAE 원 논문을 본문 내부 reading anchor와 evidence contract에 연결
- [x] 기존 gradient Viz를 flat style로 교체하고 component overflow 확인
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 7개·논문 anchor 4개·overflow 없음 확인

### AI / RoPE · YaRN context extension

- [x] 입력 가능 길이·위치 일반화·실제 task 성능을 분리한 top-down 입구로 재구성
- [x] RoPE rotation·relative phase·wavelength·PI·NTK-aware·NTK-by-parts·attention scaling 수식 7개 설명 순서 이관
- [x] RoPE·PI·YaRN 원 논문과 Transformers 공식 설정 문서를 본문에서 직접 연결
- [x] gradient Viz를 제거하고 frequency별 의사결정 Viz를 flat style로 추가
- [x] desktop 1440px / mobile 390px 최종 렌더·수식 순서·overflow 확인

### AI / Attention theory

- [x] attention을 differentiable lookup과 score·normalize·aggregate canonical 계산으로 재구성
- [x] additive·dot·bilinear·scaled dot-product·QKV·multi-head 수식 6개 설명 순서 이관
- [x] Bahdanau·Luong·Transformer 원 논문과 attention 해석 논쟁의 1차 문헌 연결
- [x] Q/K/V 역할·differentiable read·additive·bilinear·scaled dot-product·self-attention·multi-head를 canonical concept로 등록하고 Transformer의 중복 소유권을 선수 링크로 변경
- [x] 기초/심화 문제 6개와 논문 4개의 내부 reading anchor를 learning contract로 연결
- [x] 구형 고정 좌표 SVG를 계산 경로·score 선택·tensor trace flat Viz로 교체
- [x] desktop 1440px / mobile 390px 최종 렌더·수식 순서·overflow 확인

### AI / Backpropagation · optimization boundary

- [x] backpropagation과 optimizer의 책임을 분리한 top-down training-step 구조로 재작성
- [x] forward tape·VJP·softmax-CE fused gradient·matrix backward·SGD·AdamW 식 6개 설명 순서 이관
- [x] autodiff survey·backpropagation·AdamW·dropout의 1차 문헌을 본문에서 직접 연결
- [x] 중복된 softmax·cross-entropy 절을 canonical article link로 축약하고 구형 SVG 사용 경로 제거
- [x] desktop 1440px / mobile 390px 최종 렌더·수식 순서·overflow 확인
- [x] 함수 합성·chain rule·Jacobian·gradient의 수학 정본을 선수 경로로 연결하고 computational graph·tape·VJP·fan-out accumulation을 새 canonical concept로 등록
- [x] 기초/심화 문제 7개와 backprop·autodiff survey의 내부 paper reading anchor를 learning contract로 연결

### AI / Cross-entropy

- [x] surprisal → expectation → entropy/cross-entropy → KL → likelihood 선택 → fused gradient의 canonical 흐름으로 재작성
- [x] MSE·CE를 Gaussian·Bernoulli·Categorical likelihood 가정에서 비교하고 calibration·Brier score 경계 보강
- [x] 주요 수식 8개를 질문·아이디어·식·기호·전제·해석 순서로 이관
- [x] 사용되지 않던 구형 SVG·상세 Viz 31개를 제거하고 flat Viz 4개로 교체
- [x] article top-down flow와 실제 section metadata 순서를 일치시킴
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음 확인

### AI / FFT

- [x] DFT representation과 FFT algorithm을 분리한 top-down 흐름으로 재작성
- [x] sampling·Nyquist·bin spacing·window leakage·zero-padding의 서로 다른 역할 보강
- [x] Cooley–Tukey even/odd factorization·butterfly·복잡도 수식과 구현 locality 설명
- [x] STFT·large convolution·FNet·Hyena를 서로 다른 FFT 적용 경로로 구분하고 원문 연결
- [x] 구형 SVG 상세 Viz 12개를 제거하고 flat Viz 4개로 교체
- [x] 주요 수식 8개와 desktop 1440px / mobile 390px overflow·설명 순서 확인
- [x] 복소수·회전·Euler 공식 정본을 새로 추가하고 radian·단위원·수렴급수·roots of unity의 기초/심화 문제와 theorem 반례까지 재귀 선수 경로로 연결
- [x] Nyquist sampling·convolution theorem의 proof idea·counterexample 및 관측량·단위·측정 전제를 learning contract에 등록

### AI / LSTM

- [x] Vanilla RNN 병목 → 두 state의 계산 계약 → gate policy → direct gradient → 구조 선택의 top-down 흐름으로 재작성
- [x] 1997년 원형과 forget gate가 결합된 현대식 LSTM의 역사·수식 경계를 분리
- [x] Cell update·fused gate·direct retention·GRU 수식 4개를 질문·아이디어·식·기호·전제·해석 순서로 이관
- [x] 원 논문·Learning to Forget·GRU·architecture ablation 근거를 본문과 evidence에 연결
- [x] 구형 SVG·상세 Viz 23개를 제거하고 flat Viz 4개로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / Neural network · MLP

- [x] 퍼셉트론의 선형 경계 → 함수 합성 → 비선형성 → tensor contract → prediction contract → 실험 경계의 top-down 흐름으로 재작성
- [x] Universal approximation의 표현 가능성과 optimization·generalization을 분리하고 초기 signal scale까지 보강
- [x] 함수 합성·affine collapse·batch matrix·softmax likelihood·parameter count 수식 5개를 설명형 순서로 이관
- [x] 퍼셉트론·activation·backprop·cross-entropy canonical article과 책임 경계를 명시
- [x] 구형 StepViz·고정 좌표 SVG 등 legacy Viz 29개를 제거하고 flat tensor·계약 Viz 5개로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / Seq2Seq

- [x] P(Y|X) factorization → state handoff → autoregressive decoding → teacher forcing → attention bridge의 top-down 흐름으로 재작성
- [x] LSTM·attention canonical article과 책임을 분리하고 중복 attention 절 3개를 하나의 bridge 절로 통합
- [x] 조건부 확률·state adapter·decode score·masked NLL·attention read 수식 5개를 설명형 순서로 이관
- [x] 원 Seq2Seq·Bahdanau attention·scheduled sampling과 exposure-bias 반론 연구를 근거로 연결
- [x] 구형·중복 SVG/StepViz 45개를 제거하고 flat interface·state Viz 5개로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / Word2Vec

- [x] corpus pair sampling → CBOW/Skip-gram → vocabulary 병목 → SGNS → shifted PMI → 표현 경계의 top-down 흐름으로 재작성
- [x] Negative sampling을 full softmax 근사와 구분하고 noise distribution·sparse update·stationary-point 전제를 보강
- [x] Embedding lookup·CBOW·full softmax·SGNS·PMI·cosine 수식 6개를 설명형 순서로 이관
- [x] 분포 의미론·sentence embedding canonical article과 연결하고 original·SGNS·PMI·fastText 근거를 명시
- [x] 구형 animated SVG·StepViz·중복 data 27개를 제거하고 flat sampling·objective Viz 5개로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / LLM post-training · RLHF · preference optimization

- [x] `/ai/rlhf`는 behavior target→feedback contract→reward model→online PPO만 소유하고 `/ai/dpo`·`/ai/constitutional-ai`·`/ai/orpo`·`/ai/kto`를 독립 학습 단위로 생성
- [x] Pairwise pair·constitution·sequence odds·binary feedback을 각 글에서 정의→작은 형태→도형 흐름→objective→평가 경계 순서로 다시 작성
- [x] Reward model·PPO KL·PPO clip·DPO·ORPO·KTO 수식 6개 모두 실제 항과 σ·log·뺄셈·ratio·clip·min의 의도를 KaTeX underbrace와 operation panel로 명시
- [x] 다섯 route의 canonical owner를 7/5/4/3/5 concepts로 나누고 각 exact basic6+advanced4·paper evidence·editorial ownership을 독립 등록
- [x] 기존 text-card method table 대신 네 방법 각각의 입력→변환→update→audit 도형 흐름 Viz를 새로 만들고 ArrowLeft/ArrowRight/Space keyboard navigation을 제공
- [x] 자동 concept lesson은 전체 map을 기본 노출하고 긴 5컷 storyboard는 선택 개념별 접힌 상세로 변경해 본문 진입 전에 장면 카드가 화면을 점유하지 않도록 축소
- [x] desktop 1440px / mobile 390px에서 page·Viz·수식 overflow와 console을 확인하고 ORPO mobile underbrace 346px를 316px로 교정

### AI / ARIMA

- [x] forecast contract → stationary representation → ARMA dynamics → temporal validation → extension boundary의 top-down 흐름으로 재작성
- [x] weak stationarity와 strict stationarity, unit-root test와 정상성 판정, moving average와 innovation memory의 혼동을 분리
- [x] 정상성·차분·ARMA·AIC/BIC·Ljung–Box·SARIMA 수식 6개를 설명형 순서로 이관
- [x] Dickey–Fuller·Ljung–Box·Hyndman–Khandakar 원문과 statsmodels 공식 구현 계약을 evidence와 본문에 연결
- [x] gradient workflow card를 forecast contract·differencing·AR/MA memory·rolling-origin·extension choice flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / Generative model theory

- [x] distribution target → tractability choice → representation → sampling path → evaluation boundary의 canonical top-down 지도 재작성
- [x] explicit/implicit 이분법의 한계를 밝히고 diffusion의 score·variational·SDE·ODE 성질을 별도 canonical 글과 연결
- [x] MLE·autoregressive factorization·ELBO·change of variables·GAN minimax·score/noise relation 수식 6개를 설명형 순서로 이관
- [x] VAE·GAN·Real NVP·DDPM·NCSN·Score-SDE 원 논문을 evidence와 본문에 연결하고 theorem의 이상적 전제를 분리
- [x] 10개 canonical concept, theorem별 proof idea·counterexample, 기초/심화 문제 7개와 재귀 선수지식 contract 등록
- [x] gradient taxonomy와 구형 표를 distribution target·tractability map·autoregressive·latent·sampling flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 6개·Viz 6개·논문 anchor 6개 확인, 모바일 sampling 표의 내부 544px overflow를 responsive card로 수정

### AI / LSTM time-series forecasting

- [x] forecast contract → supervised windows → tensor/state → horizon strategy → temporal evaluation의 top-down 흐름으로 재작성
- [x] 기본 LSTM gate 설명은 canonical LSTM 글에 맡기고 window·state lifecycle·known covariate·multi-horizon 계약을 보강
- [x] Window sample·direct head·train-only scaling·quantile loss·MASE 수식 5개를 설명형 순서로 이관
- [x] PyTorch 공식 tensor 계약·rolling-origin 평가·MASE·RNN forecasting survey·DLinear·PatchTST 근거를 evidence와 본문에 연결
- [x] 구형 gradient card를 forecast window·tensor contract·horizon·leakage boundary·model ladder flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / Sparse autoencoder

- [x] measurement target → superposition hypothesis → dictionary objective → quality frontier → interpretation test의 top-down 흐름으로 재작성
- [x] 일반 autoencoder와 중복을 canonical link로 분리하고 SAE feature를 사후 학습 좌표로 명확히 제한
- [x] Overcomplete decomposition·L1-ReLU·Top-K·FVE·steering 수식 5개를 설명형 순서로 이관
- [x] Anthropic monosemanticity·OpenAI scaling/evaluation·Gemma Scope·Gated SAE의 1차 연구를 evidence와 본문에 연결
- [x] gradient card를 interpretation contract·hook point·superposition·quality frontier·evidence ladder·failure modes flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / Tokenizer

- [x] text contract → pipeline → segmentation model → model compatibility → corpus evaluation의 top-down 흐름으로 재작성
- [x] grapheme·code point·UTF-8 byte와 NFC/NFD·NFKC의 보존·손실 경계를 초심자 관점에서 보강
- [x] BPE merge·Unigram path·token/byte efficiency·vocabulary parameter 수식 4개를 설명형 순서로 이관
- [x] BPE와 byte-level BPE, WordPiece training과 greedy encoding, SentencePiece toolkit과 Unigram model을 분리
- [x] Unicode 규격·HF Tokenizers pipeline·SentencePiece·tiktoken과 subword 원 논문을 evidence와 본문에 연결
- [x] gradient와 구형 연결 card를 text unit·pipeline·merge·greedy match·path·compatibility·evaluation flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / BERT

- [x] representation target → visibility contract → corruption objective → recipe evidence → transfer interface의 top-down 흐름으로 재작성
- [x] Tokenizer·Transformer·attention 기본 계산은 canonical article로 연결하고 BERT 고유 책임에 집중
- [x] Input embedding 합·padding mask·MLM loss·classification head 수식 4개를 설명형 순서로 이관
- [x] 15% selection과 80/10/10 corruption, NSP의 역사적 범위, RoBERTa·ALBERT·ELECTRA의 반례와 변경 축을 분리
- [x] BERT·RoBERTa·ALBERT·ELECTRA·Sentence-BERT 원 논문과 HF 공식 입력 계약을 evidence와 본문에 연결
- [x] gradient·구형 비교 card를 visibility·input contract·corruption·recipe evidence·task head flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / CNN

- [x] tensor/task → local operator → spatial geometry → inductive bias → system choice의 top-down 흐름으로 재작성
- [x] Cross-correlation 구현·NCHW 의미·kernel의 channel 축·padding 경계 효과·parameter/FLOPs/activation memory 차이를 보강
- [x] Local correlation·output shape·parameter count·equivariance·receptive field·depthwise cost 수식 6개를 설명형 순서로 이관
- [x] Theoretical/effective receptive field, dilation과 aliasing, exact equivariance의 성립 조건을 분리
- [x] LeNet·AlexNet·MobileNet·effective RF·dilated convolution·ConvNeXt·ViT 원 연구를 evidence와 본문에 연결
- [x] gradient·구형 비교 card를 bias·kernel window·geometry·receptive field·bottleneck·task head·prior/cost flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인

### AI / ECOD

- [x] Detection contract → marginal rank → tail evidence → aggregation contract → decision/evaluation의 top-down 흐름으로 재작성
- [x] ECDF·negative-log contribution·sample skewness·원 논문 aggregation·PyOD aggregation·contamination threshold 수식 6개를 설명형 순서로 이관
- [x] 원 논문의 max-after-sum과 PyOD 3.6.4의 sum-after-feature-max 차이를 공식 source 기준으로 명시
- [x] 새 입력 batch를 training data와 합쳐 ECDF를 재계산하는 현재 implementation contract와 batch-dependence를 보강
- [x] gradient·legacy card를 detection·rank·tail·aggregation·evaluation flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 Viz·페이지 overflow 없음과 DOM 설명 순서 확인; 긴 수식은 mobile 줄바꿈으로 보정

### AI / GAN

- [x] Generation contract → density-ratio game → generator signal → game dynamics → coverage/evaluation의 top-down 흐름으로 재작성
- [x] Pushforward·optimal discriminator·minimax·non-saturating·generator VJP·Wasserstein dual·GP·spectral norm·FID 수식 9개를 설명형 순서로 이관
- [x] JS 연결의 이상적 전제, minimax와 non-saturating gradient 차이, detach와 discriminator freeze 경계를 보강
- [x] WGAN critic의 probability 오해를 막고 weight clipping·GP·spectral normalization의 constraint 범위를 분리
- [x] gradient legacy card를 generation·density ratio·gradient signal·alternating loop·failure matrix·design axis flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 Viz·페이지 overflow 없음과 DOM 설명 순서 확인; 긴 수식은 mobile 의미 단위로 분할

### AI / LLM Serving Ops

- [x] Service contract → gateway policy → Ready capacity → traffic lifecycle → closed-loop operations의 top-down 흐름으로 재작성
- [x] TTFT·completion·deadline·retry amplification·Little's Law·startup budget·HPA·burn rate·canary effect 수식 9개를 설명형 순서로 이관
- [x] Runtime 내부 batching·scheduler·KV 계산은 정본 글로 연결하고 이 글은 SLO·routing·fleet·probe·rollout·control-loop 소유권으로 한정
- [x] LiteLLM·vLLM·Kubernetes probe/HPA·NVIDIA GPU Operator·Google SRE 공식 문서를 evidence에 연결
- [x] gradient·구형 card를 service path·gateway policy·retry boundary·capacity activation·deployment lifecycle·probe semantics·signal control flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인; 모바일 긴 수식 3개를 의미 단위로 분할

### AI / Open-R1

- [x] Reproduction contract → SFT boundary → on-policy GRPO → verifier boundary → data/evaluation의 top-down 흐름으로 재작성
- [x] SFT masked NLL·group-relative advantage·clipped policy surrogate·multi-reward·pass@1 추정·표준오차 수식 6개를 설명형 순서로 이관
- [x] Distillation·R1-Zero-like RL·multi-stage claim과 SFT token supervision·RLVR의 data 생성 시점을 분리
- [x] Reward difficulty/length bias, DAPO·Dr. GRPO normalization, 현재 TRL KL default와 sampler–trainer importance correction을 공식 자료 기준으로 보강
- [x] OpenR1-Math generation/selection 수치, 8-gram decontamination의 범위, verifier version과 filtering lineage를 보강
- [x] gradient·구형 card를 reproduction scope·SFT mask·online loop·reward boundary·data lineage·evaluation contract flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인; 모바일 긴 수식 3개를 의미 단위로 분할

### AI / ResNet

- [x] Optimization degradation → residual parameterization → signal/gradient path → block/shape contract → evidence/selection의 top-down 흐름으로 재작성
- [x] Overfitting·vanishing gradient·degradation을 분리하고 identity shortcut이 gradient를 절대 보장한다는 과장을 제거
- [x] Residual mapping·block Jacobian·multi-block expansion·BasicBlock·Bottleneck 수식 5개를 설명형 순서로 이관
- [x] BasicBlock·Bottleneck·projection·pre-activation과 torchvision v1.5 stride·zero-init 구현 차이를 보강
- [x] 원 ResNet·Identity Mappings·ensemble path·loss landscape·torchvision source를 evidence와 본문에 연결
- [x] 구형 card를 degradation·two-path block·shape contract·block family·claim boundary flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인; 모바일 긴 parameter 식은 의미 단위로 분할
- [x] Degradation·residual parameterization·identity propagation·shape contract·block family·pre-activation·evidence boundary를 canonical concept graph와 기초/심화 문제에 연결
- [x] Identity propagation theorem의 전제·proof idea와 `J_F=-I`·projection·post-activation 반례를 초심자 설명에 포함
- [x] 5개 원문/공식 source의 내부 reading anchor와 5개 수식·6개 flat Viz를 desktop 1440px / mobile 390px에서 재확인; console error 없음

### AI / Transformer architecture

- [x] Input contract → position/visibility → two mixers → output/objective → recipe/scale의 top-down 흐름으로 재작성
- [x] Token ID·position signal·attention mask·loss mask의 tensor 역할과 encoder self·causal self·cross-attention의 source 차이를 보강
- [x] Input embedding·sinusoidal PE·masked attention·attention complexity·FFN·pre/post-norm·LM objective·scaling law 수식 8개를 설명형 순서로 이관
- [x] Attention 상세 유도·tokenizer·activation·RoPE·cross-entropy는 canonical 글에 맡기고 이 글의 architecture 실행 계약과 중복을 분리
- [x] Transformer·Pre-LN·GLU FFN·pure-attention rank·scaling law·Chinchilla 원 연구를 evidence에 연결
- [x] gradient·구형 card를 execution map·input·position·attention·block·output·training·scaling flat Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인; 모바일 긴 attention 식 2개를 의미 단위로 분할

### AI / Distributional semantics

- [x] Representation contract → context observation → association weighting → compression objective → evaluation boundary의 top-down 흐름으로 재작성
- [x] One-hot identity와 corpus usage를 분리하고 window·direction·dependency·document context가 만드는 inductive bias를 보강
- [x] One-hot orthogonality·weighted co-occurrence·PMI/PPMI·truncated SVD·cosine·SGNS shifted-PMI 수식 6개를 설명형 순서로 이관
- [x] Word2Vec 상세 update·tokenizer·BERT contextual representation은 canonical 글에 맡기고 count·prediction 이론 연결의 소유권을 분리
- [x] Harris·LSA·SGNS factorization·GloVe·distributional comparison·Firth/Harris 재검토 연구를 evidence에 연결
- [x] 구형 SVG·StepViz와 data 20여 파일을 제거하고 measurement·context·weighting·factorization·evaluation·method bridge flat Viz 7개로 교체
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow 없음과 DOM 설명 순서 확인; 긴 co-occurrence·PMI 식은 계산 순서대로 분할

### AI / Matrix·rank·SVD

- [x] Vector 정본에서 matrix map·multiplication·rank/basis·SVD·truncated approximation으로 이어지는 초심자 수학 입구를 추가
- [x] Eckart–Young theorem의 전제·proof idea·rank 제한 반례와 기초/심화 문제를 learning contract에 연결
- [x] 분포 의미론의 duplicate SVD 설명을 정본 링크로 이관하고 desktop 1440px / mobile 390px overflow 확인

### AI / Word2Vec · BERT

- [x] Word2Vec의 pair sampling·CBOW/Skip-gram·SGNS·shifted PMI·artifact 경계와 BERT의 visibility·input packing·MLM corruption·task head를 각각 canonical graph로 연결
- [x] 두 글 모두 초심자 설명·계산 문제·심화 실험 문제와 원 논문 reading anchor를 연결
- [x] desktop 1440px / mobile 390px에서 수식·Viz·페이지 overflow와 paper anchor를 확인하고 BERT 80/10/10 branch의 React duplicate key를 수정

### AI / CNN learning contract

- [x] Image tensor → local cross-correlation → weight sharing·spatial geometry → equivariance·receptive field → architecture·task 선택의 top-down 흐름 고정
- [x] Translation equivariance의 index 치환 proof idea와 stride/padding 반례, theoretical/effective receptive field 측정 차이를 보강
- [x] Sampling·Nyquist 정본을 stride aliasing의 재귀 선수 경로로 연결하고 folder/index article도 감사기가 인식하도록 수정
- [x] LeNet·AlexNet·effective receptive field·dilated convolution·MobileNet·ConvNeXt·ViT 7개 원문을 내부 reading anchor와 연결
- [x] 6개 설명형 수식과 8개 flat Viz를 desktop 1440px / mobile 390px에서 확인; page·figure overflow 및 console error 없음

### AI / Agentic patterns

- [x] Observable run state → ReAct observation loop → plan/verification → delegation contract → extension/evaluation의 top-down 흐름으로 재작성
- [x] Model proposal과 runtime execution을 분리하고 tool schema·permission·risk·idempotency·receipt·exit condition을 보강
- [x] Plan을 dependency·artifact·owner·evidence·state transition이 있는 registry로 바꾸고 checkpoint·replanning·feedback-based reflection을 설명
- [x] Multi-agent를 지능 합성이 아닌 context·authority·artifact ownership 분리로 정의하고 manager·handoff·parallel·actor-reviewer 선택 기준을 보강
- [x] Hook·Skill·Guardrail·Verifier의 실행 시점과 권한을 분리하고 answer·trajectory·side effect의 grader stack을 연결
- [x] ReAct·Reflexion 원 논문과 Anthropic·OpenAI 공식 agent/eval 가이드를 evidence에 연결
- [x] 구형 SVG·interactive Viz 22개를 제거하고 state·pattern·observation·tool·plan·verification·delegation·orchestration·extension·evaluation flat Viz 10개로 교체
- [x] desktop 1440px / mobile 390px에서 11개 전체 Viz·텍스트·페이지 overflow 없음 확인

## 진행 중

### AI / Motif 3 · LLM training stages · SNN learning boundary (2026-08-24)

- [x] Motif 3 v1 technical report와 현재 MIT model card를 기준으로 GDLA·modified mHC·Expert-Specific PolyNorm·MoE·MTP·MOPD의 구성과 근거 범위를 새 model-system 글로 정리
- [x] Pretraining·continued/mid-training·post-training·serving/agent harness의 역할을 구분하고 PTQ·LoRA 용어 혼동, RLVR·OPD·agentic trajectory의 학습 신호 차이를 독립 단계 지도 글로 정리
- [x] Backpropagation·optimizer·SNN·surrogate gradient·BPTT의 category boundary와 생물학적 비유·digital/analog neuromorphic hardware·PVT·효율 claim의 조건을 SNN 글로 정리
- [x] 기존 knowledge-distillation 글에 Motif 3의 chosen-token·ICE-POP MOPD 사례를 canonical OPD 정의와 중복 없이 연결
- [x] 새 route의 catalog·learning(기초 6/심화 4)·evidence·ownership·knowledge graph 등록과 strict audit·build·1440/390 브라우저 검수

- Motif 3 report v1(2026-08-10)·현재 instruction/base model card·공식 B200 training example을 대조했다. Report의 314B-A13.2B 통합 결과와 약 10B diagnostic ablation을 분리하고, instruction checkpoint의 built-in 1-layer MTP와 base checkpoint에 MTP head가 포함되지 않는 artifact 차이도 본문에 고정했다.
- 세 route에 20개 canonical concept와 관계선을 추가해 graph는 2,438 concepts·3,699 relations, public route·exact learning contract는 562개가 됐다. 각 글은 기초 6개·심화 4개 exercise, primary evidence, ownership boundary를 가진다.
- `audit:graph --strict`, 신규 4개 글 `audit:learning --strict --require-registration`, `audit:formula --strict`, 신규 Viz 6개 source `audit:viz --strict`, reading·term-density·topology strict, route regression과 production build를 통과했다. Playwright에서 정적 audit가 찾지 못한 annotated underbrace 중괄호 오류를 교정한 뒤 1440px·390px 세 route 모두 KaTeX error 0, document overflow 0, console warning/error 0을 확인했다. Lesson flow는 마지막 컷에서 `→` 입력 시 `개념 2/5 · 컷 1/5`로 이동하는 실제 DOM 상태까지 재검증했다.

### AI / Tabular deep learning

- [x] Heterogeneous row·schema → 강한 GBDT baseline → representation 기회 → TabNet/FT-Transformer → 운영 판정의 top-down 흐름으로 재작성
- [x] TabNet sequential sparse mask·reuse prior·masked-feature pretraining과 FT-Transformer numerical/category tokenizer·CLS column interaction을 원 논문 표기로 보강
- [x] Feature engineering·attention·GBDT 비교 계약은 canonical 글로 연결하고 중복 정의를 제거
- [x] 5개 설명형 수식, 기초/심화 문제 7개, 원 논문 2개 reading anchor와 knowledge graph ownership을 등록
- [x] Flat Viz 4개를 card 나열 대신 reading route·row별 mask matrix·token/attention trace·evidence matrix로 교체하고 desktop 1440px / mobile 390px에서 overflow·console 검수

### AI / Time features

- [x] Entity·forecast origin·horizon → observation/duration lag → window/EMA → cyclic/harmonic coordinates → rolling-origin replay의 top-down 흐름으로 재작성
- [x] Window 양끝·available time·minimum observations·history/staleness와 gap/purge information path를 재현 가능한 계약으로 보강
- [x] Cyclic coordinate의 unit-circle 거리 proof idea와 sin-only 반례, 기초/심화 문제 7개, 원 논문 2개 reading anchor를 graph에 등록
- [x] Flat Viz 5개를 card 나열 대신 forecast contract·availability ledger·window trace·cyclic geometry·rolling-origin table로 교체하고 desktop 1440px / mobile 390px에서 overflow·console 검수

### AI / Event sequence modeling

- [x] Entity·cutoff·available history → heterogeneous event token → flat compression → attention visibility·pooling → order intervention의 top-down 흐름으로 재작성
- [x] Stable tie-break·padding/loss mask·truncation evidence loss와 transition smoothing·summary collision을 계산 가능한 계약으로 보강
- [x] Whole-history와 next-event mask를 분리하고 masked mean의 분모, within-entity shuffle 진단을 설명형 수식으로 연결
- [x] 기초/심화 문제 7개, canonical concept 9개, Transformer·Time2Vec 논문 해설 경로와 editorial ownership을 등록
- [x] 구형 card Viz 4개를 availability ledger·token trace·summary collision·visibility matrix flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / PyTorch training pipeline

- [x] Reproducible run → Dataset/sampler/collate → phase/update clock·AMP → resume state closure → global metric·provenance의 top-down 흐름으로 재작성
- [x] Input wait fraction·effective batch·loss scaling·resume divergence·global metric reduction 수식 5개를 설명형 순서로 이관
- [x] Dataset/DataLoader·AMP·checkpoint·reproducibility의 현재 PyTorch 공식 API와 보장 한계를 내부 reading anchor로 연결
- [x] 기초/심화 문제 7개, canonical concept 10개와 editorial ownership을 등록
- [x] 구형 card Viz 5개를 run lanes·input lineage·phase matrix·state inventory·run index flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Transfer learning practice

- [x] Pretrained handoff → parameter/buffer freeze → layerwise update → fixed/partial/full 비교 → shift adaptation·negative transfer의 top-down 흐름으로 재작성
- [x] Target objective·trainable mask·BatchNorm buffer·relative update·paired gain·shift taxonomy 수식 6개를 설명형 순서로 이관
- [x] PyTorch transfer tutorial·ULMFiT·DAPT/TAPT·DANN의 핵심 아이디어·전제·evidence 범위를 reading anchor로 연결
- [x] 기초/심화 문제 7개, canonical concept 9개와 editorial ownership을 등록
- [x] 구형 card Viz 5개를 adaptation ladder·freeze audit·parameter trace·fair comparison·shift decision flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Learning-rate scheduling

- [x] Optimizer update clock·total budget → open/metric-triggered decay → cosine/restart → OneCycle/range test → warmup/update magnitude의 top-down 흐름으로 재작성
- [x] Parameter displacement·effective update budget·step/exponential·cosine·OneCycle·piecewise warmup·Adam update 수식 7개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] PyTorch scheduler/plateau/OneCycle 현재 API와 SGDR·Super-Convergence·untuned warmup의 핵심 아이디어·전제·evidence 범위를 reading anchor로 연결
- [x] 기초/심화 문제 7개, canonical concept 9개와 editorial ownership을 등록
- [x] 구형 card·bar Viz 5개를 schedule contract·trigger trace·cosine progress·inverse momentum·warmup boundary flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Regularization practice

- [x] Observed gap 원인 audit → activation noise → parameter decay → trajectory selection → target smoothing·ablation의 top-down 흐름으로 재작성
- [x] Train/validation risk·inverted-dropout expectation/variance·SGD L2 equivalence·AdamW decoupling·early-stopping state·label-smoothing loss 수식 6개를 설명형 순서로 이관
- [x] Dropout·AdamW·early stopping·Inception label smoothing 원 연구와 PyTorch AdamW/CrossEntropyLoss 현재 API를 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 11개와 editorial ownership을 등록
- [x] 구형 card·bar Viz 5개를 diagnosis ledger·train/eval mask·update-path comparison·checkpoint trace·target distribution flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Image classification pipeline

- [x] Deployment identity group split → reproducible baseline → backbone quality–runtime budget → augmentation·resolution·pseudo-label → calibrated decision의 top-down 흐름으로 재작성
- [x] Group split risk·resolution cost·compound scaling·augmentation risk·confidence-gated pseudo-label·temperature scaling·TTA/ensemble decision 수식 7개를 설명형 순서로 이관
- [x] EfficientNet·ConvNeXt·ViT·RandAugment·FixMatch·temperature scaling 원 논문의 문제·기여·전제·claim 한계를 내부 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 9개와 editorial ownership을 등록
- [x] 구형 card Viz 4개를 identity ledger·architecture/budget table·experiment ladder·inference state transition flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Vision Transformer

- [x] Spatial prior → patch sequence contract → DeiT·Swin·MAE의 병목 분기 → paired quality–runtime selection → checkpoint parity의 top-down 흐름으로 재작성
- [x] Patch shape·projection/Conv2d 동치·distillation loss·window complexity·visible-token compute·paired gain·position-grid resize·logit parity 수식 8개를 설명형 순서로 이관
- [x] ViT·DeiT·Swin·MAE 원 논문의 문제·기여·전제·claim 한계를 내부 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 8개와 editorial ownership을 등록
- [x] 구형 card Viz 5개를 representation boundary·shape trace·architecture branch·selection ledger·checkpoint handoff flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Multi-view fusion

- [x] Episode identity·coordinate·availability·order → registered input → masked representation aggregation → pose-aware token interaction → missing-view intervention의 top-down 흐름으로 재작성
- [x] Episode set·permutation invariance·registered concat·masked gate·pose-aware token·joint attention cost·paired view-drop loss 수식 7개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] MVCNN·Set Transformer 원 논문의 핵심 아이디어·input 가정·평가 범위·과장하면 안 되는 claim을 내부 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 9개와 editorial ownership을 등록
- [x] 구형 card Viz 4개를 episode contract table·registered sensor ledger·masked reducer trace·cross-view token ledger flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Deepfake detection

- [x] Source·identity independence → face observation lineage → conditional spatial/frequency evidence → video aggregation·benchmark → provenance·coverage의 top-down 흐름으로 재작성
- [x] Split disjointness·worst-domain risk·track coverage·branch joint error·top-k video reducer·source coverage matrix 수식 6개를 설명형 순서로 이관
- [x] FaceForensics++·Fourier discrepancy 재검토·DeepfakeBench·DFDC 원 논문의 문제·기여·전제·claim 한계를 내부 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 10개와 editorial ownership을 등록
- [x] 구형 card·가로 scroll Viz 5개를 evidence boundary·preprocessing lineage·corruption matrix·signal ledger·provenance manifest flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Video understanding

- [x] Event duration·motion rate → timestamp sampling·interval coverage → temporal convolution·SlowFast → tubelet·factorized attention·VideoMAE의 top-down 흐름으로 재작성
- [x] Observed duration·effective FPS/Nyquist·interval-union coverage·temporal receptive span·SlowFast rate/capacity·tubelet count·factorized attention cost 수식 7개를 설명형 순서로 이관
- [x] I3D·R(2+1)D·SlowFast·TimeSformer·VideoMAE 원 논문의 data·pretraining·clip·architecture·claim 한계를 내부 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 11개와 editorial ownership을 등록
- [x] 구형 card·colored block Viz 4개를 temporal contract·sampling ledger·operator ledger·video-token budget flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Contrastive learning

- [x] Pair 의미·불변성 → encoder/projection 경계 → NT-Xent·temperature → triplet margin·mining → supervised multi-positive → audit·downstream feedback의 top-down 흐름으로 재작성
- [x] Normalized embedding/cosine·NT-Xent·temperature weight ratio·triplet hinge·unit-vector distance 동치·SupCon·false-negative/downstream paired gain 수식 7개를 설명형 순서로 이관
- [x] SimCLR·FaceNet·Supervised Contrastive Learning 원 논문의 문제·기여·data/batch/mining 전제·claim 한계를 내부 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 11개와 editorial ownership을 등록
- [x] 구형 colored-card Viz 5개를 pair relation table·source trace·mining ledger·batch relation matrix·artifact loop ledger flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Domain adaptation & fine-tuning

- [x] Language/style·fact freshness·task behavior·system constraint 진단 → 최소 개입 선택 → DAPT/TAPT mixture·forgetting → SFT contract → entity/time/rights boundary의 top-down 흐름으로 재작성
- [x] Constraint 기반 intervention 선택·domain/general mixture·comparable perplexity·gain/forgetting·response-only SFT·group/time split·slice coverage 수식 7개를 설명형 순서로 이관
- [x] Don’t Stop Pretraining과 continual NMT catastrophic-forgetting 분석의 problem·contribution·model/corpus/task 전제·claim 한계를 내부 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 9개와 editorial ownership을 등록하고 transfer/SFT/RAG/LoRA 정본을 재사용
- [x] 구형 colored-card Viz 4개를 diagnosis matrix·DAPT run ledger·task contract ledger·domain split table flat Viz로 교체하고 desktop 1440px / mobile 390px에서 Viz·수식·페이지 overflow와 console을 검수

### AI / Sentence embeddings

- [x] Token state → masked pooling → relation objective → offline document reuse → candidate-recall 상한 → checkpoint/index 계약 → 평가·배포 선택의 top-down 흐름으로 재작성
- [x] Masked mean/L2 normalization·cross/bi online cost·candidate recall 정리·content retention·raw/index storage·multi-positive Recall/NDCG·품질–비용 지배 수식 7개를 설명형 순서로 이관
- [x] SBERT·E5·MTEB 원 논문의 문제·기여·serialization/data/task 전제·claim 한계를 내부 reading anchor로 연결
- [x] 기초/심화 문제 8개, canonical concept 9개와 editorial ownership을 등록하고 BERT·대조 학습·Tokenizer 정본을 재사용
- [x] 구형 colored-card·도형 Viz 4개를 pooling contract·retrieval stage·model-card contract·evaluation matrix flat Viz로 교체하고 desktop 1440px / mobile 390px에서 page/Viz overflow와 console을 검수

### AI / Quantization

- [x] “몇 bit인가”보다 target runtime·memory/latency/quality budget에서 시작해 method→artifact→kernel→measurement로 내려가는 top-down 흐름으로 재작성
- [x] Affine quantizer·rounding/clipping error·granularity metadata·calibration coverage·fake quantization/STE·layer reconstruction·resident-memory ledger·Amdahl 상한 수식 8개를 설명형 순서로 이관
- [x] Integer QAT·SmoothQuant·GPTQ·AWQ 원 논문과 GGUF 공식 명세의 문제·기여·전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 8개, canonical concept 9개와 editorial ownership을 등록하고 bit/byte·scalar·matrix·train/validation/test 정본을 재사용
- [x] 구형 colored-card Viz 5개를 precision ledger·PTQ calibration trace·QAT forward/backward lane·GPTQ/AWQ 비교표·resident-memory ledger의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 8개·Viz·page overflow 없음, 질문→수식 순서와 console warning/error 0을 확인

### AI / Pruning

- [x] Zero 비율 소개 대신 제거 단위→mask→artifact→operator→quality/runtime evidence로 내려가는 top-down 흐름으로 재작성
- [x] Mask sparsity·sparse storage 손익분기·movement score·structured FLOPs·N:M local 제약·SparseGPT reconstruction·Wanda score·fixed-mask recovery 수식 8개를 설명형 순서로 이관
- [x] Movement Pruning·SparseGPT·Wanda 원 논문과 TensorRT 2:4 공식 문서의 문제·기여·전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 8개, canonical concept 10개와 editorial ownership을 등록하고 scalar·bit/byte·matrix·gradient·split·Amdahl 정본을 재사용
- [x] 구형 colored-card Viz 5개를 pruning contract table·unstructured trace·shape/N:M ledger·LLM method table·recovery evidence loop의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 8개·Viz 6개·논문 anchor 4개·page/text overflow 없음과 console warning/error 0을 확인

### AI / Knowledge distillation

- [x] Teacher가 크다는 설명 대신 shared interface→logit distribution→mapped feature→student-tokenized sequence→student-visited prefix의 on-policy feedback→multi-teacher integration→self-generation audit의 top-down 흐름으로 재작성
- [x] Temperature probability/odds·hard/soft loss·T² gradient scale·KL 방향·feature projection·sequence NLL·slice coverage·GKD on/off-policy mixture·visited-prefix reverse KL·MOPD domain objective·inheritance warning 수식 11개를 설명형 순서로 이관
- [x] Hinton KD·FitNets·Sequence-Level KD·GKD·MOPD·Born-Again Networks 원 논문의 문제·기여·전제·claim 한계를 본문 reading anchor와 evidence contract에 연결하고 Thinking Machines의 공개 구현 recipe를 별도 근거로 표시
- [x] 기초/심화 문제 12개, canonical concept 13개와 editorial ownership을 등록하고 probability·softmax·CE·KL·gradient·matrix·tokenizer·autoregressive decoding·split 정본을 재사용
- [x] Signal contract·temperature table·feature bridge·synthetic ledger·on/off-policy sampling comparison·generation audit의 flat Viz 6개를 유지·추가하고, 기존 가로 고정폭 ledger 3개를 모든 열이 보이는 mobile card로 수정
- [x] desktop 1440px / mobile 390px에서 수식 11개·Viz 7개(전역 흐름 포함)·논문 anchor 6개·page/Viz/formula 및 내부 ledger overflow 없음과 console warning/error 0을 확인

### AI / Compression pipeline

- [x] 기법 목록 대신 deployment bottleneck→개입 수단→hard SLA→resident capacity→stage 순서→interaction·Pareto 판정으로 내려가는 top-down 흐름으로 재작성
- [x] Hard feasibility·request concurrency·order non-commutativity·stage interaction·quality-gated Pareto 수식 5개를 설명형 순서로 이관
- [x] Deep-learning compiler survey와 MLPerf Inference 공식 가이드의 문제·측정 계약·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 8개, canonical concept 6개와 editorial ownership을 등록하고 quantization·pruning·distillation·bit/byte·train/test·Amdahl 정본을 재사용
- [x] 구형 colored-card Viz 4개를 lever boundary table·artifact chain·resident-memory ledger·paired benchmark matrix의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 5개·근거 anchor 2개·page/text overflow 없음과 console warning/error 0을 확인

### AI / RAG pipeline

- [x] 용어 목록 대신 최신·허가 source→chunk boundary→versioned index→candidate funnel→context budget→claim/citation trace의 top-down 흐름으로 재작성
- [x] Stage success·answer-span coverage·index tuple·RRF·candidate-recall 상한·context budget·Recall@k·citation precision/recall 수식 8개를 설명형 순서로 이관
- [x] RAG·DPR·RRF·lost in the middle·NDCG·Ragas 6개 원 연구의 문제·핵심 아이디어·전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 11개, canonical concept 9개와 editorial ownership을 등록하고 sentence embedding·multi-positive retrieval·tokenizer·train/test 정본을 재사용
- [x] 구형 colored-card Viz 6개를 answer trace·chunk parent recovery·index manifest·candidate table·token ledger·layered evaluation matrix의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 8개·Viz 7개·근거 anchor 6개·page/text overflow 없음과 console warning/error 0을 확인

### AI / LoRA · QLoRA

- [x] 기법 소개 대신 frozen base 경계→low-rank capacity→quantized storage/compute path→token loss contract→serving artifact의 top-down 흐름으로 재작성
- [x] Trainable set·LoRA forward/shape·parameter/rank 상한·QLoRA gradient path·training-memory ledger·response-only loss·merge 동치·requantization 비선형성 수식 8개를 설명형 순서로 이관
- [x] LoRA·QLoRA 원 논문과 Hugging Face PEFT 공식 문서의 문제·핵심 아이디어·전제·claim/API version 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 8개와 editorial ownership을 등록하고 matrix rank/SVD·SFT/loss mask·quantization·bit/byte·train/test 정본을 재사용
- [x] 구형 colored-card Viz 5개를 adaptation table·matrix shape trace·precision ledger·token mask trace·artifact lineage의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 8개·Viz 6개·근거 anchor 3개·page/text overflow 없음과 console warning/error 0을 확인

### AI / Multi-agent implementation

- [x] 역할 이름 나열 대신 single-agent baseline→context·authority·artifact ownership 분리→typed worker receipt→join/reducer/replay 계약→framework mapping→설비 control 경계의 top-down 흐름으로 재작성
- [x] Baseline gain·join completeness·parallel reducer 성질·advisory/control gate 수식 4개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] LangGraph Graph API와 CrewAI Crews/Flows 현재 공식 문서의 component semantics·version 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 7개와 editorial ownership을 등록하고 RAG stage/data boundary·hard feasibility·run provenance 정본을 재사용
- [x] 구형 colored-card Viz 4개를 pattern/join matrix·state/reducer trace·flow control table·advisory/control authority path의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 4개·Viz 5개·공식 문서 anchor 2개·page overflow 없음과 console warning/error 0을 확인
- [x] 선수 지식 재귀 감사의 중복 경로를 memoize하여 동일 검사 시간을 약 2.5초로 단축

### AI / Competition workflow

- [x] 대회 팁 나열 대신 row·cutoff·metric 평가 계약→available-time EDA→OOF baseline→한 가설 paired comparison→leaderboard feedback budget·submission provenance의 top-down 흐름으로 재작성
- [x] Maximum-selection optimism·feature availability·OOF coverage·paired fold delta·adaptive feedback budget 수식 5개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Hidden Technical Debt·model-selection bias·Ladder 원 논문의 문제·핵심 아이디어·finite/adaptive 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 9개와 editorial ownership을 등록하고 train/validation/test·run/artifact provenance 정본을 재사용
- [x] 구형 colored-card Viz 5개를 decision gate table·EDA risk ledger·artifact chain·one-hypothesis trace·candidate selection table의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 6개·논문 anchor 3개·page/Viz overflow 없음과 console warning/error 0을 확인

### AI / Cross-validation

- [x] 기법 목록 대신 deployment unit·risk → fold-local preprocessing → K-fold procedure estimand → group 단위 독립성 → label-available walk-forward → CV–leaderboard mismatch audit의 top-down 흐름으로 재작성
- [x] Deployment risk·pooled OOF risk·CV procedure estimand·group disjointness·label-availability cutoff·pairwise rank agreement 수식 5개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Bates–Hastie–Tibshirani의 CV estimand 분석과 scikit-learn 공식 CV 가이드의 문제·핵심 아이디어·i.i.d./group/time 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 9개와 editorial ownership을 등록하고 expectation·train/validation/test·feature availability·selection optimism·run contract 정본을 재사용
- [x] 구형 colored-card Viz 5개를 deployment question table·OOF rotation table·group manifest·walk-forward ledger·mismatch audit의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 6개·근거 anchor 2개·page/Viz overflow 없음과 console warning/error 0을 확인

### AI / Hyperparameter tuning

- [x] Parameter/hyperparameter 입구 → search·selection·outer evaluation 계약 → random budget → Optuna history/TPE → typed feasible space → comparable fidelity/pruning → Pareto 선택의 top-down 흐름으로 재작성
- [x] Search selection·random hit probability·adaptive acquisition·TPE density ratio·log-uniform sampling·feasible set·successive halving·Pareto dominance 수식 8개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Random Search·TPE·Optuna·Hyperband 원 논문과 Optuna Study 공식 문서의 문제·핵심 아이디어·search/resource/version 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 10개와 editorial ownership을 등록하고 probability·logarithm·train/validation/test·CV risk·selection optimism·run contract 정본을 재사용
- [x] 구형 colored-card Viz 4개를 search proposal table·Optuna execution trace·typed space manifest·successive-halving resource ledger의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 8개·Viz 5개·근거 anchor 5개·page/Viz overflow 없음과 console warning/error 0을 확인

### AI / Ensemble methods

- [x] Model 수 소개 대신 row-aligned OOF error covariance → scale-preserving/rank fusion → cross-fitted stacking → oracle claim 경계 → blend data allocation → marginal gain·serving cost의 top-down 흐름으로 재작성
- [x] Error covariance·simplex average·percentile rank·cross-fitted meta matrix·Super Learner oracle comparison·blend allocation·paired marginal gain 수식 7개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Stacked Generalization·Super Learner·Ensemble Selection 원 논문과 scikit-learn StackingClassifier 공식 문서의 문제·핵심 아이디어·CV/asymptotic/library/API 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 7개와 editorial ownership을 등록하고 expectation·variance·OOF·fold-local boundary·HPO selection/Pareto·run contract 정본을 재사용
- [x] 구형 colored-card Viz 5개를 OOF error ledger·fusion contract·cross-fitted meta matrix·blend allocation·greedy decision ledger의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 7개·Viz 6개·근거 anchor 4개·page/Viz overflow 없음과 console warning/error 0을 확인

### AI / Evaluation metrics

- [x] Metric 이름 나열 대신 deployment decision unit·prediction-to-action·error cost → hierarchical reducer → regression risk/interval → classification ranking/probability/decision → query-level ranking → surrogate/selection/policy/outer 경계의 top-down 흐름으로 재작성
- [x] Expected decision cost·hierarchical reducer·MAE/RMSE·L1/L2 Bayes act·interval coverage/width·Brier properness·NDCG·query macro/traffic·train/select/report·guardrail feasible set 수식 10개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Regression Quantiles·Strictly Proper Scoring Rules·Cumulative Gain 원 논문과 scikit-learn Metrics 공식 문서의 문제·핵심 아이디어·수학/label/API 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 10개와 editorial ownership을 등록하고 expectation·conditional probability·train/validation/test·imbalanced classification·multi-positive retrieval·HPO outer evaluation 정본을 재사용
- [x] 구형 colored-card Viz 5개를 metric contract·regression penalty ledger·classification 3층·query ranked list·train/select/report 정보 경계의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 10개·Viz 6개·근거 anchor 4개·page/Viz overflow 없음과 console warning/error 0을 확인
- [x] 전역 운영 가이드 입구의 어색한 목적격 조사 조합을 제목 독립형 질문으로 수정

### AI / Experiment tracking

- [x] 도구별 기능 나열 대신 immutable experiment specification과 실제 execution attempt 분리 → content-addressed artifact → metric progress coordinate → mutable alias receipt → metadata/object-store integrity → reproduction acceptance의 top-down 흐름으로 재작성
- [x] Spec digest·artifact reference·metric progress·alias resolution·replay predicate·reproduction equivalence·hierarchical seed 수식 7개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] MLflow 원 논문과 ML reproducibility 연구를 핵심 논문으로, W&B·MLflow·PyTorch 최신 공식 문서를 도구 동작과 버전 경계의 근거로 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 9개와 editorial ownership을 등록하고 run/artifact provenance·effective update clock·probability/variance·evaluation guardrail 정본을 재사용
- [x] MLflow Model Stages deprecation을 반영해 immutable model version·mutable alias·실제 deployment receipt를 분리하고 backend store와 artifact store를 같은 recovery lifecycle로 검사하도록 보강
- [x] 구형 colored-card Viz 4개를 specification/attempt/output provenance·metric axis/alias receipt·store integrity·reproduction acceptance ladder의 flat responsive Viz로 교체
- [x] desktop 1440px / mobile 390px에서 수식 7개·Viz 5개·공식/논문 source link·page/Viz/formula overflow 없음과 console warning/error 0을 확인하고 production build를 통과

### AI / Open-R1

- [x] Checkpoint 소개 대신 distillation·R1-Zero-like RL·multi-stage reproduction scope → reasoning-trace SFT → verifier-accessible policy → GRPO relative update → verifier/data lineage → sampling evaluation의 top-down 흐름으로 보강
- [x] SFT NLL·group-relative advantage·policy-ratio clipping·multi-component reward·sampled pass@1·standard error 수식 6개를 질문·아이디어·기호·전제·해석 순서로 유지하고 일반 SFT·distillation 정본과 중복을 링크로 분리
- [x] DeepSeek-R1·DeepSeekMath/GRPO·DAPO 원 논문과 Open-R1·TRL 현재 공식 구현의 문제·핵심 아이디어·recipe/library version 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개, canonical concept 10개와 editorial ownership을 등록하고 language-model policy·SFT/mask·sequence distillation·online rollout·variance·run provenance 정본을 재사용
- [x] Original GRPO의 sample-level aggregation, DAPO의 active-token normalization, 현재 TRL loss/default와 vLLM sampler–trainer mismatch correction을 서로 다른 실행 semantics로 분리
- [x] 기존 flat Viz 6개는 표현 방식을 유지하면서 mobile 390px의 내부 spacing·text wrapping·overflow를 실화면으로 재검수
- [x] desktop 1440px / mobile 390px에서 수식 6개·Viz 7개(전역 흐름 포함)·논문/공식 anchor 8개·page/Viz/formula overflow 없음과 console warning/error 0을 확인하고 production build를 통과

### AI / Mixture-of-Experts

- [x] Dense FFN의 compute-capacity 결합 → token router·Top-k·weighted mixture → load·capacity·overflow → total/active parameter·expert-parallel dispatch → shared/fine-grained expert 확장의 top-down 정본을 신규 작성
- [x] Sparse expert mixture·softmax Top-k·균등 load/peak ratio·total/active parameter·dispatch/gather payload 수식 5개를 질문·아이디어·기호·전제·해석 순서로 작성
- [x] Sparsely-Gated MoE·GShard·Switch Transformer·DeepSeekMoE 원 논문의 문제·핵심 아이디어·architecture/task/hardware 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개와 canonical concept 8개를 먼저 등록하고 Transformer block·softmax·tensor batch의 entry-level 재귀 선수 경로를 재사용
- [x] Dense/MoE 경로·router trace·expert load·system cost·연구 계보 Viz 5개를 flat responsive 방식으로 작성하고 모바일에서 숨던 표 열을 한 화면 ledger·세로 cost card로 수정
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 5개·논문 anchor 4개·page/Viz/formula overflow 없음과 console warning/error 0을 확인하고 production build를 통과

### AI / Kimi K3 architecture

- [x] 모델 크기·benchmark 나열 대신 sequence의 KDA+Gated MLA → depth의 Block Attention Residuals → width의 Stable LatentMoE → 공개 근거의 강도와 runtime 조건을 분리하는 top-down 흐름으로 재작성
- [x] KDA state update·bounded decay·Gated MLA output gate·일반/attention residual·Block AttnRes state bound·LatentMoE 합성·SiTU-GLU·router selection·Quantile Balancing 수식 10개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Kimi K3 report·Kimi Linear·Attention Residuals 원문의 핵심 문제·방법·전제·claim 한계를 본문 paper anchor와 evidence contract에 연결하고, K2 대비 약 2.5× 종합 scaling efficiency를 개별 component의 인과 효과와 구분
- [x] 기초/심화 문제 10개와 canonical concept 11개를 등록하고 Attention·RNN state·position signal·residual·MoE·gated FFN·scaling law 정본을 재사용
- [x] 구형 gradient wrapper를 제거하고 architecture map·69/24 layer schedule·KDA state update·Block AttnRes depth memory·LatentMoE width path·Quantile router control·evidence ledger의 flat responsive Viz 7개로 교체
- [x] desktop 1440px / mobile 390px에서 수식 10개·Viz 7개·논문 anchor 3개·page/Viz/formula overflow 없음과 console warning/error 0을 확인

### AI / Hybrid attention serving · KV cache capacity

- [x] Parameter 수 비교에서 시작하지 않고 autoregressive decode state → MHA·GQA·MQA KV sharing → token당 byte → local/global layer별 보존 길이 → vLLM allocator → capacity log → workload admission의 top-down 흐름으로 재작성
- [x] Q/K/V tensor shape·token당 KV byte·layer별 hybrid KV memory·KV pool/concurrency 상한·runtime log consistency 수식 5개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] MQA·GQA·PagedAttention 원 논문의 문제·핵심 아이디어·training/runtime 전제·claim 한계를 본문 anchor와 evidence contract에 연결하고 sidebar에서 바로 찾을 수 있게 등록
- [x] 기초/심화 문제 10개와 canonical concept 8개를 등록하고 autoregressive decoding·attention Q/K/V·MHA·bit/byte의 entry-level 재귀 선수 경로를 재사용
- [x] Muse 52×2×128, Gemma local/global layer별 shape와 Qwen project config를 공식 config·project measurement로 분리하고, quantization·KV dtype·TP/PP·hybrid block 회수의 역할을 별도 계산으로 구분
- [x] 모바일에서 숨거나 가로 스크롤되던 4열 model table을 모델별 세로 ledger로 바꾸고 기존 topology·head-sharing·capacity 표현은 유지한 채 flat border·spacing·wrapping을 재검수
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 11개·논문 anchor 3개·page/Viz/formula overflow 없음과 console warning/error 0을 확인

### AI / vLLM speculative decoding · EAGLE · native MTP

- [x] 기법 목록 대신 autoregressive target step의 memory-bound 비용 → draft·verify·commit cycle → acceptance 정의 → rejection sampling의 target 분포 보존 → proposer 설계 → production 손익분기점의 top-down 흐름으로 재작성
- [x] Acceptance/committed length·target weight-read 상각·rejection/correction probability mass·prefix tail expectation·serving speedup 수식 5개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Speculative Decoding·EAGLE·Multi-Token Prediction·SpecInfer 원 논문의 문제·핵심 아이디어·algorithm/model/system 전제·claim 한계를 본문 anchor와 evidence contract에 연결하고 sidebar에서 바로 찾을 수 있게 등록
- [x] 기초/심화 문제 10개와 canonical concept 9개를 먼저 등록하고 autoregressive decoding·확률분포·조건부확률·기댓값·KV decode state의 재귀 선수 경로를 재사용
- [x] GLM/B300의 acceptance·throughput·quantization 수치는 적용 사례 글이 소유하도록 분리하고, 일반 글에서는 native MTP objective·runtime integration·numerical acceptance·vLLM 지원 경계를 설명
- [x] 구형 gradient·oversized-radius flow와 가로 스크롤 표를 draft–verify cycle·HBM amortization·causal acceptance trace·proposer cards·serving decision ledger의 flat responsive Viz 5개로 교체
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 6개(전역 흐름 포함)·논문 anchor 4개·page/Viz/formula overflow 없음과 console warning/error 0을 확인

### AI / vLLM serving 입문 · continuous batching

- [x] 기능 나열 대신 autoregressive request lifecycle → prefill/decode phase → TTFT·ITL latency 분해 → iteration-level batch 재구성 → token·sequence·KV hard gates → engine state ownership → DP·TP·PP → SLO goodput의 top-down 흐름으로 재작성
- [x] TTFT/E2E/TPOT·iteration hard feasibility·regular DP×TP×PP topology·SLO goodput 수식 4개를 질문·아이디어·기호·전제·해석 순서로 작성
- [x] Orca·vLLM/PagedAttention 원 논문의 문제·핵심 아이디어·system/workload 전제·claim 한계를 본문 anchor와 evidence contract에 연결하고 current V1 guide·parallelism/code 경계를 공식 문서로 고정
- [x] 기초/심화 문제 10개와 canonical concept 8개를 먼저 등록하고 autoregressive decoding·KV cache state·tensor batch의 재귀 선수 경로를 재사용
- [x] Scheduler·PagedAttention·hybrid KV·production ops의 정본 범위를 중복 작성하지 않고 내부 링크로 분리
- [x] 구형 gradient·oversized-radius Viz와 가로 스크롤 parallel table을 request lifecycle·prefill/decode·continuous batch·resource gates·engine boundary·parallel layout의 flat responsive Viz 6개로 교체
- [x] desktop 1440px / mobile 390px에서 수식 4개·Viz 7개(전역 흐름 포함)·논문 anchor 2개·page/Viz/formula overflow 없음과 console warning/error 0을 확인

### AI / vLLM scheduler · chunked prefill · preemption

- [x] 설정 나열 대신 request target/computed progress gap → RUNNING·WAITING admission → priority·FCFS order → output state update → chunked prefill → KV pressure preemption의 top-down 흐름으로 재작성
- [x] Progress gap·token-budget 보존·priority lexicographic order·chunk 수/overhead·recomputation waste 수식 4개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Sarathi-Serve·FastServe 원 논문의 문제·핵심 아이디어·system/hardware/workload 전제·claim 한계를 본문 anchor와 evidence contract에 연결하고 현재 vLLM V1 source semantics와 구분
- [x] 기초/심화 문제 10개와 canonical concept 8개를 등록하고 request lifecycle·prefill/decode·resource feasibility·KV decode state·latency decomposition 정본을 재사용
- [x] 구형 gradient·oversized-radius Viz와 가로 스크롤 knob table을 decision contract·progress gap·closed loop·chunk timeline·knob ledger·preemption trace의 flat responsive Viz 6개로 교체
- [x] desktop 1440px / mobile 390px에서 수식 4개·Viz 7개(전역 흐름 포함)·논문 anchor 2개·page/Viz/formula overflow 없음과 console warning/error 0을 확인

### AI / vLLM PagedAttention · BlockPool · Automatic Prefix Caching

- [x] 기능 설명 대신 unknown-length KV state → fixed-size block allocation → logical/physical address translation → reference ownership → allocation contract → chained prefix reuse의 top-down 흐름으로 재작성
- [x] Block 수/internal slack·logical address translation·reference-count invariant·new block demand·chained prefix hash·prefill miss 수식 6개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] PagedAttention·SGLang/RadixAttention 원 논문의 문제·핵심 아이디어·system/model/hardware/workload 전제·claim 한계를 본문 anchor와 evidence contract에 연결하고 vLLM hash table과 radix tree 구현을 구분
- [x] 기초/심화 문제 10개와 canonical concept 9개를 등록하고 autoregressive decode·KV state·scheduler progress·resource feasibility·KV pool capacity 정본을 재사용
- [x] 구형 gradient·oversized-radius Viz를 fragmentation·address lookup·block lifecycle·allocation contract·hash chain·APC scope의 flat responsive Viz 6개로 교체
- [x] desktop 1440px / mobile 390px에서 수식 6개·Viz 7개(전역 흐름 포함)·논문 anchor 2개·page/Viz/formula overflow 없음과 console warning/error 0을 확인

### AI / LLM serving operations · gateway · GPU fleet · SLO control

- [x] GPU 도구 나열 대신 workload/capability/SLO contract → gateway eligibility·deadline·retry → requested Pod→Ready capacity → probe·canary·drain·HPA → error-budget action·verification의 top-down 흐름을 learning contract로 고정
- [x] TTFT decomposition·completion latency·retry deadline·load amplification·Little's law·startup budget·HPA ratio·burn rate·canary difference-in-differences 수식 9개를 질문·아이디어·기호·전제·해석 순서로 유지
- [x] Little's law 원 논문의 finite mean·stationarity·stable-boundary 전제, proof idea와 overload counterexample를 본문 anchor·theorem node·심화 문제에 연결
- [x] 기초/심화 문제 10개와 canonical concept 10개를 등록하고 serving lifecycle·latency decomposition·SLO goodput·resource feasibility·run provenance·expectation 정본을 재사용
- [x] 모바일에서 가로 스크롤되던 gateway·signal table을 flat responsive contract/evidence ledger로 교체하고 기존 Viz의 표현 방식·여백을 유지
- [x] desktop 1440px / mobile 390px에서 수식 9개·Viz 10개(전역 흐름 포함)·논문 anchor 1개·page/Viz/formula overflow 없음과 console warning/error 0을 확인

### AI / GLM-5.2 · B300 kernel/runtime/MTP 최적화

- [x] 최고 tok/s 주장부터 시작하지 않고 batch-1 weight traffic → Roofline·HBM 조건부 하한 → Split-K·tcgen05/TMEM·PQ-GEMM → runtime 병목 이동 → MTP committed token → 재현 ledger의 top-down 흐름으로 보강
- [x] Arithmetic intensity·HBM streaming 하한·전체 speedup fraction·MTP cycle throughput·token당 main-weight traffic 수식 5개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] Roofline·Multi-Token Prediction 원 논문의 문제·핵심 아이디어·관측 경계/model 조건·claim 한계를 본문 해설과 speculative decoding 정본에 연결하고 GLM/B300 프로젝트 수치와 분리
- [x] 기초/심화 문제 10개와 canonical concept 9개를 등록하고 bit/byte·TP layout·draft/verify·acceptance·native MTP의 entry-level 재귀 선수 경로를 재사용
- [x] 6.65GB·53→127→37µs·0.49→1.53TB/s·7.13→4.47·108→600tok/s를 각각 HBM 항·kernel·pipeline·acceptance·service 경계로 분리하고 공개되지 않은 600–1,000tok/s는 project claim으로 제한
- [x] 모바일 가로 표를 flat measurement ledger로 교체하고 공용 단계형 Viz의 그라데이션·shadow·과한 radius·잘린 탭 문구를 flat wrapping primitive로 수정
- [x] desktop 1440px / mobile 390px에서 수식 5개·Viz 4개(전역 흐름 포함)·page/Viz/formula overflow 없음과 console warning/error 0을 확인

### AI / retrieval embedding data · mining · distillation

- [x] 평균 benchmark 점수부터 시작하지 않고 배포 robustness axis → corpus lineage·누출 경계 → synthetic-query task/answer-position coverage → 다대다 relevance graph → positive-aware mining → query-local teacher cache·listwise KL → slice 평가의 top-down 흐름으로 재작성
- [x] Positive-relative hard-negative 경계·query-local listwise distillation·NDCG@k 수식 3개를 질문·아이디어·기호·전제·해석 순서로 이관하고 390px에서 display formula overflow를 제거
- [x] E5·Gecko·Qwen3 Embedding·position bias·multi-positive·NV-Retriever·knowledge distillation 원 논문의 문제·핵심 아이디어·실험 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개와 canonical concept 10개를 등록하고 bi-encoder·contrastive pair·mining snapshot·temperature·KL·NDCG·data split 정본을 재사용
- [x] 1:1/1:N/N:1 label 표와 loss ablation 표를 모바일 responsive evidence ledger로 바꾸고, 관측된 loss 순위와 representation-drift 원인 가설을 분리
- [x] desktop 1440px / mobile 390px에서 수식 3개·Viz 5개(전역 흐름 포함)·page/Viz overflow 없음·gradient/shadow 0·console warning/error 0을 확인

### HW / GPU / 서버 네트워크 기초

- [x] Port 사양 나열 대신 workload traffic matrix → line rate·payload goodput → Ethernet compatibility·oversubscription → RDMA control/data path·memory registration → RoCE GID → GPU–HCA topology → collective measurement의 top-down 흐름으로 재작성
- [x] Payload goodput·fabric oversubscription·IPv4 subnet match·NCCL algbw/busbw 수식 4개를 질문·아이디어·기호·전제·해석 순서로 이관
- [x] IEEE 802.3·NVIDIA RoCE·CUDA GPUDirect RDMA·IBTA·nccl-tests 정본 자료의 문제·기여·전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개와 canonical concept 10개를 등록하고 bit·byte entry-level 정본에서 B300 switchless 응용 글이 재사용할 기반을 마련
- [x] 기존 표현 방식은 유지하면서 SVG 선을 1.2px 이하로 정리하고 가로 표를 flat responsive ledger로 교체
- [x] desktop 1440px / mobile 390px에서 수식 4개·Viz 10개·page/Viz/formula overflow 없음·gradient/shadow 0·console warning/error 0을 확인

### HW / GPU / DGX B300 switchless RoCE cluster

- [x] 장비·비용 소개 대신 채택 경계 → physical/logical port identity → full-mesh port budget → /30 manifest → peer-aware GID·NCCL rail → collective measurement·failure domain의 top-down 흐름으로 재작성
- [x] Full-mesh cable/port 예산·deterministic /30 주소·peer-aware GID candidate·line-rate/busbw sanity ratio 수식 4개를 질문·아이디어·기호·전제·해석 순서로 작성
- [x] DGX B300 port guide·DGX OS split 절차·NCCL env·nccl-tests 의미와 topology generator·patch를 본문 reading anchor로 연결하고 공식 보장·project convention·project measurement를 분리
- [x] 기초/심화 문제 10개와 canonical concept 7개를 등록하고 Ethernet·RoCE·GPUDirect·collective·algbw/busbw 네트워크 정본을 선수 경로로 재사용
- [x] 가로 고정 port/topology/env 표를 flat responsive ledger로 교체하고 project BDF·mlx5 mapping을 장비별 inventory 결과로 제한
- [x] desktop 1440px / mobile 390px에서 수식 4개·Viz 7개·page/Viz/formula overflow 없음·gradient/shadow 0·console warning/error 0을 확인하고 production build를 통과

### AI / Agent sandbox security

- [x] 보안 제품·CVE 나열 대신 process/container 경계 → signal-capability-impact path → root·syscall/kernel 경계 → identity·egress·storage → GPU device → workload control matrix의 top-down 흐름으로 재작성
- [x] Attack path의 모든 edge가 열릴 때 impact가 reachable하다는 Boolean 수식을 질문·아이디어·기호·전제·해석 순서로 작성하고 점수·확률식으로 오해하지 않도록 제한
- [x] gVisor·Kata·Kubernetes NetworkPolicy/ServiceAccount/PSS/seccomp·Cilium FQDN·GPU 공식 문서 8개의 architecture·전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개와 canonical concept 10개를 등록하고 container를 작은 VM으로 가정하지 않도록 process·namespace·cgroup부터 설명하는 entry-level 경로를 구성
- [x] Signal·workload decision 가로 표를 flat responsive ledger로 교체하고 runtime·GPU·defense card의 radius·spacing을 공통 기준에 맞춤
- [x] desktop 1440px / mobile 390px에서 수식 1개·Viz 8개·page/Viz/formula overflow 없음·gradient/shadow 0·console warning/error 0을 확인하고 production build를 통과

### AI / Agent Code Mode

- [x] Coding Agent와 혼동되는 기능 소개 대신 tool-call round trip → program IR → selective schema/data reduction → runtime control flow → capability/result/effect contract → 실행 방식 선택의 top-down 흐름으로 재작성
- [x] 반복 prompt·schema·intermediate result·decision token과 discovery·program·final result token을 비교하는 비용 수식을 질문·아이디어·기호·전제·해석 순서로 작성
- [x] Anthropic code execution with MCP·Cloudflare Code Mode·TanStack AI Code Mode 공식 문서의 구현 이름·문제·전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개와 canonical concept 10개를 등록하고 agent sandbox의 process boundary·workload control matrix를 선수 경로로 재사용
- [x] 가로 decision table을 flat responsive ledger로 교체하고 code comparison·security card를 공통 radius·spacing 기준으로 정리
- [x] desktop 1440px / mobile 390px에서 수식 1개·Viz 6개·page/Viz/formula overflow 없음·gradient/shadow 0·console warning/error 0을 확인하고 production build를 통과

### AI / Grammar-constrained generation · CFG · PDA · Tree-sitter · XGrammar

- [x] Structured output 기능 소개부터 시작하지 않고 alphabet·string·language → grammar production·derivation → finite automaton의 기억 한계 → CFG·PDA stack → incremental parser → tokenizer-aware grammar compilation → decoding mask → syntax/semantics 경계의 top-down 흐름으로 재작성
- [x] Allowed token set·invalid-logit −∞ mask·masked softmax를 한 수식 블록에 묶고 질문·아이디어·기호·전제·해석 순서로 설명
- [x] Tree-sitter·XGrammar·XGrammar 2의 문제·핵심 아이디어·runtime 전제·claim 한계를 본문 reading anchor와 evidence contract에 연결
- [x] 기초/심화 문제 10개와 canonical concept 10개를 등록하고 문자·Unicode·UTF-8·tokenizer 정본을 선수 경로로 재사용
- [x] 문자 grammar와 subword token 사이의 compilation, request별 matcher state, dynamic schema mask cache, syntactic validity와 semantic/business validity의 경계를 분리
- [x] desktop 1440px / mobile 390px에서 수식 1개·Viz 6개·논문 anchor 3개·page/Viz/formula overflow 없음·gradient/shadow 0·console warning/error 0을 확인하고 production build를 통과

### 새 학습 계약 기준 재검수

- [x] AI / RLHF — contract와 6개 논문 해설 경로, 지수/로그·cross-entropy·Transformer·SFT 재귀 선수 경로까지 통과
- [x] AI / 딥러닝 전체 지도 — 무선수 입구·training loop·generalization·설명형 수식·3개 논문 해설·desktop/mobile 검수
- [x] AI / 벡터·내적·norm — scalar→vector→norm/dot product→projection→Cauchy–Schwarz의 entry-level 수학 정본, 수치 예·증명 아이디어·반례와 separability·positive margin·bounded input 전제에서의 퍼셉트론 mistake bound까지 기초 6개+심화 4개로 연결
- [x] AI / 퍼셉트론 — 수학 정본을 선수 경로로 연결하고 linear score·margin/convergence·XOR·MLP 확장·기초/심화 문제·2개 논문 해설·desktop/mobile 검수
- [x] AI / 신경망 — tensor batch·MLP 선수 경로, affine composition/collapse·hidden representation·initialization·prediction contract·기초/심화 문제·4개 논문 canonical 해설 경로
- [x] AI / RNN — sequence state·shared transition·teacher forcing·BPTT·gradient path를 top-down으로 연결하고, lossy state·shifted pair·shared-weight gradient sum·tanh saturation까지 기초 6개+심화 4개로 역검사
- [x] AI / LSTM — RNN 병목에서 dual state·soft gate·direct retention·GRU/deployment budget으로 확장하고, scalar step trace·parameter count·논문 계보·LSTM/GRU 예산 비교를 기초 6개+심화 4개로 역검사
- [x] AI / Agent Code Mode·Agent sandbox security — token 이동량과 signal→capability→boundary→impact의 구체적 초심자 문제를 추가해 각각 기초 6개+심화 4개로 재검수
- [x] AI / Competition workflow·Cross-validation·Evaluation metrics·Experiment tracking — validation 최대값 낙관·fold-local scaler·row/patient reducer·mutable alias를 수치·분류 문제로 다시 설계해 각각 기초 6개+심화 4개로 재검수
- [x] AI / Attention theory — Q·K·V 역할에서 additive·bilinear·scaled dot-product·self/multi-head로 확장하고, score·mask·projection·동일 context 반례를 기초 6개+심화 4개로 역검사; 모바일에서 넘치던 수식 7개를 단계형으로 재배치
- [x] AI / Autoencoder — encoder–latent–decoder·bottleneck·likelihood·chain rule·PCA 전제·제약/적용을 연결하고 기초 6개+심화 4개로 역검사; 모바일 수식 overflow와 KaTeX Unicode norm 경고를 제거
- [x] AI / Backpropagation·optimization — computational graph·reverse mode·fan-out accumulation·batched affine backward·optimizer intervention을 기초 6개+심화 4개로 역검사하고 모바일 수식 overflow를 제거; import closure 밖의 미참조 구형 SVG 48개를 삭제해 실제 Viz 정본만 유지
- [x] AI / Word2Vec — one-hot lookup·CBOW/Skip-gram·full/hierarchical/SGNS objective·static/contextual representation·artifact 경계를 연결하고 기초 6개+심화 4개로 역검사; desktop/mobile Viz·수식 overflow 0 확인
- [x] AI / Cross-entropy — surprisal·empirical risk·entropy·cross-entropy·KL·likelihood 선택·stable log-sum-exp를 수치 예로 연결하고 기초 6개+심화 4개로 역검사; ContentBoundary와 desktop/mobile Viz·수식 overflow 0 확인
- [x] AI / CNN — image tensor layout·cross-correlation·parameter sharing·spatial geometry·equivariance·receptive field·task contract를 기초 6개+심화 4개로 역검사; desktop/mobile Viz·수식 overflow 0 확인
- [x] AI / BERT — encoder visibility·input packing·MLM corruption·task-head shape·retrieval interface를 기초 6개+심화 4개로 역검사하고 copy shortcut 반례를 보강; desktop/mobile Viz·수식 overflow 0 확인
- [x] AI / Transformer architecture — token/position/mask 입력에서 source·visibility·attention·FFN·residual·LM head·scaling 경계까지 연결하고 position/FFN/label-shift/encoder-decoder 선택을 기초 6개+심화 4개로 역검사; desktop/mobile Viz·수식 overflow 0 확인
- [x] AI / Supervised fine-tuning — demonstration·response-only NLL·teacher forcing·packing·독립 평가와 token/example reduction을 기초 6개+심화 4개로 역검사; 빠져 있던 ContentBoundary를 추가하고 5개 legacy figure를 공용 flat VizFrame으로 이관해 desktop/mobile Viz·수식 overflow 0 확인
- [x] AI / 활성화 함수 — ReLU 계열·smooth activation·gated FFN을 서로 다른 설계 축으로 구분하고, Leaky ReLU·ELU·SwiGLU의 수치 예와 parameter parity까지 기초 6개+심화 4개로 역검사
- [x] AI / 확률·기댓값·분산 — outcome/event에서 conditional probability·random variable·expectation·variance·LLN·mini-batch estimator까지 확장하고 독립/배반·분산 단위·표본 분산·완전상관 반례를 기초 6개+심화 4개로 역검사
- [x] AI / Claw Bash — pinned source의 실제 `sh -lc` 실행·first-token/path permission heuristic·16KiB truncation·unshare 상태를 hardening 목표와 분리하고, POSIX expansion·TOCTOU·process-group cleanup 경계를 기초 6개+심화 4개로 역검사
- [x] 공개 learning contract 390개 전부를 정확한 기초 6개+심화 4개로 통일하고 article-only 역검사·근거 anchor·graph invariant를 통과; 구계약 0개
- [x] 전역 `audit:learning --strict --require-registration --all-articles`: 공개 catalog 390/390 등록, 미등록 0개
- [x] Practical ML → LLM·Agent → Blockchain·Cryptography·P2P·HW/GPU·TEE·ISMS/AML 전체 catalog 이관 완료

- [x] `npm run audit:articles -- --strict --all-articles`로 공개 390개 실제 import closure의 material violation 0 확인
- [x] AI · Blockchain · Cryptography · P2P · HW/GPU · TEE · ISMS/AML 전체를 같은 learning·article·Viz 계약으로 감사
- [x] Public catalog route-resolution test 4/4와 772회 실제 navigation으로 sidebar/public route·canonical source closure 확인

### AI / Qwen3.6-27B hybrid architecture

- [x] 공식 model card·config에서 Qwen3.8이 아니라 Qwen3.6-27B임을 고정하고 64층을 48 Gated DeltaNet + 16 Gated Attention으로 분해
- [x] Attention·GQA·KV cache와 DeltaNet·delta rule·fast-weight state를 용어 하나씩 정의하고 작은 state Viz 뒤에 hybrid schedule로 조합
- [x] BF16 attention KV의 token당 64 KiB와 32K·128K·262K logical cache, FP32 recurrent core state의 request당 약 144 MiB를 shape·dtype·allocator 경계와 함께 계산
- [x] Recurrent decode와 chunked prefill, partial multimodal RoPE·FFN·MTP·vision token budget을 serving 흐름으로 연결
- [x] 주요 수식에 연산 의도를 underbrace로 직접 표시하고 자동 재생·키보드 조작이 가능한 새 flat Viz로 cache 성장과 state update를 시각화
- [x] 기초 6개+심화 4개, official evidence·graph owner·article-only 역검사와 390px·1440px Playwright·build·전역 audit 완료
- [x] 공식 BF16 55.56 GB·mixed-FP8 30.87 GB checkpoint payload에서 48 GiB의 32K·128K·262K known floor를 계산하고, FP8 weights≠FP8 KV·workspace 미지수를 새 VRAM Viz와 기동 log receipt로 설명

# 2026-08-15 · CRUD 중 concept graph 유기적 확장 원칙

- Article create·split·merge·rename·delete 도중 새 학습 단위나 선수·조합 경계가 드러나면 같은 변경에서 graph node·edge·canonical owner를 추가하고, 확장된 그래프로 route 경계를 다시 판단하도록 정본 계약을 보강했다.
- 현재 article 수와 최초 분할안을 고정값으로 취급하지 않는다. Graph가 새 독립 수업을 드러내면 route를 더 만들고, 중복 owner를 드러내면 병합·redirect 대상으로 되돌린다.
- 첫 적용에서 `ai/qwen36-hybrid-architecture` 하나를 architecture memory mechanism, request-state runtime, long-context deployment의 세 수업으로 분리했다. 범용 weight·dtype·GB/GiB·VRAM 계산은 `ai/model-vram-budgeting` 정본을 재사용한다.
- 2-route 중간안의 runtime이 다시 두 학습 arc를 가진다는 topology finding을 받자 `ai/qwen36-long-context-deployment`를 추가 생성했다. 이 과정에서 `qwen36-prefix-state-transaction`, `qwen36-context-support-boundary`를 graph에 새로 소유시키고 7개 관계를 연결했으며, 세 route 모두 topology keep 상태가 됐다.
- 공개 route·exact learning contract는 408개, graph는 2,322 concepts·3,430 relations·invariant 0이다. 세 route의 수식 7개는 전부 explicit operation annotation이며 390px·1440px에서 document/Viz/KaTeX overflow 0, console warning/error 0을 확인했다.
- Hybrid schedule·request lifecycle·context envelope Viz는 전체 map을 유지하면서 현재 장면을 확대하고, `ArrowLeft`·`ArrowRight`·`Space` 키와 자동 재생이 실제 동작하도록 검증했다. 전역 formula backlog 1,008개/688 legacy files와 topology split-review 86개는 다음 CRUD 반복에서 계속 줄인다.

## 2026-08-15 · CUDA optimization CRUD split

- 기존 `gpu/cuda-perf-analysis` 한 글에 섞여 있던 측정 경계, register pressure, kernel fusion, persistent kernel을 각각 독립적으로 정의→형태→예시→경계까지 닫히는 네 수업으로 분리했다.
- 분리 중 기존 graph만으로 설명되지 않던 register residency·spill path·resource release, fusion ROI, persistent worker·queue progress·shutdown drain·release gate 8개를 canonical concept로 추가하고 18개 관계를 연결했다. 기존 live-range·fusion·persistent owner도 새 정본 route로 이동했다.
- 공개 route와 exact learning contract는 408개에서 411개, graph는 2,330 concepts·3,448 relations로 늘었고 invariant failure·stage warning은 0이다. 네 route 모두 topology `keep`이며 전체 split-review는 86개에서 85개로 줄었다.
- 수식 7개는 전부 KaTeX 본문 안에 연산 의도를 붙이는 explicit operation annotation으로 작성했다. 측정 경계, live range와 resident warp, small fusion과 Megakernel, persistent work queue는 텍스트 카드가 아니라 도형·timeline·resource map으로 시각화했다.
- 모든 interactive Viz에서 `ArrowLeft`·`ArrowRight`를 지원하고 장면형 Viz는 `Space` 자동 재생을 지원한다. 390px·1440px 실제 브라우저에서 document/Viz/KaTeX overflow 0, console warning/error 0, gradient·shadow·굵은 선 0을 확인했다.
- 전역 formula backlog는 1,006개/687 legacy files다. 다음 CRUD 반복에서도 topology 후보를 읽는 동시에 formula operation annotation과 concept graph를 함께 확장한다.

## 2026-08-15 · Prompt engineering CRUD split

- 기존 `ai/prompt-engineering` 한 글에 함께 있던 request contract·회귀 평가, reasoning path·self-consistency, few-shot demonstration, structured-output validation을 각각 독립적으로 정의→형태→작은 예→실패 경계까지 닫히는 네 수업으로 분리했다.
- 분리하면서 기존 graph에 없던 `prompt-reasoning-verifier-boundary`, `few-shot-context-budget-boundary`, `prompt-output-validation-ladder`, `prompt-output-path-selection`, `prompt-output-bounded-repair` 다섯 canonical concept를 추가하고 10개 관계를 연결했다. 즉 route CRUD가 graph를 확장하고, 확장된 graph의 독립 학습 arc가 다시 네 route 경계를 검증하는 양방향 절차를 적용했다.
- 공개 route와 exact learning contract는 411개에서 414개, graph는 2,335 concepts·3,458 relations로 늘었고 invariant failure·stage warning은 0이다. 네 route 모두 topology `keep`이며 전체 split-review는 85개에서 84개로 줄었다.
- Request envelope·regression canary·reasoning branches와 verifier·few-shot context budget·parse/schema/domain/fallback을 텍스트 카드가 아니라 도형과 연결선이 있는 새 flat Viz 5개로 교체했다. 모든 Viz는 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 자동 재생을 지원한다.
- Self-consistency 집계와 structured-output 운영 지표 수식 2개는 합·선택·분모·quantile·repair cost의 의도를 KaTeX 식 안 underbrace로 직접 표시하고, 별도 operation 설명도 같은 순서로 연결했다.
- 390px·1440px 실제 브라우저에서 네 route의 document/Viz/KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 전역 formula backlog는 1,004개/685 legacy files로 줄었으며 다음 CRUD 후보에서도 concept graph 확장과 수식 주석 이관을 함께 수행한다.

## 2026-08-15 · Recurrent learning CRUD split

- 기존 `ai/rnn`과 `ai/lstm` 두 글에 섞여 있던 hidden-state recurrence·language-model objective·BPTT, LSTM dual state·GRU interpolation을 `ai/rnn`, `ai/rnn-language-model`, `ai/bptt`, `ai/lstm`, `ai/gru`의 다섯 독립 수업으로 분리했다.
- 분리 과정에서 `recurrent-directionality-boundary`, `rnn-shifted-token-pair`, `gru-reset-filtered-candidate`, `gru-update-interpolation` 네 canonical concept를 추가하고 10개 관계를 연결했다. 기존 BPTT·truncation·GRU owner도 실제 설명 route로 이동해 route와 graph의 소유권을 일치시켰다.
- 공개 route와 exact learning contract는 414개에서 417개, graph는 2,339 concepts·3,468 relations로 늘었고 invariant failure·stage warning은 0이다. 새 다섯 route는 모두 topology `keep`이며 전체 split-review는 84개에서 83개로 줄었다.
- Hidden-state unrolling·shifted language objective·backward credit와 detach 경계·LSTM cell lane·GRU reset/update 보간을 도형·화살표·bar·timeline으로 표현하는 새 responsive Viz 5개를 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 자동 재생을 실제로 지원한다.
- 다섯 글의 수식 13개를 전부 explicit operation annotation으로 이관했다. 특히 GRU update·gradient clipping·Jacobian product·forget retention·parameter/state byte 식에서 곱·합·나눗셈을 하는 이유를 KaTeX 식 안의 다단 underbrace로 직접 설명한다.
- 390px·1440px 실제 브라우저 10회에서 document/Viz/KaTeX overflow, clipped descendant, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 전역 formula backlog는 992개/678 legacy files로 줄었다.

## 2026-08-15 · Backpropagation learning CRUD split

- 기존 `ai/backprop-optimization` 한 글에서 computational graph·autodiff tape·VJP, softmax normalization·temperature, neural-network tensor backward를 각각 `ai/reverse-mode-autodiff`, `ai/softmax`, `ai/backprop-optimization` 세 수업으로 분리했다. Cross-entropy·optimizer·regularization 중복 section은 실제 public closure에서 제거하고 기존 정본 글로 연결했다.
- 분리 중 `autodiff-save-recompute-boundary`, `softmax-max-shift-invariance`, `softmax-temperature-scaling`, `softmax-categorical-output-boundary` 네 canonical concept가 독립 학습 단위임을 확인해 graph에 추가하고 9개 신규 관계를 연결했다. 기존 computational graph·tape·reverse mode·VJP·fan-out owner도 실제 설명 route로 이동했다.
- 공개 route와 exact learning contract는 417개에서 419개, graph는 2,343 concepts·3,477 relations로 늘었고 invariant failure·stage warning은 0이다. 세 route 모두 topology `keep`이며 전체 split-review는 83개에서 82개로 줄었다.
- Value node·operation arrow·save/recompute memory 경계, logits→shared denominator→probability bars, scalar loss→p−y→dW/db/dX를 보여 주는 새 graphical Viz 3개를 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 자동 재생을 지원한다.
- 실제 public closure의 수식 6개를 모두 explicit operation annotation으로 이관했다. 긴 underbrace를 의미 단위별 KaTeX 행으로 분해해 390px에서 모든 main·operation 수식이 각각 316/316·290/290에 맞고, 전역 formula backlog는 984개/671 legacy files로 줄었다.
- 390px·1440px 실제 브라우저 6회에서 document·Viz·KaTeX overflow, clipped descendant, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했고 production build를 통과했다.

## 2026-08-15 · Deep-learning foundations CRUD split

- 기존 `ai/deep-learning-overview`가 representation·depth, supervised training loop, train·validation·test, GPU 병목까지 한꺼번에 소유하던 구조를 재검토했다. 기존 route는 representation·depth로 좁히고 `ai/supervised-learning-loop`, `ai/train-validation-test`를 새로 생성했으며 GPU 병목 owner는 기존 정본 `gpu/cuda-perf-analysis`로 이동했다.
- CRUD 중 graph에 없던 `representation-objective-bias`, `depth-optimization-boundary`, `validation-selection-feedback`, `test-set-reuse-contamination` 네 canonical concept를 추가하고 8개 관계를 연결했다. Cross-validation은 새 split 기초를 재사용하고, CUDA profiler loop는 compute·memory bottleneck 정의를 선수개념으로 재사용한다.
- 공개 route와 exact learning contract는 419개에서 421개, graph는 2,347 concepts·3,485 relations로 늘었고 owner·isolation·stage invariant는 0이다. 세 route는 각각 정확한 기초 6개+심화 4개와 article-only answer 위치를 가진다.
- Pixel→edge→part→class representation map, example pair→shared model→update loop, dataset bar→train·validation·test→reuse contamination을 텍스트 storyboard가 아닌 도형·화살표·bar의 새 Viz로 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 지원한다.
- 세 public 수식은 함수 합성, batch 평균·gradient update, observed generalization gap의 각 변환·합·나눗셈·뺄셈 의도를 KaTeX underbrace로 식 안에 직접 표시한다. 390px·1440px에서 document·Viz·visible KaTeX container overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다.

## 2026-08-15 · Function · derivative · Jacobian CRUD split

- 기존 `ai/math-functions-derivatives-gradients` 한 글에 함께 있던 function mapping·composition, derivative·local linearity·chain rule, gradient·directional derivative·Jacobian을 세 독립 수업으로 분리했다. 기존 route는 derivative 수업으로 좁히고 `ai/math-functions-composition`, `ai/math-gradients-jacobians`를 새로 생성했다.
- 분리 중 기존 graph에 없던 `function-domain-codomain`, `difference-quotient`, `jacobian-vector-product` 세 canonical concept를 추가하고 7개 관계를 연결했다. 기존 function·composition·limit·derivative·chain rule·gradient·Jacobian owner도 실제 설명 route로 이동해 CRUD와 graph ownership을 함께 갱신했다.
- 공개 route와 exact learning contract는 421개에서 423개, graph는 2,350 concepts·3,492 relations로 늘었고 owner·isolation·stage invariant는 0이다. 세 route는 topology `keep`, 각각 정확한 기초 6개+심화 4개와 article-only answer 위치를 가진다.
- Domain→intermediate→codomain 합성, secant→tangent 수렴, inner·outer rate 전달, contour→gradient→Jacobian shape를 도형·곡선·화살표·matrix map으로 표현하는 새 Viz 4개를 만들었다. 모든 장면형 Viz는 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 지원한다.
- 실제 public closure의 수식 8개를 전부 explicit operation annotation으로 이관했다. Difference quotient의 빼기·나눗셈, chain rule의 local rate 곱, directional derivative의 projection·coordinate contribution, Jacobian의 input→output linear map 의도를 KaTeX 식 안에 직접 표시했고 전역 formula backlog는 983개에서 976개로 줄었다.
- 390px·1440px 실제 브라우저 6회에서 document·Viz·KaTeX overflow와 KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. Function Viz의 `→` 이동과 `Space` 자동 재생도 실제 focus 상태에서 검증했다.

## 2026-08-15 · Optimization problem · geometry · convergence CRUD split

- 기존 `ai/math-optimization-convexity` 한 글에 섞여 있던 objective·constraint·minimizer, convexity·smoothness·curvature, gradient descent·step size·convergence·stopping을 세 독립 수업으로 나눴다. 기존 route는 함수 구조로 좁히고 `ai/math-optimization-objectives`, `ai/math-gradient-descent-convergence`를 새로 생성했다.
- CRUD 과정에서 `optimization-feasible-set`, `descent-lemma`, `optimization-stopping-signal` 세 canonical concept를 새로 만들고 9개 관계를 연결했다. Objective→feasible set→minimizer, smoothness→descent lemma→safe step·convergence, stationary point→operational stop의 소유권을 실제 설명 route와 일치시켰다.
- 공개 route와 exact learning contract는 423개에서 425개, graph는 2,353 concepts·3,501 relations로 늘었고 owner·isolation·stage invariant는 0이다. 세 route는 모두 topology `keep`이며 각각 정확한 기초 6개+심화 4개와 article-only answer 위치를 가진다.
- Objective curve와 feasible interval·두 minimizer, chord·tangent·curvature range, learning-rate별 iteration path와 stopping boundary를 곡선·점·범위·궤적으로 표현하는 새 animated Viz 3개를 만들었다. `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 실제 focus 상태에서 검증했다.
- 실제 public closure의 수식 9개를 모두 explicit operation annotation으로 작성했다. Argmin과 minimum의 선택·재평가, projection, chord gap, descent lemma의 linear prediction·quadratic allowance, condition number, update·contraction·gap bound·stopping signal의 연산 의도를 KaTeX 식 안에 직접 표시해 전역 formula backlog를 976개에서 971개로 줄였다.
- 390px·1440px 실제 브라우저 6회에서 document·Viz·formula·KaTeX overflow와 clipped descendant, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 전체 425개 learning·reading·graph 감사, route-resolution test, TypeScript와 production build도 통과했다.

## 2026-08-15 · Probability · expectation · sampling CRUD split

- 기존 `ai/math-probability-expectation-variance` 한 글에 섞여 있던 experiment·event·conditioning, random-variable mapping·expectation, variance·finite-sample estimator·mini-batch noise를 세 독립 수업으로 분리했다. 기존 route는 경우와 조건부확률로 좁히고 `ai/math-random-variables-expectation`, `ai/math-variance-sampling`을 새로 생성했다.
- CRUD 과정에서 `probability-independence`, `expectation-linearity`, `standard-deviation`, `sample-variance-estimator` 네 canonical concept를 추가하고 8개 관계를 연결했다. Random variable·expectation·variance·sample mean·LLN·stochastic-gradient owner를 실제 설명 route로 이동하고, 다른 글의 재사용 링크도 새 정본 경계에 맞춰 분리했다.
- 공개 route와 exact learning contract는 425개에서 427개, graph는 2,357 concepts·3,509 relations로 늘었고 owner·isolation·stage invariant는 0이다. 세 route는 모두 topology `keep`이며 각각 정확한 기초 6개+심화 4개와 article-only answer 위치를 가진다.
- Coin-outcome tree→event→conditioning→chain rule, outcome→numeric value→induced mass→expectation, center→squared deviation→sample mean→1/B noise→gradient estimator를 도형·선·분포·bar로 표현하는 새 animated Viz 3개를 만들었다. 모든 Viz에서 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 실제 focus 상태로 검증했다.
- 실제 public closure의 수식 14개를 모두 explicit operation annotation으로 작성했다. Intersection 선택·conditional renormalization·chain product, value-mass 합산·weighted center·linearity, squared deviation·n−1 correction·1/B·Chebyshev·mini-batch expectation의 각 연산 의도를 KaTeX 식 안에 직접 표시하고 모바일 다단식으로 정리해 전역 backlog를 971개에서 959개로 줄였다.
- 390px·1440px 실제 브라우저 6회에서 document·Viz·모든 main/operation KaTeX overflow와 clipped descendant, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 전체 427개 learning·reading·graph 감사, route-resolution test, TypeScript와 production build도 통과했다.

## 2026-08-15 · GAN distribution · dynamics · critic · evaluation CRUD split

- 기존 `ai/gan` 한 글에 섞여 있던 implicit generator와 discriminator signal, two-player training dynamics, Wasserstein critic constraint, conditional generation과 evaluation을 네 독립 수업으로 분리했다. 기존 route는 분포 게임의 출발점으로 좁히고 `ai/gan-training-dynamics`, `ai/gan-wasserstein-critics`, `ai/gan-conditional-evaluation`을 새로 생성했다.
- 기존 canonical concept 12개의 owner를 실제 설명 route로 이동했다. Graph를 route 목록의 사후 장부로 두지 않고 `implicit distribution → adversarial signal → alternating game → function constraint → conditional evaluation` 흐름을 다시 읽어, condition별 metric 관계와 optimizer convergence·critic smoothness의 경계를 설명하는 관계 3개를 추가했다.
- 공개 route와 exact learning contract는 427개에서 430개, graph relation은 3,509개에서 3,512개로 늘었고 2,357 concepts의 owner·isolation·stage invariant는 0이다. 네 route는 각각 exact 기초 6개+심화 4개와 article-only answer 위치를 가지며 topology에서 모두 `keep`이다. 전체 split-review는 78개에서 77개로 줄었다.
- Latent→generator→real/fake comparison, D/G alternating update와 mode coverage, point-mass→Lipschitz critic→GP/SN, condition→feature cloud→quality/coverage를 새 animated graphical Viz 4개로 만들었다. 모바일은 넓은 SVG를 축소하지 않고 같은 장면을 세로 도형 흐름으로 재배치했으며, 별도의 concept composition map도 route마다 연결했다.
- 실제 public closure의 수식 12개를 모두 explicit operation annotation으로 작성했다. Density-ratio의 분모, non-saturating negative log, VJP pullback, bilinear game update, Wasserstein supremum, GP square penalty, spectral rescale, conditional pairing, FID mean·covariance, generative precision·recall의 연산 의도를 KaTeX 식 안에 직접 표시해 전역 backlog를 959개에서 950개로 줄였다.
- 390px·1440px 실제 브라우저 8회에서 document·Viz·ExplainedFormula·모든 main/operation KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 네 animated Viz 모두 `ArrowRight` 장면 이동과 `Space` 자동 재생을 실제 focus 상태에서 검증했고, 전체 learning·reading·graph·article·Viz 감사와 TypeScript·production build를 통과했다.

## 2026-08-15 · Diffusion discrete · continuous · latent CRUD split

- 기존 `ai/diffusion-models` 한 글에 섞여 있던 Gaussian training pair·prediction target·score, reverse SDE·probability-flow ODE·flow matching·solver, latent bottleneck·CFG·release evaluation을 세 독립 수업으로 분리했다. 기존 route는 discrete diffusion 기초로 좁히고 `ai/diffusion-continuous-time`, `ai/latent-diffusion-guidance`를 새로 생성했다.
- CRUD 중 본문에는 있었지만 graph에 없던 `diffusion-training-sampling-contract`, `learned-field-solver-contract`, `latent-diffusion-component-contract`, `conditional-diffusion-release-gate` 네 canonical concept를 추가했다. 기존 owner 11개를 실제 설명 route와 section으로 이동하고 총 12개 관계를 더해, graph가 세 학습 arc의 경계를 다시 검증하도록 했다.
- 공개 route와 exact learning contract는 430개에서 432개, graph는 2,361 concepts·3,524 relations로 늘었고 owner·isolation·stage invariant는 0이다. 세 route는 모두 topology `keep`이며 전체 split-review는 77개에서 76개로 줄었다.
- Training pair와 iterative sampling, random reverse path와 deterministic flow path, pixel→latent→guided denoiser→decoder pipeline을 도형·cloud·연결선·receipt ledger로 표현하는 새 animated Viz 3개와 concept composition map 3개를 연결했다. 모든 장면형 Viz는 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 지원한다.
- 실제 public closure의 수식 12개를 모두 explicit operation annotation으로 작성했다. Signal/noise variance 합성, cumulative schedule, score correction, same-marginal ODE, flow velocity, solver error·NFE, latent compression·scale, CFG incremental direction, multi-axis release AND의 연산 의도를 KaTeX 식 안에 직접 표시해 전역 backlog를 950개에서 943개로 줄였다.
- 390px·1440px 실제 브라우저 6회에서 document·Viz·formula·모든 main/operation KaTeX overflow, uncontained descendant, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 세 animated Viz 모두 `ArrowRight` 장면 이동과 `Space` 자동 재생을 검증했고 전체 learning·reading·graph·article·Viz 감사와 route-resolution test·TypeScript를 통과했다.

## 2026-08-15 · Kimi K3 sequence · depth · width CRUD split

- 기존 `ai/kimi-k3-architecture` 한 글에 섞여 있던 KDA–MLA sequence memory, Attention Residuals depth routing, Stable LatentMoE width·activation·load를 네 독립 수업으로 분리했다. 기존 route는 전체 축 지도와 configuration·evidence 경계로 좁히고 `ai/kimi-k3-sequence-mixer`, `ai/kimi-k3-depth-routing`, `ai/kimi-k3-latent-moe`를 새로 생성했다. 사용되지 않는 legacy section 5개와 legacy Viz/data 10개는 삭제했다.
- CRUD 과정에서 세 축의 관계 자체가 독립 정본임을 확인해 `kimi-k3-axis-factorization` canonical concept를 추가하고 4개 관계를 연결했다. 기존 KDA 5개·AttnRes 2개·LatentMoE 3개 concept owner도 실제 설명 route로 이동했다. 공개 route와 exact contract는 432개에서 435개, graph는 2,362 concepts·3,528 relations로 늘었고 invariant·stage warning은 0이다.
- Token stream에 sequence→depth→width를 한 축씩 붙이는 전체 Viz, retain→delta correction→read→MLA를 보여 주는 state Viz, depth source와 pseudo-query 가중합 Viz, 7,168→3,584→expert→7,168 width Viz를 새 flat animated 도형으로 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 자동 재생을 지원하며 네 route topology는 모두 `keep`이다. 전체 split-review는 76개에서 75개로 줄었다.
- 실제 public closure의 수식 8개를 explicit operation annotation으로 다시 썼다. KDA의 `v−Sk`가 중복 누적 대신 예측 오차만 고치는 이유, decay의 clip→exp→product, depth softmax·weighted sum, ceiling과 source-state 차수, latent projection·SiTU soft cap·quantile bias의 연산 의도를 KaTeX 식 안 underbrace로 직접 표시해 전역 backlog를 943개에서 933개로 줄였다.
- 390px·1440px 실제 브라우저 8회에서 document·Viz·main/operation KaTeX overflow, uncontained descendant, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. Sequence Viz의 `기억 유지→오차 수정→현재 읽기` 화살표 이동과 자동 재생도 실제 focus 상태에서 검증했고, 전체 435개 learning·reading·graph·article·Viz·formula 감사와 route-resolution test·TypeScript를 통과했다.

## 2026-08-15 · Gradient Boosting family CRUD split

- 기존 `ai/gradient-boosting` 한 글에 섞여 있던 piecewise tree·functional gradient·shrinkage, XGBoost second-order objective·histogram, LightGBM GOSS·EFB·leaf-wise growth, CatBoost ordered learning·symmetric tree를 네 독립 수업으로 분리했다. 기존 route는 boosting 함수의 공통 기초와 공정 비교 경계로 좁히고 `ai/xgboost-tree-objective`, `ai/lightgbm-efficient-trees`, `ai/catboost-ordered-learning`을 새로 생성했다. 사용되지 않는 legacy section 6개와 legacy Viz 5개는 삭제했다.
- 기존 11개 canonical concept의 연결 component가 이미 네 학습 arc를 충분히 드러냈으므로 인위적인 node를 추가하지 않았다. 대신 route 내부에 빠져 있던 GOSS row 축→EFB column 축→leaf growth budget과 ordered gradient→symmetric function family 관계 3개를 보강해 graph가 progressive 본문 순서를 다시 검증하게 했다.
- 공개 route와 exact learning contract는 435개에서 438개, graph relation은 3,528개에서 3,531개로 늘었고 2,362 concepts의 owner·isolation·stage invariant는 0이다. 네 route는 모두 topology `keep`이며 전체 split-review는 75개에서 74개로 줄었다.
- Leaf region→negative gradient→additive ensemble, G·H row→histogram→split gain, row·column·leaf의 서로 다른 비용 축, permutation prefix→gradient→symmetric tree를 새 flat animated 도형 Viz 4개로 만들었다. 모바일에서는 연결 화살표를 세로 방향으로 전환하고 모든 Viz가 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 자동 재생을 지원한다.
- 실제 public closure의 수식 6개를 전부 explicit operation annotation으로 작성했다. Indicator activation, loss derivative 반전, shrinkage, leaf curvature normalization, child-parent split comparison, GOSS sampling 보정, prefix exclusion·prediction·loss slope의 각 의도를 KaTeX 식 안에 직접 표시해 전역 backlog를 933개에서 928개로 줄였다.
- 390px·1440px 실제 브라우저 8회에서 document·Viz·formula·main/operation KaTeX overflow, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. CatBoost 식은 prefix 생성→현재 row prediction→loss slope→부호 반전의 다단식으로 교정했고, 장면 0→1과 재생 false→true의 키보드 상태 전이도 검증했다.

## 2026-08-15 · Code Mode pattern · runtime contracts CRUD split

- 기존 `ai/agent-code-mode`의 10개 concept를 graph component와 failure owner로 다시 읽었다. Tool 왕복→program IR→선택 schema→local reduction→token cost→실행 방식 선택은 기존 route에 남기고, runtime control→capability→result disclosure→partial external effect는 새 `ai/code-mode-runtime-contracts`로 분리했다.
- 기존 concept 4개의 canonical owner를 새 route로 이동하고, graph에 없던 `deterministic runtime control → capability binding → result contract` 내부 관계 2개를 보강했다. 공개 route와 exact learning contract는 438개에서 439개, relation은 3,531개에서 3,533개가 됐으며 2,362 concepts의 owner·isolation·stage invariant는 0이다.
- 반복 model→tool→result 왕복과 sandbox program·local row reduction·bounded result, program control flow와 capability gate·result receipt·다섯 write의 partial outcome을 새 flat animated 도형 Viz 2개로 표현했다. Legacy section 5개와 data/Viz 4개를 actual closure에서 삭제했고 두 route 모두 topology `keep`이 되어 전체 split-review는 74개에서 73개로 줄었다.
- Cost formula는 round 한 번→round 합→program 고정비→bounded result→선택 순서로, result formula는 project→redact→row gate→byte gate→receipt 순서로, retry formula는 committed→unknown→blocked→retry 순서로 나눠 모든 연산 의도를 KaTeX 식 안에 직접 표시했다. 전역 formula backlog는 928개에서 927개로 줄었다.
- 390px·1440px 실제 브라우저 4회에서 document·Viz·main/operation KaTeX overflow, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. Runtime Viz의 장면 0→1과 Space 재생 false→true 전이도 실제 focus 상태에서 검증했다.

## 2026-08-15 · Container · runtime · GPU · deployment sandbox CRUD split

- 기존 `ai/agent-sandbox-security` 한 글에 섞여 있던 process·namespace·cgroup·attack path, seccomp·gVisor·Kata runtime, GPU device path, Kubernetes identity·egress·storage를 네 독립 수업으로 분리했다. 기존 route는 container 보안 기초로 좁히고 `ai/sandbox-runtime-isolation`, `ai/sandbox-gpu-isolation`, `ai/sandbox-deployment-controls`를 새로 생성했으며 legacy section 7개와 legacy Viz 2개를 actual closure에서 삭제했다.
- CRUD 과정에서 기존 graph가 한 node에 숨기던 namespace/cgroup, syscall/application kernel/guest kernel, ioctl proxy/VFIO, ServiceAccount token/RBAC을 각각 독립 canonical concept로 올렸다. 신규 concept 9개와 relation 11개를 추가하고 기존 10개 owner를 실제 설명 route로 이동해 공개 route·exact contract는 439→442개, graph는 2,362→2,371 concepts·3,533→3,544 relations가 되었으며 invariant·stage warning은 0이다.
- Host process 위 namespace view·cgroup meter·attack path, syscall 처리 위치가 seccomp→Sentry→guest kernel로 바뀌는 경로, nvproxy와 VFIO/IOMMU의 두 GPU path, Pod를 identity·egress·storage·release gate로 감싸는 구조를 새 flat animated 도형 Viz 4개로 표현했다. 모든 Viz에서 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 실제 focus 상태로 검증했다.
- Headroom·attack-path AND·runtime acceptance·GPU generation·RBAC authorization의 수식 5개를 모두 domain-specific `annotatedFormula`와 explicit operation으로 작성했다. 390px에서 긴 attack-path·RBAC 주석을 의미 단위 다단식으로 교정해 모든 main/operation KaTeX가 각각 316/316·290/290에 맞았다.
- 5단계 이상 `ConceptLadderViz`가 desktop grid row 끝에서 11px 넘치던 공통 문제를 단일 `grid-flow-col` composition으로 교정했다. 390px·1440px 실제 브라우저 8회에서 document·모든 Viz canvas·formula overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0이며 8 screenshots를 육안 검수했다. 전체 learning·reading·graph·article·Viz·formula 감사와 route test·TypeScript를 통과했다.

## 2026-08-15 · Development records · Changelog · ADR · Lessons CRUD split

- 기존 `ai/agent-devlog-patterns` 한 글에 섞여 있던 raw evidence·claim, Changelog, ADR, Lessons를 네 독립 학습 arc로 분리했다. 기존 route는 `Evidence → 질문별 정본 → 조건부 승격 → Agent review` 허브로 좁히고 `ai/agent-changelog-evidence`, `ai/architecture-decision-records`, `ai/engineering-lessons-ledger`를 새로 생성했다. 사용되지 않는 legacy section 5개와 텍스트 카드형 Viz 6개는 삭제했다.
- CRUD 과정에서 graph를 사후 목록이 아니라 경계 설계 도구로 사용했다. 기존 Changelog·ADR·Lesson owner를 실제 설명 route로 이동하고 `notability·audience`, `verification·publication`, `stable evidence link`, `decision-driver comparability`, `accepted·implemented separation`, `supersession history`, `scope·exception·test`, `provisional lesson threshold` 여덟 canonical concept와 12개 관계를 추가했다.
- 공개 route·exact learning contract는 442→445개, graph는 2,371→2,379 concepts·3,544→3,556 relations로 늘었고 owner·canonical path·isolation·stage invariant는 0이다. 네 route는 각각 기초 6개+심화 4개와 article-only answer 위치를 가지며 topology `keep`이고 전체 split-review는 72→71개로 줄었다.
- Evidence→Change→Decision→Rule, Audience→Verify→Publish→Trace, Context→Options→Decision→History, Observe→Narrow→Test→Maintain을 flat 도형 pipeline으로 보여 주는 새 animated Viz 4개를 만들었다. 모바일은 세로 흐름, desktop은 가로 흐름으로 재배치하며 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 실제 focus 상태에서 검증했다.
- 이 배치에는 계산 수식이 없어 설명과 무관한 식을 인위적으로 추가하지 않았다. 전역 formula 감사는 1,082개 중 explicit operation annotation 156개, 대기 926개·636 files 상태로 그대로 통과했다.
- 390px·1440px 실제 브라우저 8회에서 document·모든 Viz·descendant overflow, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인하고 8 screenshots를 육안 검수했다. 전체 445개 learning·reading·graph·article·Viz·formula·term·topology 감사, route-resolution test, TypeScript와 production build를 통과했다.

## 2026-08-15 · RNN · language-model graph-guided CRUD correction

- `ai/rnn-language-model`의 기존 topology `merge-review`를 보고 처음에는 `ai/rnn`으로 병합했지만, 합친 결과가 7 concept·7 stage의 `split-review`가 되는 것을 즉시 확인했다. 병합을 유지하지 않고 두 route를 각각 완결된 4-stage 수업으로 되돌렸다. CRUD 결정을 고정 route 수나 첫 heuristic에 맞추지 않고 graph→route→graph로 재검증한 사례다.
- LM 본문에는 이미 hidden state에서 vocabulary score를 만드는 계산이 있었지만 graph에는 독립 이름이 없었다. 이를 `vocabulary-logit-head` canonical concept로 승격하고 lossy state·shifted target·softmax·RNN-LM에 4개 관계로 연결했다. Graph는 2,380 concepts·3,560 relations가 되었고 445 public routes·exact contracts의 owner·isolation·stage invariant는 0이다.
- 두 route는 topology `keep`이 되었고 전역 summary는 keep 372·rename-or-split-review 2·split-review 71이다. RNN은 state transition→lossy state→unroll→direction, RNN-LM은 shifted pair→vocabulary logit head→probability→NLL/PPL을 각각 소유한다.
- 기존 텍스트 카드 중심 Viz를 현재 input·이전 state 원, 공유 transition 마름모, time rail, causal/bidirectional arrow, shifted token rail, state 육각형, vocabulary probability bar, loss 원형 pipeline으로 다시 그렸다. Active 장면에는 pulse animation을 넣고 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 실제 focus 상태에서 검증했다.
- 두 route의 기존 수식 5개는 모두 operation별 `annotatedFormula`·`operations` 계약을 유지한다. 390px·1440px 실제 브라우저 4회에서 document·Viz·모든 descendant·formula overflow, console warning/error, gradient·shadow·굵은 선이 모두 0이며 두 route의 정적 learning·graph·article·Viz·term·route·TypeScript 검사를 통과했다.

## 2026-08-15 · KV fundamentals · hybrid allocation · serving capacity CRUD split

- 기존 `ai/hybrid-attention-serving` 한 글의 graph를 다시 읽어 `Q·K·V와 MHA/GQA/MQA의 token byte`, `local/global retention과 physical block allocation`, `weight·KV pool·runtime log와 admission`의 세 독립 질문을 확인했다. 기존 공개 route를 삭제하고 `ai/kv-cache-fundamentals`, `ai/hybrid-kv-cache-allocation`, `ai/llm-serving-capacity` 세 route로 생성·분리했다.
- 이 배치에서는 graph에 이미 존재하던 여덟 canonical concept가 세 connected learning arc를 정확히 드러냈으므로 인위적인 node를 추가하지 않았다. 대신 각 owner href·stage·evidence를 실제 설명 route로 이동했다. 공개 route·exact contract는 445→447개가 되었고 graph는 2,380 concepts·3,560 relations, owner·isolation·stage invariant 0을 유지한다.
- Fundamentals에는 현재 Q/K/V 원, 과거 K/V cell, lookup·append arrow를 갖는 전용 animated Viz를 새로 만들었다. `ArrowLeft`·`ArrowRight`로 `현재 token→과거 cache→조회→append`를 이동하고 `Space`로 자동 재생한다. Hybrid allocation과 capacity 글은 layer pattern·retention curve·runtime log 비교를 별도 도형 Viz로 연결한다.
- 세 public closure의 수식 5개를 모두 explicit operation annotation으로 이관했다. Q와 K/V의 서로 다른 head 축, K/V tensor 수와 dtype byte의 곱, layer별 visibility와 저장 byte의 합, KV pool/token byte·request length의 연속 나눗셈 의도를 KaTeX 식 안의 underbrace와 의미 단위 다단식으로 직접 표시했다. 전역 formula backlog는 926→921개로 줄었다.
- 390px·1440px 실제 브라우저 6회에서 document·custom Viz·모든 visible KaTeX overflow, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 키보드 선택은 `현재 token→과거 cache`, Space는 `흐름 재생→일시정지`로 실제 상태 전이가 일어났고 focused Viz·formula 및 full-page screenshots를 육안 검수했다.

## 2026-08-15 · Agent loop · plan · delegation · extension CRUD split

- 기존 `ai/agentic-patterns` 한 글의 9개 concept를 graph 연결 arc로 다시 읽어 `state·action·observation·exit`, `plan·replanning·reflection`, `delegation·manager/handoff`, `hook·skill·guardrail·verifier`의 네 독립 수업으로 분리했다. 기존 공개 route와 legacy section 5개·텍스트 카드형 Viz 10개를 삭제하고 `ai/agent-loop-foundations`, `ai/agent-plan-replanning`, `ai/agent-delegation-contracts`, `ai/agent-extension-boundaries`를 생성했다.
- 기존 canonical concept가 이미 네 arc를 정확히 표현하므로 새 node를 인위적으로 추가하지 않았다. 아홉 owner href·stage·evidence와 모든 backlink를 실제 설명 route로 이동했다. 공개 route·exact contract는 447→450개, graph는 2,380 concepts·3,560 relations·invariant 0을 유지하며 네 route 모두 topology `keep`, 전체 split-review는 70→69개다.
- Observable state→proposal→runtime gate→typed observation, Task→artifact→downstream→replan, pinned input→delegate→receipt→state owner, Hook→Skill→Guardrail→Verifier를 서로 다른 도형·arrow·receipt 구조의 새 responsive Viz로 만들었다. 네 Viz 모두 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 자동 재생을 실제 focus 상태에서 검증했다.
- Agent loop 수식은 proposal sampling→authorization→execution→state commit의 네 연산 의도를 KaTeX 식 안의 다단 underbrace로 직접 표시했다. 기존 raw 설명식을 explicit operation annotation으로 이관해 전역 대기 수식은 921→920개, source files는 633→632개가 됐다.
- 390px·1440px 실제 브라우저 8회에서 document·custom Viz·descendant·visible KaTeX overflow, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. Desktop에서 회전 diamond와 마지막 document의 외접 폭이 6~20px 넘던 문제를 발견해 도형 크기·grid 배치를 교정하고 8 screenshots를 재촬영·육안 검수했다.

## 2026-08-15 · Autoencoder objective · theorem · corruption · anomaly CRUD split

- 기존 `ai/autoencoder`의 graph를 복원 계약, linear AE–PCA 정리, denoising·masking, anomaly calibration의 네 학습 arc로 다시 읽었다. 기존 route는 input·latent·reconstruction·identity failure 기초로 좁히고 `ai/linear-autoencoder-pca`, `ai/denoising-masked-autoencoders`, `ai/reconstruction-anomaly-detection` 세 route를 생성했다. Legacy section 7개와 legacy Viz 7개는 삭제했다.
- 기존 canonical concept 9개가 이미 네 arc와 별도 SAE 경계를 드러냈으므로 인위적인 node는 추가하지 않았다. 대신 8개 owner href를 실제 route로 이동하고, `sparse-autoencoder-penalty` owner는 이미 dictionary frontier·L1/Top-K·collapse를 깊게 설명하는 `ai/sparse-autoencoder`로 옮겼다. 공개 route·exact contract는 450→453개, graph는 2,380 concepts·3,560 relations·invariant 0을 유지한다.
- Input grid→latent bottleneck→reconstruction→validation, centered cloud→rank-k path→principal plane, clean grid→corruption mask→visible evidence→missing content, reconstruction→score gauge→threshold→drift를 도형·화살표·pulse로 보여 주는 새 animated Viz 4개를 만들었다. 네 Viz 모두 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 실제 focus 상태에서 검증했다.
- 실제 public closure의 수식 7개를 모두 explicit operation annotation으로 작성했다. 함수 합성·dimension 제한, residual→square→feature/batch 평균, rank-k 합성·argmin·SVD subspace, corruption sampling·clean target, visible set·masked loss, score→threshold→indicator의 연산 의도를 KaTeX 식 안에 직접 표시해 전역 backlog는 920→913개로 줄었다.
- 390px·1440px 실제 브라우저 8회에서 document·custom Viz·canvas·모든 main/operation KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 최초 검수에서 Framer Motion circle radius 오류, desktop grid 23px overflow, 모바일 수식 5개 overflow와 anomaly KaTeX brace error를 발견해 의미 단위 다단식·고정 radius·명시 grid로 교정하고 screenshots를 재촬영·육안 검수했다. Topology는 `keep` 383·split-review 68로 개선됐다.

## 2026-08-15 · Regularization diagnosis · dropout · decay · stopping · smoothing CRUD split

- 기존 `ai/regularization-practice` 한 글에 섞여 있던 observed gap 진단, dropout activation noise, L2·AdamW parameter update, early-stopping trajectory selection, label-smoothing target distribution을 다섯 독립 학습 arc로 분리했다. 기존 route는 gap 원인 감사와 one-axis ablation 정본으로 좁히고 `ai/dropout-regularization`, `ai/weight-decay`, `ai/early-stopping`, `ai/label-smoothing` 네 route를 생성했으며 legacy section·표형 Viz 10개를 삭제했다.
- CRUD 과정에서 graph component가 이미 다섯 경계를 정확히 표현하고 있음을 확인해 인위적인 concept는 추가하지 않았다. 기존 canonical concept 11개의 owner·canonical href·stage·evidence를 실제 설명 route로 이동했다. 공개 route·exact learning contract는 453→457개, graph는 2,380 concepts·3,560 relations·invariant 0을 유지하고 topology는 `keep` 388·split-review 67이 됐다.
- Train/validation risk→gap→원인 감사→one-axis 비교, activation→Bernoulli mask→inverted scale→eval, penalty→SGD shrink→AdamW→parameter groups, validation event→best→counter→restore, one-hot→uniform→mixture→soft-target composition을 도형·bar·arrow·timeline으로 표현하는 새 animated Viz 5개를 만들었다. 760-unit desktop 좌표계를 모바일에서 축소하던 1차 구현은 육안검수에서 label이 작다고 판단해 360-unit responsive 좌표계와 max-width layout으로 다시 조정했다.
- 실제 public closure의 수식 11개를 모두 explicit operation annotation으로 작성했다. Gap subtraction, paired seed difference, mask multiplication과 1/q 평균 보정, L2 derivative·multiplicative shrink, adaptive task direction과 direct decay 분리, set union/intersection coverage, best/counter transition, stop index·argmin restore, uniform mass distribution, soft-target cross-entropy와 Mixup composition의 각 연산 의도를 KaTeX 식 안에 직접 표시했다. 모바일에서 넘친 6개 식은 의미 단위 다단식으로 교정해 전역 explicit annotation은 169→180개, backlog는 913→907개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 중복 SVG node key와 학습문항 checklist의 반복 값 key도 고유 index를 포함하도록 교정했다. 다섯 Viz의 `ArrowRight` 장면 이동과 `Space` 재생 전이를 실제 focus 상태에서 검증하고 full-page·focused screenshots를 육안 검수했다. 전체 learning·graph·reading·article·Viz·term·formula 감사, route-resolution test, TypeScript와 production build를 통과했다.

## 2026-08-15 · BERT visibility · input · MLM · objective · task-head CRUD split

- 기존 `ai/bert` 한 글에 섞여 있던 양방향 encoder visibility, input packing, MLM corruption, NSP·SOP·RTD 비교, downstream task head를 다섯 독립 학습 arc로 분리했다. 기존 route는 query가 양쪽 실제 key를 읽어 contextual state를 만드는 기초로 좁히고 `ai/bert-input-packing`, `ai/bert-mlm-corruption`, `ai/bert-pretraining-objectives`, `ai/bert-task-heads` 네 route를 생성했다. 사용되지 않는 legacy section 4개와 텍스트·표 중심 Viz 5개는 삭제했다.
- CRUD 과정에서 graph를 먼저 connected component로 읽었다. 기존 9개 canonical concept가 다섯 경계를 이미 정확히 표현했기 때문에 node 수를 늘리지는 않고 owner·canonical href·stage·evidence를 실제 설명 route로 이동했다. 공개 route·exact learning contract는 457→461개, graph는 2,380 concepts·3,560 relations·invariant 0을 유지하며 topology는 `keep` 393·split-review 66으로 개선됐다.
- Token→visibility gate→contextual state, special token→position→segment→padding, target selection→80·10·10 corruption→encode→restore, NSP→SOP→RTD→controlled comparison, sequence→token→span→retrieval을 박스·원·마름모·저장소·화살표로 표현하는 새 responsive animated Viz 5개를 만들었다. 모든 Viz에서 `ArrowLeft`·`ArrowRight` 장면 왕복과 `Space` 자동 재생을 실제 focus 상태로 확인했다.
- 실제 public closure의 수식 8개를 explicit operation annotation으로 작성했다. Visible-key 선택, query-key score, 허용 key softmax, contextual value 결합, embedding row 합성, target selection과 branch probability, selected-position NLL, pair BCE, RTD label·loss, sequence/token/span projection의 연산 의도를 KaTeX 식 안 underbrace로 직접 표시해 전역 explicit annotation은 180→188개, backlog는 907→903개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·HTML box·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. Full-page·focused Viz·formula screenshots를 육안 검수했고 다섯 글의 정확한 기초 6+심화 4, 전역 learning·graph·article·Viz·term·formula·route test, TypeScript와 production build를 통과했다.

## 2026-08-15 · CNN operator · equivariance · receptive field · depthwise · spatial-task CRUD split

- 기존 `ai/cnn` 한 글에 섞여 있던 image tensor·local operator·shared geometry, translation equivariance, theoretical/effective receptive field·dilation, depthwise·pointwise factorization, task spatial output을 다섯 독립 학습 arc로 분리했다. 기존 route는 image grid에서 output cell을 만드는 기초로 좁히고 `ai/cnn-translation-equivariance`, `ai/cnn-receptive-fields`, `ai/depthwise-separable-convolution`, `ai/vision-task-spatial-contracts` 네 route를 생성했다. Legacy section 6개와 카드·표 중심 Viz 7개는 삭제했다.
- CRUD 전에 graph의 실제 edge를 읽어 `image→cross-correlation→sharing/geometry`, `sharing+geometry→equivariance`, `geometry→RF→effective/dilation`, `cross-correlation→depthwise`, `RF+geometry→task contract`의 다섯 component를 확인했다. 기존 canonical concept 10개가 이를 충분히 표현하므로 인위적 node는 추가하지 않고 owner·href·stage·evidence만 이동했다. 공개 route·exact contract는 461→465개, graph는 2,380 concepts·3,560 relations·invariant 0을 유지하며 topology는 `keep` 398·split-review 65가 됐다.
- Pixel grid·kernel window·feature map, input shift·shared detector·response peak, nested theoretical span·effective target·dilated gaps, dense→depthwise→pointwise→runtime, feature→class·box·mask·release를 grid·window·map·gate·target과 화살표로 표현하는 새 responsive animated Viz 5개를 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight` 장면 왕복과 `Space` 자동 재생을 지원한다.
- 실제 public closure의 수식 6개를 explicit operation annotation으로 작성했다. Patch 선택→offset 곱→local 합, dilation span→padding room→stride count, translation→shared sum→index 치환, jump·RF 누적, dense→depthwise+pointwise→기준량당 비율, task별 spatial output axis의 연산 의도를 KaTeX 식 안 underbrace로 직접 표시해 explicit annotation은 188→194개, backlog는 903→897개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·HTML box·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 처음 넘친 local-operator 47px와 depthwise 6px 수식은 의미 단위 주석으로 줄여 316/316에 맞추고 full-page·focused screenshots를 육안 검수했다. 다섯 글 exact 6+4, 전역 learning·graph·article·Viz·term·formula·route test, TypeScript와 production build를 통과했다.

## 2026-08-15 · Validation question · fold state · OOF · group · time · feedback CRUD split

- 기존 `ai/cross-validation` 한 글에 섞여 있던 deployment estimand, fold-local fitted state, pooled OOF risk와 procedure estimand, group disjointness, label availability·gap·purge, CV–leaderboard adaptation을 여섯 독립 학습 arc로 분리했다. 기존 route는 배포 질문과 validation risk 기초로 좁히고 `ai/fold-local-validation`, `ai/oof-risk-estimation`, `ai/grouped-validation`, `ai/walk-forward-validation`, `ai/validation-feedback-audit` 다섯 route를 생성했으며 legacy section 5개와 텍스트·표 중심 Viz 5개를 삭제했다.
- CRUD 과정에서 `fold-local-transform-boundary`가 이미 `feature-engineering`이 소유하던 `fold-local-statistic`과 같은 fitted-state 경계를 중복 정의한다는 점을 확인했다. 중복 node를 삭제하고 정본 owner를 새 fold-local 글로 이동했다. 대신 실제 학습 순서에서 빠졌던 `label availability → temporal gap·purge`, `adaptive feedback budget → protocol adaptation audit` 관계 2개를 추가했다. 공개 route·exact contract는 465→470개, graph는 2,380→2,379 concepts·3,560→3,562 relations가 되었고 owner·isolation·stage invariant는 0이다.
- 배포 target→unit→risk→split, row manifest→fitted state→validation transform→refit, held fold→unseen prediction→pooled risk→procedure, rows→shared cause→disjoint groups→evidence count, origin→available time→purge→advance, score parity→rank direction→adaptation→frozen holdout을 도형·arrow·timeline으로 표현하는 새 responsive animated Viz 6개를 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 자동 재생을 실제 focus 상태에서 지원한다.
- 실제 public closure의 수식 7개를 모두 explicit operation annotation으로 작성했다. Learning procedure→new-unit loss→expectation, train-only center/scale→validation transform, held-fold exclusion→row loss→weighted pooling, group set→intersection, unique group count, event→horizon→reporting delay→origin admission, candidate subtraction→tolerant sign→pair indicator→agreement의 연산 의도를 KaTeX 식 안에 직접 표시했다. 전역 explicit annotation은 194→201개, 대기 수식은 897→892개가 됐다.
- 390px·1440px 실제 브라우저 12회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 최초 모바일 검수에서 risk 식 29px와 label-availability 식 14px 내부 overflow를 발견해 underbrace 문구를 의미 단위로 줄여 316/316에 맞췄다. Focused Viz·formula와 full-page screenshots를 육안 검수했으며 topology는 `keep` 405·split-review 63으로 개선됐다.

## 2026-08-15 · Evaluation contract · selection bias · availability · experiment · submission CRUD split

- 기존 `ai/competition-workflow` 한 글에 섞여 있던 평가 계약, 반복 후보 선택 편향, prediction-time feature availability, 첫 complete baseline artifact, paired experiment, external submission feedback를 여섯 독립 학습 arc로 분리했다. 기존 route는 prediction 한 행·target·metric 역할을 고정하는 기초로 좁히고 `ai/model-selection-bias`, `ai/prediction-time-feature-availability`, `ai/competition-baseline`, `ai/paired-experiment-design`, `ai/competition-submission-control` 다섯 route를 생성했다. Legacy section 5개와 텍스트·표 중심 Viz 5개는 삭제했다.
- Graph CRUD는 article CRUD와 함께 수행했다. 기존 9개 canonical concept가 여섯 arc를 충분히 표현하므로 가짜 node는 추가하지 않고 owner·href·stage를 실제 설명 route로 이동했다. `validation-protocol-adaptation-audit`와 submission control 사이에서 드러난 prerequisite cycle은 submission의 실제 선행 개념인 `model-selection-maximum-optimism`으로 교정했다. 공개 route·exact contract는 470→475개이며 graph는 2,379 concepts·3,562 relations, owner·isolation·stage invariant 0을 유지한다.
- Prediction row→cutoff→target→roles, latent true score→finite observation→maximum selection→independent verification, event time→availability time→admission comparison→trace, data snapshot→split manifest→OOF→submission artifact, failure slice→one hypothesis→paired delta→gate, submission→feedback count→freeze→manifest를 도형·arrow·receipt로 표현하는 새 responsive animated Viz 6개를 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight`와 `Space` 자동 재생을 실제 focus 상태에서 지원한다.
- 실제 public closure의 수식 6개를 explicit operation annotation으로 작성했다. Metric denominator, maximum optimism, event-time·availability-time admission, OOF coverage, paired difference와 external feedback budget의 연산 의도를 KaTeX 식 안 underbrace와 다단식으로 직접 표시해 전역 explicit annotation은 201→207개, 대기 수식은 892→887개가 됐다.
- 390px·1440px 실제 브라우저 12회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 여섯 Viz의 ArrowRight 상태 전이와 Space 재생 전이, full-page·focused screenshots를 육안 검수했다. Topology는 `keep` 411·split-review 62로 개선됐다.

## 2026-08-15 · Context state · instruction · provenance · memory · window CRUD split

- 기존 `ai/context-engineering` 한 글의 graph를 `이번 generation의 context state`, `instruction·untrusted data·runtime enforcement`, `retrieval provenance·freshness`, `working state·memory·artifact·compaction`, `token budget·position utilization·prefix cache`의 다섯 독립 학습 arc로 다시 읽었다. 기존 route는 저장소→선택→직렬화→model read 기초로 좁히고 `ai/context-instruction-boundaries`, `ai/context-provenance-freshness`, `ai/agent-memory-lifecycle`, `ai/context-window-optimization` 네 route를 생성했다. 사용되지 않는 legacy section 5개와 legacy Viz/data 22개는 삭제했다.
- Article CRUD와 graph CRUD를 같은 변경으로 수행했다. 기존 canonical concept 9개의 owner·href·stage·backlink를 실제 설명 route로 이동하고, 선택된 context가 출처·freshness 검사를 받아야 한다는 `context-curation-lifecycle → context-source-provenance-freshness` relation을 추가했다. 개념을 늘리기 위한 가짜 node는 만들지 않았다. 공개 route·exact contract는 475→479개, graph는 2,379 concepts·3,563 relations이며 owner·isolation·stage invariant는 0이다.
- 외부 저장소→selector→ordered token→generation, instruction/data/runtime/effect receipt, fragment receipt→canonical version, working state→memory/artifact→resume, token ledger→position curve→prefix reuse를 서로 다른 도형 Viz로 만들었다. 다섯 Viz는 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 재생·일시정지를 지원한다. 넓은 desktop canvas를 단순 축소하지 않고 모바일 장면별 camera와 별도 lane·token ledger 도형을 사용해 현재 용어가 읽히도록 했다.
- 실제 public closure의 수식 5개를 모두 explicit operation annotation으로 작성했다. 후보 선택→직렬화, instruction/data/runtime gate, source·revision·freshness 판정, compaction 필수 key 복원율, control/evidence/output reserve/headroom의 각 연산 의도를 KaTeX 식 안의 underbrace와 의미 단위 다단식으로 직접 표시했다. 전역 explicit annotation은 207→212개, 대기 수식은 887→886개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 모바일 camera에서 다음 장면의 텍스트가 잘려 보이던 문제와 context/window 수식 overflow를 교정하고 full-page·focused screenshots를 재촬영·육안 검수했다. 다섯 Viz의 ArrowRight 상태 전이와 Space `자동 재생→일시정지→자동 재생` 전이를 실제 focus 상태에서 확인했으며 topology는 `keep` 416·`rename-or-split-review` 2·`split-review` 61로 개선됐다.

## 2026-08-15 · Contrastive pair · SimCLR · triplet · supervised · evaluation CRUD split

- 기존 `ai/contrastive-learning`의 11개 canonical concept을 graph edge로 다시 읽어 `pair 의미·projection handoff`, `두 view·NT-Xent·temperature`, `unit geometry·triplet margin·versioned mining`, `label multi-positive`, `false-negative audit·downstream paired evaluation`의 다섯 독립 학습 arc를 확인했다. 기존 route는 pair contract 기초로 좁히고 `ai/simclr-infonce`, `ai/triplet-metric-learning`, `ai/supervised-contrastive-learning`, `ai/contrastive-evaluation` 네 route를 생성했다. Legacy section 5개와 텍스트 중심 Viz 5개는 삭제했다.
- Graph CRUD는 node 수를 늘리지 않고 기존 11개 owner·canonical href·stage를 실제 설명 route로 이동하는 방식으로 수행했다. Pair→NT-Xent·triplet·multi-positive, triplet→miner→pair audit→downstream loop의 기존 meaningful edge가 다섯 route의 선수 순서를 이미 충분히 표현했으므로 가짜 relation도 추가하지 않았다. 공개 route·exact contract는 479→483개, graph는 2,379 concepts·3,563 relations·owner/isolation/stage invariant 0을 유지한다.
- Pair relation→encoder→projection, augmentation views→2B 후보→positive probability, unit circle→triplet→margin→miner receipt, label batch→P(i)→positive 평균→empty guard, candidate→audit→paired test→revision을 각각 새 responsive animated Viz로 만들었다. 단순 desktop 축소에서 mobile label이 7~9px로 작아지는 문제를 육안으로 발견해 responsive SVG font와 비활성 흐름 대비를 별도로 보강했다.
- 실제 public closure의 수식 6개를 모두 explicit operation annotation으로 작성했다. Encoder·projection·normalization·dot product, temperature scaling·self 제외 후보 합·positive normalization·negative log, cosine–distance 전개, positive/negative 거리 차감·margin 추가·hinge 절단, positive set·candidate 합·positive 합산·개수 평균, false-negative 비율·paired subtraction·seed 평균의 연산 의도를 식 안에 직접 표시했다. 전역 explicit annotation은 212→218개, 대기 수식은 886→879개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·모든 KaTeX overflow와 KaTeX error·console warning/error·gradient·shadow·굵은 선이 0임을 확인했다. 최초 검수에서 triplet 대표식 96px, SupCon 대표식 22px overflow를 발견해 의미 단위 다단식으로 교정했다. 다섯 Viz의 ArrowRight 전환과 Space `자동 재생→일시정지`를 실제 focus 상태에서 확인하고 full-page·focused Viz·formula screenshots를 육안 검수했으며 topology는 `keep` 421·`rename-or-split-review` 2·`split-review` 60으로 개선됐다.

## 2026-08-15 · Augmentation meaning · image · mixing · tabular · evaluation CRUD split

- 기존 `ai/data-augmentation` 한 글에 섞여 있던 label-preserving transformation·target map·augmented risk, image coordinate·photometric·normalization, Mixup·CutMix·Mosaic, tabular synthesis, clean·robust·TTA release를 다섯 독립 학습 arc로 분리했다. 기존 route는 허용 변화 기초로 좁히고 `ai/image-augmentation-transforms`, `ai/mixup-cutmix`, `ai/tabular-data-synthesis`, `ai/augmentation-evaluation` 네 route를 생성했으며 legacy section 6개와 legacy Viz 5개를 삭제했다.
- Article CRUD 중 graph에서 실제 설명이 빠져 있던 transformed visibility, photometric contract, Mosaic annotation composition, tabular constraint ledger·split locality·utility/privacy, policy artifact·TTA inverse map·release gate 아홉 canonical concept와 relation 14개를 추가했다. 기존 9개 owner·href도 새 정본으로 이동해 공개 route·exact contract는 483→487개, graph는 2,388 concepts·3,577 relations·invariant 0이 되었다.
- Deployment→transform→target→risk, image coordinate→clip→color→normalization, source→Mixup/CutMix/Mosaic→target, schema→constraint→train-only→privacy, policy→clean/robust→inverse map→release를 각각 도형·mask·canvas·gate·arrow로 표현한 새 responsive animated Viz 5개를 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 재생·일시정지를 지원한다.
- 실제 public closure의 수식 7개를 explicit operation annotation으로 작성했다. Transform/sample expectation, affine corner→bbox→clip→visible ratio, channel center→scale, Mixup source 몫→input/target 합, CutMix mask→pixel count→area target, split-local interpolation→constraint admission, TTA view→inverse coordinate→평균의 각 연산 의도를 식 안에 직접 표시했다. Legacy 미주석 식 5개를 제거해 전역 explicit annotation은 218→225개, 대기 수식은 879→874개로 줄었다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·모든 KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 최초 모바일 검수에서 대표식 네 개가 17–74px 넘친 문제와 Unicode lambda KaTeX warning을 의미 단위 다단식과 표준 기호로 교정했다. Focused Viz·formula와 full-page screenshots를 육안 검수했고 topology는 `keep` 426·`rename-or-split-review` 2·`split-review` 59로 개선됐다.

## 2026-08-15 · Domain decision · continued pretraining · task update · data governance CRUD split

- 기존 `ai/domain-finetuning` 한 글의 graph를 `gap→intervention`, `corpus→checkpoint`, `demonstration→update scope→behavior gate`, `shared cause→rights→claim`의 네 학습 arc로 다시 읽었다. 기존 route는 RAG·weight adaptation의 선택 기초로 좁히고 `ai/continued-pretraining`, `ai/domain-task-finetuning`, `ai/domain-data-governance` 세 route를 생성했으며 legacy section 4개와 표 형태 Viz 4개를 파일까지 삭제했다.
- Article CRUD와 graph CRUD를 같은 작업에서 반복했다. 기존 9개 owner·canonical href를 실제 설명 route로 이동하고, 본문을 분리하자 드러난 retrieval–weight 저장 경계, corpus preparation manifest, update-scope receipt, behavior release gate, deployment-claim boundary 다섯 canonical concept와 12개 관계를 추가했다. 공개 route·exact contract는 487→490개, graph는 2,393 concepts·3,589 relations이며 owner·isolation·stage invariant는 0이다.
- 실패 sample→gap→후보→release, domain/general corpus→mixture→checkpoint→frontier, demonstration→loss mask→full/LoRA/head→behavior gate, entity group→split→rights lineage→coverage를 표가 아닌 도형·arrow·mask·timeline으로 표현한 새 responsive animated Viz 4개를 만들었다. 네 Viz의 `ArrowRight` 장면 전이를 실제 focus 상태에서 검증했고 `Space` 자동 재생 UI도 공통 scene contract로 제공한다.
- 실제 public closure의 수식 8개를 모두 explicit operation annotation으로 작성했다. Constraint filtering→argmax, corpus expectation→λ contribution→합, surprisal→token 평균→exponentiation, gain·forgetting subtraction→AND gate, response mask→NLL→평균, non-compensating behavior gate, group intersection→time cutoff, slice set→독립 group count→coverage의 각 연산 의도를 KaTeX 식 안에 직접 표시했다. Legacy 미주석 식 7개를 제거해 전역 explicit annotation은 225→233개, 대기 수식은 874→867개로 줄었다.
- 390px·1440px 실제 브라우저 8회에서 document·custom Viz·canvas·ExplainedFormula·모든 main/operation KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 모바일 검수에서 corpus-mixture 주석 식이 7px 넘친 문제를 의미 단위의 짧은 주석으로 교정해 316/316에 맞췄다. Full-page·focused Viz·formula screenshots를 육안 검수했으며 topology는 `keep` 430·`rename-or-split-review` 2·`split-review` 58로 개선됐다.

## 2026-08-15 · Sentence vector · bi-encoder · serving · evaluation CRUD split

- 기존 `ai/sentence-embeddings` 한 글에 섞여 있던 token→sentence vector, bi-encoder retrieval, input→index serving artifact, multi-positive evaluation을 네 독립 학습 arc로 분리했다. 기존 route는 pooling과 relation 기초로 좁히고 `ai/bi-encoder-retrieval`, `ai/embedding-serving-contract`, `ai/embedding-evaluation` 세 route를 생성했으며 legacy section 4개와 표·카드 중심 Viz 4개를 삭제했다.
- Article CRUD와 graph CRUD를 같은 작업에서 반복했다. 기존 canonical concept 9개의 owner·href를 실제 설명 route로 이동하고, 분리 과정에서 빠져 있던 `sentence-embedding-artifact`, similarity의 사실성 경계, retrieve–rerank composition, compatible index-generation receipt, multi-positive label snapshot 다섯 concept과 meaningful relation 13개를 추가했다. 공개 route·exact contract는 490→493개, graph는 2,398 concepts·3,602 relations이며 owner·isolation·stage invariant는 0이다.
- Token states→mask→pooling→relation, cross pair→offline document vectors→ANN candidates→rerank, role serialization→tokenizer→embedding batch→index generation, relevant set→coverage→ranking→quality/cost release를 도형·화살표·vector point·rank bar로 표현한 새 responsive animated Viz 4개를 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 지원하며 실제 focus 상태에서 다음 장면 전환을 확인했다.
- 실제 public closure의 수식 8개를 모두 explicit operation annotation으로 작성했다. Mask 곱→valid 합→평균→unit normalization, cosine 분모 제거, cross/offline/online 비용 분리, candidate-set subset 상한, content token 차감→retention, vector scalar 수→byte→index overhead, Recall·gain·discount·NDCG, slice gate→Pareto dominance의 연산 의도를 식 안 underbrace로 직접 표시했다. Legacy 미주석 식을 제거해 전역 explicit annotation은 233→241개, 대기 수식은 867→860개로 줄었다.
- 390px·1440px 실제 브라우저 8회에서 document·custom Viz·canvas·모든 main/operation KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 모바일 검수에서 다섯 대표식이 1–253px 넘친 문제를 짧은 의미 행으로 재작성해 모두 316/316에 맞추고 full-page·focused Viz·formula screenshots를 육안 검수했다. Topology는 `keep` 434·`rename-or-split-review` 2·`split-review` 57로 개선됐다.

## 2026-08-15 · Word2Vec pair · objectives · sampling · subword CRUD split

- 기존 `ai/word2vec` 한 글에 섞여 있던 word ID→dual table→window→pair 생성, CBOW·Skip-gram·hierarchical softmax, SGNS·noise·subsampling, fastText·static release를 네 독립 학습 arc로 분리했다. 기존 route는 pair 생성 기초로 좁히고 `ai/word2vec-prediction-objectives`, `ai/word2vec-negative-sampling`, `ai/subword-static-embeddings` 세 route를 생성했으며 legacy section 4개와 기존 Viz 5개를 삭제했다.
- Article CRUD와 graph CRUD를 함께 반복했다. 기존 canonical concept 10개의 owner·href를 실제 설명 route로 이동했고, 한 word가 center와 context 역할에서 다른 parameter를 읽는 `word2vec-dual-embedding-table`, corpus·tokenizer·window·filter·seed를 재현하는 `word-context-pair-sampling-receipt` 두 concept을 추가했다. Pair receipt가 CBOW·Skip-gram·SGNS의 관측 입력이 되고 fastText 계산이 static release를 만드는 관계까지 보강했다.
- 공개 route·exact learning contract는 493→496개, graph는 2,400 concepts·3,610 relations이며 owner·isolation·stage invariant는 0이다. 네 route는 각각 entry-level·assumed knowledge 0·기초 6개+심화 4개이고 topology는 모두 `keep`이다. 전체 topology는 `keep` 438·`rename-or-split-review` 2·`split-review` 56으로 개선됐다.
- ID row→input/output table→window→pair receipt, context↔center prediction→tree path, positive/noise rows→sigmoid loss→sparse update, word→character n-grams→bucket 합→release manifest를 서로 다른 도형·arrow·tree·artifact 구조의 새 responsive animated Viz 4개로 만들었다. 끝 단계의 receipt와 manifest도 축약 기호가 아닌 읽을 수 있는 artifact 상자로 표현했고 네 Viz 모두 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 지원한다.
- 실제 public closure의 수식 7개를 explicit operation annotation으로 작성했다. One-hot lookup·dual table score, dynamic-window 포함 확률, CBOW 평균·softmax, Skip-gram pair loss, SGNS positive/noise 부호, 3/4 noise normalization, subword n-gram→hash→bucket→합성의 각 연산 의도를 KaTeX 식 안에 직접 표시했다. 전역 explicit annotation은 241→248개, 대기 수식은 860→856개가 됐다.
- 390px·1440px 실제 브라우저 8회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 모바일 검수에서 SGNS 두 식과 subword 식이 2–168px 넘친 문제를 의미 단위의 짧은 다단식으로 교정해 모두 316/316에 맞췄고 full-page 8장과 focused Viz를 육안 검수했다.

## 2026-08-15 · Deepfake split · preprocessing · frequency · video decision · governance CRUD split

- 기존 `ai/deepfake-detection` 한 글에 섞여 있던 source-independent 평가, face preprocessing lineage, conditional frequency evidence, video-level aggregation, dataset governance를 다섯 독립 학습 arc로 분리했다. 기존 route는 source group과 worst-domain risk 기초로 좁히고 `ai/deepfake-preprocessing-lineage`, `ai/deepfake-frequency-evidence`, `ai/deepfake-video-decisions`, `ai/deepfake-dataset-governance` 네 route를 생성했으며, actual closure에서 제외된 legacy section 5개와 legacy Viz 5개는 파일까지 삭제했다.
- Article CRUD와 graph CRUD를 같은 작업에서 수행했다. 기존 10개 canonical concept의 정의와 10개 meaningful relation이 이미 다섯 arc를 충분히 연결하므로 가짜 node·edge를 추가하지 않고 owner·canonical href·stage·editorial backlink를 실제 설명 route로 이동했다. 공개 route·exact contract는 496→500개, graph는 2,400 concepts·3,610 relations이며 owner·isolation·stage invariant는 0이다.
- Source/derivative→group store→split→domain bars, frame→detect decision→identity track→crop receipt, pixel grid→spectrum→corruption→joint-error overlap, temporal scores→reducer→parity→decision, source/person→consent→derivative grid→dataset manifest를 각각 도형과 화살표로 표현한 새 responsive animated Viz 5개를 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 지원한다.
- 실제 public closure의 새 수식 6개를 모두 explicit operation annotation으로 작성했다. Group key→split intersection→pass, domain sample 선택→loss 평균→maximum, valid crop indicator→coverage, RGB/frequency error indicators→곱→joint mean, score 정렬→top-k 선택→평균, coverage cell 선택→source unique→count의 각 연산 의도를 KaTeX 식 안에 직접 표시했다. 전역 explicit annotation은 248→254개, 대기 수식은 856→850개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·모든 KaTeX overflow, clipped descendant, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 다섯 Viz의 ArrowRight 장면 전환과 Space 자동 재생 상태를 실제 focus 상태에서 검증하고 full-page 10장과 mobile focused Viz 5장을 육안 검수했다. Topology는 `keep` 443·`rename-or-split-review` 2·`split-review` 55로 개선됐다.

## 2026-08-15 · Video observation · clip sampling · convolution · transformer CRUD split

- 기존 `ai/video-understanding` 한 글의 11개 canonical concept를 `시간축 관측·aliasing`, `clip interval coverage·deterministic replay`, `temporal convolution·I3D·R(2+1)D·SlowFast`, `tubelet·factorized attention·VideoMAE`의 네 독립 학습 arc로 다시 읽었다. 기존 route는 관측 기초로 좁히고 `ai/video-clip-sampling`, `ai/video-convolution-architectures`, `ai/video-transformers` 세 route를 생성했으며 legacy section 4개와 텍스트 중심 Viz 4개를 삭제했다.
- Article CRUD와 graph CRUD를 같은 반복으로 수행했다. 기존 11개 owner·canonical href·stage를 실제 설명 route로 이동하고, 분리 뒤 드러난 deterministic replay→temporal receptive span·tubelet contract, temporal span→I3D, R(2+1)D↔SlowFast, factorized cost↔VideoMAE의 관계 5개를 추가했다. 공개 route·exact contract는 500→503개, graph는 2,400 concepts·3,615 relations이며 owner·isolation·stage invariant는 0이다.
- Source timeline→stride→effective sample rate→aliasing gate, duration→clip intervals→coverage union→replay receipt, sampled frames→temporal operators→Slow/Fast paths, frame grid→tubelets→space/time interactions→visible-token encoder를 도형·timeline·arrow로 표현한 새 responsive animated Viz 4개로 만들었다. 모든 Viz는 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 실제 focus 상태에서 지원한다.
- 실제 public closure의 대표 수식 9개를 explicit operation annotation으로 작성했다. Frame index→seconds, stride→effective FPS, Nyquist boundary, interval union coverage, temporal receptive span, SlowFast rate·channel ratio, tubelet count, joint/factorized interaction cost, visible-token masking의 연산 의도를 KaTeX 식 안의 underbrace와 의미 단위 다단식으로 직접 표시했다. 전역 수식은 1,106개 중 explicit 263개, 대기 843개가 됐다.
- 390px·1440px 실제 브라우저 8회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, clipped descendant, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 검수에서 SlowFast 식이 모바일에서 9px 넘고 Unicode α·β·τ가 KaTeX text-mode warning을 내던 문제를 수학 기호와 의미 단위 다단식으로 교정했다. Full-page·focused Viz 16장을 육안 검수했으며 topology는 `keep` 447·`rename-or-split-review` 2·`split-review` 54로 개선됐다.

## 2026-08-15 · Image identity · backbone budget · training stage · decision CRUD split

- 기존 `ai/image-classification-pipeline` 한 글의 9개 canonical concept를 `source derivative→identity group→baseline receipt`, `resolution cost→compound scaling→runtime frontier`, `resolution handoff→pseudo-label consistency`, `logit→calibration→aggregation→action`의 네 독립 학습 arc로 다시 읽었다. 기존 route는 data boundary 기초로 좁히고 `ai/image-backbone-scaling`, `ai/image-training-stages`, `ai/image-probability-decisions` 세 route를 생성했으며 legacy section 4개와 표 중심 Viz 4개를 삭제했다.
- 기존 concept 9개가 네 arc를 충분히 설명해 가짜 node를 추가하지 않았다. 대신 baseline receipt→backbone comparison, baseline receipt→resolution stage, pseudo-label generation→decision artifact 관계 3개를 추가하고 owner·canonical href·stage·evidence를 실제 route로 이동했다. 공개 route·exact contract는 503→506개, graph는 2,400 concepts·3,618 relations이며 invariant·stage warning은 0이다.
- Derivative image grid→identity diamond→group split→receipt, pixel grid→CNN/ViT→scaling knobs→frontier, baseline store→resolution stage→weak/strong view→release gate, logit bars→temperature→TTA/ensemble→action을 새 responsive animated 도형 Viz 4개로 만들었다. 모든 Viz의 `ArrowRight` 장면 전환과 `Space` 자동 재생을 실제 focus 상태에서 검증했다.
- 실제 public closure의 수식 8개를 모두 explicit operation annotation으로 작성했다. Identity projection·set intersection·zero-overlap gate, paired quality gain·latency gate, patch count·global pair cost, compound scaling, effective batch·exposure, pseudo-label admission·CE, temperature softmax·NLL selection, TTA·ensemble·threshold의 연산 의도를 식 안에 직접 표시했다. Legacy 미주석 식 7개를 제거해 전역 수식은 1,107개 중 explicit 271개, 대기 836개가 됐다.
- 390px·1440px 실제 브라우저 8회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, clipped descendant, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 검수에서 temperature 대표식이 모바일에서 13px 넘친 문제를 `scale→exp mass→sum→normalize→select T` 다단식으로 분해했다. Full-page·focused Viz 16장을 육안 검수했으며 topology는 `keep` 451·`rename-or-split-review` 2·`split-review` 53으로 개선됐다.

## 2026-08-15 · Metric contract · regression · classification · ranking · selection CRUD split

- 기존 `ai/evaluation-metrics` 한 글에 섞여 있던 decision-cost·hierarchical reducer, residual penalty·point/interval target, classifier ranking·probability·threshold, ranked-list relevance·query population, surrogate·guardrail·outer report를 다섯 독립 학습 arc로 분리했다. 기존 route는 metric 이름 이전의 decision contract 기초로 좁히고 `ai/regression-metrics`, `ai/classification-metrics`, `ai/ranking-metrics`, `ai/metric-selection-protocol` 네 route를 생성했으며 legacy section 5개와 표·카드 중심 Viz 5개를 삭제했다.
- Article CRUD와 graph CRUD를 같은 반복에서 수행했다. 기존 10개 owner를 실제 설명 route로 이동하고, 분리 뒤 설명의 출발점에서 비어 있던 `regression residual·penalty`, `classification three-layer evaluation`, `threshold expected cost`, `ranked-list evaluation unit`, `metric-selection receipt` 다섯 concept과 12개 meaningful relation을 추가했다. 공개 route·exact contract는 506→510개, graph는 2,405 concepts·3,630 relations이며 owner·isolation·stage invariant는 0이다.
- Prediction→policy→action→cost→unit/slice, residual axis→penalty curves→mean/median→interval, score dots→calibration frequency→threshold→report, ranked bars→gain·discount→macro/traffic, train→validation→feasible gate→test를 도형·축·화살표로 표현한 새 responsive animated Viz 5개를 만들었다. 각 custom Viz를 직접 focus해 `ArrowRight` 장면 전환과 `Space` 재생·일시정지를 검증했다.
- 기존 public closure의 수식 10개를 모두 explicit operation annotation으로 전환하고 threshold expected-cost 식 1개를 추가했다. Residual subtraction→absolute/square→mean/root, conditional risk→derivative/median, interval hit→coverage/width, Bernoulli branches→regret, threshold→error branch→cost, relevance→gain→discount→normalization, query score→macro/traffic, fit→select→outer report, guardrail indicator→AND→feasible argmin의 연산 의도를 KaTeX 식 안에 직접 표시했다. 전역 수식은 1,108개 중 explicit 282개, 대기 826개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, clipped descendant, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 검수에서 mobile KaTeX 5개가 3–283px 넘고 selection annotation의 Unicode Greek warning이 발생한 문제를 의미 단위 다단식과 안전한 annotation text로 교정했다. Full-page screenshots 10장을 육안 검수했으며 topology는 `keep` 456·`rename-or-split-review` 2·`split-review` 52로 개선됐다.

## 2026-08-15 · Tuning contract · adaptive search · space · pruning · Pareto CRUD split

- 기존 `ai/hyperparameter-tuning` 한 글에 섞여 있던 trial selection·random budget, adaptive proposal·TPE, typed conditional search space, multi-fidelity pruning, multi-objective selection을 다섯 독립 학습 arc로 분리했다. 기존 route는 configuration·trial·study와 outer evaluation 기초로 좁히고 `ai/adaptive-hyperparameter-search`, `ai/search-space-design`, `ai/multi-fidelity-pruning`, `ai/multi-objective-hpo` 네 route를 생성했으며 legacy section 4개와 legacy Viz 4개를 삭제했다.
- Article CRUD와 graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 10개의 owner·href·stage를 실제 설명 route로 이동하고, 분리 뒤 빠져 있던 `pruning-false-negative-audit`와 `hpo-pareto-selection-receipt` 두 concept 및 관계 5개를 추가했다. 공개 route·exact contract는 510→514개, graph는 2,407 concepts·3,635 relations이며 owner·isolation·stage invariant는 0이다.
- Contract→trials→validation→outer report, observed scatter→good/other density→proposal, typed root→conditional branch→feasibility gate, rung별 candidate race, hard constraint→Pareto frontier→approval을 각각 다른 도형 문법의 responsive animated Viz 5개로 만들었다. 모든 custom Viz를 직접 focus해 `ArrowRight` 장면 전환과 `Space` 재생·일시정지를 확인했다.
- 실제 public closure의 수식 10개를 모두 explicit operation annotation으로 작성했다. Budget gate→validation argmin→outer risk, miss complement→N회 곱, history→acquisition→proposal, TPE cohort→conditional densities→ratio, log-space 위치→복원, branch/resource gates→AND, 후보 축소·resource 확대, prune/finalist indicators→miss rate, tolerance gates→dominance, repeat indicators→stability proportion의 각 연산 의도를 식 안에 표시했다. 전역 수식은 1,110개 중 explicit 292개, 대기 818개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·ExplainedFormula·모든 KaTeX overflow, KaTeX error, clipped descendant, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인했다. 최초 모바일 검수에서 설명 수식 8개가 3–143px 넘친 문제를 작은 의미 행으로 재작성해 모두 316/316 안에 맞췄다. Full-page screenshots 10장을 육안 검수했으며 topology는 `keep` 461·`rename-or-split-review` 2·`split-review` 51로 개선됐다.

## 2026-08-15 · Experiment provenance · curve · registry · reproduction CRUD split

- 기존 `ai/experiment-tracking` 한 글에 섞여 있던 specification·attempt·artifact provenance, learning-curve coordinate, metadata/object store·alias·deployment, equality·seed·clean-room 재현을 네 독립 학습 arc로 분리했다. 기존 route는 provenance 기초로 좁히고 `ai/learning-curve-tracking`, `ai/model-artifact-registry`, `ai/reproducible-ml-execution` 세 route를 생성했으며 legacy section 4개와 텍스트 중심 Viz 4개를 파일까지 삭제했다.
- Article CRUD와 graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 9개의 owner·canonical href·stage를 실제 설명 route로 이동했다. 기존 meaningful relation 15개가 provenance→registry와 equality→clean-room 흐름을 이미 충분히 표현해 가짜 node·edge는 추가하지 않았다. 공개 route·exact contract는 514→517개, graph는 2,407 concepts·3,635 relations이며 owner·isolation·stage invariant는 0이다.
- Immutable inputs→spec→attempt→artifact→report, metric curve→공통 token budget 정렬, backend/object store→integrity→alias→endpoint, equality ladder→seed tree→fresh runner→acceptance를 도형과 화살표로 표현한 responsive animated Viz 4개를 새로 만들었다. 모든 custom Viz를 직접 focus해 `ArrowRight` 01→02 이동과 `Space` 재생·일시정지를 확인했다.
- 실제 public closure의 수식 8개를 모두 explicit operation annotation으로 작성했다. Encode→hash→attempt tuple, bytes hash→digest equality→artifact reference, processed-unit normalization→coordinate tuple, distance→argmin→paired delta, store checks→AND, alias resolve→digest→receipt, absolute/relative tolerance→global AND, seed tuple→hash→mod의 연산 의도를 KaTeX 식 안에 직접 표시했다. 전역 수식은 1,111개 중 explicit 300개, 대기 811개가 됐다.
- 390px·1440px 실제 브라우저 8회에서 document·custom Viz·canvas·ExplainedFormula·KaTeX error·console warning/error·gradient·shadow·굵은 선이 모두 0임을 확인했다. 최초 모바일 검수에서 대표 주석식 세 개가 23–43px 넘친 문제를 짧은 의미 행으로 다시 써 모두 316/316에 맞췄다. Full-page 8장과 mobile focused Viz 4장을 육안 검수했고 topology는 `keep` 465·`rename-or-split-review` 2·`split-review` 50으로 개선됐다.

## 2026-08-15 · Imbalance prevalence · resampling · loss · threshold · evaluation CRUD split

- 기존 `ai/imbalanced-data` 한 글에 섞여 있던 class prevalence·세 출력 층, fold-local resampling·SMOTE, class weight·focal loss, cost·capacity threshold, confusion·PR·calibration을 다섯 독립 학습 arc로 분리했다. 기존 route는 base rate와 ranking·probability·action 분리 기초로 좁히고 `ai/imbalance-resampling`, `ai/imbalance-loss-weighting`, `ai/cost-sensitive-thresholding`, `ai/imbalanced-classification-evaluation` 네 route를 생성했으며 legacy section 5개와 legacy Viz 4개를 삭제했다.
- Article CRUD와 graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 10개의 owner·href·stage·evidence를 실제 설명 route로 이동하고, 분리하면서 드러난 prevalence→resampling/weight, resampling/focal→calibration, threshold→confusion ledger 관계 5개를 추가했다. 공개 route·exact contract는 517→521개, graph는 2,407 concepts·3,640 relations이며 owner·isolation·stage invariant는 0이다.
- Population dots→ranking→probability→action, train/validation split→sample 노출→SMOTE geometry, sample loss→class weight→focal modulation→noise audit, 두 cost line→교차 threshold→capacity gate, confusion cells→precision/recall→prevalence shift→calibration을 서로 다른 도형·축·화살표로 표현한 새 responsive animated Viz 5개를 만들었다. 모든 Viz에서 `ArrowRight` 장면 전환과 `Space` 재생·일시정지를 실제 focus 상태로 확인했다.
- 실제 public closure의 수식 11개를 모두 explicit operation annotation으로 작성했다. Base-rate baseline, ranking·calibration·action, fold admission·SMOTE interpolation, weighted risk·focal factor, Bayes cost·capacity-constrained selection, precision·recall, prevalence-sensitive precision, ECE의 각 연산 의도를 KaTeX 식 안에 직접 표시했다. 전역 수식은 1,117개 중 explicit 311개, 대기 806개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·ExplainedFormula·KaTeX error·console warning/error·gradient·shadow·굵은 선이 모두 0임을 확인했다. 최초 모바일 검수에서 base-rate·precision/recall·ECE 대표식 3개가 7–45px 넘친 문제를 의미 단위 다단식으로 바꿔 모두 316/316에 맞췄다. Full-page 10장과 mobile focused Viz 5장을 육안 검수했으며 topology는 `keep` 470·`rename-or-split-review` 2·`split-review` 49로 개선됐다.

## 2026-08-15 · SGD update · momentum memory · Adam state CRUD split

- 기존 `ai/optimizers` 한 글에 함께 있던 SGD update contract·effective batch, EMA·momentum velocity, Adam raw moments·bias correction·adaptive preconditioning을 세 독립 학습 arc로 분리했다. 기존 route는 gradient estimate와 SGD의 한 update 기초로 좁히고 `ai/momentum-optimizer`, `ai/adam-optimizer` 두 route를 생성했으며, actual closure에서 제외된 legacy section 6개와 legacy Viz/data 28개를 파일까지 삭제했다. AdamW는 이미 정본 설명을 소유한 `ai/weight-decay`와 중복 route를 만들지 않았다.
- Article CRUD와 graph CRUD를 같은 반복에서 수행했다. 기존 concept 8개의 owner·canonical href·stage를 실제 설명 route로 이동하고, `decoupled-weight-decay`가 기존 정본 `decoupled-adaptive-weight-decay`와 중복됨을 확인해 전자를 삭제한 뒤 두 relation을 정본으로 redirect했다. 공개 route·exact contract는 521→523개, graph는 2,407→2,406 concepts·3,640 relations이며 owner·isolation·stage invariant는 0이다.
- Loss→gradient→learning-rate displacement, noisy gradient→EMA bars→velocity, signed/squared gradient→bias correction→coordinate preconditioner를 도형·arrow·bar·state box로 표현하는 responsive animated Viz 3개를 새로 만들었다. 각 Viz는 `ArrowLeft`·`ArrowRight` 장면 이동과 `Space` 재생·일시정지를 지원하며 실제 focus 상태에서 01→02 전환과 자동 재생을 확인했다.
- 실제 public closure의 수식 8개를 모두 explicit operation annotation으로 작성했다. Effective batch, SGD displacement, EMA decay, momentum velocity, Adam first/second raw moment, 초기화 bias correction, coordinate-wise preconditioning의 각 연산 의도를 KaTeX 식 안에서 의미 단위로 직접 표시했다. 전역 수식은 1,120개 중 explicit 319개, 대기 801개가 됐다.
- 390px·1440px 실제 브라우저 6회에서 document·custom Viz·canvas·ExplainedFormula·KaTeX error·console error·gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 모바일 검수에서 Adam 대표식 두 개가 1–32px 넘친 문제를 짧은 의미 행과 substack으로 교정해 모든 식을 316/316에 맞췄다. Full-page와 mobile focused Viz screenshots를 육안 검수했으며 topology는 `keep` 473·`rename-or-split-review` 2·`split-review` 48로 개선됐다.

## 2026-08-15 · Schedule clock · decay · cosine · OneCycle · warmup CRUD split

- 기존 `ai/lr-scheduling` 한 글의 9개 canonical concept를 `update clock·resume`, `open-loop·metric decay`, `cosine·warm restart`, `range test·OneCycle`, `warmup·relative update`의 다섯 독립 학습 arc로 분리했다. 기존 route는 schedule contract 기초로 좁히고 `ai/lr-decay-policies`, `ai/cosine-restart-scheduling`, `ai/one-cycle-scheduling`, `ai/warmup-scheduling` 네 route를 생성했으며 legacy section 5개와 legacy Viz 5개를 삭제했다.
- Article CRUD와 graph CRUD를 같은 반복에서 수행했다. 기존 9개 owner·canonical href·stage를 실제 설명 route로 이동하고, 분리 뒤 빠져 있던 `schedule contract → metric trigger`, `open-loop ↔ metric-trigger contrast`, `warmup composition → cosine local clock` relation 3개를 추가했다. 가짜 node는 만들지 않아 공개 route·exact contract는 523→527개, graph는 2,406 concepts·3,640→3,643 relations이며 owner·isolation·stage invariant는 0이다.
- Micro-batch→optimizer update→clock→receipt, clock-driven·metric-driven decay, cosine cycle·restart state, range-test instability→OneCycle phase, warmup→main local clock→relative update를 도형·curve·arrow·state box로 표현하는 responsive animated Viz 5개를 새로 만들었다. 다섯 Viz 모두 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 실제 focus 상태에서 지원한다.
- 실제 public closure의 수식 10개를 explicit operation annotation으로 작성하고 legacy 미주석 수식 7개를 제거했다. Effective batch·schedule function, step/exponential·plateau state, cosine interpolation·restart state, log-range multiplier·phase progress, warmup local clock·relative update의 각 연산 의도를 식 안에 직접 표시했다. 전역 수식은 1,123개 중 explicit 329개, 대기 794개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·KaTeX error·console warning/error·gradient·shadow·굵은 선이 모두 0임을 확인했다. 최초 모바일 검수에서 cosine 주석식 2px와 warmup 주석식 1px overflow를 발견해 state·norm 계산을 짧은 의미 행으로 분해했고 모두 316/316에 맞췄다. Full-page·focused Viz·formula screenshots를 육안 검수했으며 topology는 `keep` 478·`rename-or-split-review` 2·`split-review` 47로 개선됐다.

## 2026-08-15 · Quantizer · PTQ · QAT · weight-only · deployment CRUD split

- 기존 `ai/quantization` 한 글에 섞여 있던 affine codebook·rounding/clipping, scale sharing·calibration coverage, fake-quant·STE, GPTQ·AWQ reconstruction, dtype별 weight·resident memory·kernel speedup을 다섯 독립 학습 arc로 분리했다. 기존 route는 숫자 하나의 encode/decode 기초로 좁히고 `ai/ptq-calibration`, `ai/quantization-aware-training`, `ai/weight-only-quantization`, `ai/quantized-model-deployment` 네 route를 생성했으며 legacy section 5개와 조악한 legacy Viz 5개를 actual closure뿐 아니라 파일에서도 삭제했다.
- Article CRUD와 graph CRUD를 같은 반복으로 수행했다. 기존 canonical concept 9개의 owner·canonical href·stage를 실제 설명 route로 이동했고, 새 graph node를 억지로 만들지 않았다. 대신 method·format 경계가 exact dtype weight ledger의 선행 조건이고 measured startup receipt가 Amdahl release를 평가한다는 relation 2개만 추가했다. 공개 route·exact contract는 527→531개, graph는 2,406 concepts·3,643→3,645 relations이며 owner·isolation·stage invariant는 0이다.
- 실수축→scale→round/clip→복원, checkpoint→observer→slice validation→artifact, float master→fake quant→loss→STE, X·W/W-hat→output error→GPTQ/AWQ→artifact 층, dtype ledger→known floor→startup peak→runtime gate를 각각 새 responsive animated SVG로 표현했다. 모든 Viz는 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 지원하며 legacy Viz는 재사용하지 않았다.
- 실제 public closure의 수식 11개를 모두 explicit operation annotation으로 작성했다. 실수를 code 좌표로 나누는 이유, zero-point를 빼고 scale을 곱하는 복원, group metadata, saturation normalization·worst slice, fake-quant forward·STE gate, activation을 weight error에 곱하는 reconstruction, AWQ equivalent scaling, parameter bit→byte, resident-memory 합산, Amdahl time 분해의 각 연산 의도를 식 안 underbrace에 직접 표시했다. Legacy 미주석 식 8개를 제거해 전역 수식은 1,126개 중 explicit 340개, 대기 786개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas overflow, gradient·shadow·굵은 선, console warning/error가 0임을 확인했다. 최초 모바일 검수에서 긴 annotated 식 5개가 22–189px 넘고 세 식의 nested row annotation이 KaTeX error를 만든 문제를 작은 의미 행으로 분해해 모든 대표식·operation 식을 316/316 또는 290/290에 맞추고 error 0으로 교정했다. Full-page 10장과 focused Viz 10장을 재촬영·육안 검수했으며 topology는 `keep` 483·`rename-or-split-review` 2·`split-review` 46으로 개선됐다.

## 2026-08-15 · Pruning mask · unstructured · structured · one-shot · deployment CRUD split

- 기존 `ai/pruning` 한 글에 붙어 있던 mask·density, individual-weight score·sparse storage, channel shape·N:M, SparseGPT·Wanda calibration, fixed-mask recovery·runtime release를 다섯 독립 학습 arc로 분리했다. 기존 route는 mask와 removal unit 기초로 좁히고 `ai/unstructured-pruning`, `ai/structured-pruning`, `ai/one-shot-llm-pruning`, `ai/pruning-recovery-deployment` 네 route를 생성했으며 legacy section 5개와 legacy Viz 5개를 파일까지 삭제했다.
- Article CRUD와 concept-graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 10개의 owner·href·stage를 실제 설명 route로 이동했고, 분리 과정에서 “숫자 0”과 “실제 계산 제거” 사이에 빠져 있던 `pruning-removal-unit-runtime-contract` 한 concept과 meaningful relation 5개를 추가했다. 공개 route·exact contract는 531→535개, graph는 2,407 concepts·3,650 relations이며 owner·isolation·stage invariant는 0이다.
- Weight matrix→mask→weight/N:M/channel handoff, score→mask→value/index→kernel, channel shape→dense GEMM과 N:M eligibility, prompt→X→SparseGPT/Wanda→held-out gate, checkpoint→masked recovery→build→release를 도형·cell·fork·artifact line으로 표현한 새 responsive animated Viz 5개를 만들었다. 기존 조악한 Viz는 재사용하지 않았고 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 실제 focus 상태에서 검증했다.
- 실제 public closure의 수식 9개를 모두 explicit operation annotation으로 작성했다. Mask 곱→남은 수→density→sparsity, dense/sparse byte→index·metadata→임계 density, gradient×weight movement, dimension retention 곱, local N:M group AND, activation norm×weight score, X×weight error reconstruction, fixed mask의 parameter·optimizer-state projection, sparse tactic Amdahl 합산의 연산 의도를 식 안에 직접 표시했다. Legacy 미주석 식 8개를 제거해 전역 수식은 1,127개 중 explicit 349개, 대기 778개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·KaTeX error·console warning/error·gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 모바일 검수에서 sparse-storage 대표식이 1px 넘친 문제를 value/index payload와 metadata 합산의 별도 의미 행으로 나눠 316/316에 맞췄다. Full-page 10장과 mobile focused Viz 5장을 육안 검수했으며 topology는 `keep` 488·`rename-or-split-review` 2·`split-review` 45로 개선됐다.

## 2026-08-15 · Generative map · autoregressive · latent · flow · adversarial · score CRUD split

- 기존 `ai/generative-theory` 한 글에 섞여 있던 observation·distribution·평가, autoregressive chain rule, latent marginalization·ELBO, normalizing-flow Jacobian, GAN density ratio, score·diffusion parameterization을 여섯 독립 학습 arc로 분리했다. 기존 route는 생성 문제와 family 선택 지도로 좁히고 `ai/autoregressive-generative-models`, `ai/latent-variable-generative-models`, `ai/normalizing-flows`, `ai/adversarial-density-ratios`, `ai/score-based-generative-models` 다섯 route를 생성했으며 legacy section 4개와 legacy Viz 5개를 파일까지 삭제했다.
- Article CRUD와 concept-graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 10개가 여섯 arc의 정의·조합을 충분히 표현하고 relation 19개도 prerequisite→tractability→evaluation 흐름을 이미 연결하므로 가짜 node·edge를 추가하지 않았다. 대신 owner·canonical href·stage·evidence를 실제 설명 route로 이동했다. 공개 route·exact contract는 535→540개, graph는 2,407 concepts·3,650 relations이며 owner·isolation·stage invariant는 0이다.
- Observation→distribution→density/sampler→release, prefix token chain, latent branches→marginal→encoder→ELBO, base cell→가역 변환→Jacobian receipt, real/generated samples→optimal discriminator, Gaussian score→noise predictor→reverse direction을 서로 다른 도형·arrow·state 구조의 responsive animated Viz 6개로 새로 만들었다. 기존 조악한 Viz는 재사용하지 않았고 모든 custom Viz에서 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 실제 focus 상태로 확인했다.
- 실제 public closure의 수식 8개를 모두 explicit operation annotation으로 작성했다. Sample probability를 곱하고 log 합·평균 NLL로 바꾸는 이유, prefix conditional을 곱하는 이유, latent branch joint를 곱하고 숨은 branch를 더하는 이유, ELBO의 subtraction·gap addition, inverse Jacobian volume 보정, real density를 두 source 합으로 나누는 이유, Gaussian score의 minus, predicted noise의 부호 반전과 noise-scale division을 KaTeX 식 안에 직접 표시했다. Legacy 미주석 식 6개를 제거해 전역 수식은 1,129개 중 explicit 357개, 대기 772개가 됐다.
- 390px·1440px 실제 브라우저 12회에서 document·custom Viz·canvas·KaTeX error·console warning/error·gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 모바일 검수에서 대표 주석식 8개가 9–311px 넘친 문제를 짧은 의미 행과 직접 이유 주석으로 분해해 main formula는 316/316, operation formula는 290/290에 맞췄다. 시작·마지막 장면 focused Viz와 full-page screenshots를 육안 검수했으며 topology는 `keep` 494·`rename-or-split-review` 2·`split-review` 44로 개선됐다.

## 2026-08-15 · Formal language · CFG/PDA · incremental parser · token mask · serving CRUD split

- 기존 `ai/grammar-constrained-generation` 한 글에 섞여 있던 alphabet·string·derivation, finite-state 한계·CFG recursion·PDA stack, Tree-sitter incremental parsing, grammar-tokenizer compilation·logit mask, dynamic schema cache·semantic policy를 다섯 독립 학습 arc로 분리했다. 기존 route는 formal language 기초로 좁히고 `ai/cfg-pushdown-automata`, `ai/incremental-parsing-tree-sitter`, `ai/grammar-tokenizer-decoding`, `ai/structured-generation-serving` 네 route를 생성했으며 legacy section 5개와 legacy Viz/data 4개를 파일까지 삭제했다.
- Article CRUD와 concept-graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 10개의 owner·canonical href·stage·evidence를 실제 설명 route로 이동했다. 기존 relation이 대부분의 선수 흐름을 이미 표현해 node를 억지로 늘리지 않았고, dynamic schema cache 뒤에도 semantic approval이 필요하다는 `dynamic-schema-mask-cache → syntactic-semantic-validity-boundary` relation 1개만 보강했다. 공개 route·exact contract는 540→544개, graph는 2,407 concepts·3,651 relations이며 owner·isolation·stage invariant는 0이다.
- Symbol→alphabet→string→language→derivation, finite state→recursive production→push/pop stack, source→CST→edit reuse와 decoder 대비, grammar state·token bytes→bitmask→masked logits, request schema→compile key→sequence matcher→semantic policy를 도형·arrow·stack·mask로 표현한 responsive animated Viz 5개를 새로 만들었다. 기존 조악한 Viz는 재사용하지 않았고 실제 focus 상태에서 `ArrowRight` 장면 이동과 `Space` 자동 재생을 확인했다.
- 새 수식 3개를 explicit operation annotation으로 작성했다. 괄호를 열 때 미해결 의무를 더하고 닫을 때 최근 의무를 빼는 이유, token 전체 validity 수집→금지 logit −∞→exponentiation→softmax normalization, schema·tokenizer·engine identity를 각각 확인한 뒤 AND로 cache hit를 만드는 이유를 KaTeX 식 안에 직접 표시했다. 전역 수식은 1,131개 중 explicit 360개, 대기 771개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·KaTeX error·console warning/error·gradient·shadow·굵은 선이 모두 0임을 확인했다. 첫 모바일 검수에서 serving cache 주석식이 9px 넘친 문제를 네 의미 행으로 분해해 모든 main formula를 316/316, operation formula를 290/290에 맞췄다. Full-page screenshots 10장을 육안 검수했고 topology는 `keep` 499·`rename-or-split-review` 2·`split-review` 43으로 개선됐다.

## 2026-08-15 · Harness boundary · run contract · verification · ablation · control CRUD split

- 기존 `ai/llm-harness` 한 글에 섞여 있던 model/runtime 경계, run contract·context·capability·artifact, layered verification·effect evaluation, failure-layer ablation, workflow·agent·checkpoint·개선 loop를 다섯 독립 학습 arc로 분리했다. 기존 route는 proposal→authorization→execution→typed observation 기초로 좁히고 `ai/agent-run-contract`, `ai/agent-verification`, `ai/harness-failure-ablation`, `ai/agent-control-boundaries` 네 route를 생성했으며 actual closure에서 빠진 legacy section 5개와 legacy Viz 8개를 파일까지 삭제했다.
- Article CRUD와 concept-graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 10개의 owner·canonical href·stage·cross-link를 실제 설명 route로 이동했다. 기존 relation 9개가 boundary→contract→verification→ablation→control의 선수 흐름을 이미 충분히 표현하므로 node·edge를 숫자 채우기용으로 추가하지 않았다. 공개 route·exact contract는 544→548개, graph는 2,407 concepts·3,651 relations이며 owner·isolation·stage invariant는 0이다.
- Proposal→runtime gate→executor→observation, objective/acceptance→context/capability→artifact/verifier→recovery, deterministic→environment→rubric→human, replay→layer→single change→release gate, workflow/agent→checkpoint→canary를 도형·arrow·layer·receipt로 표현한 새 responsive animated Viz 5개를 만들었다. 기존 조악한 Viz는 재사용하지 않았고 공통 scene control에서 `ArrowLeft`·`ArrowRight`와 `Space` 재생·일시정지를 지원한다.
- 새 수식 3개를 explicit operation annotation으로 작성했다. Run contract 필수 field를 AND로 묶는 이유, artifact·trajectory·effect·budget을 평균내지 않는 이유, candidate 개선에서 baseline을 빼고 기존 success regression gate와 결합하는 이유를 KaTeX 식 안 underbrace와 operation 식으로 직접 표시했다. 전역 수식은 1,133개 중 explicit 363개, 대기 770개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·canvas·대표식·operation 식 overflow, console warning/error, gradient·shadow·굵은 선이 모두 0임을 확인하고 full-page screenshot 10장을 육안 검수했다. Custom Viz에 focus한 뒤 `ArrowRight` 장면 이동과 `Space` 자동 재생 전환도 실제로 확인했다. Topology는 `keep` 504·`rename-or-split-review` 2·`split-review` 42로 개선됐다.

## 2026-08-15 · Claude Code product boundary CRUD split

- 기존 `ai/claude-code` 한 글에 섞여 있던 workspace harness, instruction·memory, subagent handoff, permission decision, hook lifecycle, checkpoint recovery를 여섯 독립 학습 arc로 분리했다. 기존 route는 model proposal과 runtime effect의 경계로 좁히고 `ai/claude-code-instructions-memory`, `ai/claude-code-subagents`, `ai/claude-code-permissions`, `ai/claude-code-hooks`, `ai/claude-code-checkpointing` 다섯 route를 생성했다. Actual import closure에서 빠진 legacy section·data·code reference·복제 source·legacy Viz 27개는 파일까지 삭제했다.
- Article CRUD와 concept-graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 6개의 owner·canonical href·stage·editorial ownership·official evidence를 실제 설명 route로 이동했다. 기존 relation chain이 workspace→instruction·delegation→permission·hook→checkpoint 경계를 이미 충분히 표현하므로 숫자 채우기용 node·edge는 추가하지 않았다. 공개 route·exact contract는 548→553개, graph는 2,407 concepts·3,651 relations이며 owner·isolation·stage invariant는 0이다.
- Prompt→model→runtime→verify, source stack→current context→runtime gate, main→subagent→receipt→main verification, proposal→deny/ask/allow+hook, event→matcher→handler→output, tracked edit→rewind와 outside effect를 도형·arrow·scope box로 표현한 새 responsive animated Viz 6개를 만들었다. 기존 조악한 Viz는 재사용하지 않았고 흐름 전체를 옅게 유지하면서 현재 장면을 강조한다.
- 새 수식 6개를 explicit operation annotation으로 작성했다. Proposal·gate/execution·observation update, ordered instruction concatenation, handoff completeness AND, deny→ask→allow precedence, event·matcher·argument-filter resolution, file effect와 direct-edit trace의 교집합을 KaTeX 식 안 underbrace와 operation 식으로 직접 설명했다. 전역 수식은 1,139개 중 explicit 369개, 대기 770개가 됐다.
- 390px·1440px 실제 브라우저 12회에서 document·custom Viz·canvas·KaTeX error·console warning/error·gradient·shadow·굵은 선이 모두 0임을 확인했다. Permission 주석식의 첫 모바일 419px overflow를 네 의미 행으로 나눠 316/316으로 교정했다. Full-page 12장과 focused Viz·formula를 육안 검수했고 `ArrowRight` 장면 이동과 `Space` 재생·일시정지도 실제 확인했다. Topology는 `keep` 510·`rename-or-split-review` 2·`split-review` 41로 개선됐다.
- 기존 `reth-eip4844` 한 글에 섞여 있던 admission gate·BlobStore 수명주기·excess blob-gas fee feedback·reorg reinsert·release gate를 네 독립 학습 arc로 분리했다. 기존 route는 blob·commitment·transaction·sidecar 네 artifact 분리와 versioned-hash binding으로 좁히고 `reth-blob-admission`, `reth-blob-storage`, `eip4844-blob-fee`, `reth-blob-reorg-release` 네 route를 생성했다. `Overview.tsx`·`BlobPool.tsx`·`BlobStore.tsx`·`Kzg.tsx`·`BlobGas.tsx`·`Lifecycle.tsx`와 `codeRefs`·`fileTrees`·`codebase` legacy 파일은 실제 import closure에서 빠졌으므로 삭제하지 않고 참고 자료로만 남겼다.
- Article CRUD와 concept-graph CRUD를 같은 반복에서 수행했다. 기존 canonical concept 5개(`reth-blob-staged-admission`, `reth-blobstore-lifecycle`, `eip4844-excess-blob-gas-feedback`, `reth-blob-reorg-retention-boundary`, `reth-blob-release-gate`)의 canonical href를 새 route의 실제 설명 section으로 옮겼다. `eip4844-versioned-hash-binding`의 href도 삭제된 `#kzg` anchor에서 남은 글의 `#versioned-binding`으로 고쳤다. Editorial ownership manifest의 `reth-eip4844` 항목을 네 owns 항목으로 좁히고 `reth-blob-admission`·`reth-blob-storage`·`eip4844-blob-fee`·`reth-blob-reorg-release` 네 항목을 새로 등록했다. 기존 relation chain이 split→admit→retain→recover→release 경계를 이미 충분히 표현하므로 숫자 채우기용 node·edge는 추가하지 않았다. 공개 route·exact contract는 553→557개, graph는 2,407 concepts·3,651 relations이며 owner·isolation·stage invariant는 0이다.
- 큰 data를 execution transaction과 분리하는 boundary, bounded decode부터 KZG·resource gate까지의 admission 순서, key·bytes·digest·generation의 BlobStore artifact, parent excess·usage·target의 fee feedback, orphaned body와 sidecar receipt의 reorg reinsert를 각각 도형·gate·AND 흐름으로 표현한 새 responsive animated Viz 5개(`BlobBoundaryViz`, `BlobAdmissionViz`, `BlobStoreLifecycleViz`, `BlobFeeFeedbackViz`, `BlobReorgReleaseViz`)를 만들었다. 기존 조악한 `BlobGas`·`BlobPool`·`BlobStore`·`Kzg`·`Lifecycle` Viz는 재사용하지 않았다.
- 새 수식 5개를 explicit operation annotation으로 작성했다. Versioned-hash concatenation, admission AND gate, verified-hit AND 조건, excess update의 saturating subtraction, fast-reinsert AND/NOT 흐름을 KaTeX 식 안 underbrace와 operation 식으로 직접 설명했다. 전역 수식은 explicit 369→374개, 대기 770→768개가 됐다.
- 390px·1440px 실제 브라우저 10회에서 document·custom Viz·KaTeX error·console warning/error가 모두 0임을 확인했다. Reorg reinsert 식의 첫 모바일 395/316 overflow는 세 번째 underbrace 주석을 줄여 316/316으로 교정했다. Full-page 10장을 육안 검수했다. Topology의 `reth-eip4844` split-review 항목이 이번 분리로 해소되어 전체 `split-review`는 41→40으로 줄었다.
- 사용자 피드백으로 `ModernArticle` 패턴이 코드 분석형 글에서 실제 오픈소스 근거를 빼먹는다는 문제를 확인하고, `blog-rewrite-contract.md`에 `2.3 코드 분석형 글의 소스 근거`(CodeSidebar·CodeViewButton 필수), 수식 섹션에 explicit operation의 이유와 그래프 병행 기준을 추가했다. `reth-eip4844` 계열 5개 글에 `CodeSidebar`를 다시 연결하고, `validate_stateless`·`validate_eip4844`·`validate_blob_sidecar`·`BlobStore` trait·`insert_one`/`get_one`·delete/cleanup·`InMemoryBlobStore`·`BlobStoreCanonTracker`·reorg 재사용 검사·header blob-gas 불변식 두 개·`calc_excess_blob_gas`·`fake_exponential`·versioned-hash 계산까지 15개 CodeViewButton으로 실제 Reth 함수·줄 번호에 연결했다. 새 codeRefs·fileTree 파일 9개를 만들었고 기존 legacy codeRefs 파일은 그대로 참고용으로 남겼다.
- `eip4844-blob-fee`의 `integer-fee` section에 빠져 있던 fake-exponential recurrence의 `ExplainedFormula`를 새로 작성하고, excess/price 관계가 그래프로 더 잘 읽힌다는 피드백에 따라 `mafs` 기반 `BlobFeeCurveChart`(무차원화한 excess→price 지수 곡선, worked example 참조점 포함)를 추가했다. mafs 기본 테마가 site light/dark와 무관하게 검정 고정인 것을 발견해 `.themed-mafs` scoped override(비layer 규칙, mafs core.css도 layer 밖이라 그래야 이긴다)로 site token을 따르게 고쳤다.
- `tsc`, `build`, `audit:graph --strict`, 5개 글 각각 `audit:learning --strict --require-registration`, `audit:viz --strict`, route 회귀 테스트, 변경 파일 lint, Playwright 10회(1440/390px, CodeSidebar 열기·코드 가시성·console·overflow)가 모두 통과했다. Light/dark 모드 모두 육안 확인했다.
- 사용자가 `blockchain/reth`(Reth 아키텍처 개요)의 `RethArchitectureViz`를 지적했다 — 이름과 달리 실제로는 `<ol>` 텍스트 카드 5개였다(SVG·연결선·재생 없음). `viz-design-standard.md` 기준(Box·Arrow·AnimatedSceneControls, gradient/shadow 금지)에 맞춰 ingest→validate→execute→canonicalize→persist/read 5단계를 실제 애니메이션 SVG diagram으로 새로 작성했다. `Overview.tsx`의 호출부는 그대로 두고 컴포넌트만 교체해 diff를 최소화했다. `audit:learning --require-registration blockchain/reth`, `audit:graph --strict`, `audit:viz --strict`, Playwright 1440/390px(overflow 0, console 0) 전부 통과했다.
- 사용자가 CONCEPT FLOW MAP의 FOCUS storyboard(모든 공개 글 상단에 공유되는 `ArticleLessonFlowViz`)에서 컷을 넘길 때마다 viz 높이가 갑자기 바뀌어 불편하다고 지적했다. 컷마다 정의·형태·예시·경계 section이 mount/unmount되며 실측 높이가 1039px→976px처럼 널뛰는 것을 확인했고, 원인 section을 감싼 `motion.div`에 `layout="size"`를 추가해 높이 변화를 부드럽게 보간하게 했다(`prefers-reduced-motion`에서는 duration 0). 이 컴포넌트는 557개 공개 글 전체가 공유하므로 reth 계열 5개 + reth 외 대표 페이지에서 회귀를 확인했다.
- 사용자가 `ai/diffusion-models`에 L_simple의 ELBO 유도(MLE→ELBO 분해→closed-form posterior→mean-matching→ε reparameterization)가 빠져 있다고 지적했다. 확인 결과 이 글은 forward process·cumulative schedule·최종 loss는 정확했지만 그 사이를 잇는 유도 전체가 DDPM 논문 citation 한 줄로만 대체돼 있었다. `audit:graph`는 "이미 등록된 concept끼리의 정합성"만 검사하므로 애초에 유도 자체가 concept으로 등록되지 않으면 통과한다는 근본 원인을 확인하고, `blog-rewrite-contract.md`에 `2.4 결과 공식의 유도 완전성`(AI/ML에 한정하지 않고 암호학·물리·통계·분산 시스템 전체에 적용, DoD 체크리스트 1항목 추가)을 신설했다. `diffusion-variational-bound`·`diffusion-posterior-mean-matching` 두 concept을 knowledge graph에 등록하고 신규 `loss-derivation` section(ExplainedFormula 2개 + closed-form posterior LearningTerm)을 본문에 추가했다. Exercise는 정확히 6+4 고정 제약에 맞춰 기존 2개(스케줄 계산·ops 진단)를 신규 2개로 교체했다. `\text{}` 안에 literal ε·θ를 넣어 KaTeX가 "No character metrics" 경고를 내던 걸 발견해 단어로 바꿔 고쳤다. `tsc`, `build`, `audit:graph --strict`, `audit:learning --require-registration`, `audit:formula`, route 회귀 테스트, lint, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과했다.
- 사용자가 범위를 한 번 더 넓혔다 — "이해"뿐 아니라 "실제 구현"까지 어떤 concept이든 블로그만 읽고 가능해야 한다는 요구. `blog-rewrite-contract.md`에 `2.5 구현 가능성`을 신설(2.4 유도 완전성과 짝을 이루는 별도 축 — "왜 맞는가"와 "어떻게 짜는가"는 다른 질문이며, AI/ML에 한정하지 않고 암호 프로토콜·분산 합의처럼 절차가 핵심인 모든 concept에 적용). 언어 무관 pseudocode를 위한 `AlgorithmBlock`(`@/components/ui/algorithm-block`) 컴포넌트를 새로 만들었다 — CodeSidebar(실제 오픈소스가 어떻게 구현했는가)와 역할을 분리해, 이 컴포넌트는 "개념 자체를 처음부터 구현하려면 어떤 절차인가"를 담당한다. `diffusion-models`의 `loss-derivation` section 끝에 DDPM Training(6단계)·Sampling(3단계) 두 AlgorithmBlock을 추가해 이 글만 읽고 학습 loop와 생성 loop를 둘 다 코드로 옮길 수 있게 했다. 새 knowledge-graph concept은 없다(이미 등록된 `diffusion-training-sampling-contract` concept의 구현 절차를 채운 것). `tsc`, `build`, `audit:graph --strict`, `audit:learning`, `audit:viz`, lint, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과했다.
- 이번엔 사용자가 diffusion-models 자체("Diffusion 기초")가 실제로 다 커버하는지 되물었다. 검증 결과 (1) 방금 만든 Training AlgorithmBlock에 EMA weight update가 빠져 있었고(자체 발견 회귀), (2) latent-diffusion-guidance는 CFG만 있고 그게 대체한 원조 classifier guidance가 비교 대상으로도 없었고, (3) schedule section은 ᾱₜ 계산 mechanics만 있고 linear vs cosine 설계 선택(Improved DDPM이 linear의 문제를 고친 이유)이 없었고, (4) diffusion-continuous-time의 probability-flow ODE가 DDIM과 명시적으로 안 이어져 있었다(legacy 파일에만 "DDIM" 언급 존재, 실제 live page엔 없음). 넷 다 고쳤다: Training AlgorithmBlock에 EMA step 추가, latent-diffusion-guidance에 classifier guidance LearningTerm+비교 문단 추가, diffusion-models schedule section에 linear/cosine LearningTerm 추가, diffusion-continuous-time probability-flow section에 DDIM=discrete Euler step LearningTerm 추가. 사용자는 이 gap이 diffusion 고유 문제가 아니라 site 전반 패턴일 수 있다고 지적해, ai-foundations·ai-nlp·ai-generative·ai-vision·ai-llm-theory·ai-timeseries(~94개 글) 전체를 11개 클러스터로 나눠 병렬 에이전트로 같은 방식(concept마다 표준 기법 목록과 대조)으로 감사했다. math-foundations 클러스터는 에이전트 내부 위임 실패로 18개 중 3개만 실제 감사됨(재작업 필요). 나머지 10개 클러스터에서 확인된 gap 약 25개(20개 글) — 반복되는 패턴은 "이름은 나오는데 실제로 구현 가능한 절차·공식이 없다"였다. 우선순위 1번(diffusion이 참조하는 ELBO 정본 `latent-variable-generative-models`가 결과만 있고 Jensen 부등식 단계가 없음), 2번(`rlhf`의 PPO 식이 요구하는 advantage Â_t를 만드는 GAE 유도가 없음), 3번(`dpo`가 "Bradley–Terry에 대입하면 partition function이 상쇄된다"고 주장만 하고 실제 대입을 안 보여줌)을 처리했다 — 각각 새 ExplainedFormula 추가(Jensen 부등식 importance-weighting 유도, TD residual→GAE 재귀합, closed-form optimal policy→Bradley–Terry 대입→Z(x) 상쇄). `\text{}` 안 literal β 재발(같은 실수) 발견 후 즉시 교정. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(2개 글), lint, route 회귀 테스트, Playwright 3개 글 × 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 남은 ~22개 gap은 우선순위대로 이어서 처리 예정.
- 우선순위 4·5번을 처리했다. `gan`: non-saturating loss는 이미 있었지만 실제 minimax alternating training loop(D를 k step 먼저, non-saturating G step)가 없어 AlgorithmBlock 추가. `vae`: training loop가 4박스 설명 카드뿐이라 encoder forward→reparameterize→decoder→L_recon+L_KL(closed-form)→backprop까지 실제 AlgorithmBlock으로 교체 추가. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(2개), `audit:viz --strict`, route 회귀 테스트, Playwright 2개 글 × 1440/390px 전부 통과. 남은 ~20개 gap 계속.
- 우선순위 6·7·8번을 처리했다. `gan-wasserstein-critics`: weight clipping의 capacity 문제가 citation 필드 한 줄뿐이라 실제 설명 문단 추가, gradient penalty의 interpolation 샘플링(x̂=εx+(1−ε)x̃) 자체가 수식에 없어 추가. `momentum-optimizer`: 사이트 전체에 Nesterov 언급이 전무해 look-ahead update 식과 함께 TermBreakdown 추가. `reverse-mode-autodiff`: reverse mode를 선호하는 이유가 비교 대상(forward-mode JVP, 수치미분) 없이 주장만 있어 둘 다 TermBreakdown으로 추가. `\text{}` 안 literal ε 재발 또 발견해 즉시 교정(세 번째) — 이 실수가 반복되는 패턴이라 계약에 정적 검사 추가를 고려할 만함. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(3개), lint, route 회귀 테스트, Playwright 3개 글 × 1440/390px 전부 통과. 남은 ~17개 gap 계속.
- 우선순위 9·10번을 처리했다. `cnn`: pooling이 Viz 라벨로만 존재하고 정의·공식이 전무해 max/average pooling TermBreakdown 추가(같은 output-size 식을 공유하되 aggregation만 다름을 명시). `resnet`: BatchNorm이 이름만 반복되고 메커니즘이 전무해 batch statistics→정규화→학습 가능한 γ·β 복원까지 ExplainedFormula 추가(train/eval mode 통계 차이 포함), post-activation(v1)과 pre-activation(v2) block의 정확한 연산 순서가 조각으로만 흩어져 있어 AlgorithmBlock으로 나란히 비교 추가. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(2개), lint, route 회귀 테스트, Playwright 2개 글 × 1440/390px 전부 통과. 남은 ~15개 gap 계속. 사용자가 감사 방법론을 한 번 더 일반화 — "표준 기법 목록과 대조"보다 "실제 정본 구현체(PyTorch·NumPy 등)와 대조"가 더 구체적인 완결성 기준이라는 지적. Math-foundations 재감사(15개 미완료분)에 이 기준을 적용할 예정. 계약 2.5절에 "표준 라이브러리 실제 구현과 대조"를 명시적 감사 기준으로 추가했다.
- 우선순위 11번(`score-based-generative-models`)을 처리했다 — diffusion의 noise-score identity(ε-prediction 특수 사례)만 있고, 그게 근거하는 일반 원리인 denoising score matching(tractable conditional score q_σ(x|x0)를 맞추는 것이 marginal score 학습과 같다는 Vincent 2011의 결과)이 없었다. ExplainedFormula로 추가.
- Math-foundations 18편을 새 방법론(실제 PyTorch/NumPy 구현체와 대조)으로 재감사 완료 — 이번엔 위임 실패 없이 한 agent가 전부 직접 확인했다. 14편은 문제 없음, 4편에서 실제 구현체 대조 gap 확인: `math-vectors-inner-products`(zero-vector 수학적 전제만 있고 `torch.nn.functional.normalize`의 eps 안정화 관례 없음), `math-matrices-svd`(full vs reduced SVD shape 구분 없음 — `full_matrices` 파라미터), `math-exponents-logarithms`(log-sum-exp/exp overflow 대응이 "다른 문제"라고 언급만 하고 실제로 안 풂 — 가장 흔한 수치안정화 패턴 미해결), `math-variance-sampling`(n−1 보정은 잘 설명했지만 `numpy.var`(ddof=0)와 `torch.var`(ddof=1) 기본값이 다르다는 실전 함정 언급 없음). 네 gap 모두 처리: `math-vectors-inner-products` Projection에 normalize eps 관례 추가, `math-matrices-svd` Svd에 full/reduced shape TermBreakdown 추가, `math-exponents-logarithms` Overview에서 log-sum-exp 언급을 softmax 정본 글로 실제 연결(이미 거기 max-subtraction trick이 있어 중복 대신 링크), `math-variance-sampling`에 numpy/torch ddof 기본값 불일치 문장 추가. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(4개), lint, route 회귀 테스트, Playwright 4개 글 × 1440/390px 전부 통과. 사용자 지시로 이후 남은 gap은 중단 없이 연속 처리.
- 우선순위 12·13번을 처리했다. `grammar-tokenizer-decoding`: A(s)={i:valid(s,vi)}가 정의만 있고, 5만~15만 vocabulary를 매 decode step마다 어떻게 효율적으로 계산하는지(이 글의 핵심 크럭스)가 없어서 trie 기반 grammar-walk pruning AlgorithmBlock 추가. `cfg-pushdown-automata`: 괄호 깊이 카운터 하나뿐이고 실제 CFG→PDA 표준 construction(stack에 grammar symbol을 쌓고 nonterminal은 production으로 치환, terminal은 input과 매칭)이 없어서 AlgorithmBlock 추가. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(2개), lint, route 회귀 테스트, Playwright 2개 글 × 1440/390px 전부 통과.
- 우선순위 14·15번을 처리했다. `mixture-of-experts`: routing bias·capacity와 나란히 auxiliary loss가 "쏠림을 억제한다"고 문단으로만 설명되고 실제 Switch-Transformer/GShard load-balancing loss 식(hard 배정 비율 f_i, soft router 확률 P_i, 이 둘을 곱해 더한 L_aux=αNΣf_iP_i가 균등 분배에서 최소가 되는 이유)이 없어서 ExplainedFormula 추가. `sparse-autoencoder`: "dead latent"가 release-gate 체크리스트와 citation 문제 필드에 이름만 등장하고 왜 죽는지(encoder가 학습 activation에 한 번도 반응하지 않아 ReLU/Top-K gate가 0에 고정되고 gradient가 영원히 끊기는 메커니즘)와 실무에서 어떻게 되살리는지(주기적 reinit, revival auxiliary loss)가 전무해 TermBreakdown 추가. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(2개), lint(사전 존재하던 무관한 `\m` escape 경고 1건 확인, 이번 diff와 무관), route 회귀 테스트, Playwright 2개 글 × 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 남은 우선순위 gap(`transformer-architecture`·`bert-mlm-corruption`·`word2vec-prediction-objectives`·`word2vec-negative-sampling`·`autoencoder` 계열·`deep-learning-overview`·`constitutional-ai`)은 중단 없이 이어서 처리.
- 우선순위 16번(`transformer-architecture`)을 처리했다. Training recipe section이 "AdamW와 warmup을 쓴다"는 나열 수준이었고 (1) `TrainingRecipeViz`가 "warmup · peak LR · decay"를 라벨로만 보여줄 뿐 실제 Noam schedule 식이 없었고, (2) dropout이 site 어디서도 정확한 위치(sub-layer residual 직전, embedding+positional 합 직후) 없이 언급조차 없었고, (3) weight initialization(Xavier uniform, embedding scale, depth 기반 residual projection 보정)이 전무했고, (4) label smoothing이 이름조차 없었다. `Training.tsx`에 Noam LR schedule ExplainedFormula(warmup 선형 증가 항과 역제곱근 감쇠 항을 min으로 잇는 이유)와 dropout 배치·weight init TermBreakdown을 추가했고, `LinearSoftmax.tsx`의 기존 next-token cross-entropy 식 바로 뒤에 label smoothing ExplainedFormula(one-hot을 (1-ε)·δ+ε/K로 바꿔 정답 logit이 무한히 커지지 않게 만드는 이유)를 추가했다. 이 과정에서 LaTeX macro가 든 `symbol` 필드를 plain 문자열로 써 JS 이스케이프가 한 겹 부족해지는 새 실수를 발견해(런타임에 `\epsilon` 대신 깨진 문자로 렌더링될 뻔함) `String.raw` 백틱으로 즉시 교정했다 — 사이트 관례(`symbol: String.raw\`...\``)를 벗어난 첫 사례라 기록해 둔다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 남은 gap(`bert-mlm-corruption`·`word2vec-prediction-objectives`·`word2vec-negative-sampling`·`autoencoder` 계열·`deep-learning-overview`·`constitutional-ai`)은 중단 없이 이어서 처리.
- 우선순위 17번(`bert-mlm-corruption`)을 처리했다. 80/10/10 비율 자체와 그 기대값 계산은 이미 정확했지만 "왜 [MASK] 하나만 쓰지 않는가"라는 설계 이유가 어디에도 없었다. TermBreakdown 두 항목을 추가했다 — (1) [MASK]는 downstream fine-tuning·inference 입력에 절대 등장하지 않는 인공 기호라 100% [MASK]로만 corruption하면 pretrain/finetune input 분포가 어긋난다는 점, (2) unchanged·random branch가 없으면 model이 "선택 안 된 위치는 보이는 값이 곧 정답"이라 안심해 그 자리의 contextual representation을 깊게 만들 필요가 없어지므로, 겉보기에 멀쩡한 token도 오염됐을 수 있다는 불확실성을 남겨 모든 위치의 representation을 강건하게 만든다는 점. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 남은 gap(`word2vec-prediction-objectives`·`word2vec-negative-sampling`·`autoencoder` 계열·`deep-learning-overview`·`constitutional-ai`)은 중단 없이 이어서 처리.
- 우선순위 18번(`word2vec-prediction-objectives`)을 처리했다. Hierarchical softmax section이 "path decision probabilities의 곱"이라는 문장뿐이고 실제 leaf 확률 곱 공식도, tree를 어떻게 구성하는지도 없었다(binary tree라고만 하고 Huffman이라는 이름조차 없었음). ExplainedFormula로 root-to-leaf sigmoid 곱 공식(각 internal node에서 기준 자식 여부로 부호를 정하고 그 node의 벡터와 input word 벡터 내적에 sigmoid를 씌운 값들을 path를 따라 곱함)을 추가했다. 이어서 AlgorithmBlock으로 Huffman tree 구성 절차(frequency 기준 min-heap에서 가장 작은 두 node를 반복해서 묶음)를 추가하고, 뒤에 이 greedy 병합이 가중 경로 길이를 최소화한다는 Huffman의 고전적 보장과, 자연어 frequency의 극단적 skew 때문에 흔한 단어에 짧은 경로를 몰아주는 것이 balanced tree보다 학습 1회당 평균 sigmoid 연산 수를 더 줄인다는 이유를 문단으로 연결했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 남은 gap(`word2vec-negative-sampling`·`autoencoder` 계열·`deep-learning-overview`·`constitutional-ai`)은 중단 없이 이어서 처리.
- 우선순위 19번(`word2vec-negative-sampling`)을 처리했다. Frequent-word subsampling section이 "고빈도 token occurrence 일부를 제거한다"는 TermBreakdown 설명뿐이고 실제 discard-probability 식이 전무했다(negative sampling의 3/4 power 식은 이미 있었으나 subsampling 식만 빠져 있었음). ExplainedFormula로 P_discard(w)=1-√(t/f(w)) 식(threshold 대비 relative frequency 비율을 만들고 제곱근으로 완만하게 한 뒤 1에서 빼 흔한 단어일수록 큰 폐기 확률로 뒤집는 이유)을 추가했다. Contract 2.5의 "실제 구현체와 대조" 기준에 따라 원 논문 식과, 공개된 word2vec.c의 keep-probability 식이 수학적으로 다르다고 알려져 있다는 실전 재현 함정도 assumptions에 남겼다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 남은 gap(`autoencoder` 계열·`deep-learning-overview`·`constitutional-ai`)은 중단 없이 이어서 처리.
- 우선순위 20번(`autoencoder` 계열 — `autoencoder`·`linear-autoencoder-pca`·`denoising-masked-autoencoders`·`reconstruction-anomaly-detection` 4편 중 대표 정본 `FoundationArticle.tsx`)을 처리했다. 두 gap을 확인했다 — (1) tied/untied encoder-decoder weight가 계열 전체에서 전무했고(linear-autoencoder-pca의 "encoder와 decoder를 M으로 묶는다"는 표현은 weight tying이 아니라 두 linear map의 합성이라 다른 개념), (2) BCE loss가 "Bernoulli probability를 예측한다"는 문장으로만 언급되고 실제 식은 MSE만 완전히 유도돼 있었다. Bottleneck section에 tied weights(W_d=W_e^T로 decoder weight를 encoder의 transpose로 고정해 parameter를 절반으로 줄이고 PCA와 비슷한 정규화 효과를 내는 이유, nonlinear activation이 있으면 정확한 inverse가 아니라는 경계)와 untied weights를 비교하는 TermBreakdown을 추가했다. Reconstruction section의 MSE ExplainedFormula 바로 뒤에 BCE ExplainedFormula(coordinate별 negative log-likelihood를 합산·평균하는 이유, 예측이 정답과 반대 극단일 때 log가 발산해 MSE보다 날카로운 gradient를 만드는 이유)를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 남은 gap(`deep-learning-overview`·`constitutional-ai`)은 중단 없이 이어서 처리.
- 우선순위 21번(`deep-learning-overview`)을 처리했다. Depth composition ExplainedFormula(h_1=φ_1(x), h_2=φ_2(h_1), ŷ=φ_3(h_2))는 있었지만 φᵢ가 왜 nonlinear여야 하는지가 사이트 어디에도 없었다 — depth·representation reuse·depth-separation 이론까지 다루면서도 "선형 층만 쌓으면 층 하나와 표현력이 같다"는 가장 기초적인 이유가 빠져 있었다. 기존 formula 바로 뒤에 두 번째 ExplainedFormula를 추가해, φᵢ를 선형(Wᵢh)이라 가정하면 h_2=W_2(W_1x)=(W_2W_1)x=Wx로 행렬 결합법칙에 따라 두 층의 합성이 다시 하나의 선형 map으로 붕괴한다는 걸 증명하고, 이것이 activation function이 존재하는 근본 이유라고 interpretation에 명시했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 남은 gap(`constitutional-ai`)은 중단 없이 이어서 처리.
- 우선순위 22번(`constitutional-ai`, 이번 감사 목록의 마지막 항목)을 처리했다 — SL-CAI(critique·revise supervised phase)와 RL-CAI(AI preference RL phase) 두 단계가 citation block과 본문에 "critique하고 revise한다", "AI preference를 RL에 쓴다" 정도의 한 문장으로만 반복 언급되고 실제 절차는 어디에도 없었다. `alignment-methods/ConstitutionalAI.tsx`에 AlgorithmBlock 두 개를 추가했다 — SL-CAI(초기 model 응답 생성→constitution에서 원칙 sampling→critique→revise를 여러 원칙에 걸쳐 반복→최종 수정본으로 pretrained model을 supervised fine-tuning)와 RL-CAI(SL-CAI model에서 응답 쌍 sampling→AI feedback model이 원칙 기준으로 비교 판정→preference data 누적→reward model 학습→PPO 등으로 RL fine-tuning). 이 글은 `constitutional-ai` route에서만 재사용되는 걸 확인했다. Python heredoc으로 여러 줄 code 문자열을 만들다 `\n` escape가 실제 개행으로 치환되며 문자열이 깨지는 새 실수가 있었고(비raw python 문자열의 흔한 함정) 곧바로 `\n` escape로 교정했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과. 이로써 AI 이론 완결성 감사(~25개 gap, 20개 글)에서 확인된 우선순위 목록을 모두 처리했다. 다음 단계로 vLLM 4개 글(`vllm-serving`·`vllm-scheduler`·`vllm-paged-attention`·`vllm-spec-decode`)에 실제 오픈소스 근거(CodeSidebar) 연결 작업을 이어서 시작한다.

## 2026-08-18 · vLLM CodeSidebar 소스 근거 연결

- vLLM 4개 글 전체에 CodeSidebar·CodeViewButton·codeRefs·fileTree가 전무하다는 걸 확인했다(reth-eip4844와 동일한 gap). vLLM은 실존하는 오픈소스이므로 `v0.27.1` tag(가장 최근 non-rc 정식 릴리스)를 기준으로 실제 GitHub raw source를 받아 검증한 뒤, reth와 같은 방식(진짜 함수·변수명·제어 흐름은 보존하되 본문이 다루는 범위로 발췌·trim하고 한글 주석을 추가)으로 vendoring하기로 정했다. 원본 `scheduler.py`의 `schedule()`은 encoder input·speculative decode·DP prefill balancing·mamba 정렬까지 합쳐 800줄이 넘는 단일 method라, 본문이 이미 다루는 두 hard feasibility 조건(token budget, KV block 확보)만 남기고 나머지는 주석으로 명시해 생략했다.
- `vllm-serving`(첫 번째 글)을 먼저 끝까지 완성해 site 전체에 처음 쓰는 Python CodeSidebar 배선 패턴을 검증했다. 이 article family는 reth-eip4844처럼 단일 `ModernArticle.tsx`가 아니라 top-level assembly(`vllm-serving.tsx`)가 `Overview`·`EngineLoop`·`ServingArchitecture` 세 section 파일을 조립하는 구조라, `reth-txpool.tsx`가 쓰던 기존 site 관례(top-level에 `useCodeSidebar`+`CodeSidebar`를 두고 `onCodeRef` prop을 각 section에 내려주는 패턴)를 그대로 따랐다. `EngineLoop.tsx`의 "Iteration-level scheduling의 hard feasibility" `ExplainedFormula`(n_tok≤B_tok, n_seq≤B_seq, M_KV^need≤M_KV^free) 바로 뒤에 실제 `Scheduler.schedule()`의 RUNNING queue 순회 발췌(token budget 차감 → KV block 할당 시도 → 실패 시 낮은 우선순위 request preempt 후 재시도)를 연결하는 `CodeViewButton` 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) + CodeSidebar가 실제로 열리고 코드·경로가 렌더되는지 별도 클릭 테스트까지 전부 통과. 나머지 3개 글(`vllm-scheduler`·`vllm-paged-attention`·`vllm-spec-decode`)에 같은 패턴을 이어서 적용한다.
- `vllm-scheduler`(두 번째 글, section 3개: ScheduleMethod·PrefillDecode·Preemption)를 완성했다. 실제 `Scheduler.schedule()`·`_preempt_request`·`Request.__lt__`·`PriorityRequestQueue`(모두 v0.27.1)를 검증하며 확인한 점: (1) ScheduleMethod의 priority lexicographic order 식이 실제 `Request.__lt__`와 정확히 일치했고, 실제 코드는 식에 없는 request_id→object id 추가 tie-break으로 완전한 전순서를 보장한다는 사실도 함께 발견해 annotation에 남겼다. (2) PrefillDecode의 `C=⌈P/c⌉` 식의 c가 실제로는 `long_prefill_token_threshold`라는 config 값이고, chunk로 자른 뒤에도 남은 token_budget으로 한 번 더 clip한다는 순서까지 실제 코드로 확인했다. (3) Preemption의 recomputation-waste 식이 가정한 "재개 시 counter가 0으로 리셋된다"는 전제가 실제 `_preempt_request`의 `num_computed_tokens=0` 대입과 정확히 일치했다. Section 4개 중 3개(ScheduleMethod·PrefillDecode·Preemption)에 CodeViewButton 4개(priority-ordering, priority-queue는 file tree로만 연결, preempt-chunk, preempt-request)를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 3개를 각각 새 페이지에서 클릭해 코드·경로가 렌더되는지 확인(모두 katexErrors 0, console 0) 전부 통과. 나머지 2개 글(`vllm-paged-attention`·`vllm-spec-decode`)에 이어서 적용한다.
- `vllm-paged-attention`(세 번째 글, section 3개: BlockPoolSection·KVCacheManagerSection·PrefixCaching)을 완성했다. 실제 `BlockPool.touch`/`free_blocks`·`hash_block_tokens`·`SingleTypeKVCacheManager.get_num_blocks_to_allocate`(모두 v0.27.1)를 검증하며 확인한 점: (1) BlockPoolSection의 `evictable(b) ⟹ ref(b)=0` 불변식이 실제로는 `touch()`(참조 생기면 free queue에서 제거)와 `free_blocks()`(ref_cnt가 정확히 0이 될 때만 free queue로 복귀)라는 두 함수의 짝으로 구현돼 있었다. (2) PrefixCaching의 `H_i=Hash(H_{i-1}, x_i, e_i)` 식이 실제 `hash_block_tokens()`의 `(parent_block_hash, curr_block_token_ids_tuple, extra_keys)` 튜플 해싱과 정확히 일치했다. (3) KVCacheManagerSection의 `m^alloc=max(0, ⌈n/B⌉-m^owned)` 식은 실제 `get_num_blocks_to_allocate()`의 `cdiv` 계산과 일치했지만, 실제 코드는 hybrid model(SWA·chunked-local)의 admission cap 분기를 추가로 갖고 있어 그 부분은 명시적으로 생략(주석 표기)했다 — 본문이 이미 "단일 full-attention cache group을 설명하는 개념 식"이라고 스스로 경계를 그은 것과 정확히 일치. Section 3개 전체에 CodeViewButton 3개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 3개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과. 마지막 글(`vllm-spec-decode`)에 이어서 적용한다.
- `vllm-spec-decode`(네 번째이자 마지막 글, DraftVerify section)를 완성했다. 실제 `RejectionSampler`의 `rejection_random_sample_kernel`(v0.27.1, Triton GPU kernel)을 검증했다 — production 코드는 batch 전체를 병렬 처리하는 kernel이라 pointer 인자·synthetic-mode·greedy 조기 종료 분기를 갖고 있어, 이를 생략하고 한 request 관점의 순수 로직만 남긴 Python 버전으로 발췌했다(원 파일 상단 주석에 생략 사실을 명시). 확인한 점: (1) DraftVerify의 `a(x)=min(1,p(x)/q(x))` accept 판정이 실제로는 `target_prob/draft_prob >= uniform_prob`라는 미리 뽑아 둔 uniform 난수와의 비교 하나로 구현돼 있었고, 이 둘이 확률적으로 동치라는 이유를 annotation에 남겼다. (2) `I_i=∏R_j`(첫 거부 이후 prefix 중단) 식이 실제로는 `rejected` flag 하나로 구현되어 있었다 — 한 번 거부되면 이후 loop가 판정 없이 넘어가고, 전부 수락됐을 때만 bonus token을 추가한다는 점까지 정확히 일치했다. EagleMtp section은 설계 공간 비교(EAGLE·MTP·SpecInfer)와 손익분기식 위주라 특정 함수 하나로 환원되지 않아 이번엔 grounding 대상에서 제외했다(과도한 발췌보다 실제로 대응되는 부분만 정확히 근거를 다는 편이 낫다고 판단). CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과.
- 이로써 vLLM 4개 글 전체에 CodeSidebar 소스 근거 연결을 마쳤다 — 총 12개 CodeViewButton, vendored 실제 vLLM v0.27.1 소스 8개 파일(scheduler.py 2벌·request.py·request_queue.py·block_pool.py·kv_cache_utils.py·single_type_kv_cache_manager.py·rejection_sampler.py). 매 grounding마다 본문 수식·불변식을 실제 코드와 1:1로 대조하는 과정에서 (a) 논문/개념 formula에는 없는 실제 구현만의 추가 규칙(우선순위 tie-break, hybrid model admission cap)을 발견해 annotation으로 남기거나, (b) 코드가 본문 주장을 정확히 뒷받침한다는 사실을 확인할 수 있었다 — 둘 다 이 작업이 단순 장식이 아니라 실질적인 완결성 검증이었음을 보여준다. AI 카테고리의 오픈소스 구현체 기반 code-grounding 감사(사용자가 명시적으로 스코프한 "AI에서 오픈소스 구현체들") 대상은 이것으로 완료했다.
- 사용자가 "transformer, diffusion 등 읽고 나면 수식·코드 이해와 구현이 다 가능한지" 물어, 확인 없이 단정하는 대신 실제 코드를 점검했다. `transformer-architecture`는 InputEmbedding·QKVComputation(attention+mask)·FeedForward(pre/post-norm 포함)·LinearSoftmax·Training(schedule·dropout·init·label smoothing) 등 조각마다 ExplainedFormula가 이미 충분히 있었지만, 이 조각들을 실제로 한 줄씩 이어 붙여 "token ID에서 logits까지" 만드는 단일 AlgorithmBlock이 없었다 — 즉 "왜 맞는가"는 있는데 "어떻게 조립해서 짜는가"의 마지막 한 단계가 빠져 있었다(diffusion-models는 이 조립형 AlgorithmBlock이 이미 있어 대조군이 됨). `Summary.tsx`에 embedding+PE → (attention residual → FFN residual) × num_layers → 최종 norm → output projection까지, 앞 section들이 정의한 정확한 기호(A=softmax(QKᵀ/√d_k+M), y_pre=x+F(Norm(x)), FFN(x_t)=W_2φ(W_1x_t+b_1)+b_2, z_t=h_tW_vocab+b)를 그대로 참조하는 forward-pass AlgorithmBlock을 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px(katexErrors 0, console 0, overflow 0) 전부 통과.
- 사용자가 "코드 이해가 실제 프로덕션 코드를 읽는 걸 말한다면 transformer/diffusion에는 그게 없다"고 지적하며 범위를 넓혀 달라고 요청했다. vLLM 4편처럼 한 편당 실제 오픈소스 조사·발췌·검증에 시간이 상당히 든다는 점을 안내하고 범위를 물어, "주요 아키텍처/알고리즘 글만(15~20편, PyTorch 코어·torchvision·HuggingFace 등에서 실제 코드 근거)"로 확정했다. 첫 번째로 `transformer-architecture`를 완성했다 — PyTorch v2.13.0(최신 stable release)을 기준으로 실제 소스를 검증하며 `torch.nn.functional.scaled_dot_product_attention`의 공식 문서(docstring)에 실린 "Efficient implementation equivalent to the following" 참조 구현이 QKVComputation의 A=softmax(QKᵀ/√d_k+M), Y=AV 식과 정확히 일치함을 확인했고, `torch.nn.modules.transformer.TransformerEncoderLayer.forward`의 `norm_first` 분기(및 `_sa_block`·`_ff_block`)가 FeedForward의 y_pre=x+F(Norm(x))/y_post=Norm(x+F(x)) 식과 방금 추가한 forward-pass AlgorithmBlock 둘 다를 실제 코드로 정확히 뒷받침한다는 것도 확인했다. 원본 forward는 fused fastpath(NestedTensor·autocast·hook 감지) 최적화 분기가 크게 자리잡고 있어 그 부분은 명시적으로 생략(주석 표기)하고 실제 residual+norm 계산만 발췌했다. CodeViewButton 2개(QKVComputation·Summary)를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과. 남은 "주요 아키텍처" 목록(diffusion-models·cnn·resnet·attention-theory·bert·rnn·lstm·gan·vae 등)에 같은 패턴을 이어서 적용한다.
- 두 번째로 `diffusion-models`를 완성했다. HuggingFace diffusers v0.39.0(최신 stable release)의 `DDPMScheduler.add_noise`·`step`을 검증했다. `add_noise`는 Training AlgorithmBlock의 `x_t = √ᾱ_t·x0 + √(1-ᾱ_t)·ε` closed-form 줄과 완전히 동일했다. `step`은 Sampling AlgorithmBlock의 μ_θ 식과 다른 parameterization을 썼다 — article은 DDPM 논문 formula 11(ε_θ를 직접 대입해 정리한 식)을, diffusers는 formula 15로 x̂0을 먼저 복원한 뒤 formula 7로 mean을 합성하는 방식을 쓰는데, 대수적으로 같은 값을 내는 서로 다른 표현이라는 점을 annotation에 명시했다 — 실제 코드 대조가 아니었다면 놓쳤을 차이다. `step()`은 원래 v_prediction·thresholding·learned-variance 등 여러 설정 분기를 갖고 있어 article이 다루는 epsilon-prediction 경로만 남기고 나머지는 생략(주석 표기)했다. "t=1이면 z=0"이라는 article의 결정론적 마지막 step 처리도 실제 코드의 `if t > 0` 분기와 정확히 일치했다. CodeViewButton 2개(Training·Sampling AlgorithmBlock 각각 바로 뒤)를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과. 남은 목록(cnn·resnet·attention-theory·bert·rnn·lstm·gan·vae 등)에 이어서 적용한다.
- 세 번째로 `cnn`을 완성했다. PyTorch v2.13.0을 검증했다. Convolution formula(Y=b+ΣWX)는 `F.conv2d`가 native fused kernel이라 직접 대응하는 pure-Python 코드가 없지만, `nn.Unfold` 공식 문서(docstring)가 "Convolution is equivalent with Unfold + Matrix Multiplication + Fold"라는 실행 가능한 참조 예제를 `(F.conv2d(inp,w)-out).abs().max()` 검증 코드와 함께 직접 싣고 있다는 걸 확인해, 이 문서 예제를 grounding으로 썼다 — patch 추출(Unfold)→행렬곱→재배치(Fold) 세 단계가 article의 P_cuv 선택→M_ocuv 곱→Y_opq 합산과 정확히 대응한다. H_out 식은 실행 코드 대신 `Conv2d` class 공식 docstring의 Shape 명세를 grounding으로 썼다 — article의 H_out=⌊(H+2P-D(K-1)-1)/S+1⌋과 LaTeX까지 byte 단위로 동일해, "계산 코드는 아니지만 공식 계약 자체가 근거"라는 점을 desc에 명시했다. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과. 남은 목록(resnet·attention-theory·bert·rnn·lstm·gan·vae 등)에 이어서 적용한다.
- 네 번째로 `resnet`을 완성했다. torchvision v0.28.0의 `BasicBlock`·`Bottleneck.forward`와 `zero_init_residual`을 검증했다. Architecture의 [v1] post-activation AlgorithmBlock이 실제 forward 순서(conv→bn→relu 반복 후 identity를 더하고 마지막에 ReLU)와 정확히 일치했고, 이미 본문이 언급했던 두 세부사항(ResNet v1.5의 stride를 3×3 conv에 두는 변형, zero_init_residual로 마지막 BN weight를 0으로 초기화)이 실제 코드 주석·구현에도 그대로 있음을 확인했다 — 특히 v1.5 stride 배치는 torchvision 소스 주석이 논문과 NVIDIA 참조까지 명시하며 본문 설명과 문장 단위로 일치했다. [v2] pre-activation 쪽은 torchvision core가 기본 제공하지 않는 별도 논문(Identity Mappings, He et al. 2016) 구현이라는 걸 실제 코드 대조로 확인해 grounding에서 명시적으로 뺐다(v1만 grounding). CodeViewButton 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 클릭 테스트(katexErrors 0, console 0) 전부 통과. 남은 목록(attention-theory·bert·rnn·lstm·gan·vae·word2vec 등)에 이어서 적용한다.
- 다섯 번째로 `attention-theory`를 완성했다. transformer-architecture가 이미 SDPA 자체(A=softmax(QKᵀ/√d_k+M), Y=AV)를 grounding했으므로, 중복을 피하고 이 글만의 SelfAttention section(Q=XW_Q/K/V 투영과 multi-head split·concat·W_O)을 grounding 대상으로 골랐다. PyTorch v2.13.0의 `_in_projection_packed`(self-attention 분기)와 `multi_head_attention_forward`의 head 분할·SDPA·병합 부분을 검증했다. Q,K,V projection은 article처럼 세 개의 별도 행렬이 아니라 [3E,E] packed weight 하나로 한 번의 linear 연산에서 만든다는 걸 확인해 annotation에 남겼다(수학적으로는 동일). Multi-head 부분은 view로 head를 나누고 head마다 SDPA(transformer-architecture 글과 같은 함수)를 호출한 뒤 permute+reshape로 다시 합치고 out_proj를 통과시키는 순서가 article의 Q_h,K_h,V_h→a_h→Concat→YW_O와 정확히 일치했다. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과. 남은 목록(bert·rnn·lstm·gan·vae·word2vec 등)에 이어서 적용한다.
- 여섯 번째로 `bert`를 완성했다. HuggingFace transformers v5.15.0을 검증했다. `eager_attention_forward`가 article의 s_ij=q_i^⊤k_j/√d → additive mask → softmax → h_i=Σα_ij·v_j 순서와 정확히 일치했다. Visible-key set V_i={j:m_j=1}이 실제로 어디서 오는지 확인하려고 파고들었더니, 최신 transformers는 causal·padding·packed-sequence mask를 vmap 기반 factory로 조합하는 훨씬 복잡한 시스템으로 리팩터링되어 있었지만, padding mask만 떼어 보면 `padding_mask_function`의 핵심 규칙은 `return padding_mask[batch_idx, kv_idx]` 한 줄로 article의 V_i 정의와 그대로 같았다 — 복잡한 real 구현 뒤에 숨은 간단한 규칙을 확인한 사례. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과. 남은 목록(rnn·lstm·gan·vae·word2vec 등)에 이어서 적용한다.
- 일곱 번째로 `rnn`을 완성했다. PyTorch v2.13.0의 `RNNCell`을 검증했다. 실제 elementwise 연산(a_t=W_ih·x+b_ih+W_hh·h+b_hh, tanh)은 `_VF.rnn_tanh_cell`이라는 native(C++) 함수 하나로 실행돼 CNN 때처럼 pure-Python 계산 코드는 없었지만, class의 공식 docstring이 `h'=tanh(W_ih x+b_ih+W_hh h+b_hh)`을 정확히 명시하고 있어(article의 a_t=W_xh x_t+W_hh h_{t-1}+b_h, h_t=tanh(a_t)와 변수 이름만 다른 같은 식) 이를 grounding으로 삼고, `__init__`의 실제 weight_ih·weight_hh shape와 forward의 실제 dispatch 호출까지 함께 보여 "수식 자체는 문서가, wiring은 실제 코드가 근거"라는 걸 desc에 명시했다. CodeViewButton 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 클릭 테스트(katexErrors 0, console 0) 전부 통과. 남은 목록(lstm·gru·gan·vae·word2vec·seq2seq 등)에 이어서 적용한다.
- 여덟 번째로 `lstm`을 완성했다. PyTorch v2.13.0의 `LSTMCell`을 검증했다. 공식 docstring이 명시한 네 gate 식(i,f,g,o)이 Gates의 f_t=σ(a_f), i_t=σ(a_i), g_t=tanh(a_g), o_t=σ(a_o)와 정확히 일치했고, cell/hidden update(c'=f⊙c+i⊙g, h'=o⊙tanh(c'))도 Overview의 C_t=f_t⊙C_{t-1}+i_t⊙g_t, h_t=o_t⊙tanh(C_t)와 그대로 일치했다. 흥미롭게도 Gates.tsx가 이미 "gate 네 개를 별도 matmul로 그려도 구현에서는 하나로 fuse하는 이유"라는 문장을 갖고 있었는데, 실제 코드의 `num_chunks=4`(weight_ih shape가 `4*hidden_size`)가 정확히 이걸 보여줘 기존 서술이 실제 구현과 딱 맞아떨어짐을 확인했다. CodeViewButton 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 클릭 테스트(katexErrors 0, console 0) 전부 통과. 남은 목록(gru·gan·vae·word2vec·seq2seq 등)에 이어서 적용한다.
- 아홉 번째로 `gru`를 완성했다(`lstm/Variants.tsx`를 공유하는 구조라 두 글에 걸쳐 영향). PyTorch v2.13.0 `GRUCell`을 검증하다가 실제 코드 대조가 아니었으면 놓쳤을 진짜 불일치를 발견했다 — article의 candidate 식 h̃_t=tanh(W_hx_t+U_h(r_t⊙h_{t-1})+b_h)는 reset gate를 h_{t-1}에 먼저 곱한 뒤 행렬곱(U_h)을 적용하는 반면, 실제 PyTorch의 n=tanh(W_in x+b_in+r⊙(W_hn h+b_hn))은 행렬곱을 먼저 계산한 결과 전체에 reset gate를 곱한다 — 행렬곱이 elementwise 곱에 분배되지 않으므로 이 둘은 대수적으로 다른 함수다. Article은 이미 "reset 적용 위치는 구현마다 다르다"는 경고를 갖고 있었는데, 이 경고를 막연한 문구에서 구체적인 실제 사례(PyTorch nn.GRUCell)로 교체했다. `Variants.tsx`가 `lstm`과 `gru` 두 글에서 재사용되므로 `onCodeRef`/`codeRefs`를 optional prop으로 만들어 gru.tsx만 실제로 버튼을 렌더링하게 했다. CodeViewButton 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(gru·lstm 둘 다), lint(0 error), route 회귀 테스트, Playwright 두 route 모두 1440/390px + 버튼 클릭 테스트(katexErrors 0, console 0) 전부 통과. 남은 목록(gan·vae·word2vec·seq2seq 등)에 이어서 적용한다.
- 열 번째로 `gan`을 완성했다. torch/torchvision·transformers 코어가 아니라 공식 `pytorch/examples` repo의 `dcgan/main.py`(commit cc8e404, 2025-05-13 기준, tag가 없는 rolling repo라 commit SHA로 고정)를 검증했다. Training AlgorithmBlock의 D→G 순서, 두 번의 D backward(real/fake), non-saturating G loss가 실제 코드와 정확히 일치했다 — 특히 `fake.detach()`가 D update에서 G의 계산 그래프까지 역전파하지 않게 끊는 지점, 그리고 non-saturating trick이 실제로는 "G step에서 label을 real로 뒤집어 BCE를 최소화"하는 형태로 구현되어 article이 이미 설명한 "log(1-D(G(z)))를 내리는 대신 log D(G(z))를 올림"과 정확히 동치임을 확인했다. Article이 다음 section에서 예고했던 "detach와 움직이는 상대"가 정확히 이 두 번째 D(fake) 호출에서 detach 유무 차이임을 실제 코드로 확인했다. CodeViewButton 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 클릭 테스트(katexErrors 0, console 0) 전부 통과. 남은 목록(vae·word2vec·seq2seq 등)에 이어서 적용한다.
- 열한 번째로 `vae`를 완성했다. 공식 `pytorch/examples`의 `vae/main.py`(commit fcce71c)를 검증했다. reparameterize()가 article의 z=μ+σ⊙ε와, loss_function의 BCE+KLD가 article의 L_recon+L_KL과 정확히 일치했다 — 특히 KLD 계산식(`-0.5*sum(1+logvar-mu.pow(2)-logvar.exp())`)은 article의 L_KL=-½Σ(1+log σ²-μ²-σ²)와 부호까지 완전히 같았고, 실제 코드 주석이 같은 VAE 논문(Kingma & Welling 2014) Appendix B를 인용하고 있어 유도 출처까지 일치를 확인했다. CodeViewButton 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(vae/Training.tsx의 사전 존재하던 무관한 `\p`·`\m` escape 경고 2건 확인, 이번 diff와 무관), route 회귀 테스트, Playwright 1440/390px + 버튼 클릭 테스트(katexErrors 0, console 0) 전부 통과. 남은 목록(word2vec·seq2seq 등)에 이어서 적용한다.
- 열두 번째로 `word2vec`을 완성했다. PyTorch v2.13.0의 `nn.Embedding`을 검증했다. article이 이미 "구현은 같은 결과를 sparse gather로 계산합니다"라고 명시한 문장이 실제로 참인지 확인했다 — `Embedding.forward`→`F.embedding`→`torch.embedding`(native) 경로 전체가 one-hot vector를 실제로 만들거나 W와 matmul하지 않고 index 기반 gather만 수행했고, 공식 docstring도 "simple lookup table...using indices"라고 이미 그렇게 설명하고 있어 article의 주장과 정확히 일치했다. v_w=o_w^⊤W라는 수식은 개념 설명이고 실제 실행 경로가 아니라는 점을 annotation에 명시했다. CodeViewButton 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 클릭 테스트(katexErrors 0, console 0) 전부 통과.
- 사용자가 "진행해"로 계속을 확인해 13번째로 `vision-transformer`를 완성했다. torchvision v0.28.0의 `VisionTransformer`를 검증했다. PatchEmbedding의 두 번째 식(patch flatten+matmul ≡ Conv2d(kernel=stride=P))이 실제 `conv_proj = nn.Conv2d(in_channels=3, out_channels=hidden_dim, kernel_size=patch_size, stride=patch_size)` 그 자체였다 — CNN 글에서 다뤘던 "Unfold+matmul ≡ conv2d" 등가성의 반대 방향(실제 ViT 구현이 matmul 대신 Conv2d를 쓰는 이유)을 확인한 셈이다. 첫 번째 식의 Z_0=[e_cls;e_1;...;e_N]도 `forward()`의 `torch.cat([batch_class_token, x], dim=1)`과 정확히 일치했다. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과.
- 14번째로 `mixture-of-experts`를 완성했다. HuggingFace transformers v5.15.0의 Mixtral 구현(`MixtralTopKRouter`·`MixtralExperts.forward`)을 검증했다. Router 식(z=W_r x, p_i=softmax, T_k(x)=TopK(p,k))이 실제 코드와 정확히 일치했지만, article 식에는 없는 실제 세부사항을 발견했다 — 실제 구현은 top-k 선택 뒤 그 k개만 다시 정규화해 합을 1로 맞춘다(전체 n개 기준 softmax 값을 그대로 mixture weight로 쓰지 않음). Combine 식(y(x)=Σp_i(x)E_i(x))도 실제 `index_add_` 기반 dispatch→compute→combine 루프와 정확히 일치했고, 이미 본문이 설명했던 "expert별로 정렬해 연속 buffer를 만들고 dispatch·combine한다"는 문장이 실제 코드의 one-hot mask+index_add_ 패턴 그 자체임을 확인했다. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(사전 존재하던 무관한 `\m` escape 경고 1건 확인, 이번 diff와 무관), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과.
- 15번째로 `adam-optimizer`를 완성했다. PyTorch v2.13.0의 `torch.optim.adam._single_tensor_adam`을 검증했다. RNN/LSTM과 달리 이 핵심 연산은 native 함수 하나로 뭉쳐 있지 않고 실제로 순수 PyTorch tensor 연산(lerp_, mul_, addcmul_, addcdiv_)으로 작성돼 있어 article의 m_t, v_t, bias correction, θ 업데이트 네 식과 한 줄씩 정확히 대조할 수 있었다. article 식에는 없는 실제 구현 최적화도 발견했다 — m̂_t를 별도 tensor로 만드는 대신 그 bias correction을 learning rate 쪽으로 접어 넣은 step_size로 계산해(η·m̂_t = step_size·m_t와 수학적으로 동일) tensor 할당을 하나 줄인다. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과. 이로써 "주요 아키텍처/알고리즘" 목표 범위(15~20편)의 하한을 달성했다.
- 사용자가 "더 이어가"로 계속을 확인해 16번째로 `momentum-optimizer`를 완성했다. PyTorch v2.13.0의 `torch.optim.sgd._single_tensor_sgd`를 검증했다. Adam처럼 이 핵심 연산도 순수 tensor 연산(mul_, add_)으로 작성돼 있어 v_t=β v_{t-1}+g_t, θ_{t+1}=θ_t-η v_t와 한 줄씩 정확히 대조됐다. 이 글이 이미 갖고 있던 hedge("구현마다 look-ahead를 적용하는 순서가 다를 수 있어 실제 library 문서와 대조해야 합니다")를 실제 PyTorch 코드로 구체화했다 — article이 소개한 classic Nesterov(θ_{t-1}-β v_{t-1} 지점에서 gradient를 다시 계산)와 달리 실제 PyTorch는 새로 만든 v_t를 momentum 배율로 현재 gradient에 더하는 Sutskever formulation을 써서, look-ahead 지점의 gradient를 다시 구하지 않고도 대수적으로 동등한 효과를 낸다. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과.
- 17번째로 `kv-cache-fundamentals`를 완성했다. HuggingFace transformers v5.15.0의 `repeat_kv` — GQA/MQA를 쓰는 모든 모델이 공통으로 재사용하는 유틸 함수 — 를 검증했다. 실제 shape(batch, num_key_value_heads, seqlen, head_dim)이 article의 K,V∈R^{T×H_KV×D_head}와 정확히 일치했고, article이 prose로만 설명한 group 크기 g=H_Q/H_KV가 실제 코드에서는 `n_rep` 인자로 그대로 등장해 각 KV head를 n_rep번 복제(`expand`+`reshape`)함으로써 H_Q=H_KV×g를 만든다는 걸 확인했다. `expand`가 실제 memory를 복사하지 않고 broadcast view만 만든다는 점도 annotation에 남겼다. CodeViewButton 1개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 클릭 테스트(katexErrors 0, console 0) 전부 통과.
- 18번째로 `reverse-mode-autodiff`를 완성했다. PyTorch 공식 문서(docs/source/notes/extending.md, "Extending torch.autograd")의 `LinearFunction` 예제를 검증했다. `torch.nn.Linear`는 실제로 native 연산이라 backward가 코드로 보이지 않지만, 이 문서는 VJP를 autograd engine 뒤에 숨기지 않고 forward·backward를 손으로 직접 쓰는 표준 방법을 공식적으로 보여준다. Forward의 `input.mm(weight.t())`가 ForwardPass의 Z=XW+1b^⊤와 일치했고, backward의 `grad_output.mm(weight)`가 ChainRule의 x̄=ȳ·J_f(x)를 Jacobian 전체를 만들지 않고 행렬곱 하나로 계산하는 실제 사례였다. 같은 grad_output이 weight 방향으로는 다른 local Jacobian(`grad_output.t().mm(input)`)과 곱해진다는 점도 fan-out의 실제 예로 남겼다. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과.
- 19번째로 `normalizing-flows`를 완성했다. PyTorch v2.13.0의 `torch.distributions.AffineTransform`·`TransformedDistribution.log_prob`을 검증했다. article의 x=2z 예시를 실제 코드로 추적한 결과 흥미로운 구조를 발견했다 — `AffineTransform.log_abs_det_jacobian`은 article의 log r(x)=log|dz/dx|가 아니라 정반대 방향인 forward log|dy/dx|(base→data 방향)를 계산하고, `TransformedDistribution.log_prob`이 이 값을 **빼는** 것으로 최종 log r(x)를 만든다 — inverse Jacobian을 따로 유도하지 않고도 같은 결과를 내는 실제 구현 관례였다. article의 검산 예시(x=2z→pX(x)=pZ(x/2)/2)가 scale=2인 AffineTransform의 log_abs_det_jacobian=log2를 빼는 것과 정확히 일치함을 확인했다. CodeViewButton 2개를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 2개 클릭 테스트(모두 katexErrors 0, console 0) 전부 통과.

- 사용자가 "ICLORA가 뭔지 등은 개념에 정리되어있어?"라고 물어 지식 그래프에 없음을 확인했고, IC-LoRA(원 논문, arXiv 2410.23775)와 ID-LoRA(2026, arXiv 2603.10256, `github.com/ID-LoRA/ID-LoRA` 공개 repo)를 함께 이해한 뒤 "이것들을 개념 그래프들에 포함시키고 글도 작성해야해"라는 명시적 지시로 새 독립 글 `in-context-lora`를 만들었다. `knowledge-graph.ts`에 6개 개념(in-context-lora-adaptation·reference-target-context-concatenation·flow-matching-reference-conditioning·negative-temporal-position-conditioning·identity-guidance-delta·two-stage-distilled-refinement)과 11개 edge를, `article-learning.ts`에 정확히 6 basic+4 advanced exercise를 포함한 학습 계약을, `editorial-ownership.ts`에 소유 범위를 등록했다. ID-LoRA 공개 repo의 실제 소스 3개(`ltx2_v2v_ic_lora.yaml`의 lora rank/target_modules, `audio_ref_only_ic.py`의 flow-matching reference conditioning+negative position+loss mask, `inference_two_stage.py`의 identity guidance delta)를 검증했다 — 이 과정에서 처음에 `audio_loss_mask = ~ref_audio_conditioning_mask`를 검증 없이 작성했다가, 실제 fetch한 원본과 대조해 reference/target을 각각 zeros/ones tensor로 만들어 concat하는 실제 패턴으로 고쳐 자체 정정했다. Training section은 이미 이 사이트가 가진 `diffusion-continuous-time`의 flow-matching 유도(x_t=(1-t)x_0+tx_1, u_t=x_1-x_0)를 재유도하지 않고 링크로 재사용해 canonical owner 원칙을 지켰다. CodeViewButton 3개(config·training·inference)를 추가했다. `tsc`, `build`, `audit:graph --strict`(신규 개념 12건의 "owner 없음" 실패가 전부 해소), `audit:learning --require-registration ai/in-context-lora`, lint(0 error), route 회귀 테스트(catalog 길이 557→558로 갱신), Playwright 1440/390px(katexErrors 0, docOverflow 0, console 0) + 버튼 3개 클릭 테스트(코드 라인 수 41/80/43, 파일 실제 라인 수와 정확히 일치, katexErrors 0) 전부 통과.
- 20번째로 "주요 아키텍처" 목록의 마지막 미완료 항목이었던 `seq2seq`를 완성했다. torch/torchvision·transformers 코어가 아니라 PyTorch 팀이 직접 유지하는 공식 튜토리얼 저장소(`pytorch/tutorials`, main, commit 4ed884d)의 `seq2seq_translation_tutorial.py`를 검증했다. Encoder→decoder state handoff(encoder·decoder hidden size가 같아 실제로는 article의 W_h projection 없이 encoder_hidden을 그대로 넘김), decoder의 embedding→recurrent transition→output projection 세 단계, teacher forcing/autoregressive 분기(target_tensor 유무로 갈라짐)가 article과 정확히 대응했다. 실제 코드 대조로 두 가지 진짜 불일치도 발견했다 — (1) 튜토리얼 문서 주석은 `teacher_forcing_ratio`로 확률적 on/off를 설명하지만 실제 `train_epoch` 코드에는 그 분기가 없고 target_tensor를 항상 넘겨 100% teacher forcing한다(과거 버전의 남은 설명 텍스트로 보임), (2) `NLLLoss`에 `ignore_index`가 없어 EOS 뒤 padding(SOS_token=0으로 채움)도 loss에 그대로 포함되는데, article의 mask m_t 기반 masked-average는 이 pinned 튜토리얼에는 없는 더 신중한 production 관례다 — 두 차이 모두 annotation에 명시했다. CodeViewButton 3개(Encoder·Decoder·Training)를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning --require-registration`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 3개 클릭 테스트(모두 katexErrors 0, docOverflow 0, console 0) 전부 통과. 이로써 "주요 아키텍처/알고리즘" 코드 그라운딩 목록(원래 후보 전체)을 모두 완료했다.

- 사용자가 "CodeSidebar 회귀 백로그 이어서 진행해"라고 요청해, 2026-08-18에 발견됐던 회귀(`ModernArticle` 패턴의 코드 분석형 글이 실제 오픈소스 근거 `CodeSidebar`를 빼먹은 문제, `blog-project-reth-codegrounding` 메모리에 기록)의 CometBFT 부분을 전부 처리했다. Reth(24/25 완료, `reth-mev` 1편만 잔존)와 Prysm(18/18 완료)은 이미 실제로는 회귀가 없었음을 코드 스캔으로 확인했고, CometBFT는 등록된 8개 글(`cometbft-abci`·`crypto`·`execution`·`mempool`·`state`·`types`·`consensus`·`p2p`) 전부가 실제로는 `codeRefs.ts`/`fileTrees.ts`에 이미 real CometBFT v0.40.0 Go 소스와 정확한 line-range annotation이 갖춰져 있었는데도 top-level 조립 파일과 section 컴포넌트 어디에도 `CodeSidebar`/`CodeViewButton`이 연결돼 있지 않아 전부 죽어 있었다 — 새 코드 조사·vendoring이 아니라 이미 존재하던 데이터를 다시 연결하는 작업이었다. `cometbft-abci`는 4개 section에 15개 버튼, `cometbft-crypto`(ModernArticle 단일 파일)는 7개, `cometbft-execution`은 3개, `cometbft-mempool`은 5개, `cometbft-state`는 7개, `cometbft-types`는 3개 section에 13개, `cometbft-consensus`는 6개 section에 10개, `cometbft-p2p`(ModernArticle)는 13개 — 총 8개 글에 63개 CodeViewButton을 실제 코드 위치에 맞춰 복원했다. `cometbft-crypto`·`cometbft-p2p`·`cometbft-execution`·`cometbft-mempool`·`cometbft-state`는 `ModernArticle.tsx` 단일 파일이 곧 top-level route라 그 안에서 직접 `useCodeSidebar`+`<CodeSidebar>`를 fragment로 감쌌고, 나머지 3개(`abci`·`types`·`consensus`)는 top-level 조립 파일에 `useCodeSidebar`/`<CodeSidebar>`를 두고 section들에 `onCodeRef` prop을 threading하는 기존 split-file 패턴을 그대로 따랐다. 버튼 배치는 각 codeRef의 `desc`가 가리키는 실제 함수와 본문 문단의 주제가 가장 가까운 지점을 골랐다(예: `cometbft-types`의 `tx-hash`는 evidence 그룹 파일에 있었지만 실제로는 Data.Hash()의 하위 building block이라 BlockHeader section에 배치, `try-add-vote`는 vote 그룹에 있었지만 EvidencePool 신고 로직이라 Byzantine section에 배치). `cometbft-mempool`(pre-existing `\mathrm`/`\max` escape 2건)과 `cometbft-consensus/RoundState.tsx`(pre-existing 미사용 `CometBFTCoreViz` import)에서 이번 diff와 무관한 lint 경고를 git show로 확인해 pre-existing임을 검증했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning --require-registration`(9개 글 모두), lint(신규 diff 기준 0 error), route 회귀 테스트, Playwright 1440/390px 전 route(katexErrors 0, docOverflow 0, console 0) + 버튼 79개(15+7+3+5+7+13+10+13+... 실제로는 abci 15+crypto 7+execution 3+mempool 5+state 7+types 13+consensus 10+p2p 13=73개) 전부 클릭해 코드 라인 수가 실제 vendored 파일과 일치함을 확인. 남은 백로그는 `reth-mev`(1편, 신규 vendoring 필요)와 Filecoin(등록된 8개 글 중 6개는 codebase가 이미 있어 재연결만 필요, 2개는 codebase 자체가 없어 신규 조사 필요) — 다음 세션에서 이어간다.

- CodeSidebar 회귀 백로그를 이어서 Filecoin 부분까지 완료했다. 등록된 9개 Filecoin/GPU 글 중 codebase가 이미 vendored돼 있던 7개(`filecoin-f3`·`filecoin-fvm`·`filecoin-gpu-proofs`(gpu 카테고리)·`filecoin-ipc`·`filecoin-lotus`·`filecoin-pdp`·`filecoin-proofs`)가 CometBFT와 같은 패턴으로 죽어 있었다 — `codeRefs.ts`/`fileTree(s).ts`에 실제 rust-fil-proofs·bellperson·go-f3·ref-fvm·ipc·Lotus·Curio 소스가 이미 정확한 line-range annotation과 함께 있었는데 `ModernArticle.tsx` 어디에도 `CodeSidebar`가 연결돼 있지 않았다. 전부 `ModernArticle.tsx` 단일 파일이 곧 top-level route라, 각 파일 안에서 직접 `useCodeSidebar`+`<CodeSidebar>`를 fragment로 감싸 복원했다: f3(2버튼), fvm(1), gpu-proofs(5), ipc(1), lotus(5), pdp(1), proofs(6) — 총 21개. 버튼 배치는 각 codeRef의 실제 함수와 본문 section 주제를 대조해 정했다(예: `filecoin-proofs`의 seal PC1/PC2/C2와 StackedGraph를 "phase-envelope" section에, WindowPoSt 생성/검증 함수는 각각 "proof-profile"·"verification-router" section에 분리 배치). `filecoin-f3`(pre-existing `\preceq` escape)와 `filecoin-pdp`(pre-existing `\alpha` escape)는 git show로 diff 이전부터 있던 plain-string LaTeX macro 이슈임을 확인했다. `filecoin-gpu-proofs`는 `blockchain`이 아니라 `gpu` 카테고리에 등록돼 있어 `audit:learning`을 `gpu/filecoin-gpu-proofs` route로 다시 돌려 확인했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning --require-registration`(7개 글 모두), lint(신규 diff 기준 0 error), route 회귀 테스트, Playwright 1440/390px 전 route(katexErrors 0, docOverflow 0, console 0) + 버튼 21개 전부 클릭(코드 라인 수가 실제 vendored 파일과 일치, 일부는 1000줄 넘는 실제 프로덕션 파일 그대로) 전부 통과. 이로써 이번 CodeSidebar 회귀 백로그(Reth·Prysm은 이미 정상, CometBFT 8편+Filecoin/GPU 7편 = 15편 복원)의 codebase-존재 부분을 모두 마쳤다. 남은 것은 codebase 자체가 없어 신규 vendoring이 필요한 `reth-mev`(1편), `filecoin-onchain-cloud`, `filecoin-storacha`(2편) — 총 3편.

- CodeSidebar 회귀 백로그의 마지막 blockchain 항목이었던 `reth-mev`를 완료했다. 이 글은 CometBFT/Filecoin과 달리 codebase 자체가 없어(코드 스캐폴딩만 `onCodeRef: _onCodeRef`로 미사용 처리돼 있었음) 처음부터 실제 오픈소스를 새로 조사·vendoring했다. 글이 이미 인용하고 있던 pinned commit들(mev-boost @203bb965, rbuilder @6037fa72)을 그대로 사용해 실제 소스를 fetch했다 — mev-boost의 `processBid`(get_header.go)가 article의 b*=argmax_{b∈V(t<t_d)} v(b) 식에서 유효 집합 V를 만드는 단계(pubkey·signature·parentHash·zero-value 검사, 그리고 article 식에는 없는 실제 운영 policy인 최소 bid 필터)와 argmax 갱신 단계를 정확히 대응시켰고, mev-boost의 `innerGetPayload`+`verifyPayload`(get_payload.go)가 Flashbots.tsx의 "Payload non-delivery" 실패 모드를 실제로 timeout 채널로 구현하는 방식을 보여줬다. rbuilder의 `reth_prov.rs`는 BuilderApi.tsx의 "rbuilder는 Reth의 crates와 provider를 재사용할 수 있는 별도 builder application"이라는 주장을 `StateProviderFactoryFromRethProvider`가 실제 `reth_provider` crate의 trait들을 where절로 요구하고 대부분의 메서드를 그대로 위임하되 `root_hasher`만 자체 로직을 추가하는 지점으로 구체화했다. Reth의 local payload builder 자체는 이미 `reth-payload-builder` 글이 실제 Reth `builder.rs`/`engine.rs`로 소유하고 있어 재유도하지 않았다. CodeViewButton 3개(Overview·BuilderApi·Flashbots 각 1개)를 추가했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`(reth-mev는 learning contract가 아예 없어 `--require-registration` 없이 확인 — 이는 CLAUDE.md의 별도 prose-depth 백로그 범위이므로 이번 작업 범위 밖으로 남김), lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 3개 클릭 테스트(코드 라인 수 105/84/97, 실제 vendored 파일과 정확히 일치, katexErrors 0, console 0) 전부 통과. 남은 CodeSidebar 백로그는 Filecoin의 `filecoin-onchain-cloud`·`filecoin-storacha` 2편.

- CodeSidebar 회귀 백로그의 마지막 두 항목 `filecoin-onchain-cloud`·`filecoin-storacha`를 완료했다. 둘 다 reth-mev와 같은 유형 — codebase가 없어 새로 실제 오픈소스를 조사·vendoring했다. 두 글 모두 이미 pinned commit으로 실제 저장소를 인용하고 있어(FilOzone/filecoin-services @a391c1c, FilOzone/filecoin-pay @04ded6a, storacha/specs @3b67918) 그 인용을 실제 구현 코드로 확장했다.
  - `filecoin-onchain-cloud`: FilecoinWarmStorageService.sol의 `DataSetInfo` struct가 dataset-service section의 "누가 어떤 파일을 누구에게 맡겼는가" 다섯 role과 정확히 대응했고, `possessionProven`/`nextProvingPeriod`가 proof-settlement section의 Period state 세 값(판정 전=NO_PROVING_DEADLINE·통과=provenThisPeriod·deadline 놓침=window 밖 revert)을 그대로 구현하고 있었다. FilecoinPayV1.sol의 `Rail`/`Account`/`OperatorApproval` struct가 payment-rail section의 "다섯 장부 항목"(Deposit·Operator allowance·Variable rate·Fixed lockup)에 대응했고, `_settleSegmentGross`의 `grossSettledAmount = rate * duration` 계산과 `validator.validatePayment` 호출이 article의 "rate*proven epoch" 공식과 "open/faulted epoch를 곱하지 않는다"는 proof-aware 조정 주장을 정확히 뒷받침했다. CodeViewButton 3개.
  - `filecoin-storacha`: 기존 인용은 storacha/specs의 markdown spec 문서뿐이었는데, 이를 실제 구현 repo(storacha/ucanto, storacha/w3up)로 확장했다. ucanto의 `defaultDerives`가 space-authorization section의 C_child⊆C_parent(resource 포함 관계 + caveat 일치) 검사를 정확히 구현하고 있었고, w3up의 `blobAddProvider`가 blob-upload section의 U=Auth∧Alloc∧Put∧Accept 공식을 allocate→put→accept 세 effect를 순서대로 호출하고 fork로 연결하는 실제 handler로 보여줬다. CodeViewButton 2개.
  - 두 글 다 learning contract가 아직 등록되지 않아(별도 CLAUDE.md prose-depth 백로그 범위) `--require-registration` 없이 확인했다. `tsc`, `build`, `audit:graph --strict`, `audit:learning`, lint(0 error), route 회귀 테스트, Playwright 1440/390px + 버튼 5개 클릭 테스트(코드 라인 수가 실제 vendored 파일과 정확히 일치, katexErrors 0, console 0) 전부 통과.
- 이로써 2026-08-18에 발견된 CodeSidebar 회귀 백로그(코드 분석형 글의 실제 오픈소스 근거 누락)가 Reth(24/25, 1편만 신규 vendoring 필요했음)·Prysm(18/18, 이미 정상)·CometBFT(8/8)·Filecoin/GPU(9/9) 전 범위에서 완전히 마무리됐다. 총 CodeViewButton 100개 이상을 복원·신규 추가했다.

- 사용자가 "AI 다른 글들도 CodeSidebar 회귀 있는지 확인해줘"라고 요청해 전체 AI 카테고리(308개 글)를 스캔했다. 실제 `codeRefs.ts`가 있는 29개 글은 전부 정상 연결돼 있어 CometBFT/Filecoin류 회귀는 없었지만, `claude-code`·`llm-serving-ops`·`open-r1` 세 글이 codebase 디렉터리 구조(하위 폴더까지)만 스캐폴딩돼 있고 실제 파일은 하나도 없는(git에도 추적된 적 없는) 상태임을 발견했다 — "복구"가 아니라 "신규 조사"가 필요한 항목이라고 보고했고, 사용자가 "3개 다 채워줘"로 확정해 순서대로 완료했다.
  - `open-r1`(huggingface/open-r1 @1416fa0, huggingface/trl @7bd0d61): RewardSystem section은 open-r1의 `accuracy_reward`(symbolic verify, 파싱 실패 시 0점이 아니라 None으로 학습 신호 제외)·`format_reward`(정규식 tag만 확인, correctness는 안 봄)·`get_reward_funcs`(config에서 verifier 조립)로 그라운딩했다. GRPOProcess section은 TRL GRPOTrainer의 advantage 계산(scale_rewards 분기, normalize_then_sum의 실제 reward_weights 가중합)과 clipped surrogate loss(coef_1=ρ, coef_2=clip(ρ), per_token_loss=-min(u,c))로 그라운딩했는데, 실제 코드를 보고 발견한 것 — grpo/bnpo/dr_grpo/dapo가 per-token surrogate는 완전히 같은 식을 쓰고 최종 scalar aggregation 방식만 다르다(dr_grpo=고정 max_completion_length로 나눔, dapo=batch 전체 active token 수로 나눔)는 걸 확인해 annotation에 명시했다. CodeViewButton 3개.
  - `llm-serving-ops`(BerriAI/litellm @007bd43): LiteLLMGateway section의 "eligibility before ranking" 주장을 실제 `Router._pre_call_checks`(context window·RPM·region 필터를 ranking 이전에 적용)로 그라운딩했다. retry budget 부분은 진짜 불일치를 발견했다 — article의 ExplainedFormula는 D_remain 기반 연속시간 deadline 부등식으로 설명하지만, 실제 LiteLLM router는 `get_num_retries_from_retry_policy`에서 exception 종류별 고정 retry count를 조회하는 count-based 방식이었다. 이 차이를 annotation과 desc에 명시적으로 flag했다. CodeViewButton 2개.
  - `claude-code`(anthropics/claude-code @c3d2e35, 공개 examples/plugins 저장소 — 기존 빈 스캐폴드가 정확히 이 저장소 구조를 가리키고 있었음): agent-loop section의 a_t=P(s_t), o_t=E(G(a_t)) 식(runtime gate가 action 실행 전에 판정) 중 gate 부분을 공식 `examples/hooks/bash_command_validator_example.py`(PreToolUse hook, exit code로 allow/deny 반환)로 그라운딩했다. tool-effect section의 "File operation·shell execution·search가 서로 다른 effect를 낸다"는 claim은 `plugins/hookify/hooks/pretooluse.py`(tool_name을 bash/file event로 분류해 다른 rule을 적용)로 그라운딩했다. Claude Code 핵심 agent loop 자체는 closed-source라 그 부분은 여전히 공식 문서 인용에 의존한다는 점을 그대로 유지했다. CodeViewButton 2개.
  - 3개 글 모두 split multi-file(RewardSystem/GRPOProcess) 또는 single ModernArticle 패턴에 맞춰 `onCodeRef` prop threading 또는 fragment-wrap 방식을 사용했고, top-level 조립 파일에 `useCodeSidebar`/`<CodeSidebar>`를 배치했다.
  - `tsc`, `build`, `audit:graph --strict`, `audit:learning`(3개 글 모두 기존 learning contract 유지), lint(0 error), route 회귀 테스트, Playwright 1440/390px 전 route(katexErrors 0, docOverflow 0, console 0) + 버튼 7개 클릭 테스트(코드 라인 수가 vendored 파일과 정확히 일치) 전부 통과.

- 사용자가 확인해달라고 한 나머지 4개(halo2·sp1·helios-config·helios-types)를 모두 완료했다. 전체 리포지토리를 codeRefs*.ts 존재 여부로 재스캔해 발견한 항목들로, 세 가지 서로 다른 패턴이었다.
  - `halo2`: CometBFT와 같은 패턴 — 실제 vendored `?raw` 파일 5개(zcash/halo2 pinned cafc26e)와 codeRefs.ts 6개 key가 이미 존재했지만 ModernArticle.tsx에 CodeSidebar가 전혀 연결돼 있지 않았다. 순수 재연결만 진행. CodeViewButton 6개(plonk.rs VK/PK, circuit.rs Chip/Cell/Region/Layouter, keygen_vk/keygen_pk/create_proof/verify_proof).
  - `sp1`: 가장 특이한 케이스. 현재 라이브 ModernArticle.tsx는 citation 링크만 있고, 같은 디렉터리의 버려진 legacy `codeRefsVM.ts` 등 8개 파일은 `?raw` import가 아니라 **문자열로 직접 타이핑된 코드**를 담고 있었다. 하나를 실제 SP1 v6.4.0 소스(commit f66b4bf)와 대조해보니 struct signature가 실제와 다르고(`CoreVM<'a>` vs 실제 `CoreVM<'a, M: ExecutionMode>`) 실제 필드 3개가 누락돼 있었으며 그 사실이 전혀 disclose되지 않은 상태였다 — 이 legacy 세트 전체를 신뢰하지 않기로 하고, ModernArticle.tsx가 실제로 인용하는 4개 파일(program.rs·record.rs·proof.rs·prover.rs)을 새로 fetch해 처음부터 다시 그라운딩했다. `Program` struct가 ELF artifact를, `ExecutionRecord::split()`의 `update_finalized_state_from_public_values` 호출이 shard 연속성 식(m_i^out=m_{i+1}^in)을, `verify_mock_public_inputs`가 statement digest 식(d_S=H(vkHash‖H(PV)))을, `Prover` trait의 setup/prove/execute/verify가 SDK 경계 주장을 정확히 뒷받침했다. 버려진 legacy 파일들(codeRefsVM.ts 등, AIR.tsx 등 20여 개 섹션)은 아무 데서도 import되지 않는 걸 확인했고 삭제하지 않고 그대로 남겨뒀다(범위 밖 판단). CodeViewButton 4개, 파일명은 `codeRefsReal.ts`/`fileTreeReal.ts`로 분리해 기존 미검증 `codeRefs.ts`와 충돌하지 않게 했다.
  - `helios-config`·`helios-types`: 가장 복잡한 구조적 문제. 활성 route(Overview/NetworkConfig/ClientInit/Persistence, Overview/CoreTypes/Encoding/SszInternal)가 전부 `onCodeRef: _onCodeRef`로 destructure해 실제로 호출한 적이 없는 상태였고, 같은 디렉터리의 legacy `NetworkEnum.tsx`/`ClientBuilder.tsx`/`BeaconHeader.tsx`/`LcUpdate.tsx`는 지금 쓰는 `CodeSidebar`가 아니라 더 예전의 `CodePanel`이라는 별도 컴포넌트로 코드를 보여주고 있었다. 게다가 유일하게 존재하던 codebase 파일(`helios-config/codebase/helios/config/src/lib.rs`)조차 `pub fn new() -> Self { .. }`처럼 실제 Rust로 컴파일될 수 없는 placeholder 문법을 담고 있어 신뢰할 수 없었다. 전부 무시하고 a16z/helios(commit 43a8c9f, 이미 각 글의 CitationBlock이 인용하던 실제 SHA)에서 새로 fetch했다. `helios-config`: `Config::from_file()`의 Figment `.merge(base).merge(toml).merge(cli)` 체인이 article의 "BaseConfig → TOML → CLI, 8545→9545→10545" 주장을, `mainnet()`의 BaseConfig 필드들이 network profile 주장을, `EthereumClientBuilder::build()`의 `unwrap_or_else`/`or_else` 패턴 반복이 explicit-builder-우선 fallback 주장을, `FileDB`(91줄 전체, truncate 후 바로 write·32-byte 검사)가 persistence 주장을 정확히 뒷받침했다. CodeViewButton 4개. `helios-types`: `BeaconBlockHeader`(u64 2개+B256 3개=112 bytes)·`LightClientHeader`(beacon/execution 분리)·`SyncAggregate`(160 bytes)·`Update`·`LightClientStore`가 article의 바이트 계산과 네 구조체 역할 구분을 정확히 뒷받침했다. Encoding/SszInternal 두 section은 일반 SSZ 수식 유도를 이미 다른 canonical 글(SSZ 정본)에 위임하고 있어 코드 버튼을 추가하지 않았다. CodeViewButton 2개.
  - 네 글 모두 `codeRefsReal.ts`/`fileTreeReal.ts` 파일명을 써서 기존의 미검증·미연결 legacy 파일과 충돌 없이 분리했다.
  - `tsc`, `build`, `audit:graph --strict`, `audit:learning`(4개 글 모두 기존 contract 유지), lint(0 error), route 회귀 테스트, Playwright 1440/390px 전 route(katexErrors 0, docOverflow 0, console 0) + 버튼 16개 클릭 테스트(코드 라인 수가 vendored 파일과 정확히 일치) 전부 통과. 이 과정에서 halo2/sp1의 실제 카테고리가 blockchain이 아니라 crypto임을 재확인(파일 위치와 카테고리가 다시 한번 불일치하는 사례).

- 사용자가 "unsloth의 팁들을 바탕으로 ai 모델 학습에 대해서 더 심도있게 작성할 수 있지않을까?"라고 물어, 조사 우선(둘 다 — 우선 조사 후 결정) 방침으로 Unsloth가 실제로 보고한 팁 3개를 리서치한 뒤 "3개 다 기존 글 보강"으로 확정받아 `optimizers`와 `lora-finetuning`에 코드 그라운딩을 추가했다. 세 주제 모두 Unsloth 블로그 주장에 그치지 않고 업스트림 저장소의 현재 실제 소스로 직접 검증했다.
  - `optimizers`(effective-batch section): 2024년 Unsloth가 보고한 gradient accumulation loss 정규화 버그를 huggingface/transformers(main, commit e12c79c)의 `fixed_cross_entropy`(loss_utils.py)·`Trainer.get_batch_samples`/`_get_num_items_in_batch`(trainer.py)로 그라운딩했다. 기존 ExplainedFormula의 "각 micro loss의 reduction scale이 같습니다"라는 assumption이 실전에서 깨지는 정확한 지점 — `num_items_in_batch`가 없으면(구버전 경로) micro-batch마다 자기 토큰 수로만 나누는 mean reduction으로 빠지고, sequence 길이가 다른 micro-batch 사이에서 전체 batch loss와 어긋난다. 실제 fix는 K개 micro-batch를 backward 전에 먼저 모아 accumulation window 전체의 유효 토큰 수(-100 제외 합산)를 미리 구해두고 그 공유 분모로 나누는 것 — 함수 이름 `fixed_cross_entropy` 자체가 수정 이력을 가리킨다. multi-GPU에서는 gather 후 재합산해야 한다는, article에는 없는 실제 세부도 annotation에 명시했다. CodeViewButton 2개.
  - `lora-finetuning`: 두 섹션에 각각 그라운딩했다. Data.tsx(이중 BOS)는 unslothai/unsloth(main, commit fdf83cb)의 `get_chat_template`의 Gemma BOS 주입 분기와 `remove_special_tokens`로 그라운딩했다 — chat template 문자열 자체가 `{{ bos_token }}`을 하드코딩해 넣고, 그 문자열을 다시 `add_special_tokens=True` 인코딩에 넣으면 BOS가 두 번 들어가는 실제 원인과, 인코딩 직전 중복 BOS를 지우는 실제 fix를 모두 코드로 보여준다(단, 실제 호출 지점은 GGUF↔HF tokenizer 동등성 검증 유틸리티였고, "학습 코드 어디서나 자동 호출"은 아니라는 점을 header 주석에 정직하게 밝혔다). LoRA.tsx(hyperparameter 배분)는 같은 저장소의 `FastLlamaModel.get_peft_model()` 시그니처로 그라운딩했다 — Unsloth의 실전 기본값(r=16, target_modules에 attention q·k·v·o + MLP gate·up·down 7개 전부, lora_alpha=16 즉 s=α/r=1)이 기존 문단의 "어디에 capacity를 배분할지 정해야 합니다"라는 질문에 대한 구체적 실전 답이며, article에는 없는 실제 옵션(`use_rslora`, 1/√r scaling)과 실제 검증(설치된 PEFT 버전이 rslora를 지원하지 않으면 즉시 RuntimeError)도 annotation에 명시했다. CodeViewButton 2개(LoRA·Data 각 1개).
  - `tsc`, `build`, `audit:graph --strict`, `audit:learning --strict`(둘 다 기존 contract 유지, `--require-registration` 불필요), lint(0 error), route 회귀 테스트(catalog 길이 불변 — 신규 route 아님), Playwright 1440/390px(katexErrors 0, docOverflow 0, console 0) + 버튼 4개 클릭 테스트(코드 라인 수가 CodePreview 렌더 결과와 정확히 대응) 전부 통과.

- 사용자가 "https://comfyui-wiki.com/ko/news 의 내용들을 바탕으로 보강해야될게 있는지 체크해줘"라고 요청했다. 뉴스 20개 항목(2026-08-08~17)을 확인한 결과 전부 특정 커뮤니티 모델·플러그인의 일일 릴리즈 공지(MiniMax H3 생태계 LoRA·체크포인트, ComfyUI 플러그인)라 이 블로그의 canonical-소스 딥다이브 형식과 맞지 않는다고 보고했다. 다만 뉴스가 가리킨 두 안정적 개념 — CUDA Graphs(ComfyUI v0.33.1이 채택)와 Normalized Attention Guidance(ComfyUI-Krea2-NAG) — 는 이미 검증 가능한 canonical 소스가 있어 후보로 제시했고, 사용자가 "CUDA Graphs 딥다이브, NAG 보강"으로 확정했다. 이어진 두 번째 확인에서 CUDA Graphs는 "신규 독립 글"로 확정받아 새 아티클 `cuda-graph-capture`(ai-llm-serving)를 만들었다.
  - `cuda-graph-capture`(신규): vllm-project/vllm(main, commit 842dd8f)의 `vllm/compilation/cuda_graph.py`를 grounding source로 삼아 4 section(overview/mechanics/implementation/tradeoffs)을 작성했다. Kernel launch overhead가 exec 시간을 압도하는 조건을 latency model(T_eager=N(τ_L+τ_E) vs T_replay≈Nτ_E+τ_L,graph)로 다루고, torch.cuda.graph의 static-address 계약을 프로즈로 설명한 뒤, 실제 vLLM `CUDAGraphWrapper.__call__`이 batch_descriptor를 key로 capture/replay를 분기하는 코드를 그대로 보여줬다. Dynamic shape 패딩·full vs piecewise capture·graph pool 공유 trade-off로 마무리했다. Viz는 `AnimatedSceneControls`/`VizFrame` 경량 패턴으로 eager/capture/replay 3-scene 타임라인을 새로 만들었다. Knowledge graph에 새 concept 3개(cuda-graph-capture-replay·cuda-graph-static-address-constraint·cuda-graph-batch-shape-dispatch)와 edge 5개를 등록했고(선수 개념은 gpu/cuda-sync-streams의 cuda-stream-ordering), learning contract(6 basic+4 advanced), editorial-ownership을 모두 새로 작성했다. CodeViewButton 1개. 기존에 "CUDA graph"를 언급만 하던 4개 글(`qwen36-hybrid-runtime`·`model-vram-budgeting`·`quantized-model-deployment`·`llm-serving-capacity`)의 prose 언급을 이 새 글로의 실제 링크로 바꿨다 — `TermBreakdown`/일반 prose는 `<Link>`(2개 글에 이미 import돼 있었고 quantized-model-deployment는 새로 추가), `llm-serving-capacity`는 그 파일이 이미 쓰던 `<a href>` 관례를 그대로 따랐다. `ExplainedFormula`의 `terms`(FormulaTerm.description은 string 타입이라 JSX 삽입 불가)에 있던 나머지 CUDA graph 언급은 링크로 바꾸지 못해, qwen36-hybrid-runtime에는 M_work 옆에 새 prose 문장 하나를 추가해 링크를 달았다.
  - `latent-diffusion-guidance`(보강): 기존 `guidance` section의 CFG vs classifier-guidance 비교 문단 바로 뒤에, 같은 extrapolation 아이디어를 attention output 레벨로 옮긴 NAG(Normalized Attention Guidance, ChenDarYen/Normalized-Attention-Guidance, main, commit 8bb34a1)를 추가했다. `nag/attention_nag.py`의 `NAGAttnProcessor2_0.__call__`을 grounding source로 삼아, positive·negative attention output에 CFG와 대수적으로 동일한 extrapolation(εc·scale−εu·(scale−1))을 적용한 뒤 L1-norm 기반 clamp(τ)와 원래 값과의 blend(α)로 다시 누르는 구조를 보여줬다 — 이 두 안전장치는 article의 CFG 식에는 없는 것으로, few-step·distilled 모델에서 CFG가 collapse하는 문제를 완화하기 위한 것이라고 명시했다. 코드에서 `origin_batch_size = batch_size - len(hidden_states)`라는, 2× guidance에서는 원래 batch 크기와 맞아떨어지지만 3×/4× 확장에서는 pipeline의 부분 확장을 전제하는 것으로 보이는 계산을 발견해 — 정확한 유도를 확신할 수 없어 annotation에 "이 글은 2× 경우만 다룬다"고 정직하게 hedge했다. 이 article은 처음으로 CodeSidebar를 도입해 `codeRefs.ts`/`fileTree.ts`를 새로 만들었다. CodeViewButton 1개.
  - `tsc`, `build`, `audit:graph --strict`, `audit:learning --strict`(cuda-graph-capture는 신규 route라 `--require-registration`으로 먼저 확인, 이후 둘 다 `--strict`로 재확인), lint(0 error), route 회귀 테스트(catalog 길이 558→559로 갱신 — 유일한 신규 route), Playwright 1440/390px 전 6개 route(katexErrors 0, docOverflow 0, console 0) + 버튼 2개 클릭 테스트(코드 라인 수 214/79, 실제 vendored 파일과 정확히 일치) + 4개 글의 cross-link가 실제로 `/ai/cuda-graph-capture`를 가리키는지 Playwright로 별도 확인 전부 통과.

- 사용자가 "/ai/math-vectors-inner-products 에서 선이 점에 안이어져있고 끊어져있어. 왜 이런 실수가 나온거야?"라고 버그를 신고했다. `Vectors.tsx`의 `VectorMeasurementViz.tsx`는 SVG가 아니라 CSS `<span>` 회전으로 (3,4) 벡터를 그리는데, 선(`width: 60%`, `rotate(-53deg)`, origin-left)의 실제 끝점을 계산하면 `left=60·cos53°≈36%, bottom=60·sin53°≈48%`인데, 점 마커는 `bottom-[48%] left-[58%]`로 하드코딩돼 있어 bottom은 우연히 맞고 left만 22%p 어긋나 있었다 — 선의 회전 수식과 점의 절대좌표가 같은 계산에서 나오지 않고 각각 눈대중으로 따로 박아넣어진 것이 원인이었다(라벨 위치도 점 기준 +4%/+4% 오프셋을 유지하려면 같이 어긋나 있었음). `left-[58%]→left-[36%]`, label `left-[62%]→left-[40%]`로 수정해 Playwright 스크린샷으로 선-점 연결을 직접 확인했다. `tsc`, `build`, lint(0 error), Playwright 1440/390px(katexErrors 0, docOverflow 0, console 0) 통과.

- 사용자가 공통 `ArticleLessonFlowViz`에서 `개념 3/11 · 컷 5/5`의 `다음 컷`을 누르면 `개념 4/11 · 컷 5/5`로 이동하는 버그를 신고했다. 자동 재생은 개념 경계에서 `setReveal(0)`을 쓰지만 수동 `moveForward`만 `setReveal(4)`를 쓰는 경로 불일치가 원인이었다. 정본에 순방향 개념 전환은 새 개념의 첫 컷, 역방향 전환은 이전 개념의 마지막 컷이라는 단조 탐색 규칙을 추가하고 수동 순방향 경로를 `setReveal(0)`으로 일치시켰다. `audit:viz --strict`(기존의 짧은 SVG 번호 text 1건은 브라우저 확인 항목), `audit:reading`, `audit:learning --strict --require-registration ai/vllm-serving`, ESLint, production build가 통과했다. Playwright 1440·1000·390·844px에서 `3/11·5/5 → 4/11·1/5` 순방향과 `4/11·1/5 → 3/11·5/5` 역방향을 직접 재현했고 document·Viz overflow 0, console error 0을 확인했다.

## 2026-08-24 · 용어집 없는 canonical graph 보강 · RAG · GPU authoring · CFD

- 대화의 1–1560 용어 목록을 별도 용어집 route로 복제하지 않고, 기존 knowledge graph의 coverage backlog로 사용했다. `KnowledgeConcept.aliases`와 전역 label·alias collision 감사를 추가해 MLA·DeltaNet처럼 표기가 달라도 하나의 canonical concept에 귀속되고, 같은 별칭이 둘 이상의 concept을 가리키거나 canonical label과 충돌하면 build 전에 실패하도록 했다. Graph는 2,453 concepts·3,720 relations, 공개 learning contract는 563개이며 strict graph audit의 invariant failure와 warning은 모두 0이다.
- `ai/rag-pipeline`의 retrieval을 BM25 lexical 후보 생성 → HNSW dense ANN → RRF rank fusion → cross-encoder reranking의 candidate funnel로 보강하고, GraphRAG는 단일 retriever 이름이 아니라 graph construction·provenance·hop budget을 별도로 소유하는 경계임을 명시했다. HNSW 원 논문과 BERT passage reranking 원 논문을 evidence contract에 연결했다.
- `gpu/cuda-kernel-fusion`에 CUDA C++·CUTLASS collective·CuTe layout/atom·Triton blocked program의 책임 층을 분리하는 section과 release gate를 추가했다. 공식 CUTLASS·Triton 문서를 근거로, 특정 DSL 이름을 성능 결론으로 취급하지 않고 target GPU·shape·dtype별 generated artifact·register·traffic·median/p95를 비교하도록 정리했다.
- 목록 소개에만 있고 실제 numbered concepts에는 없던 CFD는 추출 목록의 일부라고 주장하지 않고 별도 gap으로 처리했다. 신규 `gpu/cfd-finite-volume-gpu` 글에 conservation law → finite-volume cell balance → CFL time-step → stencil/GPU memory mapping → verification·validation 흐름, 수식 3개, responsive Viz 2개와 NASA Glenn·OpenFOAM Foundation·NASA LAVA 근거를 등록했다.
- `audit:graph --strict`, `audit:learning --strict`, 변경 글의 `audit:viz`·`audit:formula`·`audit:reading`·`audit:terms`, TypeScript, ESLint, production build가 통과했다. Playwright 1440×1000·390×844에서 세 route를 확인해 document overflow·KaTeX error·console error가 모두 0임을 확인하고 신규 retrieval cards·kernel stack·finite-volume pipeline을 육안 검수했다.

## 2026-08-26 · VLA Embodiment Gap · Local MoE evidence lifecycle

- `ai/vla-embodiment-gap`을 Computer Vision 학습 경로의 신규 정본으로 추가했다. Semantic grounding→3D frame→robot action contract→planner/controller→closed-loop verification의 다섯 경계를 설명하되, monolithic VLA와 hierarchical system 중 하나를 보편 정답으로 두지 않았다. RT-2·ACT·Diffusion Policy·Open X-Embodiment·OpenVLA·Octo·OK-Robot·Qwen-RobotNav·3D Diffuser Actor·Goal2Pixel·TAMP-Nav·RADAR·SO-101과 TMLR Embodiment Gap survey를 self-report/independent/freshness 경계와 함께 등록했다.
- 새 글에 article-owned concept 6개, responsive interactive Viz 2개, 기본 6·심화 4개 exercise, evidence rail 15개와 CitationBlock 14개를 연결했다. 기존 `cnn-task-spatial-contract`, `flow-matching-objective`, `agent-observation-action-loop`를 다시 정의하지 않고 prerequisite로 재사용했다.
- `model-vram-budgeting`을 보강해 MoE의 stored/resident bytes, active token path, request/runtime state를 세 장부로 분리했다. Active parameter는 exact FLOPs·bytes moved가 아니라 활성 경로 규모의 힌트라고 제한하고, Q8·Full Context·prefill/decode·MTP를 exact artifact와 stage measurement로 판정하도록 했다. Qwen3-Next 80B/A3B와 NVIDIA NVFP4 format은 공식 source로 연결했다.
- `docs/editorial-observation-ledger.md`를 만들고 `Qwen3.8-Flash-Next 176B/6B`, active 15B 임계값, Mac Studio 64K 1/10, dual RTX PRO 6000 sweet spot, DGX Spark 평가와 market segmentation을 LMI-001~008 `pending` 관찰로 격리했다. 공식 Qwen3.8-2.4T-A95B artifact가 존재해도 Flash-Next 이름·수치를 확인하지 않는다는 artifact identity 경계를 명시했다. Contract에는 official/theory/self-report/independent/project/experience/rumor 등급, environment fingerprint, promote/reject/supersede 수명주기를 추가했다.
- Claude adversarial review를 세 차례 사용했다. Native 3D·modular counterevidence, rumor leakage 제거, evidence lifecycle wording, 일반 decode와 speculative 용어 분리, sampling·tolerance fingerprint, citation order·survey citation·NVFP4 FP32 scale 지적은 채택했다. 마지막 검토의 “Qwen3.8 2.4T/95B artifact가 fabricated” 지적은 공식 Qwen model card를 다시 열어 기각했다. Survey는 추가 원문 확인으로 단순 preprint가 아니라 TMLR 2026년 8월 논문임을 반영했다.
- `audit:graph --strict`는 2,460 concepts·3,736 relations·564 contracts·invariant failure 0, `audit:learning --strict --require-registration`은 564/564, `audit:formula --strict --require-explicit`은 1,174/1,174, reading/viz/terms/topology 감사와 변경 파일 ESLint, production build(5,369 modules·571 static routes)가 통과했다. `audit:articles --strict`만 저장소 전체의 기존 이관 후보 74개 때문에 exit 1이며 이번 두 글은 경고 목록에 없다.
- Playwright 1440×1000·390×844에서 두 route의 horizontal overflow와 console error/warning이 0임을 확인했다. 공유 lesson flow의 과거 회귀도 `개념 3/11 · 컷 5/5 → 개념 4/11 · 컷 1/5`로 다시 직접 검증했다. Full-page·focused screenshots는 `output/playwright/`에 남겼다.

## 2026-08-28 · 읽기 흐름 · prerequisite 순서 · 안정된 Viz · 출처 경계

- 이번 작업은 사용자가 “Krea 2 설명처럼 채팅에서는 잘 읽히는데 블로그 artifact는 왜 압축돼 보이는가”라고 지적한 데서 시작했다. 원인은 개별 작성자의 문체만이 아니라 기존 계약이 구조·수식·근거·완결성은 강제하면서도 문단의 속도와 독자가 따라가는 서사를 명시하지 않았고, 과거의 150–200줄 목표가 표·칩·긴 복합 제목으로 정보를 압축하는 잘못된 유인을 만들었다는 데 있었다. 줄 수 목표를 제거하고 `claim → 이유 → 작은 예 → 한계 → 다음 질문`, 한 문단 한 생각, 표는 설명 뒤에만 배치, 편집 내부어 남용 금지를 정본 계약과 `CLAUDE.md`에 반영했다.
- 공개 글 569편 전체를 당장 “수동 재작성 완료”라고 선언하지 않았다. `audit-prose-readability.mjs`가 긴 제목·과밀 문단·가운데점 목록·내부 운영어·전환 부족을 route와 source fingerprint 단위로 추적하도록 만들었고, 현재 326개 legacy compression signal을 `prose-readability-baseline.json`에 known inventory로 고정했다. 이후 새 글·변경 글·악화된 글은 strict CI에서 실패한다. 이 baseline은 품질 인증이 아니라 재검토 queue다. 대표적으로 `ai/retrieval-ranking-funnel`은 product-code 예와 retrieval funnel의 원인–결과 서사로, `crypto/paillier-cryptosystem`은 활용 직관→수학→보안 경계 순서로 다시 썼다.
- Article listing은 manifest concat 순서가 아니라 learning contract의 `assumedKnowledge`를 concept owner로 해석한 prerequisite DAG로 stable topological sort한다. 직접 의존하지 않는 글은 manifest 순서를 tie-breaker로 유지하며 cycle과 prerequisite inversion은 `audit-article-reading-order.mjs`가 실패시킨다. Category UI에 `읽기 01` 번호와 학습 순서 설명을 추가했고 전역 검사 결과는 65개 listing·150개 prerequisite edge·cycle 0이다. Route 회귀 테스트의 하드코딩된 `563`도 현재 `ARTICLE_LEARNING` 수와 비교하는 invariant로 바꿔 새 글 추가 때 테스트 숫자를 손으로 맞추지 않게 했다.
- 공통 animated Viz와 lesson-flow Viz는 control row를 고정 높이로 예약하고, 가장 큰 장면 기준 frame을 `min(..., calc(100dvh - 5rem))`로 viewport 안에 제한했다. 내용이 커지면 document와 button을 밀지 않고 stage 내부만 scroll한다. Fixed header가 stage 상단을 가리는 문제도 `scroll-margin-top`으로 보정했다. Playwright 실측에서 desktop 1440×1000의 scene 1→4 frame·controls·각 button bbox 이동은 0px, mobile 390×844 lesson transition은 frame 0px·button y 최대 1px였고 document overflow는 모두 0이었다. 최종 mobile frame은 y=72, bottom=826으로 844px viewport 안에 들어왔다.
- vLLM 글에서 Orca가 근거 없이 나온 것처럼 보인다는 피드백을 원문으로 다시 검증했다. Orca는 실제 OSDI 2022 system이며 iteration-level scheduling과 selective batching을 제안했고, vLLM/PagedAttention 원 논문도 Orca를 baseline과 선행 system으로 다룬다. 사실 오류는 아니었지만 “왜 vLLM 글에 등장하는가”가 빠져 provenance conflation을 만들었다. 본문을 `Orca가 먼저 해결한 scheduling 문제 → vLLM이 공유한 fine-grained scheduling → vLLM이 새로 해결한 dynamic KV-memory 병목`으로 재작성하고, Orca가 vLLM 모듈이 아니며 selective-batching 구현도 현재 vLLM backend와 같지 않다고 명시했다. Sarathi-Serve·FastServe·SGLang/RadixAttention·SpecInfer도 원 논문과 대조해 주장은 유지하되 근거 지도에서 `선행·비교 논문`으로 분리했다.
- ChatGPT식 progressive disclosure 요구를 공용 `ProgressiveDetail`로 구현했다. 기본 화면에는 문제·mechanism·결론·핵심 한계가 이어지는 always-visible spine을 남기고, 증명·실험 조건·구현 차이처럼 첫 독해를 끊는 상세만 질문형 제목과 결론 preview 아래 접는다. 안전 단서나 사실을 뒤집는 조건은 숨기지 않는 규칙을 계약과 reading audit에 추가했다. vLLM Orca 절에서 dogfood했으며 390px에서 닫힌 preview가 보이고 keyboard Enter로 열림, horizontal overflow 0, console error 0을 확인했다. 1440px에서도 접힌 summary가 711px article 폭 안에 안정적으로 렌더됐다.
- 검증: `audit:graph --strict` 2,468 concepts·3,743 relations·invariant 0, `audit:learning --strict --require-registration --all-articles` 569/569, `audit:formula --strict --require-explicit` 1,176/1,176, `audit:order` 65/150, `audit:reading`, `audit:prose`, route regression test, ESLint, TypeScript production build와 576 static route generation이 통과했다. Prose baseline은 vLLM 재검토 후 score가 22→18로 낮아진 새 fingerprint만 승인했다.

### 2026-08-28 · 전역 article shell과 LoRA·Open-R1의 실제 독해 보강

- 다음 재작성 대상을 단순히 prose score 내림차순으로 선택하지 않았다. 진단 출력을 다시 보니 `snapshot`·`receipt`처럼 이 블로그가 실제 기술 개념으로 사용하는 단어도 editorial jargon 점수에 들어가 있었고, 이 신호를 그대로 문장 결함으로 취급하면 정확한 용어를 억지로 지우게 된다. 감사기를 `pacingScore`와 `editorialJargonScore`로 나누고 `--route`와 원인 snippet을 추가해, 긴 문단·목록형 문장과 도메인 용어를 사람이 구분한 뒤 고치도록 바꿨다. 총점은 regression gate로 유지하되 재작성 결정권으로 쓰지 않는다.
- 실제 브라우저에서 LoRA 글을 읽으며 source 파일 밖의 더 큰 원인을 발견했다. 모든 글 앞에 자동 생성되던 `다루는 범위: A · B · C...` 문장은 concept가 많을수록 첫 문단부터 압축 목록이 됐고, 본문 중간의 `ContentBoundary`는 `이 글이 직접 소유하는 내용 / 연결 글에서 재사용하는 내용 / 근거와 한계`를 3열 카드로 동시에 펼쳐 독자의 인과 흐름을 끊었다. 둘 다 편집상 유용하지만 첫 독해의 필수 내용은 아니므로 전역 progressive disclosure로 옮겼다.
- `ArticleOnboarding`은 prerequisite 링크와 읽기 방향만 기본 화면에 남긴다. 정확한 범위는 질문형 disclosure 안에서 한 줄 압축이 아니라 `개념 하나 → 이 글에서 맡는 역할 하나`의 세로 목록으로 보여 준다. `ContentBoundary`도 결론 preview만 보이고, 열었을 때 article ownership·canonical reuse·evidence rule을 단일 열로 읽게 했다. 이 변경은 특정 모델의 문체에 기대지 않고 569개 공개 글 전체의 composition layer에 적용된다.
- `ai/lora-finetuning`은 overview→LoRA→QLoRA→data→practice 다섯 section을 전부 다시 읽었다. rank를 단순 압축률로 오해하는 지점, QLoRA의 저장·연산·학습 정밀도 구분, double-BOS의 발생 경로, adapter 배포 manifest를 문제→mechanism→실전 한계 순서로 분리했다. 부차적인 snapshot default·paired comparison 조건·직렬화 세부·manifest 예시는 `ProgressiveDetail`로 옮기되 결론과 위험 경계는 본문에 남겼다. prose score 40의 route가 현재 finding에서 빠졌다.
- `ai/open-r1`은 overview·SFT·GRPO·reward·data pipeline·evaluation 여섯 section의 긴 복합 문단을 재작성했다. checkpoint 재현과 recipe 재현의 차이에서 시작해 SFT와 on-policy RL, group-relative advantage와 clipped objective, verifier/sandbox, data lineage, sampling evaluation 순서로 읽히게 했다. Open-R1·TRL·DeepSeekMath·DAPO·LightEval의 역할은 서로의 구현으로 오인되지 않도록 출처 경계를 문장 안에 남겼다. prose score 50의 route도 finding에서 빠졌다.
- known prose compression queue는 326→324로 줄었다. 숫자가 작게 줄어든 이유는 이번 round가 두 route를 깊게 고치는 동시에, 이후 모든 route에서 같은 문제가 반복되지 않도록 전역 shell과 진단 방법을 먼저 바로잡았기 때문이다. 324개는 여전히 완료가 아니라 수동 검토 대기열이다.
- Playwright로 LoRA와 Open-R1을 1440px·390px에서 확인했다. 닫힌 상태에서는 서사 spine이 먼저 보이고, LoRA의 범위 disclosure를 모바일에서 열면 concept 역할이 한 열로 펼쳐졌다. 두 route 모두 horizontal overflow 0, console error 0이었고 전역 `audit:reading --strict`는 범위와 편집 경계가 접혀 있다는 새 invariant까지 검사한다. ESLint, 569개 learning contract, 1,176개 formula, 2,468개 concept·3,743개 relation graph, 65개 listing·150개 prerequisite edge, topology, route 회귀 테스트와 production build 576 route가 통과했다.

### 2026-08-28 · Agent Frameworks·XML Prompting 독해 묶음

- 다음 후보는 총점이 가장 높은 Claw 글이 아니라 `pacingScore`가 높은 `ai/agent-frameworks`와 `ai/xml-prompting`으로 골랐다. Claw 상위권은 긴 문단과 함께 `snapshot`·`receipt` 같은 domain vocabulary가 총점을 크게 올리고 있어, 먼저 jargon 오탐이 거의 없는 두 글에서 새 흐름을 dogfood하는 편이 판단을 왜곡하지 않았다. 수정 전 source finding은 각각 score 66(pacing 60)·52(pacing 52)였고, 운영 브라우저의 220자 초과 문단은 29개·31개였다.
- `agent-frameworks`는 환불 요청을 `업무 단계 → 모델이 제안하는 행동 → runtime이 소유하는 상태·복구` 순서로 다시 열었다. 최소 state는 긴 가운데점 문장이 아니라 식별자·판정 근거·외부 효과의 세 목록으로, ReAct는 Decide·Act·Observe·Verify의 네 역할로 분리했다. LangChain과 LangGraph는 경쟁 이름이 아니라 integration/runtime 계층으로 설명하고 State·Node·Edge·checkpoint·replay를 한 판단씩 끊었다.
- Framework 비교에서 현재 기능표의 version caveat, paired failure set·metric, upgrade manifest는 핵심 선택 결론 뒤의 `ProgressiveDetail` 세 개로 옮겼다. 기본 화면에는 “제품 이름보다 실행 책임을 비교한다”, “같은 workflow로 direct baseline과 짝지어 본다”, “version은 실행 계약과 함께 고정한다”는 결론이 남는다. Crash·duplicate resume·migration처럼 결론을 검증할 세부는 질문을 열면 확인할 수 있다.
- `xml-prompting`은 delimiter·serialization·runtime enforcement를 한 문단에 섞지 않고 차례로 분리했다. 최소 문법, 역할 이름, escaping, document identity, example pairing, runtime control flow, parse→schema→domain→policy, retry·XXE hardening, paired format evaluation을 한 문단 한 판단으로 다시 작성했다. 전체 경로는 한 문장 안의 화살표 열거 대신 5단계 ordered list로 바꿨다. 기존 W3C·Anthropic·Python·OWASP 근거와 사실 경계는 바꾸지 않았다.
- 두 route 모두 prose finding에서 빠져 known queue는 324→322가 됐다. Local Playwright 1440×1000에서 220자 초과 문단은 각각 1개로 줄었고, 390×844에서 overflow 0·console error 0이었다. Agent Frameworks는 progressive detail 5개가 기본 open 0이며, 모바일에서 paired-evaluation detail을 직접 열어 crash 조건이 보이고 overflow가 여전히 0인 것을 확인했다.
- 전체 검증은 ESLint, 569개 learning contract, 2,468개 concept·3,743개 relation graph, 1,176개 formula annotation, 62개 article-contract 이관 후보 감사, topology 529 keep·40 split-review, 65개 listing·150개 prerequisite edge, reading/prose strict audit, route regression test와 production build 5,375 modules·576 static route를 통과했다.

### 2026-08-28 · Office Secretary dogfood와 Image·Video LoRA architecture 보강

- 사용자가 지정한 경로는 `js-dogfood/...`였지만 실제 checkout은 `/Users/dylan/ojs-dogfood/ojs-agents/products/office-secretary`였다. 이 repo에는 기존 변경이 있어 읽기 전용 근거로만 사용했다. `CLAUDE_ARTIFACT_ACCURACY_METHODS.md`, `MODEL_SIZE_DECISION.md`와 실험 artifact를 대조해 `contract → observe → typed artifact → independent check → targeted patch → recheck` 반복 흐름을 추출했다.
- 이 흐름은 새 Agent 글로 분리하지 않고 정본 `ai/llm-harness`에 통합했다. Model proposal과 runtime enforcement를 분리한 뒤 operation을 observation selector·deterministic transform·creative artifact·state mutation 네 역할로 나누고, typed observation·effect receipt·독립 validator·targeted repair를 하나의 실행 loop로 연결했다. Anthropic의 agent tool 작성·eval 공식 글을 함께 근거로 달아 self-critique를 independent verification과 같게 취급하지 않도록 했다.
- Office Secretary 수치는 범위를 고정해 기록했다. 해당 fixture에서 raw `qwen36-27b-fp8` strict count는 27/27, `qwen35-9b`는 0/27이었지만 model generation과 FP8 조건이 함께 달라 model size 일반 법칙으로 확장하지 않았다. 같은 slice를 deterministic rendering으로 바꾼 agent path는 27/27과 variant 135/135를 충족하고 model/tool/token 사용이 0이었다. 이 결과는 “더 큰 모델”보다 먼저 deterministic transform으로 옮길 수 있는 operation을 분리하라는 harness 사례로만 사용했다.
- Image·Video LoRA는 기존 `lora-finetuning → latent-diffusion-guidance → in-context-lora` 사이에 architecture bridge가 없어서 새 정본 `ai/image-video-lora-architecture`를 만들었다. 같은 ΔW=BA 수식이라도 image denoiser의 spatial path, video model의 temporal path, audio-video cross-modal path 중 어디를 target으로 잡는지가 학습 능력을 정한다는 순서로 설명한다. Diffusers 공식 LoRA 예제의 U-Net target list는 보편 규칙이 아니라 예제 범위로, LTX-2 config의 target pattern은 해당 model 설정으로 경계를 표시했다. MotionDirector는 appearance LoRA와 motion LoRA 분리의 논문 근거로 사용했다.
- 새 글은 `latent-diffusion-guidance` 다음, `in-context-lora` 앞에 배치했다. `lora-finetuning`과 `in-context-lora`에도 prerequisite/extension 링크를 추가했고, knowledge graph에 host-target map·image target scope·video spatiotemporal scope·appearance/motion separation·clip evaluation contract 및 harness operation-role·artifact-repair 개념과 관계를 등록했다.
- 모바일 static Viz는 처음 검사에서 세 host card가 세로로 쌓여 1,175px가 되었다. 가로 스냅 카드와 desktop 3열 layout으로 수정한 뒤 390×844에서 354×559px, 내부 scroller 316×303.5px, document overflow 0을 확인했다. 1440×1000에서는 711×523px, overflow 0이었다.
- `llm-harness` interactive Viz는 390×844에서 354×754px, 1440×1000에서 711×864px였다. 1번과 4번 scene을 실제로 눌러 비교했으며 frame 크기와 control 5개의 frame-relative top·left·width·height가 동일했다. 따라서 scene 내용 변화가 클릭 위치를 밀지 않고 frame도 viewport 안에 유지된다.
- 검증 receipt: 변경 파일 ESLint, `audit:viz --strict`, route regression test, 공개 570개 learning contract, targeted graph/order/prose/term-density/reading/topology/formula/article-contract 감사, TypeScript와 production build가 통과했다. Build는 5,377 modules와 577 static route를 생성했다. 전역 legacy article audit의 기존 75개 group queue는 이번 변경과 무관한 known baseline으로 남겼고, 새 route 대상 검사는 통과했다.

### 2026-08-29 · 현대 이미지 모델 → Diffusion LLM → World/Physical AI 연결축

- 이번 흐름은 “현대 이미지 모델을 충분히 알아야 그 위에서 월드모델과 Physical AI를 설명할 수 있다”는 요구에서 시작했다. 처음에는 DiT 구조를 한 글에 덧붙이는 방안도 검토했지만, 그것만으로는 `무엇을 보존하는 visual representation인가`와 `실제 제품을 이루는 component system인가`가 섞인다. 반대로 모델 이름별 백과사전을 만들면 기술이 바뀔 때마다 글 전체가 낡는다. 그래서 비교적 오래 남는 네 경계—representation objective, denoiser tensor contract, end-to-end component interface, temporal/action transition—로 학습 축을 다시 잡았다.
- `ai/visual-representation-tokenizers`는 reconstruction latent와 semantic feature를 같은 “visual token”으로 묶지 않는다. LDM의 perceptual autoencoder를 확립된 출발점으로 두고, semantic encoder를 decoder와 결합하는 RAE는 2025년 preprint라는 경계를 유지했다. 두 표현을 world-state로 승격하려면 pixel·retrieval 점수 외에 object permanence, motion, action sensitivity와 downstream policy 성능을 다시 확인해야 한다는 gate를 넣었다.
- `ai/diffusion-transformer-architecture`는 DiT를 “이미지를 쓰는 LLM”이 아니라 noisy latent와 time·condition을 받아 같은 shape의 velocity/noise를 돌려주는 denoiser로 설명한다. Latent patch 수와 dense attention 비용, adaLN 계열 time modulation, text-image single/dual/joint stream, per-NFE kernel 비용과 총 NFE를 순서대로 분리했다. DiT·SD3/MMDiT는 원 논문에, Krea 2의 single-stream·GQA·gated sigmoid attention·SwiGLU·normalization·3D axial RoPE 선택은 2026년 6월 제작사 technical report의 자기보고에만 귀속했다.
- `ai/modern-image-model-stack`은 prompt expander→condition encoder→autoencoder latent→DiT→solver→decoder를 한 request path로 조립한다. Shape가 맞는다는 이유만으로 component가 호환되는 것은 아니므로 latent scale·channel·feature distribution, condition width, prediction target, time convention과 scheduler revision을 하나의 compatibility receipt로 고정했다. Krea 2의 256→512→1024 curriculum과 post-training 세부는 기본 서사를 끊지 않도록 질문형 `ProgressiveDetail`에 넣었고, final single stream을 현대 이미지 모델의 보편 최적 구조로 일반화하지 않았다.
- 사용자가 추가 요청한 `ai/diffusion-language-models`는 image diffusion의 단순 부록으로 처리하지 않았다. AR의 left-to-right factorization과 masked discrete diffusion을 먼저 대비하고, absorbing MASK forward process, weighted masked-token objective, low-confidence remasking, full-sequence 재계산과 KV-cache 한계, Block Diffusion 절충을 독립 arc로 만들었다. MDLM은 NeurIPS 2024, Block Diffusion은 ICLR 2025 근거로 두고, LLaDA·Dream의 결과는 각 preprint·checkpoint·sampler 범위를 넘지 않게 했다. Diffusion LLM의 양방향 수정 능력을 곧바로 physical planning·world transition 능력으로 승격하지 않는 경계도 명시했다.
- 읽기 목록은 topological prerequisite 순서로 실제 UI에 `15 Visual representation → 16 Diffusion Transformer → 17 현대 이미지 stack → 18 Diffusion LLM → 19 Image·Video LoRA → 20 In-Context LoRA`로 배치됐다. 기존 LoRA 글도 modern stack과 DiT를 선수지식으로 읽도록 연결했다. Article·evidence·editorial ownership·learning contract·knowledge graph CRUD를 같은 반복에 수행해 공개 글은 574개, graph는 2,491 concepts·3,787 relations가 됐고 새 글은 각 기본 6·심화 4문제를 가진다.
- 첫 prose audit는 현대 stack 12점, DiT 6점, Diffusion LLM 6점의 압축 신호를 잡았다. 긴 복합 제목을 줄이고 한 문단 한 판단으로 다시 썼으며, 구조명·학습 단계의 세부 목록은 펼쳐 읽는 설명으로 옮겼다. 재감사에서 새 네 글은 모두 finding에서 빠졌고 known legacy queue도 324→321로 줄었다. 새 글 4개만 대상으로 한 article-contract 감사도 이관 후보 0개다.
- Viz는 내용 길이가 frame과 버튼을 밀지 않게 다시 측정했다. Mobile 390×844에서 custom figure는 visual representation 816.98px, modern stack 798.98px, DiT 739.13px, Diffusion LLM 754px로 모두 viewport보다 작다. 긴 static lane은 frame 안에서만 scroll한다. Diffusion LLM scene 01→04 전환 전후 control의 frame-relative x·y·width·height는 0px 변화였고 document overflow·KaTeX error·console warning/error는 모두 0이었다. Krea 2 progressive detail도 desktop과 mobile에서 닫힌 preview→열린 상세를 직접 확인했다.
- 검증은 `audit:graph`, 네 route의 `audit:learning`, `audit:formula --require-explicit`, `audit:viz`, `audit:reading`, `audit:order`, `audit:prose`, `audit:terms`, `audit:topology`, route regression test와 새 글 대상 `audit:articles`를 통과했다. 변경 파일 ESLint와 production build도 통과했으며 5,385 modules와 static public route 581개, 404 fallback을 생성했다. 1440×1000·390×844에서 네 route를 실제 browser로 렌더링하고 full-page/focused screenshots를 `output/playwright/`에 남겼다.

### 2026-09-11 · Qwen3.8-Flash-Next 아키텍처 신규와 직전 회차 게이트 정리

- 블로그에 Qwen3.6-27B 3부작은 있지만 2026-08 공개된 Qwen3.8 계열이 전무해 `ai/qwen38-flash-next-architecture`를 새로 썼다. 사용자가 "1편씩 순차"를 택했으므로 Flash-Next 아키텍처 한 편만 끝까지 마무리하고, Flash-Next 서빙 런타임과 Qwen3.8-27B 편은 착수하지 않았다.
- 근거는 공식 config.json(48 layer_types·num_experts 512·indexer_budget 2048·hc_count 4·ple_layer_ids)과 가중치 색인의 total_size 359,999,963,128 바이트, 그리고 huggingface/transformers의 `qwen4_exp` reference 구현이다. 이 글은 `ai/` 카테고리에서 처음으로 `codebase/` 스냅샷을 pin 했다. `modular_qwen4_exp.py`와 `configuration_qwen4_exp.py`를 커밋 f62dc9bf2c90 기준으로 고정하고 `codeRefs` 7개·`CodeViewButton` 7개로 indexer·gated residual·PLE·decoder layer의 실제 계산 경로를 열람하게 했다. contract 2.3의 코드 근거 요구를 개념 글에도 적용한 첫 사례다.
- 본문은 배치(선형 36·희소 12) → 선택(압축 블록 색인과 예산 2048→블록 512→자리 2051) → 배선(hc_count 4·hc_lowrank 320) → 어휘 보강(해시 n-gram 3.2억 행·512억 파라미터·95.4 GiB, 토큰당 16행) → 파라미터 회계(backbone 125.5B·조회 표 51.2B·활성 약 58억) → 요청 상태(토큰당 K/V 24 KiB·indexer key 3 KiB·고정 108 MiB) 순서다. 파라미터·상태 byte는 전부 공개 config의 텐서 모양과 dtype으로 센 논리값임을 본문과 ownership evidence rule에 명시했다.
- 선행 논문은 Native Sparse Attention(2502.11089)과 Hyper-Connections(2409.19606) 둘만 넣고, 각각 "QSA가 다르게 놓인 지점"과 "갈래 4·랭크 320이 최적이라는 근거는 없음"을 비주장으로 적었다. 공개 자료 일부가 언급하는 optimizer 관련 주장은 공식 model card·config에서 확인되지 않아 본문에 넣지 않았다.
- Viz 6개는 모두 `VizFrame + useAnimatedScenes` 장면형으로 새로 그렸다. 브라우저 검수 중 두 건을 고쳤다. QSA 그림의 꼬리 토큰 상자가 마지막 블록의 index key와 겹쳐 있어 완전한 블록 7개와 미완성 꼬리를 분리했고, 파라미터 그림은 칸 하나가 expert 8개인데 11개를 칠해 활성 수를 왜곡하고 있어 512칸 격자에서 정확히 10칸만 칠하도록 바꿨다.
- 직전 회차가 남긴 `gpu/consumer-gpu-moe-communication-gap`의 미완료 게이트를 함께 닫았다. learning contract가 없어 `audit:learning --all-articles`가 실패하고 있었으므로 concept 7개(clamshell 배치·밀도와 대역폭 분리·소비자 GPU 인터커넥트 후퇴·MoE와 dense의 민감도 차이·비공식 개조 지원 경계·통신 병목에서의 병렬화 전환·용량 대 통신 판단)와 기초 6·심화 4문제, 근거 지도를 등록했다. prose baseline은 본문 변경 없이 fingerprint만 어긋나 있었고 score 36은 그대로 두고 fingerprint만 맞췄다. 두 글 모두 topology `keep` 결정과 fingerprint를 등록했다.
- 검증: `audit:learning --strict --require-registration --all-articles` 648개 통과, graph·formula·reading·order·prose·terms 통과, `audit:viz --strict` ERROR 0(REVIEW 46), tsc·ESLint·production build 통과(655 static route). Playwright 1440×1000·390×844에서 horizontal overflow 0·console error 0을 확인하고 Viz 6개의 마지막 장면과 CodeSidebar 열람을 직접 캡처해 `output/playwright/qwen38-*.png`에 남겼다. topology 전역 감사에는 이번 변경과 무관한 기존 stale-decision 48건이 남아 있다.

### 2026-09-11 · 비전 시리즈 1편 · DINOv3 자기지도 백본

- 사용자가 확정한 비전 5편 대기열의 첫 글로 `ai/dinov3-self-supervised-backbone`을 썼다. 저장소에 DINO 계열 정본이 0건이었고 기존 `visual-representation-tokenizers`는 DINO를 스쳐가는 참조로만 언급한다. `ai-practical-cv`의 `vision-transformer` 바로 뒤에 배치했다.
- 글의 축은 "라벨이 없는데 무엇을 정답으로 삼았고, 오래 학습할 때 무엇이 무너졌으며, 어떻게 붙잡았는가" 하나다. 이미지 수준 목표(EMA teacher 크롭 분포 정합)와 패치 수준 목표(가린 자리의 teacher 분포)를 먼저 세우고, 두 목표의 방향 차이가 만드는 dense feature 붕괴를 정의한 뒤, 패치 유사도 행렬을 기준 teacher와 맞추는 Gram anchoring으로 닫는다. 사후 해상도 적응과 증류 계열, 얼린 backbone 평가 조건이 뒤를 받친다.
- 코드 근거는 `facebookresearch/dinov3` 커밋 11c58638의 `gram_loss.py`·`dino_clstoken_loss.py`·`ibot_patch_loss.py`·`koleo_loss.py`·`dino_head.py`를 `codebase/dinov3`에 pin 하고 codeRefs 5개로 열람한다. Qwen3.8 글에 이어 `ai/` 카테고리의 두 번째 소스 스냅샷이다. 구현과 논문 표기가 다른 지점(Frobenius 제곱 대신 MSE, 음수 유사도 절단 옵션)은 본문과 주석에 그대로 적었다.
- 수치는 공개 기술 보고서 값만 썼다. ViT-7B의 6.7B·4,096차원·40블록·32 head·패치 16·register 4, LVD-1689M의 16억 8,900만 장, 배치 4,096과 100만 스텝, Gram anchoring 시작 시점 100만 스텝과 1만 스텝 갱신, 해상도 적응 1만 스텝(global 512·768 / local 112~336), 증류 계열 21M~0.8B가 그것이다. 붕괴와 개선은 저자 자기보고로 표시하고 모든 자기지도 학습의 일반 법칙으로 확대하지 않았다.
- 같은 이름의 다른 개념을 구분했다. 여기서의 self-distillation은 EMA teacher의 출력 분포를 목표로 쓰는 손실 항이고, 기존 `ai/self-distillation`의 자기증류는 생성물을 데이터로 승격하는 절차의 문제다. 본문에서 경계를 명시하고 링크했다.
- 카탈로그 병합에서 문제를 하나 고쳤다. `articlesPractical.ts`는 지역 배열 여러 개를 `practicalArticles`로 spread 하는데 병합기는 export 된 배열만 보므로 `after: vision-transformer`가 무시되고 파일 끝에 append 됐고, 손으로 옮기면 다음 병합에서 중복 삽입됐다. `cvArticles`를 export 로 바꿔 병합기가 그 배열을 인식하게 하고 중복을 제거했다. 이제 재병합이 제자리에서 replace 된다.
- 검증: learning·graph·formula·reading·order·prose·terms 통과, `audit:viz --strict` ERROR 0, topology `keep` 결정과 fingerprint 등록, tsc·production build 통과(656 static route). Playwright 1440×1000·390×844에서 overflow 0·console error 0을 확인하고 Viz 6개의 마지막 장면과 CodeSidebar 열람을 `output/playwright/dinov3-*.png`에 남겼다.

### 2026-09-11 · 비전 시리즈 2편 · SAM 3 개념 프롬프트 분할

- `ai/sam3-promptable-concept-segmentation`을 `ai-vision`의 `vision-task-spatial-contracts` 뒤에 추가했다. 저장소에 SAM 계열 정본이 0건이었다. 1편 DINOv3와 달리 이 글의 선수 개념(공간 계약·visual grounding)이 `ai-vision`에 있어 subcategory를 다르게 잡았다.
- 글의 축은 "프롬프트 단위가 자리에서 이름으로 바뀌면 무엇이 새로 필요한가"다. 개념 존재 판단이 새 부담으로 생기고, 그 부담을 전용 토큰으로 분리해 최종 점수를 `p(존재)·p(매칭|존재)`의 곱으로 만들며, 평가도 `cgF1 = 100·pmF1·IL_MCC`처럼 곱으로 채점한다는 하나의 논리로 연결했다. 더하기가 아니라 곱하기인 이유를 Viz로 직접 비교했다.
- 코드 근거는 `facebookresearch/sam3` 커밋 660a5e9e의 `decoder.py`·`encoder.py`를 pin 하고 codeRefs 2개로 존재 토큰 정의·레이어별 logit·융합 인코더를 열람한다. 존재 토큰이 self-attention에는 질의 앞에 붙고 cross-attention mask는 열어 두는 배선까지 주석으로 달았다.
- 수치는 논문 값만 썼다. 고유 명사구 400만 개, 존재 토큰 ablation의 종합 점수 +1.5·존재 상관계수 +0.05, 자동 검수자 투입 시 처리량 약 2배가 그것이다. 전부 저자 자기보고로 표시했고 "기존 시스템의 두 배"는 저자들이 정의한 지표·벤치마크 위의 값이라는 경계를 본문과 ownership에 적었다.
- 데이터 엔진 절에서는 자동 검수자와 학습 대상이 실수를 공유할 때 생기는 순환 위험을 따로 다뤘다. 평가 구간에만 사람이 여러 명 붙는 구성이 그 순환을 끊는 장치라는 점을 Viz의 마지막 장면으로 보여 준다.
- 검증: learning·graph·formula·reading·order·prose·terms 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint 등록, tsc·build 통과(657 static route). Playwright 1440×1000·390×844에서 overflow 0·console error 0, Viz 6개 마지막 장면을 `output/playwright/sam3-*.png`에 남겼다.

### 2026-09-11 · 비전 시리즈 3편 · 이미지 임베딩 파이프라인

- `ai/image-embedding-pipeline`을 `ai-practical-embedding`의 `embedding-serving-contract` 뒤에 추가했다. 기존 임베딩 글 4개(`embedding-evaluation`·`sentence-embeddings`·`bi-encoder-retrieval`·`embedding-serving-contract`)는 이미지 언급이 0회인 텍스트 전용이었다.
- 이 글은 논문 해설이 아니라 실무 계약 글이다. 축은 "품질은 백본 이름이 아니라 그 앞뒤 결정에서 갈린다" 하나이고, 전처리(무엇을 버리는가) → 풀링(어느 칸을 합치는가) → 거리(의미가 아닌 성분이 섞이는가) → 지문(재색인 범위) → 평가(정답 정의와 분할) 순서로 닫는다.
- 코드 근거는 transformers 커밋 f62dc9bf2c90의 `image_processing_dinov3_vit.py`·`modular_dinov3_vit.py`다. 전처리 기본값과 `rescale → resize → normalize` 순서 고정, 그리고 `cat([cls_token, register_tokens, patch_embeddings])`와 `pooled_output = sequence_output[:, 0, :]`를 그대로 인용해 "패치 평균 시 앞의 1+R칸을 자르지 않으면 조용히 잘못된다"는 실무 함정을 코드로 고정했다.
- 기존 정본과 겹치지 않도록 범위를 좁혔다. ANN 색인은 `vector-search-and-ann-indexes`, 서빙 계약은 `embedding-serving-contract`, 다중 정답 지표는 `embedding-evaluation`, 후보·재순위 분리는 `retrieval-ranking-funnel`이 소유하고 이 글은 사진이 벡터가 되는 구간만 다룬다. 지문 개념도 기존 색인 생성 기록 위에 이미지 고유 항목(전처리·풀링) 두 개를 더한 것으로 정의했다.
- 카탈로그 병합 함정이 재발해 `embeddingArticles`도 export 로 바꿨다(`cvArticles`와 같은 이유).
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint 등록, tsc·build 통과(658 static route), Playwright 1440·390 overflow 0·error 0.

### 2026-09-11 · 비전 시리즈 4편 · 이미지·텍스트 대조 사전학습

- `ai/image-text-contrastive-pretraining`을 `ai-practical-embedding`의 3편 뒤에 배치했다. 기존 `contrastive-learning`은 같은 이미지의 두 변형을 다루는 일반 SSL 글이고 CLIP·InfoNCE 언급이 0건이었다. 짝의 한쪽이 문장일 때 달라지는 부분만 이 글이 소유한다.
- 축은 "같은 유사도 행렬을 어떻게 읽을 것인가" 하나다. 행 정규화 소프트맥스와 칸 단위 시그모이드를 같은 N×N 행렬 위에서 대비하고, 그 수학적 차이가 배치 크기·분산 통신·필요한 보정 항으로 이어지는 경로를 따라간다.
- 코드 근거는 transformers 커밋 f62dc9bf2c90의 `modeling_clip.py`·`modeling_siglip.py`다. `cross_entropy(logits, arange(n))` 한 줄과 `logsigmoid(m1_diag1 * logits)`, 그리고 `logit_scale`만 있는 쪽과 `logit_scale`·`logit_bias` 둘 다 있는 쪽의 차이를 그대로 인용해 편향 항의 존재 이유를 코드로 고정했다.
- 배치 관련 수치는 SigLIP 논문의 자기보고로 표시했다(백만까지 키워도 이득 포화, 3만 규모면 충분, 작은 배치에서 시그모이드 우위). 두 손실의 우열을 주장하지 않고 "무엇을 제약으로 두느냐가 다르다"로 닫았다.
- zero-shot 절에서는 문장 틀·이름 표기 선택이 평가 집합을 보며 이뤄지면 그 조정 자체가 학습이라는 점과, 대규모 웹 수집에서 평가 데이터 중복 확인이 어렵다는 점을 한계로 적었다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, tsc·build 통과(659 static route), Playwright 1440·390 overflow 0·error 0. 이 글은 closure가 작아 topology 휴리스틱에 걸리지 않았지만 결정과 fingerprint는 함께 등록했다.

### 2026-09-11 · 비전 시리즈 5편(종결) · 비전 백본 선택

- `ai/vision-backbone-selection`을 `ai-practical-cv`의 DINOv3 뒤에 배치해 5편 시리즈를 닫았다. 앞 네 글에서 세운 개념(얼린 평가·캡션 감독·개념 분할·임베딩 지문)을 선택 기준으로 묶는 캡스톤이다.
- 축은 "순위표가 아니라 세 축의 교집합" 하나다. 학습 목표가 남긴 능력 → 과제가 요구하는 능력 → 배포가 감당할 비용으로 후보를 좁히고, 조건을 맞춘 30분 실측으로 결정하며, 교체 비용까지 더해 판단 순서를 고정한다.
- 계열 비교는 정성 요약임을 명시했다. 자기지도·캡션 정렬·분할 감독 세 계열의 능력 프로필은 각 원 논문의 자기보고를 네 축으로 요약한 것이고 특정 두 모델의 우열 판정이 아니라는 규칙을 ownership에 적었다. 선택 점수 식도 판단을 구조화하는 제안이지 검증된 공식이 아님을 표시했다.
- 이 글은 codebase 스냅샷을 두지 않았다. 특정 오픈소스의 동작을 추적하는 글이 아니라 판단 절차를 다루는 글이라 contract 2.3의 코드 근거 요구 대상이 아니다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, tsc·build 통과(660 static route), Playwright 1440·390 overflow 0·error 0.

**비전 5편 시리즈 종결 요약**: DINOv3(자기지도 백본) → SAM 3(개념 프롬프트 분할) → 이미지 임베딩 파이프라인 → 이미지·텍스트 대조 사전학습 → 백본 선택. 저장소에 0건이던 SAM·DINO 정본과 이미지 전용 임베딩 실무 글이 채워졌고, `ai/` 카테고리에 처음으로 codebase 스냅샷 pin 패턴(4개 글)이 자리 잡았다.

### 2026-09-11 · 파인튜닝 다중 부품 VRAM

- 사용자가 지목한 공백(추론과 달리 학습에서는 text encoder·VAE·video encoder까지 같이 띄워야 한다)을 `ai/multi-component-finetuning-vram`으로 채웠다. `ai-generative`의 `image-video-lora-architecture` 뒤에 배치했다. 기존 `training-memory-budget`은 단일 모델 회계만, `image-video-lora-architecture`는 VRAM 언급이 0회였다.
- 축은 "동결은 배우지 않는다는 뜻이지 없어도 된다는 뜻이 아니다"다. 상주 집합을 네 갈래로 나누고, 부품별 원장을 세우고, 어댑터가 줄이는 항이 하나뿐임을 역전파 경로로 설명한 뒤, 사전계산으로 부품을 내리는 기법과 초과 원인 판정 순서로 닫는다.
- 코드 근거는 diffusers 커밋 82f175e0의 `train_text_to_image_lora.py`다. `unet/vae/text_encoder.requires_grad_(False)` 직후 셋 다 `.to(accelerator.device, dtype=weight_dtype)` 하는 부분과, 학습 루프가 매 스텝 `vae.encode`·`text_encoder`를 호출하는 부분을 인용해 "동결해도 상주해야 하는 이유"를 코드로 고정했다.
- 수치는 예시 구성임을 본문·ownership 양쪽에 표시했다. 가중치 합 14.8 GB 중 text encoder가 9.4 GB, 어댑터 관련 항은 0.14 GB로 1% 미만, 24 GB 장치에서 activation 여유 약 9 GB라는 계산이 글의 결론을 만든다. 텐서 합은 하한이며 할당기 단편화와 커널 작업 공간이 빠져 있다는 경계도 적었다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·build 통과(661 static route), Playwright 1440·390 overflow 0·error 0.

### 2026-09-11 · 하드웨어 비교 1편 · 가속기 벤더 비교

- 사용자가 요청한 하드웨어 비교 트랙의 첫 글로 `gpu/ai-accelerator-vendor-comparison`을 `hw-compute`의 `hw-gpu-comparison` 뒤에 추가했다. 저장소에 AMD Instinct·Intel Gaudi 언급이 0건이었고 기존 GPU 비교 글은 NVIDIA 제품 계열 안의 비교였다.
- 스펙표 비교 대신 네 축(메모리·링크·폼팩터·소프트웨어)으로 구조를 세웠다. 축이 독립이 아니라 앞이 뒤를 좁히는 종속 관계라는 점이 글의 뼈대다. 용량은 나눌지를, 대역폭은 토큰당 시간 하한을 정한다는 분리가 첫 축이고, 나눠야 할 때 비로소 링크 철학(전용 스위치·메시·패키지 내장 이더넷)이 성능을 정한다.
- contract 2.2.1을 따라 스펙 숫자는 기준일(2026-09-11)과 출처를 박은 스냅샷으로만 두고, 연산 성능 수치는 정밀도 정의와 측정 조건이 벤더마다 달라 아예 표에 넣지 않았다. 순위 판정에 쓰지 않는다는 규칙을 ownership evidence에 적었다.
- 기존 정본과의 경계: NVIDIA 제품 계열 비교는 `hw-gpu-comparison`, 링크 대역폭 공식은 `gpu-interconnects`, 랙 전력·냉각은 `hw-power-cooling`, MoE 통신 민감도는 `consumer-gpu-moe-communication-gap`이 소유하고 이 글은 벤더가 갈라지는 지점만 다룬다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·build 통과(662 static route), Playwright 1440·390 overflow 0·error 0.

### 2026-09-11 · 하드웨어 비교 2편 · 서버 CPU 제품군

- `gpu/server-cpu-lineup-comparison`을 `hw-compute`의 `hw-server-vs-desktop` 뒤에 추가했다. 저장소에 EPYC·Xeon·Threadripper를 같은 축에서 비교하는 정본이 없었고, 사용자가 지목한 "제품별 비교"의 CPU 쪽을 담당한다.
- 축은 "코어 수는 계열을 가르지 못한다"다. 가속기 서버에서 CPU가 맡는 일이 연산이 아니라 데이터 공급과 장치 연결이므로, 레인 예산 부등식(Σ n_d·ℓ_d ≤ S·L_cpu)과 메모리 채널이 실제 선택 기준이 된다는 논리로 이어진다. 가속기 8장·NIC 2장·NVMe 4개 구성이 176레인을 요구해 소켓당 128레인을 넘는다는 계산이 글의 중심 예다.
- 기존 정본과 분리: 채널 대역폭·ECC·DIMM 전기 부하는 `hw-memory`, PCIe 공식과 토폴로지는 `gpu-interconnects`, NVMe 경로 레인은 `hw-nvme-storage`, 서버·데스크톱 운영 차이는 `hw-server-vs-desktop`이 소유하고 이 글은 그 값들을 CPU 계열 판정에 적용하는 부분만 다룬다.
- contract 2.2.1에 따라 계열별 레인·채널은 기준일(2026-09-11)을 박은 대표값으로만 두고 개별 제품의 성능 비교나 벤치마크는 주장하지 않는다고 ownership에 적었다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·build 통과(663 static route), Playwright 1440·390 overflow 0·error 0.

### 2026-09-11 · 하드웨어 비교 3편 · 현장 준비 조건

- `gpu/datacenter-site-readiness`를 `hw-infra`의 `hw-power-cooling` 뒤에 추가해 하드웨어 트랙을 닫았다. 사용자가 지목한 항목 중 저장소에 0건이던 것들(블로워 등 카드 냉각 타입 비교, 바닥 하중, 내진)을 이 글이 담당한다.
- 축은 "서버 사양서 밖에서 막힌다"다. 확인 주체가 IT와 설비로 갈려 서버 쪽 숫자와 건물 쪽 숫자가 만나지 않는 것이 원인이라는 진단에서 시작해, 냉각 방식 → 전력 사이징 → 바닥 하중 → 내진 순서로 계산 가능한 형태를 만들고, 마지막에 "바꾸기 어려운 제약부터 확인한다"는 역순 절차로 닫는다.
- 계산 두 개가 글의 중심이다. 회로 용량은 지속 부하 합에 여유율을 곱하고 경로 분담률로 나누며, 이중 급전을 절반씩 설계하면 한쪽 상실 시 남은 경로가 두 배를 받아 차단된다는 점을 명시했다. 하중은 같은 무게를 면적과 접지점 수로 각각 나눠(1,400 kg / 0.72 m² ≈ 1,944 kg/m², 접지점당 350 kg) 두 허용치와 비교한다.
- 내진은 공개 시험 사양의 수평 0.8 g·수직 1.0 g 조건을 인용하되, 요구 등급과 인정되는 고정 방식은 지역 건축 기준이 정하며 이 글이 규정 해석을 대신하지 않는다고 본문·ownership에 적었다. 하중·전력 숫자도 계산 방법 예시임을 명시했다.
- 기존 `hw-power-cooling`과의 경계: 랙 단위 전력 분배·발열 계산·기구 점검 체크리스트는 그 글이 소유하고, 이 글은 장비를 들이기 전 건물 쪽에서 확인할 물리 조건만 다룬다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·build 통과(664 static route), Playwright 1440·390 overflow 0·error 0.

**하드웨어 3편 트랙 종결**: 가속기 벤더 비교 → 서버 CPU 제품군 → 현장 준비 조건. 사용자가 요청한 제조사·제품별 비교, 전력(최대·일반), 발열, 냉각 타입, 내진·하중이 모두 정본을 갖게 됐다.

### 2026-09-11 · SaaS 섹션 신설 1편 · 엣지 요청 방어 파이프라인

- 사용자 지시대로 8번째 최상위 카테고리 `saas`("SaaS / Infra Services")를 신설하고 하위 3개(Edge Security·Always-on Delivery·Private Access)를 선언했다. 첫 글은 `saas/edge-request-defense-pipeline`이며 나머지 둘은 이어지는 두 편이 채운다.
- 축은 "막는 위치가 앞일수록 비용이 싸다"는 비용 기울기 하나다. 패킷 층(아는 것: 주소·포트·플래그) → 연결 층(클라이언트 소프트웨어 특징) → 요청 층(경로·헤더·본문)으로 갈수록 정확해지지만 한 건당 비용이 커지므로, 값싼 층이 최대한 걸러 내는 배치가 설계 목표라는 논증이 여섯 절을 관통한다.
- 커널 앞단 폐기와 표본 기반 지문 규칙 생성, 연결 지문(첫 협상 메시지·프로토콜 설정 프레임), 점수·임계 배분, 오리진 우회 차단을 각각 한 절로 두고, 임계 선택은 총비용 식 `C(τ) = c_fp·FP(τ) + c_fn·FN(τ)`로 고정했다. 최적 임계가 모델 성능이 아니라 두 단가의 비율에서 나온다는 점이 마지막 절의 "경로마다 다른 강도"로 이어진다.
- contract 2.2.1에 따라 사업자 내부 구조는 공개 기술 문서에 적힌 범위까지만 서술하고 기준일(2026-09-11)을 본문 인용에 박았다. 코어 하나로 초당 천만 패킷 이상이라는 처리량은 자기보고 값이며 모든 구성에서 재현되지 않는다고 명시했다.
- 기존 정본과의 경계: 핸드셰이크 내용은 `p2p/tls-fundamentals`, 요청 수를 세는 알고리즘과 분산 집계는 `ai/rate-limiting-and-reliability-patterns`, 안에서 바깥으로 거는 연결의 원리는 `p2p/nat-traversal`, 전달 코드 무결성은 `blockchain/webcat-frontend-integrity`가 소유하고 이 글은 그 요소가 엣지 방어의 어느 층에 놓이는지만 다룬다.
- 브라우저 검증에서 잡은 실제 결함 2건: RequestViz의 "오리진" 라벨이 세 번째 처분 박스와 겹쳐 상단 흐름 표기로 옮겼고, SignalViz의 분포 라벨("사람"·"자동화"·"겹치는 구간")이 곡선 외곽선 위에 얹혀 세 개 모두 곡선 안쪽으로 내렸다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·eslint·build 통과(666 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

### 2026-09-11 · SaaS 2편 · 무중단 전달

- `saas/anycast-delivery-continuity`를 `saas-delivery`의 첫 글로 추가했다. 저장소에 애니캐스트·BGP·헬스체크·드레이닝 정본이 0건이었고, 사용자가 요청한 "끊김없이 제공하는 방식"의 정본을 이 글이 맡는다.
- 축은 "무중단은 고장이 없는 상태가 아니라 고장이 짧은 상태"다. 장애 시간을 감지·이동·되돌리기 세 구간으로 분해하고, 경로 층(애니캐스트)과 서버 층(해시 분배)의 장치가 가운데 구간만 줄인다는 점에서 검사 설계와 변경 절차가 나머지 두 구간을 맡아야 한다는 논증으로 이어진다.
- 산술 두 개가 중심이다. 재해시 비율은 나머지 연산 (n−1)/n 대 일관 해싱 1/n이며, 연속한 두 수가 서로소라는 성질에서 나온다는 근거까지 적었다. Viz는 연결 9개·서버 3대로 6/9 대 3/9가 정확히 맞아떨어지게 구성했다. 피해량은 `B = f·(t_detect + t_rollback)`로 두어 단계를 잘게 나누는 것보다 되돌리기 자동화가 큰 구간이 있음을 보였다.
- 근거: Wei·Heidemann(IEEE TNSM 2018)의 애니캐스트 안정성 측정(약 1% 불안정, 연결 지향 약 0.15%, 불안정 조합 80%가 일주일 이상), Maglev(NSDI 2016), Cloudflare Unimog 공개 문서(칸마다 현재·직전 담당을 두는 되넘김, 부하 제어 루프), 건강 지표 매개 배포 문서(오류율 0.1% 미만 같은 기준 예시). 측정 대상이 루트 DNS 배치라 상용 CDN에 일반화하지 않는다는 경계를 본문·ownership 양쪽에 적었다.
- 기존 정본과의 경계: 중복 구성·장애 조치 일반론은 `ai/rate-limiting-and-reliability-patterns`, 복제본 분배는 `ai/llm-serving-ops`, 애니캐스트의 공격 흡수 용도는 `saas/edge-request-defense-pipeline`이 소유한다.
- 브라우저 검증에서 잡은 실제 결함 3건: AnycastViz의 캐치먼트 띠가 지점 철수 장면에서 가운데가 빈 채로 남아 "양옆으로 흡수"라는 본문과 어긋나 좌표표로 재작성했고, GateViz의 네 번째 행이 하단 주석과 겹쳐 행 간격을 줄였으며, AnycastViz 주석의 "해당 위치에서는 80%"가 논문의 "불안정한 조합의 80%"를 잘못 옮겨 정정했다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·eslint·build 통과(667 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

### 2026-09-11 · SaaS 3편 · 사설 접근

- `saas/private-access-inbound-closure`를 `saas-access`의 첫 글로 추가해 SaaS 섹션 세 축을 모두 채웠다. 사용자가 요청한 "VPN 등을 제공하는 방식"의 정본을 이 글이 맡는다.
- 축은 두 개다. 연결 방향을 뒤집어 인터넷에서 두드릴 표면을 없애는 축과, 부여 단위를 자원으로 좁히고 요청마다 판정해 통과 기준을 네트워크 위치에서 떼어 내는 축이다. "앞의 축만 있으면 문 없는 넓은 방, 뒤의 축만 있으면 두드릴 문이 남는다"가 결론 문장이다.
- 사고 이후의 노출 크기를 `R_net = |H|·p` 대 `R_res = |G_u|`로 두어, 자원 단위 부여가 줄이는 것은 인증 강도가 아니라 뚫린 뒤 닿을 수 있는 대상의 수임을 명시했다. 이 구분이 "이 선택은 인증 설계가 아니라 피해 범위 설계"라는 절의 결론을 만든다.
- 구현 둘을 각각 한 절로 뒀다. 역방향 커넥터는 들어오는 규칙이 0개가 되는 대신 커넥터와 그 자격 증명이 새 신뢰 지점이 되고, 통로가 닿는 범위를 제한하지 않으면 네트워크 단위 부여와 같아진다는 점까지 적었다. 사설 엔드포인트는 인터넷 비경유·주소 겹침 무관·단방향이라는 세 성질과 승인·정책 두 단계를 다뤘다.
- 근거: BeyondCorp(;login: 2014), Cloudflare Tunnel 커넥터 공식 문서, AWS PrivateLink 개념 문서. 제품별 세부는 공개 문서 범위까지만 서술하고 자격 증명 수명·판정 신호의 구체 값은 권고하지 않는다고 ownership에 적었다.
- 기존 정본과의 경계: 인증과 인가의 구분·자격 증명 생애주기는 `isms-aml/isms-auth-management`, 피해 반경과 최소 권한은 `ai/agent-control-boundaries`, 나가는 연결이 인바운드 없이 성립하는 원리는 `p2p/nat-traversal`이 소유한다.
- 브라우저 검증에서 잡은 실제 결함 3건: EndpointViz의 "제공자 내부망" 주석이 네트워크 프레임 하단과 겹쳐 프레임 높이와 인터페이스 위치를 재배치했고, GateViz의 네 번째 행이 활성 상태인데도 비활성 색으로 그려져 전용 색을 줬으며, ReachViz의 박스 라벨이 폭에 꽉 차 문구를 줄였다.
- 3편을 넣으면서 앞선 두 편의 topology fingerprint가 stale이 된 것도 함께 갱신했다(브라우저 검증 수정이 지문 계산 뒤에 들어갔기 때문).
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint(saas 3편 모두 clean), tsc·eslint·build 통과(668 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

**SaaS 섹션 신설 트랙 종결**: 엣지 요청 방어 → 무중단 전달 → 사설 접근. 사용자가 지시한 "cloudflare·aws 등이 내부적으로 어떻게 봇·공격을 막고 끊김없이 하드웨어·VPN을 제공하는지"가 세 정본으로 나뉘어 채워졌다. 남은 백로그는 온프레미스 쿠버네티스 토큰 라우팅 1건이다.

### 2026-09-11 · 백로그 5번 · 온프레미스 쿠버네티스 추론 인프라

- `ai/onprem-k8s-inference-platform`을 `ai-llm-serving`의 `llm-serving-ops` 뒤에 추가해 사용자가 지시한 마지막 백로그를 닫았다. 저장소 전수 검색에서 KServe·Ray Serve·LeaderWorkerSet·Gateway API Inference Extension·InferencePool 언급이 0건임을 먼저 확인했다.
- 기존 정본과 겹치지 않도록 범위를 좁혔다. `ai/disaggregated-prefill-decode-serving#routing`이 이미 복제본 라우팅 규칙(shortest queue·prefix affinity·cache-aware)을 소유하므로, 이 글은 **그 규칙이 쿠버네티스 안에서 설 자리**만 다룬다. `ai/llm-serving-ops#k8s-gpu-fleet`이 소유하는 "요청된 Pod에서 Ready capacity까지"와도 분리했다.
- 축은 "온프레미스는 총량이 고정이라 배치가 곧 정책"이다. 게이트웨이 책임 분해 → 기본 서비스 추상의 지표 맹점과 엔드포인트 선택 확장점 → 파드 묶음을 복제 단위로 다루는 추상 → 고정 총량의 재배분 → 인계되지 않은 항목 순으로 이어진다.
- 갱신 중 용량 하한을 `(N − k)·μ > λ`로 두고 k에 대해 풀어 한 번에 내릴 수 있는 복제본 수의 상한을 만들었다. 클라우드는 새 그룹을 먼저 띄워 이 제약을 피하지만 온프레미스에는 그 여유분이 없다는 점이 부등식이 실제 제약이 되는 이유다.
- 근거: Gateway API Inference Extension 소개 글과 프로젝트 문서(엔드포인트 묶음 선언 + 선택기 분리, 대기열 깊이·KV 캐시 사용률·어댑터 적재를 선택 신호로), LeaderWorkerSet 프로젝트 문서(대표·작업자 이중 템플릿, 토폴로지 배치, 전체 재생성, 그룹 단위 갱신). 구현별 성능·성숙도 평가와 구체 설정값 권고는 하지 않는다고 ownership에 적었다.
- 병합기 함정 재발 방지: `articlesLLM.ts`의 `llmBaseArticles`가 지역 배열이라 `after: "llm-serving-ops"`가 무시될 상황이어서 export로 바꿨다. 이제 제자리 insert 된다.
- 브라우저 검증에서 잡은 실제 결함 3건: PlatformViz의 "주인이 없으면 사라집니다" 주석이 항목 박스와 겹쳐 프레임·항목 간격을 줄이고 주석을 프레임 밖으로 뺐고, 같은 장면에서 "제공자 대체"까지 사라진 항목으로 표시돼 본문과 어긋나 "사용량 집계" 하나만 남겼으며, EndpointViz의 지표 목록이 엔드포인트 묶음 프레임 아래로 파고들어 위치를 옮기고 부하 막대 폭을 줄여 라벨이 잘리지 않게 했다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·eslint·build 통과(669 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

**사용자 지정 백로그 5건 전부 종결**: 비전 5편 → 파인튜닝 VRAM → 하드웨어 3편 → SaaS 섹션 3편 → 온프레미스 k8s 추론 인프라.

### 2026-09-11 · 확산 편집 실측 시리즈 1편 · 계측기 검증

- 사용자가 제공한 실측 기록(RTX 4090 48GB, 562회 실행, 판정 번복 3회·계측기 오류 7회)을 정본 시리즈로 옮기기 시작했다. 저장소 전수 검색에서 ArcFace·PuLID·LaMa·OpenPose·Vendi·RealESRGAN·SeedVR2가 전부 0건이었고 ControlNet·인페인팅은 각각 1건의 스쳐 지나가는 언급뿐이었다. `ai-generative`는 확산 이론은 두껍게 덮고 있으나 편집·정체성·계측 실무가 통째로 비어 있었다.
- 1편을 계측기로 잡은 이유는 나머지 여섯 편이 전부 이 글의 임계값과 바닥값을 인용하기 때문이다. 축은 "계측기도 답을 아는 입력으로 먼저 검증해야 한다"이며, 얼굴 임계값 → 스타일 적용 범위 → 오토인코더 바닥값 → 계측기 대조군 순으로 이어진다.
- 수치는 전부 원본 산출물에서 확인했다. `2026-09-11-identity-metric/metric_validity.json`의 남남 45쌍(사진 평균 0.132·최대 0.351, 유화 0.190·0.390, 3D 렌더 0.176·0.302, 2D 애니 탐지 0/6)을 ThresholdViz에 점 45개로 그대로 찍었고, 임계 0.28에서 6쌍·0.40에서 0쌍이 시각화와 JSON 양쪽에서 일치한다. `2026-09-11-vae-floor/srcfloor.log`의 바닥값 0.60·0.94·2.11·2.75도 FloorViz에 그대로 들어갔다.
- 정직성 처리 세 가지: ① 0.40의 여유가 최댓값 0.390 대비 0.01뿐이라 표본이 커지면 달라질 수 있음을 본문·viz·경계에 모두 적었다. ② 2단계 표(사진 0.25~0.37 대 애니 0.62~0.73)는 변화량 자체가 달라 비교가 성립하지 않는다는 점을 명시하고 그 숫자를 결론에서 뺐다. ③ 외부 확인용으로 인용한 FLUXSynID의 0.423(FMR 0.1%, impostor 34만 건)은 표본 규모 차이를 함께 밝혔다.
- evidence는 기존 `"직접 계산·예시"` kind와 `project-measurement` class를 썼다(저장소에 311곳 선례). 측정일·장비·산출물 경로를 note에 박는 규칙을 ownership evidence에 고정했다.
- 기존 정본과의 경계: 코사인 유사도는 `ai/distributional-semantics`, 허용 오탐률에서 임계값을 얻는 발상은 `ai/cost-sensitive-thresholding`, 오탐률 정의는 `ai/imbalanced-classification-evaluation`, 압축·복원 손실은 `ai/vae`, 기준선을 함께 돌리는 규율은 `ai/serving-benchmark-methodology`가 소유한다.
- 브라우저 검증에서 잡은 실제 결함 1건: FloorViz의 막대가 폭을 넘겨 "실제 누출" 라벨과 겹쳐 막대 스케일을 200에서 140으로 줄이고 라벨을 옮겼다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·eslint·build 통과(670 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

**남은 6편**(같은 실측 기록에서): 편집 동사 6개와 모델 라우팅 · 지우기는 인페인팅이 아님 · 해상도 예산과 영역별 리파인 · 정체성과 포즈 분리 · 다양성의 출처 · 3D 얼굴 제어 실패 기록.

### 2026-09-11 · 확산 편집 실측 시리즈 2편 · 편집 동작과 모델 라우팅

- `ai/masked-edit-verb-routing`을 1편 뒤에 추가했다. 축은 "마스크 편집은 요구가 서로 다른 여섯 동작이고, 선택을 사람의 기억이나 언어 모델의 인상이 아니라 측정 표에 맡겨야 한다"이다.
- **원본 기록의 수치 오류 2건을 실제 산출물 재계산으로 잡아 정정했다.** 이 시리즈에서 원본을 그대로 옮기지 않고 `profiles.json`을 다시 계산하는 이유가 여기 있다.
  1. 손 힌트 기여도: 원본 요약은 "klein +1.9, 나머지 ±0.2"였으나 재계산하니 qwen_edit가 +1.05(4.46→5.51)였다. 다섯 모델은 −0.13~+0.16이 맞다. 본문에 정정을 명시하되 qwen의 두 값이 모두 그 모델의 무동작 범위라 성격이 다르다는 해석도 함께 적었다.
  2. 보수형 모델의 최저 빈도: 원본은 "6개 동작 중 5개에서 최저"였으나 실제로는 **4/6**이다(재질 20.80·지우기 23.04·더하기 4.46·사실감 6.28). 색 변경은 illustrious 27.74에 0.61 차로 2위, 물건 교체는 55.51로 오히려 최대급이다. 교체 예외는 "많이 바꿨다 ≠ 요청을 따랐다"의 사례로 본문에 별도 문단을 뒀다.
- 1편과의 연결이 이 글의 뼈대다. 마스크 밖 변화량은 1편에서 오토인코더 바닥값으로 무효화됐으므로 모델 선택 근거에서 제외했고, 대신 마스크 안 변화량과 그림 확인 두 가지만 썼다. 손 힌트 열은 같은 조건 두 실행의 차분이라 공통 오염항이 상쇄되어 그대로 살아남는다는 점을 `ExplainedFormula`로 고정했다.
- 실무에서 가장 반직관적인 결과: 마스크 확장 방향이 동작마다 반대다. 교체는 96픽셀 열어야 관절식 각반이 나오고(73.3→44.8→32.4), 지우기는 24픽셀만 넓혀도 아래 레이어까지 사라진다. 같은 파라미터가 한쪽에서 필수·다른 쪽에서 금지라 두 동작이 같은 도구에 들어갈 수 없다.
- 지표 스케일의 그림체 의존(같은 색 변경이 3D 35.0·애니 63.4)을 근거로 절대 임계값 사용을 금지하고, 얼굴 전체 마스크 생성 요청은 연산 전 거절 가드로 막았다.
- 브라우저 검증: MatrixViz 실측 42칸을 화면에서 직접 읽다가 위 2번 오류를 발견했다. 정적 audit으로는 잡히지 않는 종류다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·eslint·build 통과(671 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

### 2026-09-11 · 확산 편집 실측 시리즈 3편 · 지우기는 인페인팅이 아니다

- `ai/removal-is-not-inpainting`을 2편 뒤에 추가했다. 2편의 매트릭스에서 통째로 비어 있던 지우기 칸이 이 글의 출발점이다.
- 축은 "일곱 모델이 같은 방식으로 실패하면 여덟 번째를 찾는 대신 도구 범주를 의심한다"이다. 배경을 설명하는 프롬프트와 물건 이름 네거티브를 함께 줘도 네 그림체 전부에서 띠가 다시 그려졌고(마스크 안 44.9~93.7), 답은 조건을 받지 않는 전파 방식이었다.
- 원본 산출물에서 확인한 수치: `remove.json`의 LaMa 결과(마스크 안 34.6~61.8, 마스크 밖 0.15~1.03, 1~3초), `knobs.json`의 세기 절벽(254에서 0.525, 255에서 115.66)과 확장 스윕(0에서 0.157, 96에서 4.12).
- **통제 실패 하나를 숨기지 않고 본문에 넣었다.** 이 실행의 네거티브는 안내 계수 1.0 탓에 계산에서 상쇄되어 무효였다. `ExplainedFormula`로 `ε_neg + 1·(ε_pos − ε_neg) = ε_pos`를 보이고, 양의 배경 프롬프트는 정상 적용됐으므로 결론은 유지된다는 점까지 적었다. 증류된 빠른 모델 사용자가 흔히 밟는 함정이라 개념으로 소유하게 했다.
- 도구 계약 셋(프롬프트 미수용·확장 기본 0·세기 254 클램프)이 전부 기능을 빼는 결정이라는 점, 그리고 "다른 도구가 합니다"와 "아무도 못 합니다"를 다른 응답으로 구분한 이유를 정리했다.
- 2단계 조합(전용 망 → 확산 리파인) 기각이 이 글의 방법론 축이다. 게이트 셋 중 좁힌 것과 넓힌 것의 결과가 소수점 첫째 자리까지 같았고(38.3/38.3·33.0/33.0·61.3/61.5·56.0/56.1), 유일하게 결과를 바꾼 팔은 지운 물건을 되살렸다(3D 93.2가 전 팔 최고점인데 흰 띠를 새로 그린 것). 실행 전에 적어 둔 예측이 그대로 맞았다는 점을 `prewritten-prediction-discipline` 개념으로 남겼다.
- `verdicts.json`에서 1편의 계측기 실패가 그대로 확인된다 — VL 판정기의 자기 대조군 4건 중 2건이 오답(sphoto_control·sart_control이 REMOVED), 그리고 프레임을 파괴한 strength 255 결과 4건 전부가 CLEAR로 채점됐다. 이 회차에 자동 판정기가 없다는 사실과 그래서 정량 실패율을 주장하지 않는다는 점을 overview·gate 양쪽에 박았다.
- 브라우저 검증에서 잡은 결함 2건: LamaViz의 255 막대 라벨이 반올림돼 본문 115.66과 어긋나 소수 둘째 자리로 통일했고, TwoStageViz의 열 머리글이 부제와 겹쳐 행 간격을 재배치했다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·eslint·build 통과(672 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

### 2026-09-11 · 확산 편집 실측 시리즈 4편 · 해상도 예산과 영역별 리파인

- `ai/roi-resolution-identity-budget`을 3편 뒤에 추가했다. 축은 "편집의 성패를 가르는 단위는 프레임 해상도가 아니라 대상 해상도"다.
- 중심 수치는 같은 리파인 설정에서 전신 1MP 0.265 → 전신 4MP 0.318 → 얼굴 패널 0.531이다. 총 픽셀이 훨씬 적은 패널이 더 좋다는 사실이 "프레임을 키우는 것과 대상을 키우는 것은 다르다"를 보인다. 토큰 예산 식 `N = (s/(f·p))²`로 95px과 327px의 면적 차이가 열 배 이상임을 고정했다.
- 앞 회차 결론 하나를 **좁혔다**. 3편까지 "노이즈 비율은 레버가 아니라 절벽"이라고 일반화했는데, 그건 지시 편집 모델에 대한 이야기였다. 일반 생성 모델에서는 레버가 맞고 창이 좁을 뿐이며(모델 A는 0.25만, 모델 B는 0.40까지), 창의 폭 자체가 모델 선택 기준이 된다.
- 가장 실용적인 숫자는 마스크 하나로 정체성이 0.142 → 0.943이 된 것이다. 모델·프롬프트·시드가 전부 같고 마스크만 눈~입 박스에서 뺨 띠로 좁혔다. 부위 편집 실패의 상당수가 모델이 아니라 범위 지정에서 나온다.
- 업스케일은 정답을 아는 실험으로 했다(원본을 1/4로 줄여 복원 후 원본과 비교). 픽셀 오차가 가장 흐린 보간법을 1등으로 뽑고(31.2dB인데 엣지 0.55배), 엣지 에너지로 보면 순위가 뒤집힌다(복원 전용 1.07배). 타일 재생성은 noise 0.25인데 정체성 0.781로 복원이 아니라 재해석이라 제외했다. 품질이 한 축이 아니므로 도구가 방법 대신 목적(크게/되살리기/빠르게)을 받게 했다.
- 브라우저 검증에서 잡은 결함 3건: WindowViz의 계열 라벨과 값이 겹쳐 범례를 상단으로 빼고 값 위치를 계열별로 위아래로 나눴고, TokenViz의 20×20 격자가 viewBox를 넘어 셀 크기와 행 간격을 줄였으며, 같은 viz에서 축 범위를 넓혀 우측 값 겹침을 해소했다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·eslint·build 통과(673 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

### 2026-09-11 · 확산 편집 실측 시리즈 5편 · 정체성과 포즈 분리

- `ai/reference-identity-pose-separation`을 4편 뒤에 추가했다. 축은 "참조 잠재 조건이 인물과 자세를 함께 전달하므로 둘을 동시에 통제할 수 없다"이다.
- 참조의 효과는 크다(얼굴 정면 0.845 대 대조군 0.284, 양쪽 회전각 0도라 교란 없는 비교). 대가는 몸까지 고정되는 것이고, 문구를 인물 회전에서 카메라 회전으로 바꿔도 59.5→59.9도·28.3→28.0도로 측정 오차 수준이라 문장 문제가 아님이 확정됐다.
- **이 회차의 방법론 축은 "잘못 접을 뻔한 기록"이다.** 정체성을 초반 구간에만 걸어 보고 "이 방식은 여러 각도에 못 쓴다"고 결론낼 뻔했는데, 구조와 방향이 정해지는 것이 바로 그 초반이라 질문이 거꾸로였다. 반대쪽(늦게 켜기)을 돌리자 측면 회전이 22.2→62.7→71.9도로 풀렸다. 다만 정체성이 0.399→0.376→0.100으로 떨어져, 최종 답은 세기를 1.3에서 0.7로 낮춘 전 구간 적용(49.4도·0.464)이었다.
- 후면 뷰 원인 진단도 틀렸다. 정체성 주입의 정면 편향으로 봤는데 주입을 꺼도, 좌표에서 얼굴 지점을 지워도 같았다. 실제 원인은 관절 좌표가 앞뒤 거울 대칭이라는 것과, 신호를 격리하려고 프롬프트에서 시점 표현을 빼 둔 것이었다. 격리 자체는 옳았고 그 조건의 결과를 실제 파이프라인 한계로 읽은 것이 문제였다.
- 세 오진이 전부 같은 절차로 풀렸다 — 의심되는 신호를 완전히 꺼 보기. `ablation-before-tuning` 개념으로 남겼다.
- 최종 구성(관절 좌표+시점 문구+세기 0.7 주입)에서 네 각도가 전부 성립한다. 후면의 "얼굴 미검출"을 실패가 아니라 성공 신호로 읽는데, 이 판정에 1편의 탐지·인식 구분이 필요하다는 점을 명시했다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0(1.5 stroke 5건 수정), topology `keep`+fingerprint, tsc·eslint·build 통과(674 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

### 2026-09-11 · 확산 편집 실측 시리즈 6편 · 정체성 다양성의 출처

- `ai/generative-identity-diversity`를 5편 뒤에 추가했다. 이 글의 구조 자체가 **같은 질문에 대한 세 번의 정정**이며, 결론보다 뒤집힌 과정을 서사로 삼았다.
  1. "모델당 한 명" — 프롬프트를 고정한 채 시드만 돌린 실험이었음
  2. "프롬프트당 한 명" — 여섯 명은 15쌍이라 10% 충돌률을 볼 수 없었음
  3. "묘사 72개가 실질 6개" — 증류된 가중치에서 측정했음
- 최종 답은 "정체성은 조건의 함수이고 사상은 다대일, 영향력은 프롬프트 > 모델 > 시드이며 가중치가 프롬프트의 도달 범위를 정한다"이다.
- 원본 산출물 `compare_72.json`·`raw_vs_turbo.json`에서 전부 확인했다. 증류 18명/215쌍 충돌/Vendi 28.5 대 비증류 61명/8쌍/51.2, 구간별 충돌 27~38% → 0~7%(남성 세 구간 0). 24묘사 A/B에서도 5/22 대 16/20이다.
- 혼합 실패를 구조로 설명했다. 볼록 결합이라 결과가 두 원본을 잇는 선분 위에만 놓여 전체 평균에서 더 멀어질 수 없다는 점을 식으로 고정했고, 실측(단독 2명·혼합 0명, 혼합끼리 0.549 대 단독끼리 0.437)이 그 예측과 맞는다.
- 배선 함정 하나를 개념으로 남겼다 — 두 프롬프트의 조건 텐서를 섞을 때 구현이 한쪽을 다른 쪽 토큰 길이에 맞춰 잘라 내 정렬이 깨진다. 단독과 자기 자신과의 혼합은 정상이라 증상이 늦게 드러나고, 깨진 결과에서 "비대칭도 단조 감소" 같은 그럴듯한 지표가 나온다.
- 일러스트 계열을 모델 간 비교에서 제외한 근거를 1편의 스타일 적용 범위 측정에 걸었다. 포함하면 수치가 부풀려진다는 점을 명시했다.
- 검증: 전 audit 통과, `audit:viz --strict` ERROR 0, topology `keep`+fingerprint, tsc·eslint·build 통과(675 static route), Playwright 1440·390 overflow 0·error 0, viz 6개 24장면 전수 캡처 확인.

### 2026-09-11 · 확산 편집 실측 시리즈 7편 · 3D 얼굴 제어 실패 기록

- `ai/negative-result-3d-face-control`로 시리즈를 닫았다. 이 글은 **음성 결과 정본**이며, 실패 자체보다 그것을 확인한 세 절차가 내용이다.
- 합격 기준을 실행 전에 정해 뒀다는 점이 서술의 축이다 — "극단적으로 다른 네 얼굴이 출력에서도 서로 구분되는가". 처음에 "부분 성공"이라 적었던 판정이 이 기준에 명확히 미달이었음을 본문에 정정으로 남겼다.
- 세 절차가 각각 한 번씩 결론을 바꿨다.
  1. **추측 대신 측정** — 진폭을 두 번 키워도 그대로여서 세 번째 대신 잼. 중심선 최대 깊이 1.181로 코 존재 확인, 앞쪽 면 5,986개 중 법선이 카메라를 향한 것 0개로 감김 순서 역전 특정. 1차 조립식도 같은 버그였고 부품별 뒷면 실루엣이 우연히 얼굴처럼 보였을 뿐이었다.
  2. **시드 대조군** — 강도 스윕이 0.676→0.376→0.229로 단조 감소해 성공처럼 보였는데, 얼굴형을 고정하고 시드만 바꾸니 0.346·0.300으로 구분되지 않았다. 형태 지표도 4.4% 대 4.8%·4.5%.
  3. **끝점 이미지 확인** — 분리가 가장 컸던 강도 1.00에서 대조군 네 장 중 세 장이 얼굴 미검출. 머리가 공, 눈 홈이 안경. 낮은 유사도의 상당 부분이 "다른 사람"이 아니라 "망가진 이미지"였다.
- 기하 신호 전달률을 `η = CV_out / CV_in`로 두어 64.8% → 1.6%(약 97% 소실)을 고정했고, 여섯 쌍 정체성 최솟값 0.728로 넷 다 같은 사람 범위임을 보였다.
- 6편과 맞물리는 지점이 결론을 키운다 — 여기서 끝까지 안 움직인 광대·턱 너비 축이 텍스트 경로에서도 노이즈 수준에 머물렀다. 두 경로 모두면 방법이 아니라 모델 쪽 문제라는 쪽에 무게가 실린다.

**확산 편집 실측 시리즈 7편 종결**: 계측기 검증 → 편집 동작과 라우팅 → 지우기 → 해상도 예산 → 정체성·포즈 분리 → 다양성의 출처 → 3D 제어 실패 기록. 사용자의 실측 기록(562회 실행)이 `ai-generative` 정본으로 옮겨졌다. 저장소에 0건이던 ArcFace·PuLID·LaMa·OpenPose·Vendi·RealESRGAN·SeedVR2가 전부 개념으로 등록됐고, 시리즈 전체에서 원본 기록의 수치 오류 2건(손 힌트 "나머지 ±0.2", 보수형 "6개 중 5개 최저")을 산출물 재계산으로 잡아 정정했다.

### 2026-09-12 · 시리즈 외부 인용 검증 (후속)

- 사용자가 "딥리서치도 해가면서 작성한 거 맞냐"고 물어 확인한 결과, **7편 시리즈에는 외부 문헌 검증을 하지 않았음**이 사실이었다. 세션 앞부분 SaaS·k8s 글은 Cloudflare Unimog·Maglev·BeyondCorp·AWS PrivateLink·Gateway API Inference Extension·LeaderWorkerSet을 직접 fetch했고 Wei·Heidemann 논문은 PDF를 `pdftotext`로 읽어 수치를 뽑았으나, 7편은 사용자 실측 산출물 검증만 하고 외부 인용은 로그를 그대로 옮겼다.
- 사후 검증 결과 **세 인용 모두 사실이었다.**
  - FLUXSynID: ICCVW 2025(FoundGen-Bio, pp.3757–3767) 확정. 원문 _"340k impostor verification attempts on identities from the CFD dataset, yielding values of 0.423 and 0.497 for ArcFace"_, ArcFace FMR 0.1%에서 6,641/14,889 = 44.6%, FLUX.1-dev·guidance 1.7~2.5·20 steps.
  - arXiv:2207.12598 = Ho·Salimans, _Classifier-Free Diffusion Guidance_(2022). 초록에 _"trade off mode coverage and sample fidelity"_.
  - arXiv:2604.04018 = _1.x-Distill_(2026). 증류의 mode collapse를 다룸.
- 다만 검증하면서 규약 위반과 조건 누락 3건을 발견해 고쳤다.
  1. 6편 본문이 "두 문헌"을 문장으로만 언급하고 evidence 항목이 없었다 → 두 논문을 `핵심 논문`·`선행·비교 논문`으로 등록하고, 각각 "정체성 다양성을 직접 측정하지 않음"·"분포 정합 계열이라 측정 대상과 다른 증류 방식"이라는 인용 범위를 note와 본문 양쪽에 적었다.
  2. 0.423이 **ArcFace 전용** 값이라는 조건이 빠져 있었다(같은 표의 AdaFace는 0.253). 1편 본문에 문단을 추가해, 이 사실이 오히려 "임계값은 모델에서 측정해 정한다"는 그 글 자체의 논지를 한 번 더 확인해 준다는 점까지 적었다.
  3. 44.6%가 **FMR 0.1% 행**이라는 조건이 빠져 있었다(0.01% 행은 9,358명·62.9%). 본문의 0.40이 그들의 0.423과 가까워 그 행이 맞는 비교임을 evidence note에 명시했다.
- 검증: 전 audit 통과, 시리즈 7편 topology 전부 clean, tsc·eslint·build 통과(676 static route).

### 2026-09-12 · 남은 외부 인용 검증 (후속 2차)

- 1차 검증에서 남겨 둔 세 주장을 마저 확인했다. **하나는 사실, 하나는 틀린 틀, 하나는 근거 없음**이었다.
- **LaMa(3편) — 사실, 그리고 더 강해졌다.** Suvorov et al., _Resolution-robust Large Mask Inpainting with Fourier Convolutions_(WACV 2022, arXiv:2109.07161). 원문이 *"fast Fourier convolutions (FFCs), which have the image-wide receptive field"*라고 명시한다. 제가 쓴 "넓은 수용 영역"보다 논문 쪽이 더 강한 주장(이미지 전체)이라 본문을 그대로 고쳤고, **그 구조 설명이 애니에서만 마스크 밖 변화가 1.03으로 큰 실측의 설명이 된다**는 연결을 명시했다. 3편에 LaMa 논문 evidence가 아예 없었던 것도 채웠다(논문이 제거 용도를 주장한 것은 아니라는 경계 포함).
- **CCIP(1편) — 비교 틀이 틀렸다.** 제가 "공개된 임계값이 오탐 6~7% 수준이라 남남 45쌍에서 0을 요구하는 규율에 비하면 후퇴"라고 썼는데, 모델 카드는 **임계값을 F1 점수 최대 지점으로 정한다**고 명시한다(정밀도 0.938·재현율 0.944·F1 0.941). 제가 1−정밀도를 오탐률처럼 읽은 것이고, 정밀도의 분모는 같다고 판정한 쌍·FMR의 분모는 남남 쌍 전체라 두 숫자를 나란히 놓을 수 없다. 더 중요한 것은 F1 최대 선택이 1편이 주장하는 "허용 오탐률을 먼저 정한다"와 **다른 목표를 최적화**한다는 점이라, 그 쪽으로 문단을 다시 썼다. 원래 문장보다 비판이 정확해졌다.
- **의상 민감도(1편) — 근거 없음, 삭제.** "옷과 색까지 보므로 의상을 바꾸면 벌점이 붙는다"는 모델 카드·공식 문서 어디에도 없다. 캐릭터 단위 지표라는 사실만 남기고 추론을 걷어냈다. 반환값이 차이값이라 낮을수록 같은 인물이라는 부분은 공식 문서로 확인됐다.
- 검증: 전 audit 통과, 시리즈 7편 topology 전부 clean, tsc·eslint·build 통과(676 static route), 수정 문단 브라우저 렌더 확인.

### 2026-10-03 · 경제 2단계 기업 3편 + 노동 1편, 그리고 설명 순서 사다리 도입

**범위**: `firms` 카테고리 신설 3편(`why-firms-exist`·`scale-and-cost-structure`·`market-power-and-markup`), `labor` 카테고리 신설 1편(`wage-floor-natural-experiment`). 두 카테고리 모두 `CATEGORY_DOMAIN`에 `economics`로 등록했다.

**정본 변경이 먼저였다.** 사용자가 teach-system(`~/.codex/skills/teach-system`)의 `blog` 프로필 적용을 요구해, AGENTS.md 절차대로 `blog-rewrite-contract.md`에 **1.3 설명 순서 사다리**를 먼저 병합하고 DoD에 5개 항목을 추가한 뒤 구현했다. 1.1(문단 호흡)이 "한 문단을 어떻게 쓰는가"라면 1.3은 "절의 순서를 어떻게 올리는가"이고, 둘은 겹쳐서 적용한다. 1.3.1에 분야별 치환을 명시했다 — 코드가 없는 글에서 층위 5·6의 "실물"은 원 논문의 식·표·문장이며, 층위 0의 사례 숫자를 그 식에 실제로 넣어 돌린 결과를 함께 싣는다.

**원자료는 전부 직접 열어 읽었고, 인용은 쪽 이미지로 대조했다.**

- Coase(1937) — Economica 4(16). JSTOR 스캔본 OCR. 쪽 번호가 OCR에 남지 않아 **문장별 쪽수를 주장하지 않았다.**
- Young(1928) — Economic Journal 38(152). 텍스트 층이 표지뿐이어서 16면을 `pdftoppm`+`tesseract`로 전면 OCR한 뒤, 인용 4문장을 527·530·533·539쪽 이미지로 글자 단위 대조.
- Cournot(1838, Bacon 1897 영역) — Internet Archive. 식 (1)(56쪽)·식 (2)(57쪽)·`necessarily p > d[φ(D)]/dD`(59쪽) 이미지 대조. **Lerner(1934)는 열람 가능한 전문을 끝내 찾지 못해 읽지 못했고**, 보충 읽기로만 두고 "어떤 주장도 여기 기대지 않는다"를 note에 적었다. 틈의 식은 Cournot 식 (2)에서 이 글이 직접 유도한 것으로 표시했다.
- Card·Krueger(1994) — AER 84(4). 저자 공개본 PDF. 표 3(780쪽)·표 7(788쪽)과 772·792쪽 문장을 이미지로 대조. 표 3의 수치는 `pdftotext`가 전부 누락해 **페이지 이미지로만 복구**됐다.

**원문이 계획을 두 번 고쳤다.**

1. 1편 말미에 "싸지는 구조가 조직을 하나로 몰아간다"고 예고해 뒀는데, Young 527쪽이 바로 그 추론을 `common error`로 못 박는다. 2편에 부품 5를 따로 두어 왜 따라 나오지 않는지를 쓰고 **1편의 넘김 문단을 고쳤다.**
2. 노동 1편은 Card·Krueger를 수요독점의 증거로 쓰려던 계획이었으나, 792쪽이 경쟁 모형으로도 수요독점으로도 설명하기 어렵다고 적는다(791쪽의 상여금 비교도 무효과). 글의 결론을 "둘 다 부족하다"로 바꿨고, 그래서 부품 1~4에서 두 셈을 모두 세워 두는 구조가 필요해졌다.

**humanize**: 노동 1편 본문 37문단을 `⟦NNN⟧` 마커로 추출해 humanize-korean v2.3에 넣었다. route_hint `light` → monolith 1콜, 게이트 exit 1(P1 `ending_comma_rate` z +4.56 → +3.11 미달)로 finalize 승급 → 보정 3건. 최종 문자율 0.7%, 터치율 11.1%(15/135 문장), P0·P2·P3 통과, **P1은 미달로 남겼다**(잔여 쉼표가 대구·열거여서 더 깎으면 가독성이 역행한다고 판단). 마커 37개·숫자 116개·굵게 20개·고유명사·`(답: 부품 N절)` 보존을 직접 스크립트로 전수 검증했고, TSX 재삽입 후 37문단 전부가 윤문본과 일치함을 왕복 대조로 확인했다.

**브라우저 검수에서 공용 컴포넌트 결함 1건**: `ArticleEvidenceRail`이 항목 수와 무관하게 `lg:grid-cols-4`를 써서, 근거가 하나뿐인 글에서 긴 인용 note가 **133px 폭 × 566px 높이의 세로 띠**가 됐다(1440px에서만 발생, 390px는 정상). 감사 10종과 clipping 검사는 전부 통과한 상태였고 스크린샷·DOM 검출기로만 잡혔다. 열 수를 항목 수에 맞춰 고쳤고 기존 글 2개(`ai/deep-learning-overview`·`cs/ai/flash-attention`) 무회귀 확인.

**Viz 결함 3건도 렌더로만 잡혔다**: 1편 BoundaryViz가 밖에 둔 단계를 안쪽 값 높이로 그려 막대 합(21)과 표기 합계(24·18)가 어긋났고, 3편 MarkupViz는 장면 버튼 라벨이 길어 컨트롤이 4줄이 되며 장면 설명이 잘렸으며, 노동 1편 MeasuredViz는 음수 막대 아래 라벨이 하단 문장과 겹쳤다.

**검증**: CI와 동일한 플래그로 감사 10종 통과(`learning --all-articles`, `graph`, `formula --require-explicit`, `articles --all-articles`, `topology`, `reading`, `order`, `prose`, `terms`, `viz --strict`), `tsc -b`·`GITHUB_PAGES=true npm run build` 통과(정적 route 1,487개), clipping 검사 8건 0문제, desktop 1440px·mobile 390px에서 4편 전부 narrow-column 0·katex-error 0·가로 스크롤 0·`ExplainedFormula` 질문 선행 확인·page/console error 0. topology fingerprint 4개 갱신.

**주의**: `npx tsc --noEmit`은 이 저장소에서 아무것도 검사하지 않는다(solution-style tsconfig). 실제 타입 검사는 `tsc -b`다.

### 2026-10-03 (2) · 노동 2편, 경제 읽기 순서 정정, 전자 4분야 편목 설계

**범위**: `labor/measuring-the-spread` 신규 1편, `economics` 대분류 읽기 순서 정정, `docs/electronics-series-outline.md` 설계안 작성. 전자공학·소자·반도체·임베디드 집필은 `electronics-series` 브랜치(별도 worktree)가 맡으므로 그쪽 글 파일은 건드리지 않았다.

**읽기 순서에서 선수 역전을 발견해 고쳤다.** 앞 회차에 `firms`·`labor`를 만들면서 `domain-reading-paths.ts`와 `src/content/index.ts`의 카테고리 순서를 함께 갱신하지 않았다. 그 결과 경제 대분류 페이지의 전체 순서가 1·2(scarcity) 다음에 바로 10·11·12에 와야 할 firms로 건너뛰었고, 두 카테고리는 `그 밖의 분야` 더미로 밀려 있었다. `audit:order --strict`는 카테고리 안의 순서만 보므로 이 교차 카테고리 역전을 잡지 못한다 — 렌더된 페이지의 번호 목록을 직접 읽어서 발견했다. 스테이지 05·06을 추가하고 카테고리 배열을 `scarcity → prices → market-failure → macro → firms → labor`로 고쳐 1~9(1단계)·10~13(2단계)가 됐다. 제목의 "아홉 편"도 낡아 있어 함께 고쳤다.

**labor/measuring-the-spread** — 원자료는 Lorenz(1905), _Publications of the American Statistical Association_ 9(70), 209–219쪽. JSTOR Early Journal Content 공개본(archive.org `jstor-2276207`)을 받아 전문을 읽었고, 210쪽 영국 소득세 표·214쪽 프로이센 표·217쪽 방법 문장·218쪽 열 사람 반례를 전부 쪽 이미지로 대조했다.

- 입구의 작은 수치 사례를 **원문 218쪽의 반례 그대로** 썼다(6 7 8 9 10 12 12 12 12 12 / 8 8 8 8 8 8 8 14 14 16). 이 두 분배는 곡선이 50%에서 엇갈리므로, 부품 4에서 한 숫자로 줄였을 때 순서가 뒤집히는 것을 입구 사례로 바로 보일 수 있다.
- **넓이 비(0.120·0.144·0.357·0.394)는 Lorenz 글에 없다.** 그는 곡선과 읽는 규칙까지만 적었고 넓이를 한 숫자로 바꾸는 계산은 이 글이 그의 곡선에서 이어 적은 것이다. 본문·note·`notClaim` 세 곳에서 이 경계를 적었다.

**정본을 한 번 더 고쳤다 — 내가 넣은 템플릿이 AI 티로 잡혔다.** 1.3에 `여기까지 읽으면 …`이라는 고정 문구를 예시가 아니라 사실상 규격으로 적어 둔 탓에, 다섯 글 25곳의 층위 마무리 문장이 전부 같은 말로 시작하고 있었다. humanize 진단이 이것을 **C-6 동형 중간 요약**의 가장 선명한 사례로 집어냈다. 1.3과 DoD를 "기능만 고정하고 표현은 매번 다르게"로 고치고, 네 글 21곳의 첫머리를 서로 다르게 바꿨다(나머지 4곳은 윤문 콜이 처리).

**humanize**: standard 경로(진단 1콜 + 윤문 1콜). 게이트 exit 0 수렴 — 문자율 3.2%, P1 `ending_comma_rate` z +5.20 → −0.52 **달성**(앞 회차에서 미달로 남겼던 축), P3 golden PASS, 터치율 33.6%. 마커 31·숫자 121·굵게 26·고유명사 보존을 직접 검증하고 재삽입 후 31문단 전부 왕복 대조했다. 진단이 "한자 추상어로 올려 쓰면 개악"이라고 못 박아 준 것이 유효했다 — 몫·벌어짐·쏠림이 분배·격차·편중으로 바뀌지 않았다.

**검수에서 내 검사 스크립트의 오탐 1건**: `ExplainedFormula` 순서 검사기의 질문 탐지 정규식을 바꾸다가 다섯 글 전부 `false`가 나왔다. 페이지가 아니라 검사기 문제였고, 질문 라벨("이 식이 답하는 질문")·KaTeX·`data-formula-operations`의 DOM 순서와 `annotation-mode="explicit"`을 함께 보는 쪽으로 고치니 전부 통과했다. Viz 쪽 실제 결함은 2건 — 두 Viz 모두 x축 제목이 100 눈금을 덮고 있었고, 교차 지점 라벨이 하단 문장과 겹쳤다.

**검증**: 감사 10종 통과(CI와 동일 플래그), `tsc -b`·`GITHUB_PAGES=true npm run build` 통과(정적 route 1,489개), clipping 10건 0문제, desktop 1440·mobile 390에서 다섯 글과 경제 대분류 페이지 전부 narrow 0·katexErr 0·가로 스크롤 0·수식 순서 통과·page/console error 0. fingerprint 5개 최신.

**전자 4분야 설계안**: `docs/electronics-series-outline.md`. knowledge graph에 MOSFET·반도체·다이오드·임베디드·인터럽트·RTOS·리소그래피 등이 **0건**이라 신설 분야끼리의 중복은 없고, 기존 글과 닿는 경계가 다섯 군데(메모리/전력·열/배선/하드웨어 신뢰/연산 배열)임을 조사해 소유권을 나눴다. 대분류 `electronics` 아래 `circuits` 6편·`devices` 5편·`fabrication` 5편·`embedded` 6편, 모두 22편의 읽기 순서와 1차 자료 후보를 적었다. 집필 레인이 확인할 것 — 1차 자료 열람 가능 여부는 검증하지 않았다.

### 2026-10-03 (3) · 거시 3~4편으로 경제 2단계 아홉 편 종결, 역사 대분류 신설

**거시 3편 `macro/who-counts-as-unemployed`** — 1차 자료는 ICLS 19차 결의(2013, 2023년 21차 회의에서 개정). contract 1.3.1이 "공식 규격"을 실물로 허용하므로 조항 번호와 원문을 그대로 실었다. 47항의 세 조건, 51·55항의 잠재·확장 노동력, 73항 (c)의 LU1~LU4 식이 근거이고 47항은 쪽 이미지로 대조했다. 본문의 100명 보기와 13.0%·23.2%는 전부 설명용이며 어떤 나라의 통계도 아니라고 본문·note·`notClaim` 세 곳에 적었다.

**거시 4편 `macro/what-ricardo-assumed`** — Stolper-Samuelson을 구하지 못해 Ricardo(1817) 7장으로 바꿨다. 1단계가 비교우위의 메커니즘을 소유하므로 이 글은 그것을 다시 설명하지 않고 **그 논증이 서 있는 전제**만 읽는다. 저자가 같은 장에서 (1) 같은 교환이 한 나라 안에서는 성립하지 않는다고 적고 (2) 그 차이를 자본 이동의 난이도로 설명하고 (3) 자본이 자유로우면 둘 다 포르투갈에서 만들어진다는 반사실까지 적어 두었으므로, 글 전체가 원문 안에서 닫힌다. **이 사본은 Project Gutenberg 전사본이라 facsimile이 아니다** — 그래서 쪽수를 쓰지 않고 장 번호까지만 적었고, 그 사실을 인용 블록과 `evidenceScope`에 밝혔다.

**경제 2단계 아홉 편 종결**: 조직의 경계 → 싸지는 구조 → 값을 고르는 힘 → 임금 → 벌어짐 → 한 사람 몫 → 값 수준 → 실업 → 개방. 아홉 편 모두 결론이 아니라 조건을 함께 실었고, 네 편에서 원자료가 애초 계획을 고쳤다(Young의 독점 경고, Card·Krueger의 열린 결론, Fisher가 초판이 아닌 개정판, Ricardo의 전제).

**1차 자료 치환 기록**: Solow 1956·Phillips 1958·Stolper-Samuelson 1941·Lerner 1934는 열람 가능한 전문을 끝내 찾지 못했다(JSTOR·Wiley·OUP 전부 403). 읽지 않은 글로 쓰지 않는다는 원칙에 따라 같은 질문을 다루면서 실제로 열 수 있는 자료로 바꿨고, 치환 사실과 각 사본의 성격(초판/개정판/전사본)을 글마다 적었다.

**역사 대분류 신설(글은 아직 없음)**: `DomainSlug`에 `history`를 더하고 `DOMAIN_META`·`CATEGORY_DOMAIN`·`domain-reading-paths.ts`에 등록했다. 카테고리 세 개는 `testimony`(누가 왜 적었는가)·`record-numbers`(사료에 적힌 숫자)·`inference-from-sources`(사료에서 주장으로)이며 전부 대분류 slug와 다르다. 시리즈의 축은 "지난 일"이 아니라 **"어떻게 아는가"**이고, 그래야 1차 자료가 장식이 아니라 글의 내용이 된다.

**사료 접근 조사**: 조선왕조실록(sillok.history.go.kr)은 `/id/{기사ID}` 직접 주소에서 국역·원문·출전(태백산사고본 책/권/장)까지 깨끗이 열린다. 다만 검색·일자목록 엔드포인트는 서버가 깨진 인코딩으로 응답해 기사 ID를 얻는 경로가 막혀 있다(Playwright로 렌더해도 ID가 DOM에 없음). 그래서 역사 1편은 Gutenberg로 전문을 확보한 Thucydides 1.22(Crawley 역)로 시작한다.

**검증**: 감사 10종 통과, `tsc -b`·`GITHUB_PAGES=true npm run build` 통과(정적 route 1,497개), clipping 4건 0문제, desktop 1440·mobile 390에서 두 글과 경제 대분류 페이지 전부 narrow 0·katexErr 0·가로 스크롤 0·수식 순서 통과. fingerprint 4개 최신.

### 2026-10-03 · 전자 분야 시리즈 시작

- `electronics/circuits/lumped-circuit-and-conservation`을 추가했다. 12 V 전원·세 저항의 가정 회로 하나에서 전압·전류·저항을 시작해 갈림길 보존, 고리 전압 합, 전력 검산, 집중 회로 근사의 경계까지 따라간다. 오른쪽 저항을 바꾸면 두 갈래와 갈림길이 함께 변하는 그림을 제공한다.
- Kirchhoff 1845 원문 스캔 499쪽의 닫힌 경계 전류 보존식과 MIT OCW 6.002 강의안의 집중 회로 조건을 확인했다. 원문의 금속판 문제와 글의 가정 회로 수치를 구분했다.
- 기초 6문제·심화 4문제의 답안 체크리스트와 7개 물리 개념의 관측량·단위·가정·측정 예·성립 경계를 등록했다. `check-article.sh` 통과, build 통과, 1440px·390px Chromium에서 런타임 오류와 가로 넘침 0건을 확인했다. 좁은 화면에서 회로 오른쪽이 보이지 않는 문제를 발견해 모바일 전용 그림으로 수정했다.
- 후속 범위: 소자·반도체·임베디드 글과 시간에 따라 변하는 회로 글은 진행 중이다.
- `electronics/semiconductors/bands-and-doping`을 후속으로 추가했다. 1 cm³·300 K 실리콘의 순수 상태(전자·정공 각각 약 10¹⁰ cm⁻³)와 가정한 도너·억셉터 10¹⁶ cm⁻³ 사례를 같은 숫자로 끝까지 계산한다. Wilson 1931 원문 460쪽의 에너지띠 설명과 Shockley 1949 원문 435쪽의 도너·억셉터 출발점을 스캔으로 확인했고, 현대 실리콘의 수치는 MIT 6.012 강의 자료에 귀속했다.
- 반도체 글은 7개 물리 개념과 기초 6·심화 4문제의 답안 체크리스트를 등록했다. 개별 learning·graph·viz·prose·terms·reading order 감사와 빌드가 통과했고, 1440px·390px Chromium에서 세 상태 전환, 수식 순서, 런타임 오류·가로 넘침 0건을 확인했다.
- `electronics/devices/pn-junction-and-rectification`을 추가했다. 앞 글의 p형·n형 농도에서 시작해 경계의 확산과 고정 이온, 바깥 전압이 장벽을 바꾸는 과정, 이상 전류식과 실제 소자의 적용 경계를 이어 설명한다. Shockley 1949 원문 461쪽 식 (4.18)–(4.22)를 스캔으로 확인했다. 300 K·포화 전류 1 pA·전압 −0.5/0/+0.5/+0.6 V는 이 글의 가정이며 원문 실측이 아니다. 기초 6·심화 4문제와 6개 물리 개념의 scientificGrounding을 등록했다. `check-article.sh --full`과 build가 통과했고, 1440px·390px Chromium에서 네 전압 상태 전환·수식 순서·런타임 오류·가로 넘침을 확인했다. 모바일에서 길게 잘리던 연산식은 계산 단계로 나눠 수정했다.
- `electronics/devices/mos-capacitor-and-inversion`을 이어 추가했다. 절연 전극이 p형 실리콘 표면의 축적·공핍·반전을 어떻게 바꾸는지 설명하고, 가정한 10 nm·100 µm²·문턱 0.5 V 사례에서 절연층 용량 0.345 pF, 추가 반전 전하 0.173 pC, 전자 약 108만 개를 계산한다. Kahng의 1960년 출원 특허에서 산화막 위 전극 구조를, MIT 6.012 강의안에서 반전 전하식을 확인했다. 특허의 실제 다접합 회로와 본문의 가상 축전기는 구분한다. 기초 6·심화 4문제와 7개 물리 개념을 등록했다. `check-article.sh --full`과 build가 통과했고, 1440px·390px Chromium에서 네 상태 전환·수식 순서·런타임 오류·가로 넘침을 확인했다. 모바일에서 길던 수식을 나눠 고쳤다.
- `electronics/devices/mosfet-regions-and-transfer`을 추가했다. 가정한 긴 채널 nMOS에서 문턱 0.5 V·k=1 mA/V²·게이트 1.5 V를 고정하고, 드레인 0.2/1.0/1.5 V의 이상 전류 0.18/0.5/0.5 mA를 같은 사례로 계산한다. MIT 6.720J 원본 강의안 25·26의 국소 전하·선형식·핀치오프·포화식을 확인했다. 앞 글의 총 산화막 용량과 이번 글의 면적당 용량은 단위를 구분했다. 기초 6·심화 4문제와 6개 물리 개념의 scientificGrounding을 등록했다. `check-article.sh --full`과 build가 통과했고, 1440px·390px Chromium에서 네 상태 전환·수식 순서·런타임 오류·가로 넘침을 확인했다.
- `electronics/devices/switching-energy-and-leakage`을 추가했다. 10 pF·3.3 V 가상 CMOS 출력의 완전 0→1→0 주기를 공급 108.9 pJ, 충전·방전 열 각각 54.45 pJ로 나눠 계산한다. 활동률을 기준 주기당 완전 출력 주기 비율로 정의하여 1 MHz·10%의 동적 10.89 µW와 가정한 1 µA 누설의 대기 3.3 µW를 분리한다. MIT 6.012 공식 강의안 22–24쪽의 원본 에너지 장부와 대조했다. 기초 6·심화 4문제, 6개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 세 활동률 상태·수식·가로 넘침·런타임 오류를 확인했다.
- `electronics/circuits/resistance-and-power-dissipation`을 추가했다. 앞 글의 12 V·1 kΩ·2 kΩ·2 kΩ 가상 망에서 오른쪽만 1 kΩ으로 바꾸고, 전체 전류 6→7.2 mA와 왼쪽 전류 3→2.4 mA가 반대로 변하는 까닭을 갈림길 6→4.8 V로 설명한다. 부품별 51.84·11.52·23.04 mW의 합 86.4 mW를 전원 전력과 맞추고, Vishay 공식 D11/CRCW0603 e3 데이터시트의 표준 P70 0.10 W·확장 0.125 W를 직접 확인했다. 기초 6·심화 4문제와 5개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 두 저항 상태·수식·가로 넘침·런타임 오류를 확인했다. 앞 회로 글의 후속 안내를 현재 읽기 순서에 맞게 고쳤다.
- `electronics/circuits/storage-elements-and-transients`을 추가했다. 가정한 5 V·1 kΩ과 1 µF 축전기 또는 1 H 인덕터의 두 회로에서 모두 1 ms 시간 상수가 나오도록 하고, 1 ms 뒤 축전기 전압 3.16 V·인덕터 전류 3.16 mA를 계산한다. MIT 6.002 강의안 4–5·10–11쪽의 RC식과 MIT 8.02 강의 자료 10·17–19쪽의 ½LI²·RL식을 확인했다. 기초 6·심화 4문제와 5개 물리 개념의 scientificGrounding을 등록했다. `check-article.sh --full`과 build가 통과했고, 1440px·390px Chromium에서 네 시간 상태·수식·가로 넘침·런타임 오류를 확인했다.
- `electronics/circuits/steady-state-and-impedance`를 추가했다. 가정한 1 kΩ·1 µF RC 저역 통과 회로에 최대 진폭 5 V 정현파를 넣고, 각주파수 100·1000·10000 rad/s에서 축전기 출력 최대 진폭 4.98·3.54·0.50 V와 위상 −5.7°·−45°·−84.3°를 계산한다. MIT 6.002 강의 17 원본 4–7쪽의 복소 임피던스·전달 함수에 대조했다. 기초 6·심화 4문제와 6개 물리 개념의 scientificGrounding을 등록했다. `check-article.sh --full`과 build가 통과했고, 1440px·390px Chromium에서 세 주파수 상태·수식·가로 넘침·런타임 오류를 확인했다.
- `electronics/circuits/frequency-shaping-and-bode`를 추가했다. 앞 글의 가상 무부하 1 kΩ·1 µF·5 V 최대 진폭 회로를 주파수로 펼쳐 경계 약 159.15 Hz에서 출력 약 3.54 V·−3.01 dB·−45°를 계산한다. 경계→10배는 약 −17.03 dB이며 −20 dB/dec는 높은 주파수 근사라는 점과, 별도 고역 통과 연결의 출력 위치를 구분한다. MIT 6.002 강의 18 원본 2–3·7쪽과 강의 17 원본 4쪽을 확인했다. 기초 6·심화 4문제와 6개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 세 주파수 상태·수식·가로 넘침·런타임 오류를 확인했다.
- `electronics/circuits/feedback-gain-and-stability`를 추가했다. A(0)=100, 극 10·100 rad/s인 가상 두 극 선형 증폭기에서 β=0.1/0.5를 비교하여 직류 폐루프 이득 9.09/1.96배, 루프 크기 1 교차 약 78.2/212.6 rad/s, 위상 여유 약 59.3°/27.9°를 계산한다. TI/Burr-Brown의 1991년 공식 응용 문서 1–2쪽에서 A/(1+Aβ), 루프 교차·위상 여유 설명을 확인했으며 가상 수치를 제품 특성으로 쓰지 않는다. 기초 6·심화 4문제와 6개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 두 β 상태·수식·가로 넘침·런타임 오류를 확인했다.
- `electronics/semiconductors/wafer-and-planar-process`를 추가했다. Hoerni US3025589의 1959년 출원 원본 2–4쪽·도 1–10에서 웨이퍼의 산화막 창, 선택 확산, 접합 보호, 선택 접촉을 확인했다. 본문의 100 µm 창·양쪽 2 µm 옆 확산·80 µm 전극 창은 교육용 가정으로, p형 표면 폭 104 µm와 한쪽 명목 거리 12 µm를 계산하며 실제 공정 허용값과 구분한다. 기초 6·심화 4문제와 6개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 네 단계·수식·가로 넘침·런타임 오류를 확인했다.
- `electronics/semiconductors/lithography-and-resolution`를 추가했다. ASML 공식 공정·Rayleigh CD 식·오버레이 계측 설명을 확인하고, 가상 λ=193 nm·NA=0.8·k₁=0.4/0.3에서 CD 96.5/72.4 nm를 계산했다. 별도 가상 200 nm 선·120 nm 창의 중심 이동 0/30/50 nm에서는 한쪽 최소 여유가 40/10/−10 nm가 되며, CD와 층 정렬·식각 뒤 품질을 구분한다. 기초 6·심화 4문제와 6개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 세 정렬 상태·수식·가로 넘침·런타임 오류를 확인했다. 모바일에서 긴 수식을 두 단계로 나눠 다시 확인했다.
- `electronics/semiconductors/doping-and-thermal-budget`을 추가했다. MIT 6.152J 강의 원본 6–7·14–15쪽의 고정 도즈 가우스 확산과 6.774 강의 전사 2–3쪽의 단계별 D×t 합산을 확인했다. 가정한 1시간의 D₁=10⁻¹⁴ cm²/s와 다음 30분의 D₂=4×10⁻¹⁴ cm²/s에서 누적 폭 척도 120→약 208 nm를 계산하되 접합 깊이와 구분했다. 기초 6·심화 4문제, 6개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 두 열 단계·수식·가로 넘침 0·런타임 오류 0을 확인했다.
- `electronics/semiconductors/interconnect-and-rc-delay`를 추가했다. MIT 6.884 공식 강의 11–13쪽의 π 배선·Elmore 식과 Intel Technology Journal 2002년 10–11쪽의 구리·낮은 유전율 공정 비교를 확인했다. 가상 출력 500 Ω·입력 20 fF·배선 200 Ω/100 fF에서 첫 모멘트 60+14=74 ps, 길이 두 배에서 110+48=158 ps를 계산하고 정확한 50% 지연과 구분했다. 기초 6·심화 4문제, 6개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 네 조건 전환·수식·가로 넘침 0·런타임 오류 0을 확인했다. 모바일 수식을 계산 단계로 나눠 다시 검사했다.
- `electronics/semiconductors/yield-defect-and-packaging`을 추가했다. MIT 2.830J 공식 강의의 임계 면적·포아송 결함 모형과 Intel의 조립·시험 공식 설명을 확인했다. 가상 임계 면적 1 cm²·결함 밀도 0.1개/cm²에서 결함 0개 확률 90.48%, 면적 4배에서 67.03%, 별도 가상 조건부 조립·시험 통과율 98% 뒤 1000개 후보의 출하 기댓값 약 886.7개를 계산했다. 기초 6·심화 4문제, 6개 물리 개념의 scientificGrounding, `check-article.sh --full`, build가 통과했고 1440px·390px Chromium에서 세 조건 전환·수식·가로 넘침 0·런타임 오류 0을 확인했다.

### 2026-10-03 · 전자 분야 22편 종결

- `circuits` 6편, `devices` 4편, `semiconductors` 6편(재료 기초 1편·평면 제조 5편), `embedded` 6편을 연결했다. 처음 개요의 `carriers-and-doping`은 소자 뒤가 아니라 소자 앞의 `bands-and-doping`으로 옮겨 반도체 카테고리에 두었다. 총 편수 22편은 같다.
- `embedded/mcu-memory-map-and-registers`: RP2040 GPIO5의 마스크 0x20, SIO 출력 설정·해제 주소와 핀 기능 선택을 같은 사건으로 추적했다.
- `embedded/interrupts-and-latency-budget`: GPIO2 준비 신호의 가상 1 ms 마감에서 단계별 493 µs 사용·507 µs 여유와 추가 대기 시 마감 초과를 비교했다.
- `embedded/timers-and-sampling`: 10 ms 간격의 100 Hz 표본에서 70 Hz와 30 Hz 코사인이 같은 표본이 되는 사례를 타이머·ADC 변환 시각과 함께 설명했다.
- `embedded/serial-buses-and-tradeoffs`: 가상 네 바이트에 대해 I²C 63클록/400 kHz=157.5 µs, SPI 40클록/1 MHz=40 µs, UART 8N1 40비트/115200 bit/s≈347.2 µs를 계산했다. 이들은 형식이 서로 다른 거래의 선로 하한이며 실제 센서 완료 시간 순위가 아님을 밝혔다.
- `embedded/scheduling-and-real-time`: 한 코어의 제어·센서·로그 작업 점유율 합 46%와 센서의 기본 3 ms 완료·4 ms 마감, 로그 뮤텍스가 남은 경우 5 ms 완료·1 ms 초과를 같은 사례로 대조했다.
- `embedded/firmware-update-and-recovery`: 가상 RP2040 제품의 4 MiB 외부 플래시를 256+1536+1536+768 KiB로 나눠 v1 보존→v2 서명 검증→MCUboot 방식 시험 swap→자가 검사 후 확정 또는 복귀를 따라갔다. RP2040 내장 BOOTSEL 복구와 제품 부트로더의 자동 앱 되돌리기를 분리했다.
- 여섯 임베디드 글은 각각 기초 6·심화 4문제, 개념 그래프, 1차 공식 문서, 편집 소유권, 경로 topology와 손으로 조작하는 Viz를 등록했다. 전체 전자 시리즈는 실제 소스·데이터시트·강의 원본에서 확인한 범위와 교육용 가정 수치를 구분했다.
- 임베디드 개별 `check-article.sh --full`의 learning·graph·Viz·문장·읽기 순서·수식·topology 검사를 통과시켰고, 전체 TypeScript 및 정적 빌드가 통과했다. 데스크톱 1440px·모바일 390px에서 여섯 편의 상태 전환·오류·가로 넘침을 확인했으며, 펌웨어 수식 카드에서 발견한 8px 잘림을 수정했다.

**통합 검수**: 경제 2단계와 전자 22편을 합친 상태에서 개념 그래프·topology·읽기 순서·전체 742개 글의 학습 계약, 수식 1,439개의 명시적 연산 주석, TypeScript·린트·빌드가 통과했다. 정적 경로는 1,550개였다. 1440px·390px로 전자 22편 44개 화면을 다시 확인해 런타임 오류와 페이지 가로 넘침 0건을 확인했다. 이때 회로 첫 글과 반도체 첫 글의 긴 수식 6개가 모바일 수식 카드 내부에서 밀린 것을 찾아 관계식과 수치 계산을 나누고 재검사해 잘림 0건을 확인했다. 린트에서 발견한 경제 Viz의 사용하지 않는 선언 3개도 제거했다.

### 2026-10-03 (4) · 역사 아홉 편 완결

**범위**: `testimony` 3편, `record-numbers` 3편, `inference-from-sources` 3편. 한 세션에서 설계·집필·등록·검수·커밋까지 끝냈다. 전자 4분야는 `electronics-series` 브랜치(별도 worktree)가 맡으므로 손대지 않았다.

| #   | route                                     | 1차 자료                                           | 묻는 것                                    |
| --- | ----------------------------------------- | -------------------------------------------------- | ------------------------------------------ |
| 1   | testimony/speeches-were-reconstructed     | Thucydides 1.22 (Crawley)                          | 한 책 안의 두 칸과 증언이 갈리는 두 원인   |
| 2   | testimony/told-but-not-believed           | Herodotus 7.148–152 (Macaulay)                     | 꼬리표, 전할 의무와 믿을 의무, 규칙의 범위 |
| 3   | testimony/the-writer-was-there            | Josephus 『유대 전쟁사』 서문 1·4·8·12 (Whiston)   | 당사자가 치우침을 공개하는 네 장치         |
| 4   | record-numbers/how-the-army-was-counted   | Herodotus 7.60                                     | 눈금으로 센 수의 해상도와 단위 오차        |
| 5   | record-numbers/what-the-total-cannot-tell | Herodotus 7.184–187                                | 합산된 총계의 끝자리와 저자의 검산         |
| 6   | record-numbers/numbers-that-command       | 함무라비 법전 196~204·209~225·268~277 (Johns 1903) | 명령하는 숫자의 네 꼴과 조항별 기준        |
| 7   | inference-from-sources/ruins-mislead      | Thucydides 1.10                                    | 남는 과정의 치우침과 방향 있는 보정        |
| 8   | inference-from-sources/the-gap-was-made   | Johns 판 머리말·65조 뒤 주·말미 세 조항            | 지워진 공백, 번호에 실린 추정, 돌아온 조각 |
| 9   | inference-from-sources/naming-the-past    | Johns 판 표제·본문 끝 문장·머리말                  | 우리가 붙인 이름·구조·번역어가 들여오는 것 |

**사료 치환**: 조선왕조실록은 앞 회차에서 조사한 대로 기사 ID를 얻는 경로가 막혀 있어 쓰지 못했다. 사용자가 "접근 어려운 편은 확인 가능한 다른 원문 사료로 대체해도 된다"고 승인했으므로, Project Gutenberg로 전문을 확보한 네 사료(Thucydides·Herodotus·Josephus·함무라비 법전)로 아홉 편을 구성했다. **넷 다 전사본이고 facsimile이 아니다** — 그래서 아홉 편 모두 쪽수를 쓰지 않고 권·절 또는 조항 번호까지만 적었고, 그 사실을 인용 블록과 `evidenceScope`에 밝혔다. 그리스어·아카드어 원문을 읽지 않았다는 것도 함께 적었다.

**원전과 해석의 분리**: 글마다 "저자가 적은 것"과 "이 글이 더한 것"을 절·note·`notClaim` 세 곳에서 갈랐다. 이 글이 더한 것은 1편의 흩어짐/쏠림 그림, 3편의 증인 이해 방향과 네 장치 정리, 4편의 어긋날 자리 3분류와 오차 증폭 유도, 5편의 48 나눗셈 검산과 재료 3분류, 6편의 신분별 처분 비교와 네 꼴 분류, 7편의 보정 4단계와 85명·102,000 곱셈, 8편의 세 겹 걸름, 9편의 네 이름 출처와 네 기대 점검이다. 6편의 처분 차이를 만든 이유와 실제 시장가격은 조항만으로 확정하지 않는다.

**원자료가 글을 바꾼 자리**: 5편은 저자의 하루치 식량 계산(110,340 메딤노이)이 48로 나눠 보면 110,067과 나머지 4여서 맞지 않는다는 것을 영역자 주석이 지적해 두었고, 그 덕분에 "계산을 적어 두면 틀림을 찾을 수 있다"가 글의 결론이 됐다. 총계의 끝 네 자리 3220도 한 재료에서 온 것이 아니라 241,400·36,210·24,000을 비롯한 재료의 합과 두 배 가정에서 나온다고 수정했다. 6편은 §196~199에서 한 사안 안의 답이 되갚기·정액·값의 비율로 바뀌는 것을 보고 구조를 다시 짰다. 8편은 번호 차이 35와 사이의 빈 번호 34개를 구분하고 셰일의 추정 절차를 지어내지 않았다. 9편은 머리말의 전승 서술을 사용하되 1903년의 연대 계산은 검증되지 않은 것으로 두고, 루브르의 현재 제작 연대 설명을 함께 표시했다.

**9편이 한 묶음인 이유**: 세 분류가 각각 적은 사람·적힌 숫자·남은 것을 물고, 마지막 글이 셋을 "그 주장을 떠받치는 문장이 어느 사료의 어느 자리에서 왔는가"로 닫는다. 같은 사료(함무라비 법전)를 숫자·전승·이름 세 각도로 읽는 것이 시리즈의 구조를 드러낸다.

**Viz 결함 2건은 스크린샷으로만 잡혔다.** `WhereItCanSlipViz`의 점 격자가 원 반지름 밖으로 나가 있었고(감사·빌드 전부 통과), `ErasedColumnsViz`의 캡션이 viewBox 오른쪽 경계에 닿아 있었다. 둘 다 좌표를 가운데 정렬로 바꿔 고쳤다.

**knowledge graph·evidence 타입 확장**: `KnowledgeConcept.domain`에 `history`를, `ArticleEvidenceKind`에 `핵심 사료`·`비교 사료`를 더하고 `article-evidence-rail`의 색 맵도 함께 채웠다.

**검증**: 감사 10종 통과(CI와 동일 플래그), `tsc -b`·`GITHUB_PAGES=true npm run build` 통과(정적 route 1,522개), clipping 18건 0문제, desktop 1440·mobile 390에서 아홉 글과 역사 대분류·세 카테고리 페이지 전부 narrow 0·가로 스크롤 0·page error 0, 장면 캡처 전수 육안 확인. fingerprint 9개 최신.

### 2026-10-03 · 경제·전자·역사 시리즈 최종 통합

이번 세션의 신규 글 40편을 한 작업 트리에 통합했다. 경제 2단계 9편, 전자공학·소자·반도체·임베디드 22편, 역사 9편이다. 전체 공개 글은 751편이며, `GITHUB_PAGES=true npm run build`가 정적 공개 경로 1,575개와 404 대체 페이지를 생성했다.

마지막 사료 대조에서 역사 5편의 총계 끝자리 계산 재료, 6편의 조항별 수치 해석, 7편의 두 함대 집단을 개별 배 두 척으로 읽던 그림, 8편의 번호 차이 35와 빈 번호 34개의 구분, 9편의 1903년 편집자 연대와 현대 박물관 설명 사이의 경계를 바로잡았다. 본문·시각화·학습 등록·개념 그래프·근거·topology fingerprint가 같은 설명을 가리키도록 맞췄다.

전체 글에 대해 학습 계약 751건, 개념 3,678개·관계 5,962개의 그래프, 명시적 연산 주석을 갖춘 수식 1,439개, 글·topology·읽기 순서·문장·용어 감사를 통과했다. ESLint와 TypeScript·프로덕션 빌드도 통과했다. 마지막 역사 세 편은 1440px·390px의 모든 시각화 상태에서 페이지 오류·가로 넘침·SVG 글자 이탈 0건을 다시 확인했다. 이 기록은 로컬 빌드와 브라우저 검수 결과이며 배포 상태를 뜻하지 않는다.

통합 뒤 역사 아홉 편의 한국어 문장을 다시 다듬고 지문값·감사·빌드·화면 검사를 갱신했다. 윤문 중 추정의 범위를 단정으로 바꾸는 문장은 되돌렸다. 특히 8편에서는 다듬어진 돌 표면만으로 지운 목적을 확정하지 않고, 사라진 조항 35개도 직접 센 수가 아닌 추정이라고 명시했다.

**윤문(humanize-korean heavy)**: 두 번에 나눠 돌렸다. 1차는 아홉 편 전체(34,435자)를 진단 1콜 + 청크 병렬 5콜 + finalize 1콜로 처리해 게이트 exit 0(문자율 5.9%, P1 `ending_comma_rate` z +3.81 → +0.25 달성, C-8 대구 42 → 22, golden PASS)을 받았다. finalize가 잡은 것이 결정적이었다 — 긴 문장을 끊으면서 문미의 보고·추론 표지가 뒷문장에만 남아 앞문장이 맨 단정으로 떨어진 자리가 다섯이었고, 그중 하나는 그 편이 반박하는 명제("육군 전체가 170만이었다는 것입니다")를 사실 단정으로 바꿔 놓았으며 다른 하나는 바로 다음 문단의 "짐작해 적습니다"와 모순을 만들었다. 전부 롤백했고 없던 주장 주입은 0건이었다.

적용 단계에서 두 가지를 처리해야 했다. 첫째, 8~9편은 추출 뒤 다른 레인이 본문을 고쳐 문단 위치가 어긋났다 — 그대로 넣으면 그쪽 정정이 되돌아가므로 위치가 맞지 않는 53개 문단을 전부 제외하고, 그 두 편만 현재 본문으로 다시 뽑아 2차 윤문을 돌렸다(게이트 exit 0, 문자율 4.2%, z +3.94 → +0.63). 1차에서 쓴 템플릿 변주 목록을 2차 콜에 넘겨 같은 문구가 겹치지 않게 했다. 둘째, `<Link>`가 든 문단 7개는 추출기가 링크 마크업을 버리므로 손대지 않았다 — 추출기를 고치는 것은 다음 회차 과제다.

되돌려 넣기는 문단 220개. ⟦NNN⟧ 마커·숫자·라틴 문자 토큰·굵게/기울임 경계·"(답: 부품 N절)"·`<a href>`를 전수 대조했고, 적용한 문단은 모두 왕복 추출로 대조해 어긋남 0이다. **JSX 줄바꿈이 태그 경계에 붙으면 그 공백이 통째로 사라져 단어가 붙는다**(앞 회차의 "나누는 일앞에"). 그래서 줄이 `>`로 끝나거나 다음 줄이 `<`로 시작하면 두 줄을 합치도록 했고, 한글이 두 칸을 차지하는 것을 반영해 접는 폭도 기존 소스 스타일에 맞췄다. 브라우저에서 렌더된 본문을 직접 읽어 붙은 단어가 없는 것도 확인했다.

### Teach-system 전수 개선: 103편 중간 저장 (2026-10-04)

- 전체 799편 중 실제 본문 검토와 개선·유지 검증을 마친 누적 103편입니다. 남은 696편 검토를 계속하며 goal은 진행 중입니다.
- 이번 17편: 미분·야코비안·목적함수 3편, 교차검증·실험/제출·탐색 10편, DH·ElGamal 2편, 타이머·직렬통신 2편입니다.
- 학습 계약 strict 103편 통과, 최종 화면 206회(390/1440) 통과. 실제 소스와 가정 수치를 구별하고 원문·수식·연습문제 답 경로를 대조했습니다.
- 커밋 소스의 분리 검사 결과는 `teach-system-audit/checkpoint-103.json`에 기록합니다. 아직 배포하지 않았습니다.

### Teach-system 전수 개선: 115편 중간 저장 (2026-10-04)

- 전체 799편 중 누적 115편의 실제 본문 검토와 개선·유지 검증을 마쳤습니다. 남은 684편 검토를 계속하며 goal은 진행 중입니다.
- 이번 12편: 볼록성·경사하강 수렴 2편, 하이퍼파라미터 탐색·가지치기·다목적·학습곡선 5편, CSPRNG·Shamir·CRT 3편, 실시간 스케줄링·펌웨어 복구 2편입니다.
- 학습 계약 strict 115편, 최종 화면 누적 230회(390/1440)가 통과했습니다. 수렴 예제의 중복 React key를 교정하고 두 화면을 재검사했습니다.
- 커밋 소스의 분리 검사는 `teach-system-audit/checkpoint-115.json`에 기록합니다. 아직 배포하지 않았습니다.

### Teach-system 전수 개선: 126편 중간 저장 (2026-10-04)

- 전체 799편 중 누적 126편의 실제 본문 검토와 개선·유지 검증을 마쳤습니다. 남은 673편 검토를 계속하며 goal은 진행 중입니다.
- 이번 11편: 벡터 1편, 지연시간·continuous batching 2편, Lagrange·유한체·Reed–Solomon 3편, CUDA·AMD·메모리 계층·HBM·스레드 계층 5편입니다.
- 학습 계약 strict 126편과 최신 화면 누적 252회가 통과했습니다. 실제 원문의 버전·주소·분기·수학 반례를 같은 사례에 적용하고, 코드 패널·모바일 수식·키보드와 장면 전환을 검수했습니다.
- 커밋 소스의 분리 검사 결과는 `teach-system-audit/checkpoint-126.json`에 기록합니다. 아직 배포하지 않았습니다.

### Teach-system 전수 개선: 137편 중간 저장 (2026-10-04)

- 전체 799편 중 누적 137편의 실제 본문 검토와 개선·유지 검증을 마쳤습니다. 남은 662편 검토를 계속하며 goal은 진행 중입니다.
- 이번 11편: SVD·지수/로그·고차원 기하 3편, KV cache·메모리 수용/선점 2편, NTT·체 연산·Karatsuba 3편, CUDA 공유 메모리·컴파일·명령 발행 3편입니다.
- 학습 계약 strict 137편과 최신 화면 누적 274회가 통과했습니다. 실제 원문의 버전·주소·분기·수학 반례를 같은 사례에 적용하고, 코드 패널·모바일 수식·키보드와 장면 전환을 검수했습니다.
- 분리한 index 소스에서 실제 앱 `tsc -b`와 production build가 통과했고 1,679개 정적 경로를 생성했습니다. 전역 문장 baseline과 명시적 수식 1,427개 검사를 통과했습니다. 자세한 결과는 `teach-system-audit/checkpoint-137.json`에 기록했습니다. 아직 배포하지 않았습니다.

### Teach-system 전수 개선: 146편 중간 저장 (2026-10-04)

- 전체 799편 중 누적 146편의 실제 본문 검토와 개선·유지 검증을 마쳤습니다. 나머지 653편을 계속 검토하며 goal은 진행 중입니다.
- 이번 9편은 복소수·미분방정식, prefill/decode 간섭·분리 서빙, 확장체 이론·BN254 구현·Frobenius, GPU 레지스터·CUDA 동기화와 스트림입니다.
- 계산값을 실제 원문의 함수·배열·분기까지 추적하고, 공식 문서의 대상·버전·API 예외를 보존했습니다. GPU 측정과 설명용 CPU 검산을 구분했습니다.
- 기존 이론 26편의 수식 80개도 읽어 일반식이 숫자 예 뒤에 가려진 11편 25카드를 보완했습니다. 공개 원문 패널·모바일 수식·장면 전환을 확인했고 누적 292회 화면 검사를 통과했습니다.
- 고정한 index 소스에서 실제 앱 `tsc -b`와 production build가 통과했고 1,679개 정적 경로를 생성했습니다. 146편 학습 계약 strict, 전역 문장 baseline, 명시적 수식 1,435개 검사를 통과했습니다. 첫 빌드에서 발견한 출처 종류 타입 한 곳을 고쳐 다시 통과했으며 결과는 `teach-system-audit/checkpoint-146.json`에 기록했습니다. 이 중간 저장은 아직 배포하지 않았습니다.

### Teach-system 전수 개선: 150편 중간 저장 (2026-10-04)

- 전체 799편 중 누적 150편의 실제 본문 검토와 개선·유지 검증을 마쳤습니다. 나머지 649편을 계속 검토하며 goal은 진행 중입니다.
- 이번 4편은 부동소수점 정밀도·프리픽스 캐시·희소 곱셈·은행 장부입니다. 같은 입력과 장부를 본문·그림·원문·연습문제에서 끝까지 대조했습니다.
- 반 간격의 짝수 반올림, 캐시 일치 길이와 실행 순서, 실제 Miller의 034 계수, 송금과 원금 상환·손실의 서로 다른 기록을 교정했습니다. 공식 자료의 버전·기관·시행 날짜와 가정 사례를 구분했습니다.
- 최신 8회 화면을 포함해 누적 300회 화면 검사를 통과했습니다. 원문 패널·키보드·자동 재생·모바일 수식과 독립 검수는 각 감사표에 기록했습니다.
- 고정한 index 소스에서 실제 앱 `tsc -b`와 production build가 통과했고 1,679개 정적 경로를 생성했습니다. 150편 학습 계약 strict, 전역 문장 baseline, 명시적 수식 1,441개 검사도 통과했습니다. 결과는 `teach-system-audit/checkpoint-150.json`에 기록했습니다. 이 중간 저장은 아직 배포하지 않았습니다.

### Teach-system 전수 개선: 159편 중간 저장 (2026-10-04)

- 전체799편 중 누적159편을 실제 본문으로 검토해131편을 재작성하고28편의 기존 설명 흐름을 검증했습니다. 나머지640편을 계속 검토하며 goal은 진행 중입니다.
- 이번9편은 확률·기댓값·분산·추측 디코딩·타원곡선·페어링·중앙은행·레포·지급결제입니다. 같은 수치와 원문을 본문·그림·연습문제에 적용했습니다.
- 구현의 실제 확률/캐시·최종 지수와 교과서 식의 관계, 표본 평균·분산 조건, 은행 장부와 기대 경로, 지급량·유동성·최종성/반환의 차이를 보완했습니다.
- 누적318회 화면 검사와 각 글의 원문 패널·수식 내부경계·키보드·재생·모바일 및 독립 검수를 확인했습니다.
- 고정index 전역 검사 결과는 teach-system-audit/checkpoint-159.json에 기록합니다. 아직 배포하지 않았습니다.

- 159편 고정index 최종 검사: 학습strict159편·실제 tsc -b·Vite빌드9.91초·정적1679경로·prose799편 재검토0·수식1443개 모두 명시주석 PASS. 처음 저장 대상에서 빠진 진입/참조 파일5개를 보완하고 전체 검사를 다시 통과했습니다.

### Teach-system 전수 개선: 165편 중간 저장 (2026-10-04)

- 전체 799편 중 누적 165편을 실제 본문으로 검토해 134편을 재작성하고 31편의 기존 설명 흐름을 검증했습니다. 나머지 634편을 계속 검토하며 goal은 진행 중입니다.
- 이번 6편은 사업 모델·프랜차이즈·일상 운영·교차 엔트로피·암호 기초·추측 디코딩 변형입니다. 본문과 그림, 원문, 기초 6·심화 4의 숫자와 적용 조건을 맞췄습니다.
- 정산 시차와 통제 이전, 점주 노동의 기회비용, 근로와 휴게, 공시 관할 범위, 실제 PyTorch의 분모·계산 순서, 암호 입력 검증, 후보 트리의 메모리·검증 비용을 보완했습니다.
- 누적 330회 화면 검사와 각 글의 원문 패널·수식 내부 경계·키보드·재생·독립 검수를 확인했습니다. CE의 수학 기호 글꼴 경고도 수정 후 양폭 재검수했습니다.
- 고정 index 전역 검사 결과는 teach-system-audit/checkpoint-165.json에 기록합니다. 아직 배포하지 않았습니다.

- 165편 고정 index 최종 검증: 실제 `tsc -b`·Vite 빌드 9.44초·정적 public route 1,679개와 404 생성 모두 종료 0. strict 학습 165편, 전체 문장 799편(재검토 0), 명시 수식 주석 1,441/1,441개도 종료 0입니다.

### Teach-system 전수 개선: 171편 중간 저장 (2026-10-04)

- 전체 799편 중 누적 171편을 실제 본문으로 검토해 137편을 재작성하고 34편의 기존 설명 흐름을 검증했습니다. 나머지 628편을 계속 검토하며 goal은 진행 중입니다.
- 이번 6편은 인테리어·입지·점포 손익·FFT·FlashAttention·해시입니다. 사례의 지급·전환·비용과 실제 C/Rust/Python 원문, 기초 6·심화 4의 계산·적용 조건을 맞췄습니다.
- 공정별 합의한 지급, 행정 요건과 임대차, 관측값과 가정, 현금과 손익, 분자와 분모의 변화, FFT의 실제 변환값, softmax의 중간 lane 부분합, 해시 패딩·capacity·실행 범위를 보완했습니다.
- 누적 342회 화면 검사와 각 글의 원문 패널·수식 내부 경계·키보드·재생·독립 검수를 확인했습니다.
- 고정 index 전역 검사 결과는 teach-system-audit/checkpoint-171.json에 기록합니다. 아직 배포하지 않았습니다.
- 고정 index 9,205개 소스·설정 파일 검증 후 실제 앱 `tsc -b`, 전체 빌드, 정적 1,679경로 및 404 생성, strict 학습 171편, 공개 799편 문장 재검토 0, 수식 1,442/1,442개 명시적 주석 검사를 실제 종료 코드 0으로 확인했습니다.

### Teach-system 전수 개선: 177편 중간 저장 (2026-10-04)

- 전체 799편 중 누적 177편을 실제 본문으로 검토해 140편을 재작성하고 37편의 기존 설명 흐름을 검증했습니다. 나머지 622편을 계속 검토하며 goal은 진행 중입니다.
- 이번 6편은 공급망·상가 임대차·점포 양도·Word2Vec·Attention·Poseidon입니다. 사례의 지급·전환·비용과 실제 C/Rust/Python 원문, 기초 6·심화 4의 계산·적용 조건을 맞췄습니다.
- 공급망의 수출액·부가가치와 관세 부담, 보증금 지급·반환 및 관할 범위, 인수일 재고·잔금·고객정보 이전, Word2Vec 위치·행·실제 입력 방향, Attention 작업 분할·백엔드 실패, Poseidon 매개변수·증명·실행 범위를 보완했습니다.
- 누적 354회 화면 검사와 각 글의 원문 패널·수식 내부 경계·키보드·재생·독립 검수를 확인했습니다.
- 고정 index의 9,255개 source/config를 확인한 사본에서 학습 계약 177편·전역 문장 호흡·수식 1,444개 주석·실제 tsc -b·전체 빌드가 종료 코드 0으로 통과했습니다. 정적 경로 1,679개와 404 fallback을 생성했습니다. 원문 파일의 기존 공백은 SHA256 일치를 보존했으며 whitespace 검사를 통과로 보고하지 않습니다. 아직 배포하지 않았습니다.

- 177편 묶음은 `9739b218`로 배포했습니다. GitHub Pages action `37211438985`의 build/deploy가 성공했고 추가 6편의 실제 공개 화면 12회(390·1440px) 검사가 모두 통과했습니다. 전역 학습 799편·개념 연결·구조·읽기 순서 검사도 통과했습니다. 순서 검사의 첫 실행은 디스크 부족으로 실패해 오래된 임시 Vite 캐시 3.6GB를 정리하고 분리 캐시로 재실행했습니다. 전체 799편의 본문 개선 goal은 계속 진행 중입니다.

### Teach-system 전수 개선: 184편 중간 저장 (2026-10-05)

- 전체 799편 중 누적 184편을 실제 본문으로 검토해 145편을 재작성하고 39편의 설명 흐름을 검증했습니다. 나머지 615편을 계속 검토하며 goal은 진행 중입니다.
- 이번 7편은 폐업·원상복구, 토지개발, Word2Vec 학습 목표, 이진체 증명, Paillier, 기업의 경계, CUDA Graph입니다. 같은 사례와 공식 원문·코드·그림·기초 6/심화 4를 대조했습니다.
- 보증금과 직접 원상복구비의 중복 차감, 잔여 예산과 실제 이익, CBOW 구현의 평균·역전파, 체 연산과 증명 범위, 암호문 덧셈과 부호 범위, 기업 경계의 동률·설립비, 비동기 GPU 제출 시간과 주소 수명을 교정했습니다.
- 누적 368회 화면 검사와 각 글의 원문 패널·전체 장면·수식 내부 경계·키보드·재생·독립 검수를 확인했습니다. 병렬 편집으로 개발 화면이 재생성되는 경우에는 브라우저의 Vite 개발 연결만 고정해 최신 화면의 모든 조작을 다시 검증했습니다.
- 고정 index 전역 검사 결과는 teach-system-audit/checkpoint-184.json에 기록했습니다. 아래 운영 확인까지 완료했습니다.

- 184편 고정 소스 9,323개를 확인한 사본에서 실제 앱 `tsc -b`·전체 빌드(9.42초)·정적 1,679경로와 404 생성이 종료 0으로 통과했습니다. 전역 학습 799편·개념 3,843개/관계 6,139개·수식 1,452개 주석·문장 호흡·글 구조·읽기 경로도 종료 0입니다. Paillier 원문 8파일의 SHA256을 보존했으며 원래 있던 공백을 whitespace 검사 통과로 보고하지 않습니다.

### 184편 운영 확인 · 2026-10-05

- `f92d9f61` / Actions `37213053758`: build와deploy 성공.
- 이번7개 경로를 공개 사이트의390·1440폭에서 확인:14views, 실패0. 상세는 `teach-system-audit/checkpoint-184-production.json`.
- 전체799편 중184편 배포 확인이며 전체 개선은 계속 진행합니다.

### Teach-system 전수 개선: 189편 중간 저장 (2026-10-05)

- 전체799편 중189편의 실제 본문을 검토했습니다. 재작성150편·유지검증39편이며 나머지610편을 계속 검토합니다.
- 이번5편: Word2Vec negative sampling, fastText 부분 문자열, CPU 제출/GPU 동기화, MPC, 규모와 비용 구조. 실제 원문·코드 실행·같은 수치 사례·6+4·목차·개념 연결을 대조했습니다.
- 잘못된 Young 논문 링크와 고정비/동률/독점 추론, MPC 출력으로 드러나는 정보, fastText 평균과 반복 주소, CPU/GPU 시간의 합산·완료 조건을 교정했습니다.
- 새5편10views와 누적378views 통과. 원문 패널·전체 장면·10답안·모바일 수식 내부·키보드·재생·reduced motion 검증을 별도로 수행했습니다.
- 고정 index의 전체 검사와 배포 결과는 `teach-system-audit/checkpoint-189.json`에 이어 기록합니다. 전체goal은 진행 중입니다.

- 189편 고정 소스9,432파일의 전체 검사 완료: 실제 `tsc -b`·Vite10.59초·정적1,679경로/404 생성 종료0. 학습799·개념3,844/관계6,148·수식1,460주석·구조·읽기순서91목록/442선수관계도 통과했습니다. 최초 구조 문구와 최신 fastText 검수 해시 차이는 교정 후 재실행했습니다. 보존한 원문의 공백은 수정하지 않았고 관련39파일SHA256을 확인했습니다.

### 2026-10-05 · 189편 운영 확인

- `10dac5b4` 배포 작업 `37214967175` 성공. 새 5편의 390·1440 화면 10개에서 오류 0건을 확인했습니다.
- 시장 지배력과 Groth16 후속 개선도 개별 검증을 마쳤습니다. 현재 실제 검토와 로컬 검증 완료는 191편이며, 남은 608편을 계속 검토합니다.

### Teach-system 전수 개선: 195편 중간 저장 (2026-10-05)

- 전체 799편 중 누적 195편의 실제 본문을 검토했습니다. 재작성 156편·유지 검증 39편이며, 남은 604편을 계속 검토합니다.
- 이번 6편은 시장 지배력과 마크업, Groth16, 최저임금 자연실험, 추론 최적화 계층, Unicode 인코딩, PLONK입니다. 작은 수치 사례에서 출발해 전체 구조·용어·한 요청의 경로·실제 원문과 코드·한계와 예측 질문으로 이어지도록 다시 썼습니다.
- 가격과 한계수입, 노동시간과 고용 비교, 요청 지연시간과 GPU 작업시간, grapheme·code point·UTF-16·UTF-8, QAP와 pairing, selector·복사 제약·몫 다항식을 본문·그림·실행 결과·기초 6/심화 4에서 같은 조건으로 대조했습니다.
- 새 6편의 실제 코드와 고정 원문을 실행하거나 해시로 대조했습니다. Rust Groth16과 Go gnark PLONK의 성공·실패 fixture, utf8proc C와 Node의 정규화 길이, 추론 시간·비용 계산, 경제 모델의 경계·반례를 각각 검증했습니다.
- 새 6편 12개 화면과 누적 390개 화면에서 390·1440 폭, 수식 내부 경계, SVG 글자, 전체 장면, 키보드, 재생, reduced motion, 콘솔과 요청 실패를 검사했습니다. Unicode 그림의 2px 선은 정적 검사에서 발견해 1.25px로 고친 뒤 다시 통과했습니다.
- 전체 799편의 학습 계약·글 구조·문장·수식·개념 그래프·토폴로지·읽기 경험·읽기 순서와 실제 앱 TypeScript 검사가 통과했습니다. 전체 빌드는 10.04초에 끝났고 정적 공개 경로 1,679개와 404 fallback을 만들었습니다. 자세한 결과는 `teach-system-audit/checkpoint-195.json`에 기록했습니다.

### 2026-10-05 · 195편 운영 확인

- `1167a112` 배포 작업 `37299527933`의 전체 감사·빌드·배포가 성공했습니다.
- 새 6편의 실제 공개 사이트를 390·1440 폭에서 다시 열어 12개 화면 모두 실패 0건을 확인했습니다. DOM 순서, 가로 넘침, KaTeX 오류와 수식 내부 경계, SVG 글자 이탈, 장면 크기 변화, 콘솔 오류와 요청 실패가 모두 0건입니다.
- 운영 검사 원본은 `teach-system-audit/checkpoint-195-production.json`에 기록했습니다. 전체 799편 중 남은 604편의 실제 본문 검토를 계속합니다.

### 2026-10-06 · 모바일 주소 표시줄 전환 시 읽기 위치 안정화

- 기존 Viz만 `dvh`에서 `svh`로 바꾼 조치는 전역 문서 shell을 다루지 못했다. root의 Tailwind `min-h-screen`과 모바일 `fixed` header를 각각 `min-h-svh`와 문서 흐름을 차지하는 `sticky` header로 교체하고, 주소 표시줄 높이에 따라 규칙이 전환될 수 있는 `max-height` media query를 제거했다.
- `audit-reading-experience`가 raw `100dvh`뿐 아니라 `100vh`·`100lvh`와 Tailwind `h-screen`·`min-h-screen`·`max-h-screen`, 전역 shell의 stable header 구조까지 검사하도록 보강했다.
- 모바일 실제 브라우저의 주소 표시줄 표시·숨김 회귀 검사는 배포 뒤 실기기에서 확인할 항목으로 남긴다.
- 공용 장면 Viz 418개는 640px 미만에서 고정 높이·내부 세로 스크롤·그림 최소 폭을 해제한다. `AnimatedSceneControls`는 긴 탭 행 대신 현재 장면 이름, `이전 / 번호 / 다음`, 전체 폭 재생 버튼을 쓰는 모바일 UI를 별도로 렌더한다.
- 공용 수업 흐름 Viz도 단계 지도를 한 열로 바꾸고, 폭 합계가 390px을 넘던 세 조작 버튼을 모바일 전용 3열로 교체했다. 데스크톱의 전체 장면 탭과 고정 control row는 640px 이상에서 유지한다.

### 2026-10-06 · 모바일 Viz 화살표 크기 회귀 수정

- 모바일 전역 규칙이 Viz 안의 모든 `svg`를 `width: 100%`로 덮어써 수업 흐름의 `20×12px` 화살표가 390px 화면에서 `287×84px`로 커지는 문제를 재현했다.
- 폭 맞춤 대상을 원래 `w-full`인 도표, canvas 바로 아래의 최상위 도표, `StepViz`의 최상위 도표로 제한했다. 연결 화살표·개념 glyph·아이콘은 컴포넌트가 선언한 크기를 유지한다.
- vLLM 수업 흐름의 390px 화면에서 작은 화살표 `23×14px`, 회전한 상세 화살표 `18×45px`, 문서 폭 `390/390px`, 가로 넘침 0을 확인했다. Autoencoder 흐름의 화살표와 glyph도 화면 안에 남는 것을 확인했다.
- 읽기 경험 감사에 `mobileVizIntrinsicSvgSizing`을 추가해 모든 하위 SVG 또는 `StepViz` 전체 SVG를 다시 100% 폭으로 만드는 전역 selector가 들어오면 실패하게 했다.

### 2026-10-06 · 모바일 상단 카테고리 사이드바

- 모바일 상단 header 왼쪽에 전체 카테고리를 여는 메뉴 버튼을 추가했다. 기존 `Sidebar`를 그대로 사용해 현재 카테고리, 현재 글, 분야별 읽기 순서를 데스크톱과 같은 구조로 탐색할 수 있다.
- 사이드바에는 별도 닫기 버튼과 배경 영역 닫기를 제공한다. `Escape`와 카테고리 링크 이동으로도 닫히며, 열려 있는 동안 본문 스크롤을 잠그고 키보드 focus가 사이드바 밖으로 빠지지 않게 했다.
- Playwright 390×844에서 버튼 `40.5×40.5px`, 사이드바 `336×781px`, 문서 폭 `390/390px`와 가로 넘침 0을 확인했다. 열기 직후 닫기 버튼 focus, 처음·마지막 focus 순환, `Escape`·배경·링크 이동 뒤 focus와 스크롤 복구를 확인했다.
- 1440×1000에서는 모바일 버튼을 숨기고 기존 데스크톱 사이드바 `324×937px`를 유지했다. 열린 상태에서 데스크톱 폭으로 바뀌면 drawer를 닫고 본문 스크롤도 복구한다. 읽기 경험 strict 감사에 모바일 trigger와 dialog의 접근성·닫기·스크롤 잠금 계약을 추가했다.
- 변경 파일 ESLint, 읽기 경험 strict 감사, 실제 `tsc -b`와 Vite production build가 종료 코드 0으로 통과했으며 정적 공개 경로 1,679개와 404 fallback을 생성했다.

### 2026-10-06 · 철학·역사·경제사 범위 재점검 시작

- 공개 catalog 799편을 분야별로 다시 집계했다. 컴퓨터 기술 685편, 경제 47편, 금융 18편, 정치 9편, 법 9편, 전자 22편, 역사 9편이며 철학은 0편이다. 역사 9편도 모두 사료 작성자·기록 숫자·사료 추론 방법에 속해 실제 사건과 제도의 시간축이 비어 있다.
- `docs/world-knowledge-coverage.md`에 철학의 질문 축, 세계사의 방법·시간 두 경로, 경제사의 생산·장부·권리 시간축과 지역 편향 검사 기준을 기록했다. 글 개수와 열 단계 형식은 깊이의 완료 근거로 쓰지 않는다.
- 편집 정본에 목록의 `시간순 / 주제순 / 선수 개념순 / 혼합` 기준, 철학의 독립 선수 영역, 역사 서술의 시기·지역·인과 구분, 얕은 구조화 글의 본문 재판정 규칙을 추가했다.
- 첫 구현 묶음은 철학의 논증·인식·윤리 3편과 경제사의 농업 잉여·산업화·국제 통화 질서 3편이다. 이후 고대부터 현대까지의 세계사, 비서구 사상사와 철학의 정치·과학·마음·언어로 확장한다. 전체 goal은 진행 중이다.

### Teach-system 전수 개선: 261편 중간 저장 (2026-10-06)

- 철학을 독립 분야로 만들고 `논증과 반례`, `지식·믿음·우연`, `결과·의무·성품` 3편을 선수 개념순으로 연결했다. 경제사에는 `농업 잉여와 국가`, `산업혁명의 임금·에너지`, `금본위제·대공황·브레턴우즈` 3편을 시간순으로 연결했다.
- 새 6편은 하나의 수치 사례를 열 단계에서 반복해 썼다. 실제 원문·논문에 사례를 대조하고, 경쟁 설명과 적용 범위, 다음 사례를 판단하는 세 질문까지 본문에 넣었다. 개념 18개와 관계 18개, 각 글의 기초 6문제·심화 4문제도 등록했다.
- 분야와 카테고리 화면에 `시간순 / 주제순 / 선수 개념순 / 혼합` 배열 기준을 표시했다. 역사 분야의 전체 읽기 순서는 사료 읽기 3단계 뒤에 경제사 시간축이 오도록 실제 stage 순서를 따른다.
- 공개 catalog는 805편이 되었고, 실제 본문 검토는 누적 261편이다. 새 6편의 개별 검사, 전체 805편의 학습 계약, 개념 그래프 3,862개·관계 6,166개, 수식 1,471개, 구조·토폴로지·읽기 경험 검사가 종료 코드 0으로 통과했다.
- 새 6개 경로를 390px과 1440px에서 각각 열어 총 12개 화면의 절 순서, 그림 너비, 가로 넘침, 복습 질문, 콘솔 오류를 확인했다. 실패는 0건이었다. 실제 `tsc -b`와 Vite production build가 9.33초에 통과했고 정적 공개 경로 1,700개와 404 fallback을 생성했다.
- 남은 544편의 본문 깊이 재검수와 세계사·철학의 빈칸 확장은 계속 진행한다. 글 수와 형식만으로 완료 처리하지 않는다.

### 2026-10-06 · 261편 운영 확인

- `a695940e` 배포 작업 `37474262602`의 전체 감사·빌드·배포가 성공했다.
- 공개 사이트에서 새 6편을 390px·1440px로 12회 검사했다. 열 절의 순서, 글마다 그림 3개, 문서와 그림의 가로 넘침, 예측 질문 3개, 콘솔 오류와 실패 요청을 확인했으며 실패는 0건이었다.
- 390px 철학 분야 화면에는 `선수 개념순`과 논증→지식→윤리의 세 단계가, 역사 분야 화면에는 `혼합`과 사료 읽기→경제사 시간축의 네 단계가 실제 순서대로 표시된다.

### Teach-system 전수 개선: 267편 중간 저장 (2026-10-06)

- 철학의 첫 선수 경로를 세 질문에서 여섯 질문으로 넓혔다. `동의·자유·정당한 권력`, `증거·모형·인과 설명`, `행동·의미·기계 이해`를 더해 논증→지식→윤리→정치→과학→마음의 순서로 읽을 수 있다.
- 경제사는 `장거리 교역과 신용`, `식민 플랜테이션·노예제·수탈`, `탈식민·석유 충격·부채`를 추가했다. 곡물 장부에서 교역망·식민 상품망·산업화·국제 통화·1980년대 부채 위기까지 여섯 시기를 시간순으로 잇는다.
- 새 여섯 글은 한 수치 사례를 열 절에서 반복하고, 실제 원문·데이터·연구의 주장 범위를 따로 밝혔다. 2차 철학 개관은 공식 원문과 구별해 `연구·해설` 근거로 표시한다.
- 공개 catalog는 811편이며 실제 본문 검토는 누적 267편이다. 개념 3,880개·관계 6,184개와 글마다 기초 6문제·심화 4문제를 등록했고, 전체 학습 계약·구조·수식·읽기 경험·읽기 순서·토폴로지 검사를 통과했다.
- 새 여섯 경로를 390px과 1440px에서 12회 검사했다. 열 절의 순서, 그림 3개, 예측 질문 3개, 문서와 그림의 가로 넘침, 콘솔 오류와 실패 요청은 모두 이상이 없었다. 철학·경제사·역사 화면도 두 폭에서 6회 열어 배열 기준과 단계 순서를 확인했다.
- 실제 `tsc -b`와 Vite production build가 통과했고 정적 공개 경로 1,718개와 404 fallback을 생성했다. 남은 544편의 본문 재검수와 세계사·비서구 철학의 빈칸은 계속 진행한다.

### 2026-10-06 · 267편 운영 확인

- `e2afb739` 배포 작업 `37480082974`의 전체 811편 감사와 GitHub Pages 배포가 성공했다. CI의 문장 호흡·쉬운 한국어 검사도 함께 통과했다.
- 공개 사이트에서 새 여섯 글을 390px·1440px로 12회 검사했다. 열 절의 순서, 그림 3개, 예측 질문 3개, 문서와 그림의 가로 넘침, 콘솔 오류와 실패 요청은 모두 0건이었다.
- 철학 분야, 경제사 카테고리, 역사 분야도 두 폭에서 6회 검사했다. `선수 개념순 / 시간순 / 혼합` 표기와 철학 6단계·경제사 6시기·역사 4단계가 의도한 순서로 표시됐다.
- 검수 원본은 `teach-system-audit/checkpoint-267.json`에 기록했다. 전체 goal은 진행 중이며 남은 기존 글 544편과 세계사·비서구 철학의 빈칸을 계속 다룬다.

### Teach-system 전수 개선: 273편 중간 저장 (2026-10-07)

- 세계사를 `제국·도로·세금·법 → 교역·종교·번역망 → 정복·질병·은 → 혁명·시민권·산업 제국 → 세계대전·대공황·대중 국가 → 냉전·탈식민·세계화`의 여섯 시기로 연결했다. 역사 분야에서는 사료 읽기 3단계 뒤에 이 세계사 축과 별도의 경제사 축이 이어진다.
- 새 여섯 글은 곡물 100자루, 향신료 100묶음, 포토시 은 100, 주민 100명, 전시 사회 100가구, 신생국 예산 100을 각각 열 절에서 끝까지 추적한다. 실제 비율이 아닌 설명용 수치는 명시했고, 1차 사료·공식 문서와 2차 연구가 허용하는 주장 범위를 분리했다.
- 아소카 칙령, 실크로드 개관과 마르코 폴로 필사본, 포토시 미타와 감염병 비교 연구, 1789년 권리 선언과 베를린 회의 외교 문서, 국제연맹 규약과 미국의 불황·전시 자료, 반둥 공동성명과 마라케시 선언을 본문의 사례에 대입했다.
- 공개 catalog는 817편이며 실제 본문 검토는 누적 273편이다. 개념 3,898개·관계 6,202개와 글마다 기초 6문제·심화 4문제를 등록했다. 데이터로 정의한 공용 섹션도 실제 공개 anchor로 감사하도록 학습 계약 검사기를 보완했다.
- 전체 817편의 학습 계약·구조·수식·개념 그래프·문장 호흡·쉬운 한국어·읽기 경험·읽기 순서·토폴로지 검사를 통과했다. 실제 `tsc -b`와 Vite production build가 9.49초에 끝났고 정적 공개 경로 1,732개와 404 fallback을 생성했다.
- 새 여섯 경로와 세계사·역사 목록을 390px·1440px에서 16회 검사했다. 열 절의 순서, 그림 3개, 복습 질문 3개, 여섯 시기의 순서, 문서·그림의 가로 넘침, 콘솔 오류와 실패 요청은 모두 0건이었다. 남은 기존 글 544편과 비서구 철학·지역별 세계사의 빈칸은 계속 다룬다.

### 2026-10-07 · 273편 운영 확인

- `4dbd10b0` 배포 작업 `37485267838`의 전체 817편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·빌드가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 세계사·역사 목록을 390px·1440px로 16회 검사했다. 열 절의 순서, 글마다 그림 3개와 복습 질문 3개, 시간순 여섯 단계와 역사 분야의 다섯 단계, 가로 넘침, 콘솔 오류와 실패 요청은 모두 이상이 없었다.
- 검수 원본은 `teach-system-audit/checkpoint-273.json`에 기록했다. 전체 goal은 진행 중이며 남은 기존 글 544편과 비서구 철학·지역별 정치·사회·생활사의 빈칸을 계속 다룬다.

### Teach-system 전수 개선: 279편 중간 저장 (2026-10-07)

- 철학 분야에 `사상 전통` 묶음을 만들고 유가·도가·초기 불교·《바가바드 기타》·고전기 이슬람 인과론·아칸 인격론 여섯 글을 주제순으로 연결했다. 기존 철학 선수 도구 여섯 단계 뒤에 이 묶음을 두어, 서양 철학의 한 연표가 다른 전통을 대신하지 않게 했다.
- 곡물 100자루, 물 100단위, 모욕을 들은 10초, 수확 조건 100, 불과 솜의 11번 실험, 다리 복구 100시간을 각 글의 열 절에서 끝까지 다시 썼다. 인·예·덕치, 도·이름·무위, 다섯 집합·무상·무아, 다르마·카르마 요가·결과 집착, 팔사파·칼람·필연적 연결, 인간 지위·도덕적 인격·관계적 행위자성을 생활 행동에 붙인 뒤에 이름을 제시했다.
- 무위를 무행동으로, 무아를 허무주의로, 무집착을 결과 무시로, 알가잘리를 반과학으로, 공동체적 인격론을 개인 권리의 부정으로 읽는 오류를 각 글의 반례와 한계 절에서 따로 막았다. 고전 원전·필사본과 현대의 동료 검토 해설도 같은 증거로 섞지 않았다.
- 공개 catalog는 823편이며 실제 본문 검토는 누적 279편이다. 개념 3,916개·관계 6,220개와 새 글마다 기초 6문제·심화 4문제를 등록했다. 전체 학습 계약·개념 그래프·구조·수식·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어 검사가 종료 코드 0으로 통과했다.
- 실제 `tsc -b`와 Vite production build가 9.73초에 끝났고 정적 공개 경로 1,746개와 404 fallback을 생성했다. 새 여섯 경로와 사상 전통·철학 목록을 390px·1440px에서 16회 열어 열 절, 그림 3개, 버튼·문서 폭, 콘솔 오류와 실패 요청을 확인했다. 모바일 높이를 844px에서 700px로 바꿔도 여섯 글의 `scrollY`가 그대로였고 상단 메뉴에서 사이드바 dialog가 열렸다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 본문 깊이 재검수와 철학의 언어·미학·형이상학, 사상 전통의 시대별 변화, 지역별 정치·사회·생활사의 빈칸을 계속 다룬다.

### 2026-10-07 · 279편 운영 확인

- `d53fc98d` 배포 작업 `37489498566`의 전체 823편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·빌드가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 사상 전통·철학 목록을 390px·1440px로 16회 검사했다. 열 절, 글마다 그림 3개와 복습 질문 3개, 주제순 여섯 단계, 버튼과 문서의 가로 넘침, 콘솔 오류와 실패 요청은 모두 이상이 없었다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 좌표가 바뀌지 않았고 상단 메뉴의 모바일 사이드바 dialog도 모두 열렸다. 검수 원본은 `teach-system-audit/checkpoint-279.json`에 기록했다.
- 전체 goal은 진행 중이며 남은 기존 글 544편과 철학의 언어·미학·형이상학, 사상 전통의 시대별 변화, 지역별 정치·사회·생활사의 빈칸을 계속 다룬다.

### 2026-10-07 · 291편 운영 확인

- 파생상품의 가격 형성부터 판매 설명까지를 `무차익·보유비용 → 중앙청산·증거금 → 옵션 복제·풋콜 등가 → 그릭스·동적 헤지 → 금리 파생상품 → 적합성·설명의무`의 여섯 단계로 연결했다. 대학 금융 기초 과정과 파생상품투자권유자문인력 교육 범위를 함께 대조해, 계산 원리와 고객 보호 절차를 같은 말로 뭉개지 않았다.
- 공개 catalog는 835편이며 실제 본문 검토는 누적 291편이다. 이 가운데 재작성·추가 249편, 기존 수업 흐름 유지 검증 42편이다. 전체 835편의 기초 6문제·심화 4문제 계약, 개념 3,952개·관계 6,256개, 수식 1,471개, 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어 검사가 통과했다.
- `b0b3ee10` 배포 작업 `37500055844`가 성공했다. 공개 사이트에서 새 여섯 글과 금융시장·금융 분야 목록을 390px·1440px로 열어 총 16개 화면의 가로 넘침, 콘솔 오류와 실패 요청을 확인했고 모두 0건이었다.
- 390px에서는 여섯 글 모두 높이를 844px에서 700px로 바꾼 뒤에도 `scrollY=1800`을 유지했고, 상단 메뉴의 모바일 카테고리 사이드바도 열렸다. 시각화 장면과 조작 버튼은 모바일 화면 안에 들어왔다. 전체 결과는 `teach-system-audit/checkpoint-291.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 파생상품의 환·원자재 헤지, 구조화 상품, 신용 파생, 장외 계약·담보·CVA, VaR·기대손실·스트레스 검사를 계속 다룬다.

### Teach-system 전수 개선: 297편 중간 저장 (2026-10-07)

- 파생상품의 실제 사용과 위험 관리를 `순통화노출·선도포인트·교차통화 베이시스 → 원자재 보유비용·편익수익률·롤수익률 → 옵션 조합·구조화 상품 → 신용부도스왑·회수율·트랜치 → 장외 기본계약·담보·상계·CVA → VaR·기대손실·스트레스·모형 위험`의 여섯 단계로 연결했다.
- 대학 금융·위험관리 과정과 파생상품투자권유자문인력 교육 범위를 대조했다. 가격 식, 실제 현금흐름, 계약·담보 절차, 고객에게 설명할 손실 경계를 한 사례 안에서 차례로 보여 주되 서로 다른 개념으로 구분했다.
- 환헤지 사례의 현물 1,350원·원화 3%·달러 5%·3개월 조건은 `1,350×1.0075÷1.0125=1,343.33원`으로 독립 검산했다. 남은 80만 달러의 고정액은 약 10억 7,467만 원이다. 선도환율을 미래 현물환율 예측으로 읽지 않도록 보유비용 관계와 시장 베이시스를 분리했다.
- 공개 catalog는 841편이며 실제 본문 검토는 누적 297편이다. 이 가운데 재작성·추가 255편, 기존 수업 흐름 유지 검증 42편이다. 남은 기존 글 544편의 본문 재검수와 세계 지식 범위 확장은 계속 진행한다.
- 전체 841편의 기초 6문제·심화 4문제 계약, 개념 3,970개·관계 6,274개, 수식 1,471개, 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어 검사가 종료 코드 0으로 통과했다. 실제 `tsc -b`와 Vite production build도 통과했고 정적 공개 경로 1,784개와 404 fallback을 생성했다.
- 새 여섯 경로를 390px·1440px에서 12회 검사했고 실패는 0건이었다. 여섯 글과 금융시장·금융 목록을 합친 16개 화면도 가로 넘침·콘솔 오류·실패 요청 없이 열렸다. 모바일 높이를 844px에서 700px로 바꿔도 여섯 글 모두 `scrollY=1800`을 유지했고 상단 메뉴의 사이드바가 열렸다.
- 전체 goal은 진행 중이다. 배포 뒤 같은 22개 운영 검사를 다시 실행하고, 남은 기존 글 544편과 파생상품의 정량 심화·국가별 제도 비교를 계속 다룬다.

### 2026-10-07 · 297편 운영 확인

- `54a82ab0` 배포 작업 `37504823862`의 전체 841편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·빌드가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 검사했다. 문서와 그림의 가로 넘침, 콘솔 오류와 실패 요청은 모두 0건이었다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글 모두 `scrollY=1800`을 유지했고, 상단 메뉴의 모바일 사이드바도 열렸다. 총 22개 운영 검사 결과는 `teach-system-audit/checkpoint-297.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제·금융 등 세계 지식 범위 확장, 파생상품의 정량 심화와 국가별 제도 비교를 계속 다룬다.

### Teach-system 전수 개선: 303편 중간 저장 (2026-10-07)

- 파생상품의 정량 계산과 모형 통제를 `최소분산 헤지비율·베이시스 위험 → 이항 가격·블랙숄즈 연결·조기행사 → 내재변동성 표면·스큐·미소 → 할인계수 부트스트랩·다중곡선·핵심만기 헤지 → FVA·MVA·잘못된 방향의 상대방 위험 → 백테스트·손익 귀속·독립 모형 검증`의 여섯 편으로 확장했다.
- MIT 금융 과정, CME·OIC·BIS·ISDA의 공식 자료, GARP 2026 FRM과 파생상품투자권유자문인력 과정의 범위를 대조했다. 가격 계산, 실제 계약 현금, 담보·자금 운영, 판매와 모형 통제를 한 용어로 합치지 않고 선수 순서로 연결했다.
- 재고 1억 원과 계약가치 250만 원에서 32계약, 두 기간 미국형 풋 약 7.99와 유럽형 약 6.29, 변동성 위험반전 −6%포인트, 2년 할인계수 약 0.9067, 설명용 xVA 9.2, 250일 예외 7번의 amber 구간과 승수 1.83을 독립 검산했다. 기존 선물 글이 소유한 베이시스 위험 정본은 새로 만들지 않고 선수 개념으로 재사용했다.
- 공개 catalog는 847편이며 실제 본문 검토는 누적 303편이다. 이 가운데 재작성·추가 261편, 기존 수업 흐름 유지 검증 42편이다. 남은 기존 글 544편의 본문 재검수와 세계 지식 범위 확장은 계속 진행한다.
- 전체 847편의 기초 6문제·심화 4문제 계약, 개념 3,987개·관계 6,292개, 수식 1,471개, 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어 검사가 종료 코드 0으로 통과했다. 실제 `tsc -b`와 Vite production build도 통과했고 7,186개 모듈을 변환해 정적 공개 경로 1,796개와 404 fallback을 생성했다.
- 새 여섯 경로를 390px·1440px에서 12회 검사했고 실패는 0건이었다. 여섯 글과 금융시장·금융 목록을 합친 16개 화면도 가로 넘침·콘솔 오류·실패 요청 없이 열렸다. 모바일 높이를 844px에서 700px로 바꿔도 여섯 글 모두 `scrollY=1800`을 유지했고 상단 메뉴의 사이드바가 열려 총 22개 로컬 확인을 통과했다.
- 전체 goal은 진행 중이다. 배포 뒤 같은 운영 검사를 다시 실행하고, 남은 기존 글 544편과 파생상품의 확률과정·고급 수치평가·국가별 시장 및 소비자보호 제도를 계속 다룬다.

### 2026-10-07 · 303편 운영 확인

- `dbd47591` 배포 작업 `37509032444`의 전체 847편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·빌드가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 검사했다. 문서·그림·조작 버튼의 가로 넘침, 콘솔 오류와 실패 요청은 모두 0건이었다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글 모두 `scrollY=1800`을 유지했고, 상단 메뉴의 모바일 사이드바도 열렸다. 총 22개 운영 검사 결과와 수치 검산은 `teach-system-audit/checkpoint-303.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제·금융 등 세계 지식 범위 확장, 파생상품의 확률과정·고급 수치평가·국가별 제도 비교를 계속 다룬다.

### Teach-system 전수 개선: 309편 중간 저장 (2026-10-07)

- 파생상품의 고급 가격 계산을 `브라운 운동·이토·위험중립 → 몬테카를로·경로의존·분산감소 → 블랙숄즈 PDE·유한차분·수치오차 → 지역·확률변동성·점프 → 단기금리·HJM·모형위험 → 위험강도곡선·회수·부도상관`의 여섯 편으로 연결했다.
- MIT의 확률계산·금융분석·금리모형·신용위험 강의와 바젤의 시장위험·CVA 기준을 가격 이론의 근거로 사용했다. 금융투자교육원의 파생상품투자권유자문인력 과정과 보수 과정, GARP 위험관리 과정은 상품·위험·법규·윤리·고객 설명에서 빠진 축을 찾는 범위표로 함께 대조했다.
- 주가 100·연 변동성 20%의 하루 흔들림 1.26과 제곱 1.59, 몬테카를로 지급 5·0·10·0의 평균 3.75와 표준오차 2.39→1.25, 유한차분 한 칸 값 0.2, −10% 이동의 약 7.9 표준편차, 하루 금리 흔들림 6.3bp와 HJM 평균 2bp, 보호료 1.2%·회수율 40%의 위험강도 2%와 1년 부도확률 1.98%를 독립 검산했다.
- 공개 catalog는 853편이며 실제 본문 검토는 누적 309편이다. 이 가운데 재작성·추가 267편, 기존 수업 흐름 유지 검증 42편이다. 전체 853편의 기초 6문제·심화 4문제 계약, 개념 4,003개·관계 6,309개, 수식 1,471개, 구조·토폴로지·읽기 경험·읽기 순서·문장 호흡·쉬운 한국어 검사가 종료 코드 0으로 통과했다.
- 실제 `tsc -b`와 Vite production build가 9.57초에 끝났고 7,193개 모듈을 변환해 정적 공개 경로 1,808개와 404 fallback을 생성했다. 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 열고, 모바일 높이·사이드바 6회를 더해 총 22개 로컬 검사를 수행했다. 문서·그림·버튼이 화면 안에 남았고, 수치 경로 화살표는 24px였으며 실패는 0건이었다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동값이 모두 0px였고 상단 메뉴의 336px 모바일 사이드바가 dialog로 열렸다. 전체 goal은 진행 중이며 남은 기존 글 544편과 다중자산·희귀사건 평가, 국가별 시장·고객보호·상계 집행 비교를 계속 다룬다.

### 2026-10-07 · 309편 운영 확인

- `80c4b5cb` 배포 작업 `37513569915`의 전체 853편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·빌드가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 검사했다. 문서·그림·버튼의 가로 넘침은 0건이고 숫자 흐름의 모바일 화살표는 27px 안에 머물렀다. 첫 검사에서 정적 리소스 HTTP 503이 한 번 기록됐지만 같은 22개 검사를 즉시 반복했을 때 재현되지 않았고 모두 통과했다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동값이 모두 0px였고, 상단 메뉴의 336px 모바일 사이드바 dialog도 모두 열렸다. 최종 운영 검수 원본은 `output/playwright/derivative-advanced-production/2026-10-06T18-54-28/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제·금융 등 세계 지식 범위 확장, 다중자산·희귀사건 평가와 국가별 시장·소비자보호·상계 집행 비교를 계속 다룬다.

### Teach-system 전수 개선: 315편 중간 저장 (2026-10-07)

- 국가별 파생상품 제도를 `한국·싱가포르의 진입 문과 지식 심사 → EU·영국의 CFD 적정성·레버리지·강제 청산·음수 잔액 보호 → 일본·호주의 소매 레버리지와 상품 유통 → 미국의 CFTC·SEC 관할과 FCM 고객자금 분리 → 장외파생의 청산·보고·비청산 위험 완화 → 국경 간 종료 일괄상계의 법적 집행과 규제 인정`의 여섯 편으로 연결했다.
- 대학 금융 과정은 가격과 시장 구조의 선수 순서로, 금융투자교육원 파생상품투자권유자문인력 과정은 장내·장외 상품·권유 실무·법규·윤리·분쟁의 누락 검사표로 썼다. 한국금융연수원 자산관리사(FP) 과정도 고객 자료·재무 목표에서 금융상품·주식·채권·파생금융상품과 투자설계 절차로 이어지는 은행 현장 범위표로 추가했다. 실제 숫자와 효력은 KRX·MoneySense·ESMA·FCA·일본 FSA·ASIC·SEC·CFTC·UNIDROIT·바젤 원문에 다시 대조했다.
- 한국의 1시간·3시간·1,000만 원과 10거래일·2,000만 원, 싱가포르 최근 3년 6회, CFD 현금 100×30배와 1% 손실 30, 일본 4% 증거금의 역수 25배, 미국 고객 현금 100의 증거금 20·잔액 80, 장외 100건 중 청산 60건, 상계 +12−7−2=3과 담보 뒤 0 대 상계 불인정 때 8을 각각 검산했다. 진입 자격·지식·적합성, 레버리지·청산·잔액 보호, 규제 인정·도산법상 집행을 같은 보호로 합치지 않았다.
- 공개 catalog는 859편이며 실제 본문 검토는 누적 315편이다. 이 가운데 재작성·추가 273편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,017개·관계 6,323개, 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 450개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 전체 학습 계약·개념 그래프·수식·구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도 검사가 종료 코드 0으로 통과했다. 기본 Node 메모리 한도에서는 거대 정본 TypeScript 검사 중 메모리가 소진되어 8GB 한도로 재실행했고, 실제 production build는 9.13초에 7,200개 모듈과 정적 공개 경로 1,820개 및 404 fallback을 생성했다.
- 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px 안에 들어왔고 숫자 흐름 화살표는 최대 27px였다. 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동은 모두 0px였고 336px 사이드바가 dialog로 열렸다. 결과는 `output/playwright/derivative-jurisdiction/2026-10-06T19-22-02-815Z/summary.json`에 기록했다.
- 이번 묶음은 한국·싱가포르·EU·영국·일본·호주·미국과 국제 장외 원칙을 첫 비교 기준으로 만든 것이다. 모든 국가의 제도를 다 썼다고 표시하지 않으며, 캐나다·홍콩·스위스 등 추가 관할과 다중자산·희귀사건 평가를 계속 보강한다.

### 2026-10-07 · 315편 운영 확인

- `930bd6bc` 배포 작업 `37518721023`의 전체 859편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·전체 글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·production build가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 검사했다. 본문 열 절, 핵심 도식 3개 이상, 문서·그림·버튼의 가로 넘침, 숫자 흐름 화살표 크기, 콘솔 오류와 실패 요청이 모두 기준을 통과했다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동값이 모두 0px였고, 상단 메뉴의 336px 모바일 사이드바 dialog도 모두 열렸다. 총 22개 운영 검사 결과는 `output/playwright/derivative-jurisdiction-production/2026-10-06T19-31-47-937Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제·금융 등 세계 지식 범위 확장, 다중자산·희귀사건 평가와 캐나다·홍콩·스위스 등 추가 관할 비교를 계속 다룬다.

### Teach-system 전수 개선: 321편 중간 저장 (2026-10-07)

- 은행·자격 과정의 파생상품 업무를 `은행 IRRBB·ALM 헤지 → IFRS 9 헤지회계 지정·효과·재조정 → 세금의 계약 성격·인식 시점·거주지 관할 → 포지션 한도·선의의 헤지 예외·시장감시 → KYC·실소유자·자금경로·STR → 민원 증거·분쟁 구제`의 여섯 편으로 연결했다.
- 금융투자교육원 파생상품투자권유자문인력 과정의 불공정거래·세제·AML·분쟁 과목과 한국금융연수원 FP의 고객·상품·투자설계 범위를 누락 검사표로 썼다. 실제 수치와 효력은 바젤 IRRBB, IFRS 9, 국세청·IRS, CFTC, FATF·KoFIU, 영국 Financial Ombudsman Service 원문에 다시 대조했다.
- 고정대출100·변동예금80에서 예금금리 2%→3% 때 NII 3.4→2.6, 100억 차입·80억 스왑의 80% 지정과 차입50억 뒤160%, 이익12−손실5=7과 Section 1256의 10→6+4, 관련계좌400+200=600과 한도500, 예상100·입금1,000·손실20·출금980, 계좌100−손실30=70과 필요증거금80의 부족10을 검산했다.
- 공개 catalog는 865편이며 실제 본문 검토는 누적 321편이다. 이 가운데 재작성·추가 279편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,033개·관계 6,340개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 453개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도·ESLint가 모두 통과했다. 8GB Node 한도에서 production build가 9.71초에 7,207개 모듈과 정적 공개 경로 1,832개 및 404 fallback을 생성했다.
- 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 27px였고, 높이를 844px에서 700px로 바꿔도 스크롤 이동은 모두 0px였다. 336px 사이드바도 dialog로 열렸다. 결과는 `output/playwright/derivative-professional-practice/2026-10-06T19-52-48-364Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수, 철학·역사·경제 등 세계 지식 확장, 파생상품의 다중자산·희귀사건·비청산 개시증거금·거래 생애주기와 추가 관할 비교를 계속 다룬다.

### 2026-10-07 · 321편 운영 확인

- `aa4462ab` 배포 작업 `37522614528`의 전체 865편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·전체 글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·production build가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 검사했다. 본문 열 절, 핵심 도식 3개 이상, 문서·그림·버튼의 가로 넘침, 숫자 흐름 화살표 크기, 콘솔 오류와 실패 요청이 모두 기준을 통과했다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동값이 모두 0px였고, 상단 메뉴의 336px 모바일 사이드바 dialog도 모두 열렸다. 총 22개 운영 검사 결과는 `output/playwright/derivative-professional-practice-production/2026-10-06T20-03-58-890Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제·금융 등 세계 지식 확장, 비청산 개시증거금·거래 생애주기·담보 운영·상품 승인·다중자산 평가·추가 관할 비교를 계속 다룬다.

### Teach-system 전수 개선: 327편 중간 저장 (2026-10-07)

- 파생상품의 계산 결과가 실제 통제가 되는 과정을 `비청산 개시증거금·SIMM → 거래 확인·결제·대사 → 담보 호출·분쟁·교체 → 상품 승인·목표시장·사후검토 → 다중자산 상관·희귀사건 표본 → 캐나다·홍콩·스위스 고객 규칙`의 여섯 편으로 연결했다.
- 금융투자교육원 파생상품투자권유자문인력 과정과 한국금융연수원 FP 과정은 상품·고객·법규·윤리·분쟁·운영의 누락 검사표로 썼다. 실제 기준은 바젤·IOSCO, ISDA, CFTC, BIS, FCA, MIT·Stanford 연구 자료와 캐나다·홍콩·스위스 감독기관 원문에 다시 대조했다.
- 현재 노출 2.5와 교육용 IM 집계 8, 명목 100의 금리 5bp 차이에서 연 현금 0.05, 노출 12−문턱 2−기존 담보 5=호출 5와 채권 6의 할인 가치 5.4, 원금 100에서 이익 8 대 손실 40, 상관 0과 1에서 바구니 변동성 14.14%와 20%, 10/100,000 희귀사건의 상대 표준오차 약 31.6%, 5배 노출 100의 12% 손실 12를 각각 검산했다. 교육용 SIMM 집계와 실제 방법론, 표본 오차와 모형 오차, 국가별 고객 분류와 서비스별 검사를 서로 합치지 않았다.
- 공개 catalog는 871편이며 실제 본문 검토는 누적 327편이다. 이 가운데 재작성·추가 285편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,050개·관계 6,357개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 461개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도·ESLint가 모두 통과했다. 8GB Node 한도에서 production build가 9.45초에 7,214개 모듈과 정적 공개 경로 1,844개 및 404 fallback을 생성했다.
- 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 27px였고, 높이를 844px에서 700px로 바꿔도 스크롤 이동은 모두 0px였다. 336px 사이드바도 dialog로 열렸다. 결과는 `output/playwright/derivative-operations-governance/2026-10-06T20-32-11-521Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제 등 세계 지식 확장, 거래 압축·담보 최적화·부도관리와 스왑션·상관 표면 및 추가 관할의 조사·제재·세무 비교를 계속 다룬다.

### 2026-10-07 · 327편 운영 확인

- `cb7e73e4` 배포 작업 `37527412796`의 전체 871편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·전체 글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·production build가 모두 통과했다.
- 첫 배포 시도는 세 번째 공식 출처를 표시하려고 공용 렌더러를 바꾼 탓에 공유 글 60편의 토폴로지 지문이 달라져 중단됐다. 캐나다·홍콩·스위스 글에만 세 출처 렌더링을 두도록 범위를 좁힌 뒤 기존 글의 지문을 보존했고, 전체 토폴로지 검사를 다시 통과했다.
- 공개 사이트에서 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 검사했다. 본문 열 절, 핵심 도식 3개 이상, 문서·그림·버튼의 가로 넘침, 숫자 흐름 화살표 크기, 콘솔 오류와 실패 요청이 모두 기준을 통과했다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동값이 모두 0px였고, 상단 메뉴의 336px 모바일 사이드바 dialog도 모두 열렸다. 총 22개 운영 검사 결과는 `output/playwright/derivative-operations-governance-production/2026-10-06T20-39-32-958Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제 등 세계 지식 확장, 거래 압축·담보 최적화·부도관리와 스왑션·상관 표면 및 추가 관할의 조사·제재·세무 비교를 계속 다룬다.

### Teach-system 전수 개선: 333편 중간 저장 (2026-10-07)

- 철학의 시간축을 `고대 지중해의 문답·덕·통제 → 전국시대 중국의 겸애·예·행정 표준 → 고전 인도의 프라마나 논쟁 → 9~17세기 이슬람 철학의 번역·조명·존재 → 근대 유럽의 의심·인과·경험 조건 → 뒤부아·파농의 식민 근대와 탈식민` 여섯 편으로 연결했다. 같은 시기의 지역을 한 발전 계단으로 세우지 않고 서로 겹치는 시간축으로 표시했다.
- MIT 24.01의 원전·논증·시대 변화 읽기와 Yale 철학 과정의 좋은 삶·정의 질문을 대학 과정의 범위표로 삼았다. 실제 내용은 Stanford 철학백과의 고대 윤리·묵가·중국 법가·고전 인도 인식론·인도 불교 마음·아랍어 철학의 이동·이슬람 신비철학·흄과 칸트의 인과·이중의식·식민주의 항목에 다시 대조했다.
- 훈련 10시간의 6·2·2 배분, 예산 100의 군비·의례 25 이전, 시장 개장 정보 네 기록, 9·11·12·17세기의 네 정거장, 당구공 10회와 11번째 예측, 같은 시험을 치르는 100명 중 준비 조건이 다른 40명을 손으로 추적했다. 이 숫자들은 역사 통계가 아니라 개념의 차이를 확인하는 설명용 장부임을 각 글에 밝혔다.
- 공개 catalog는 877편이며 실제 본문 검토는 누적 333편이다. 이 가운데 재작성·추가 291편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,068개·관계 6,375개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 461개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도·ESLint가 통과했다. 8GB Node 한도에서 production build가 9.67초에 7,224개 모듈과 정적 공개 경로 1,858개 및 404 fallback을 생성했다.
- 새 여섯 글과 철학사·철학 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 27px였고 높이를 844px에서 700px로 바꿔도 스크롤 이동은 모두 0px였다. 336px 사이드바도 dialog로 열렸다. 결과는 `output/playwright/philosophy-history/2026-10-06T21-00-20-876Z/summary.json`에 기록했다.
- 중세 라틴·유대 철학, 송명 성리학, 인도 후기 학파, 19~20세기 분석·대륙철학, 페미니즘·토착·라틴아메리카 철학은 남은 공백으로 기록했다. 전체 goal은 진행 중이며 기존 글 544편의 깊이 재검수와 세계사·경제사·철학사의 다음 묶음을 계속 다룬다.

### 2026-10-07 · 333편 운영 확인

- `ad0d8a59` 배포 작업 `37531039351`의 전체 877편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·전체 글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·production build가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 철학사·철학 목록을 390px·1440px로 16회 검사했다. 본문 열 절, 글마다 핵심 도식 3개, 문서·그림·버튼의 가로 넘침, 숫자 흐름 화살표 크기, 콘솔 오류와 실패 요청이 모두 기준을 통과했다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동값이 모두 0px였고, 상단 메뉴의 336px 모바일 사이드바 dialog도 모두 열렸다. 총 22개 운영 검사 결과는 `output/playwright/philosophy-history-production/2026-10-06T21-09-32-209Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 중세 라틴·유대 철학, 송명 성리학, 인도 후기 학파, 19~20세기 분석·대륙철학, 페미니즘·토착·라틴아메리카 철학 및 세계사·경제사의 다음 빈칸을 계속 다룬다.

### Teach-system 전수 개선: 339편 중간 저장 (2026-10-07)

- 철학사의 다음 빈칸을 `중세의 그리스어·아랍어·히브리어·라틴어 번역망 → 송명 유학의 이치·격물·지행합일 → 새 나이야의 관계·인식 분석 → 프래그머티즘·분석철학·현상학의 방법 → 페미니즘의 입장·돌봄·교차성 → 원주민의 땅과 라틴아메리카 해방 철학` 여섯 편으로 연결했다. 원주민 사상과 라틴아메리카 해방 철학, 새 나이야와 현대 영미 분석 철학처럼 가까워 보이는 흐름도 같은 전통으로 합치지 않았다.
- Stanford 철학백과의 중세 철학·마이모니데스·송명 유학·왕양명·초기 근대 인도 분석 철학·철학적 분석·프래그머티즘·페미니즘 철학·권력·식민주의·해방 철학 항목을 시기와 전통별 근거로 사용했다. 12편의 읽기 순서는 겹치는 시대의 시작 시점을 기준으로 다시 배열하고 단선적인 문명 발전표가 아니라는 경계를 목록 첫 화면에 밝혔다.
- 네 언어 기록, 곡물 100자루 중 조사한 10자루와 젖은 2자루, 땅 네 구획과 표식 세 개, 가로등 민원 10건과 세 개입, 여성 40명 중 8명과 남성 60명 중 18명의 승진, 빈 땅으로 분류된 100헥타르의 60·20·20 이용을 손으로 추적했다. 설명용 숫자를 역사 통계로 오해하지 않도록 각 글의 자료 범위와 한계를 따로 적었다.
- 공개 catalog는 883편이며 실제 본문 검토는 누적 339편이다. 이 가운데 재작성·추가 297편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,086개·관계 6,393개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 461개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 대학 금융론은 무차익·가격결정을, 금융투자교육원의 파생상품투자권유자문인력 과정은 장내·장외 상품·권유·법규·윤리·분쟁을, 은행권 FP 과정은 고객 목표·상품·포트폴리오 적합성을, GARP는 위험·운영 통제를 맡기는 파생상품 범위 기준을 다시 명시했다. 실제 효력과 수치는 거래소·감독기관·국제기준 원문에 대조한다.
- 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도·ESLint가 모두 통과했다. 8GB Node 한도에서 production build가 9.42초에 7,231개 모듈과 정적 공개 경로 1,870개 및 404 fallback을 생성했다.
- 새 여섯 글과 철학사·철학 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 27px였고 높이를 844px에서 700px로 바꿔도 스크롤 이동은 모두 0px였다. 336px 사이드바도 dialog로 열렸다. 결과는 `output/playwright/philosophy-history-expansion/2026-10-06T21-30-18-763Z/summary.json`에 기록했다.
- 철학사의 다음 공백은 독일 관념론, 실존주의, 해석학, 비판이론, 논리실증주의, 일상언어철학, 한국·일본·베트남의 변형, 추가 아프리카 전통, 종교철학과 메타·응용 윤리다. 전체 goal은 진행 중이며 기존 글 544편의 깊이 재검수와 세계사·경제사의 다음 묶음을 계속 다룬다.

### 2026-10-07 · 339편 운영 확인

- `8070d2b6` 배포 작업 `37535034827`의 전체 883편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·전체 글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·production build가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 철학사·철학 목록을 390px·1440px로 16회 검사했다. 본문 열 절, 글마다 핵심 도식 3개, 문서·그림·버튼의 가로 넘침, 숫자 흐름 화살표 크기, 콘솔 오류와 실패 요청이 모두 기준을 통과했다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동값이 모두 0px였고 상단 메뉴의 336px 모바일 사이드바 dialog도 모두 열렸다. 총 22개 운영 검사 결과는 `output/playwright/philosophy-history-expansion-production/2026-10-06T21-42-43-530Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학사의 독일 관념론·실존주의·해석학·비판이론·논리실증주의·일상언어철학·지역별 변형, 세계사·경제사의 다음 빈칸을 계속 다룬다.

### Teach-system 전수 개선: 345편 중간 저장 (2026-10-07)

- 금융투자교육원의 파생상품투자권유자문인력 사전교육 13개 과목과 보수교육, 한국금융연수원의 자산관리사·PB 과정, GARP 2026 FRM을 기존 파생상품 글과 한 항목씩 대조했다. 대학 금융 과정은 가격 원리를, 자격 과정은 상품·고객·법규·윤리·분쟁·운영에서 빠진 항목을 찾는 기준으로 썼다. 실제 계약과 의무는 KRX·CFTC·BIS·IOSCO·ISDA·금융소비자보호법 원문에서 다시 확인했다.
- 확인된 빈칸을 `KRX 계약·호가·일일정산 → 거래 압축 → 담보 적격성·할인율·유동성 → CCP 회원 부도·헤지·경매·포팅 → 스왑션 연금계수·변동성 큐브 → 판매 기록의 접근·보존·삭제` 여섯 편으로 채웠다. 모두 한 숫자 사례를 열 절에 걸쳐 추적하고, 핵심 그림 3개와 기초 6문제·심화 4문제를 넣었다.
- KOSPI200 선물 330→328의 50만 원 손실, 같은 조건의 +100·−60·−40 계약을 압축해 총명목 200→0으로 줄이는 사례, 담보 10을 채울 때 할인율 5%와 15%가 만드는 시가 10.53과 11.77, 부도 포지션 +80을 −60으로 임시 헤지한 뒤 남는 +20, 3개월 뒤 시작하는 10년 스왑션의 금리차 가치 85만 원, 상담부터 주문까지 22분의 기록 계보를 각각 검산했다. 설명용 숫자와 실제 계약 가격·프리미엄·법정 기간은 구분했다.
- 공개 catalog는 889편이며 실제 본문 검토는 누적 345편이다. 이 가운데 재작성·추가 303편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,104개·관계 6,411개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 468개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도·ESLint가 통과했다. 시각화 엄격 검사는 기존 수치정밀도 그림의 선 두께 한 곳을 함께 바로잡은 뒤 실제 오류 0건으로 끝났다. 8GB Node 한도에서 TypeScript와 production build가 통과했고, 최종 빌드는 9.54초에 7,238개 모듈과 정적 공개 경로 1,882개 및 404 fallback을 만들었다.
- 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 최대 27px였고 높이를 844px에서 700px로 바꿔도 스크롤 이동은 모두 0px였다. 336px 사이드바도 dialog로 열렸다. 결과는 `output/playwright/derivative-curriculum-gaps/2026-10-06T22-06-35-966Z/summary.json`에 기록했다.
- 자격 과정 대조표와 글별 담당 범위는 `derivatives-curriculum-coverage.md`에 남겼다. 다음 파생상품 공백은 상관 표면·분산 거래, 신용 상관·경매, 원자재 품질·지역 베이시스·실물 인도, 국가별 조사·제재·민원 보존·세무 사례와 조각투자·비금전신탁 수익증권이다. 남은 기존 글 544편의 깊이 재검수와 철학·경제사 등 세계 지식 확장도 계속 진행한다.

### 2026-10-07 · 345편 운영 확인

- `b110a4ed` 배포 작업 `37539938064`의 전체 889편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·전체 글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·production build가 모두 통과했다.
- 첫 배포 시도는 LSTM 글에서 쓰지 않는 import를 지운 뒤 문장 호흡 검토 지문을 갱신하지 않아 중단됐다. 본문 문장은 바뀌지 않았고 점수는 32에서 30으로 낮아졌다. 새 지문을 다시 검토해 기준표에 반영한 뒤 로컬 검사와 두 번째 CI가 통과했다.
- 공개 사이트에서 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 검사했다. 번호가 붙은 본문 제목 10개, 핵심 도식 3개, 문서·도식·버튼의 가로 넘침, 숫자 흐름 화살표, 콘솔 오류와 실패 요청이 모두 기준을 통과했다.
- 390px에서는 높이를 844px에서 700px로 바꿔도 여섯 글의 스크롤 이동값이 모두 0px였고, 상단 메뉴의 336px 모바일 사이드바 dialog도 모두 열렸다. 도식 폭은 352~354px, 숫자 화살표는 최대 27px였다. 총 22개 운영 검사 결과는 `output/playwright/derivative-curriculum-gaps-production/2026-10-06T22-28-21.222Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제 등 세계 지식 확장, 상관·신용·원자재 파생상품과 국가별 집행·세무·조각투자 제도를 계속 다룬다.

### Teach-system 전수 개선: 351편 중간 저장 (2026-10-07)

- 파생상품투자권유자문인력·은행 FP/PB·GARP 대조표에 남은 심화 항목을 `옵션 디스퍼전·내재 평균상관 → 신용 트랜치·베이스 상관·부도 경매 → 원자재 품질·지역 베이시스·선적증서 인도 → 조사 감사기록·법적 보류 → 미국·영국 세무 장부 → 조각투자·비금전신탁 수익증권` 여섯 편으로 연결했다. 기존 세금 글이 맡은 분류·시점·관할의 기초와 새 글의 미국 개인·영국 법인 적용 사례를 겹치지 않게 나눴다.
- 두 종목 변동성 20%와 상관 0·0.5에서 지수 변동성 14.14%·17.32%, 손실 7의 0~3·3~7·7~10 구간 배분 3·4·0과 최종가격 35의 650만 달러 결제, 옥수수 5달러−4센트+6.25센트와 5,000부셸의 112.50달러 조정, 주문 .100→.350→.600초의 0.5초 기록, 같은 이익 10의 미국 6·4와 영국 회계 장부, 임대수입 1억 원−비용 1,500만 원을 1,000좌에 나눈 8만5천 원을 검산했다. 시장 호가·세액·법적 결론이 아닌 설명용 가정은 본문에 표시했다.
- Cboe·BIS·ISDA·CBOT·CME·CFTC·ESMA·IRS·HMRC·금융위원회 원문을 사용했다. 현재 규정과 발표는 2026-10-07을 기준으로 읽고, 과거 BIS 분석은 현재 호가가 아니라 베이스 상관의 모형 정의에만 사용했다.
- 공개 catalog는 895편이며 실제 본문 검토는 누적 351편이다. 이 가운데 재작성·추가 309편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,122개·관계 6,429개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 473개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도·ESLint가 통과했다. 8GB Node 한도에서 TypeScript와 production build가 통과했고, 최종 빌드는 9.75초에 7,245개 모듈과 정적 공개 경로 1,894개 및 404 fallback을 만들었다.
- 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 27px였고 높이를 844px에서 700px로 바꿔도 스크롤 이동은 모두 0px였다. 336px 사이드바는 dialog로 열리고 본문 스크롤과 바깥 포커스를 막았다. 결과는 `output/playwright/derivative-specialized-gaps/2026-10-06T22-51-08-212Z/summary.json`에 기록했다.
- 다음 파생상품 보강은 실제 디스퍼전 손익귀속과 신용 경매 시계열, 에너지·금속의 인도 규칙, 추가 국가의 집행·민원·세무와 조각투자 시장 개장 뒤 사례다. 남은 기존 글 544편의 깊이 재검수와 철학·역사·경제 등 세계 지식 확장도 계속 진행한다.

### 2026-10-07 · 351편 운영 확인

- `7b5490cd` 배포 작업 `37543388187`의 전체 895편 감사와 GitHub Pages 배포가 성공했다. CI의 학습 계약·개념 그래프·수식·전체 글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어·production build가 모두 통과했다.
- 공개 사이트에서 새 여섯 글과 금융시장·금융 목록을 390px·1440px로 16회 검사했다. 번호가 붙은 본문 제목 10개, 글마다 핵심 도식 3개, 문서·도식·버튼의 가로 넘침, 모바일 흐름 화살표, 콘솔 오류와 실패 요청이 모두 기준을 통과했다.
- 모바일 도식 폭은 352~354px이고 화면에 보이는 흐름 화살표는 18px였다. 높이를 844px에서 700px로 바꿔도 여섯 글의 읽기 기준점 이동은 모두 0px였으며, 상단 메뉴의 336px 사이드바가 dialog로 열려 포커스를 받고 본문 스크롤을 잠갔다. 총 22개 운영 검사 결과는 `output/playwright/derivative-specialized-gaps-production/2026-10-07T00-37-05.974Z/summary.json`에 기록했다.
- 전체 goal은 진행 중이다. 실제 디스퍼전 손익귀속과 신용 경매 시계열, 에너지·금속 인도 규칙, 추가 국가의 집행·민원·세무와 조각투자 후속 사례, 남은 기존 글 544편의 깊이 재검수, 철학·역사·경제 등 세계 지식의 빈칸을 계속 채운다.

### Teach-system 전수 개선: 357편 중간 저장 (2026-10-07)

- MIT 14.731과 LSE 경제사 학부·지역 과정의 공통 범위를 대조해 기존 경제사 여섯 편이 유럽 산업화·국제통화·탈식민의 큰 흐름은 설명하지만 지역별 제도와 생활 경로가 비어 있음을 확인했다. 중국·일본·남아시아·아프리카·중동·북아프리카·라틴아메리카 여섯 지역을 독립 글로 추가했다.
- 중국은 생산 100·의무 60·잔여 40에서 추가 생산 10이 가구 잔여 50으로 이어지는 장부, 일본은 투자 100을 기업 자금 20·은행 대출 60·공공 기반 20으로 나누는 장부, 남아시아는 산지 10+운송 2+세금 1+손실 1=도착가격 14와 비교가격 16의 거래 여지 2를 추적했다.
- 아프리카는 현금작물 20−운송·중개 4−현금세 10=농가 잔여 6, 중동·북아프리카는 석유 판매 100−생산·기업 30−부채 10=정부 가용 60과 가격 하락 뒤 부족 30, 라틴아메리카는 100−80−10=외화 10이 80−80−18=−18로 바뀌는 경로를 계산했다. 모두 실제 역사 통계가 아닌 권리·가격·제약을 보는 설명용 가정으로 표시했다.
- World Bank·Bank of Japan·Reserve Bank of India·IMF의 공식 자료와 NBER·African Economic History Network 연구를 사용했다. LSE 강의계획은 인과 증거로 쓰지 않고 지리·국가·성별·노동·토지·이동·재난과 주민 생활이 빠지지 않았는지 확인하는 질문 지도에만 사용했다.
- 공개 catalog는 901편이며 실제 본문 검토는 누적 357편이다. 이 가운데 재작성·추가 315편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,140개·관계 6,447개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 473개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 파생상품 범위표에는 대학의 가격 원리, 파생상품투자권유자문인력의 상품·판매·법규·윤리, 은행 FP/PB의 고객 자료·재무 목표·투자설계, FRM의 위험·운영 통제를 네 개의 고정 검사 축으로 명시했다. 한 축만 다룬 글은 분야를 충분히 설명한 것으로 세지 않는다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도와 전체 저장소 ESLint가 통과했다. 8GB Node 한도에서 TypeScript와 production build가 통과했고, 최종 빌드는 9.83초에 7,252개 모듈과 정적 공개 경로 1,906개 및 404 fallback을 만들었다.
- 새 여섯 글과 경제사·역사 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 27px였고 높이를 844px에서 700px로 바꿔도 스크롤과 네 번째 절의 읽기 기준점 이동은 모두 0px였다. 336px 사이드바도 dialog로 열려 포커스를 받고 본문 스크롤을 잠갔다. 결과는 `output/playwright/regional-economic-history/2026-10-07T01-09-33Z/summary.json`에 기록했다.
- 경제사의 다음 공백은 북아메리카·유럽 내부·동남아시아·중앙아시아·오세아니아와 토지·가족경제, 기업·은행·보험, 노동·복지, 1970년대 인플레이션·금융화, 세계 공급망·플랫폼·기후 전환이다. 남은 기존 글 544편의 깊이 재검수와 철학·세계사·경제사의 다음 빈칸도 계속 다룬다.

### 2026-10-07 · 357편 운영 확인

- 경제사 지역 확장 6편을 커밋 `606c6767fdcbcf3d7a68dba71af2999116c127ce`로 배포했고 GitHub Pages 실행 `37556258617`이 모든 CI 검사와 배포를 통과했다.
- 운영 주소에서 기사 6개, 경제사 목록, 역사 목록을 데스크톱·모바일로 검사한 결과 22개 항목이 모두 통과했다. 기록은 `output/playwright/regional-economic-history-production/2026-10-07T01-22-39Z/summary.json`에 남겼다.
- 모바일 시각화는 352–354px 안에 들어왔고 계산 화살표는 27×27px였다. 화면 높이를 844px에서 700px로 바꿔도 스크롤과 네 번째 절의 기준점이 움직이지 않았으며, 336px 화면의 사이드바는 포커스를 받은 `aria-modal` 대화상자로 열리고 본문 스크롤이 잠겼다.
- 전체 목표는 계속 진행 중이다. 다음에는 토지·인구·금융기관·노동복지·인플레이션·세계 공급망처럼 지역을 가로지르는 경제사 축을 보강하고, 이전 형식 544편의 재작성도 이어간다.

### Teach-system 전수 개선: 363편 중간 저장 (2026-10-07)

- MIT 14.731과 LSE의 역사경제지리·가족경제·기업금융·노동시장 과정에 맞춰 경제사의 지역별 시간축에서 비어 있던 여섯 횡단 주제를 독립 글로 만들었다. 토지 권리·인클로저·임대료·도시화, 인구 전환·가족경제·돌봄, 기업·은행·보험·기관투자자, 노동 교섭·사회보험·복지국가, 대인플레이션·긴축·금융화, 컨테이너·가치사슬·플랫폼·기후 전환을 서로 다른 장부로 설명한다.
- 토지 글은 `100−25+20=95`와 `120−35−10=75`를 비교해 생산 증가와 가구 몫 감소를 나눴다. 인구 글은 1,000명당 자연증가 `5→25→10`, 기업금융 글은 조달 `30+60+10=100`과 화재 뒤 자산 `100−40+30=90`, 노동복지 글은 평소 가처분 `95`와 사고 뒤 급여를 포함한 `85`를 계산했다.
- 인플레이션 글은 월급 108을 물가 114로 나눠 실질임금 지수 약 94.7을 구하고, 공급망 글은 가격 100의 부품·운송·조립·플랫폼·운영·대비 비용에서 운송비가 8에서 16으로 오를 때 총비용 108을 추적했다. 숫자는 역사 통계가 아니라 권리·계약·비용 전달을 보기 위한 설명용 가정으로 표시했다.
- 영국 의회·UN DESA·Bank of England·ILO·Federal Reserve·BIS·World Bank·UNCTAD·IPCC의 공식 문서와 연구를 사용했다. 대학 강의계획은 인과 증거로 쓰지 않고 토지·가족·기업·노동·금융·생산망에서 빠진 질문을 찾는 범위표로 사용했다.
- 공개 catalog는 907편이며 실제 본문 검토는 누적 363편이다. 이 가운데 재작성·추가 321편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,158개·관계 6,465개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 473개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 파생상품은 대학의 무차익·가격 원리, 파생상품투자권유자문인력의 상품·권유·법규·윤리, 은행 FP/PB의 고객 자료·재무 목표·투자설계, FRM의 위험·운영 통제를 네 개의 고정 검사 축으로 계속 사용한다. 경제사 확장이 이 실무 범위표를 대신하지 않는다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도와 전체 저장소 ESLint가 통과했다. 8GB Node 한도에서 TypeScript와 production build가 통과했고, 최종 빌드는 10.46초에 7,259개 모듈과 정적 공개 경로 1,918개 및 404 fallback을 만들었다.
- 새 여섯 글과 경제사·역사 목록을 390px·1440px로 16회, 모바일 높이 변화·사이드바를 6회 더 확인해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 27px였고 높이를 844px에서 700px로 바꿔도 스크롤과 네 번째 절의 읽기 기준점 이동은 모두 0px였다. 336px 화면에서 사이드바는 282px의 dialog로 열려 포커스를 받고 본문 스크롤을 잠갔다. 결과는 `output/playwright/thematic-economic-history/2026-10-07T01-52-58-182Z/summary.json`에 기록했다.
- 경제사의 다음 공백은 북아메리카·유럽 내부·동남아시아·중앙아시아·오세아니아와 전쟁금융·상법·파산·복지 재정의 국가별 비교다. 남은 기존 글 544편의 깊이 재검수와 철학·세계사·경제사의 다음 빈칸도 계속 다룬다.

### 2026-10-07 · 363편 운영 확인

- 경제사 횡단 주제 6편을 커밋 `76ff0878ce7977aa26f879719d193a9bc5e549d9`로 배포했고 GitHub Pages 실행 `37559500545`가 907편 전체 CI 검사와 배포를 통과했다.
- 운영 주소에서 기사 6개, 경제사 목록, 역사 목록을 데스크톱·모바일로 검사한 결과 22개 항목이 모두 통과했다. 기록은 `output/playwright/thematic-economic-history-production/2026-10-07T02-01-52-831Z/summary.json`에 남겼다.
- 모바일 시각화는 352~354px 안에 들어왔고 계산 화살표는 27×27px였다. 화면 높이를 844px에서 700px로 바꿔도 스크롤과 네 번째 절의 기준점이 움직이지 않았으며, 336px 화면의 사이드바는 282px 폭의 포커스된 `aria-modal` 대화상자로 열리고 본문 스크롤이 잠겼다.
- 전체 목표는 계속 진행 중이다. 다음에는 북아메리카·유럽 내부·동남아시아·중앙아시아·오세아니아의 경제사와 전쟁금융·상법·파산·복지 재정의 비교를 보강하고, 이전 형식 544편의 재작성도 이어간다.

### Teach-system 전수 개선: 369편 중간 저장 (2026-10-07)

- LSE의 북아메리카·유럽 정치경제·화폐금융·동남아시아 개발·전쟁 경제사 과정과 세계은행·ADB·정부·의회 자료를 대조해 경제사의 다음 여섯 빈칸을 독립 글로 만들었다. 북아메리카, 유럽 내부 비교, 동남아시아, 중앙아시아, 오세아니아와 전쟁금융·공공부채·복지국가를 지역 평균이나 제도 이름이 아니라 권리와 실제 잔여의 장부로 설명한다.
- 북아메리카 글은 판매 100에서 생산·운송 30을 뺀 소유주 잔여 70과 임금 35를 지급한 뒤 잔여 35를 비교하되, 노예제의 폭력과 권리 상실을 금액으로 상쇄하지 않는다. 유럽 글은 `100−30−10−40=20`과 `110−25−15−20−35=15`, 동남아시아 글은 수출 `100−30−15−35=20`을 계산해 생산·총수출 증가와 가구·지역에 남은 몫을 구분한다.
- 중앙아시아 글은 물 `60+25+15=100`이 총량 70에서 `55+10+5=70`으로 바뀌는 사례로 면화 할당과 식량·생활·생태 비용을 나눈다. 오세아니아 글은 국내생산·송금·관광·지원금 `35+25+30+10=100`이 충격 뒤 `35+20+10+10=75`가 되는 경로, 전쟁금융 글은 조달 `35+40+15+10=100`과 전후 지출 `40+30+20+10=100`을 서로 다른 장부로 추적한다. 모든 숫자는 역사 통계가 아닌 설명용 가정으로 표시했다.
- 공개 catalog는 913편이며 실제 본문 검토는 누적 369편이다. 이 가운데 재작성·추가 327편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,176개·관계 6,483개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 473개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 파생상품 글은 대학의 무차익·가격이론, 금융투자교육원의 파생상품투자권유자문인력 상품·권유·법규·윤리, 은행 FP/PB의 고객 자료·재무 목표·투자설계, FRM의 위험·운영 통제를 네 개의 고정 감사 축으로 계속 사용한다. 자격 과정은 가격이론을 대신하지 않으며 실제 계약·의무·시장 규칙은 거래소·감독기관·국제기준 원문에 다시 대조한다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도와 전체 저장소 ESLint가 통과했다. 8GB Node 한도에서 TypeScript와 production build가 통과했고, 최종 빌드는 10.31초에 7,266개 모듈과 정적 공개 경로 1,930개 및 404 fallback을 만들었다.
- 새 여섯 글을 390px·1440px로 12회, 모바일 높이 변화 6회와 사이드바 4개 항목을 더해 총 22개 로컬 검사가 통과했다. 모바일 도식은 352~354px, 숫자 흐름 화살표는 27×27px였고 높이를 844px에서 700px로 바꿔도 여섯 글의 네 번째 절 기준점 이동은 모두 0px였다. 390px 화면의 사이드바는 336px dialog로 열려 포커스를 받고 본문 스크롤을 잠갔다. 결과는 `output/playwright/economic-history-regional-expansion-local/2026-10-07T02-30-00/summary.json`에 기록했다.
- 다음 경제사 공백은 상법·파산, 협동조합·국가금융, 복지 재정 지속성과 각 지역 내부의 국가·계층·성별·도시농촌 실측 비교다. 남은 기존 글 544편의 깊이 재검수와 철학·세계사·경제사의 다음 빈칸도 계속 다룬다.

### 2026-10-07 · 369편 운영 확인

- 경제사 지역·전쟁금융 확장 6편을 커밋 `79fac2879e3495edf31a75c919db78aada8593a8`로 배포했고 GitHub Pages 실행 `37562543468`이 913편 전체 CI 검사와 배포를 통과했다.
- 운영 주소에서 새 여섯 글을 데스크톱·모바일로 검사하고 모바일 높이 변화와 사이드바를 확인한 결과 22개 항목이 모두 통과했다. 기록은 `output/playwright/economic-history-regional-expansion-production/2026-10-07T02-40-47Z/summary.json`에 남겼다.
- 모바일 시각화는 352~354px 안에 들어왔고 숫자 흐름 화살표는 27×27px였다. 화면 높이를 844px에서 700px로 바꿔도 네 번째 절의 기준점이 움직이지 않았으며, 390px 화면의 사이드바는 336px 폭의 포커스된 대화상자로 열리고 본문 스크롤이 잠겼다. 콘솔 오류·페이지 오류·실패 요청은 없었다.
- 전체 목표는 계속 진행 중이다. 다음에는 상법·파산과 협동조합·국가금융·복지 재정, 지역 내부의 실측 비교를 보강하고 이전 형식 544편의 재작성도 이어간다.

### Teach-system 전수 개선: 375편 중간 저장 (2026-10-07)

- 대학의 무차익·가격이론, 금융투자교육원의 파생상품투자권유자문인력 13개 과목, 한국금융연수원의 FP·PB 고객 업무, GARP FRM 위험 통제를 네 개의 고정 축으로 다시 대조했다. 자격 과정은 빠진 실무를 찾는 표로 사용하고 실제 계약과 의무는 거래소·감독기관·법령 원문에서 확인했다.
- 남은 적용 공백 가운데 디스퍼전 하루 손익, 실제 CDS 경매 주문, WTI 쿠싱 인도, LME 금속 워런트·출고, 축산물 실물·현금정산, 싱가포르의 종료 뒤 기록·민원·GST를 여섯 편으로 작성했다. 각 글은 한 거래를 열 절에 걸쳐 추적하고 핵심 그림 3개와 기초 6문제·심화 4문제를 갖는다.
- 디스퍼전 손익은 `+13,000+7,000−4,000−3,000=+13,000달러`, DISH DBS 경매는 공개 주문 `20+20+20+42=102백만 달러`와 최종가격 91.5, WTI는 `1,000×70=70,000달러`와 설명용 이동비 120달러를 검산했다. LME 아연은 25톤의 ±2% 범위와 25.3톤 로트, 축산물은 약 −1,396.83달러와 2,500달러, 싱가포르는 6개월·5년 날짜와 고객 청구·GST 장부를 분리했다.
- 공개 catalog는 919편이며 실제 본문 검토는 누적 375편이다. 이 가운데 재작성·추가 333편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,194개·관계 6,501개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 479개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도와 ESLint가 통과했다. 8GB Node 한도에서 TypeScript가 통과했고, 최종 빌드는 10.69초에 7,273개 모듈과 정적 공개 경로 1,942개 및 404 fallback을 만들었다.
- 새 여섯 글을 390px·1440px로 12회, 모바일 높이 변화 6회와 사이드바 4개 항목을 더해 총 22개 로컬 검사가 통과했다. 운영 주소에서도 같은 22개 검사를 통과했다. 모바일 도식은 화면 안에 들어왔고 숫자 화살표는 27px였다. 높이를 844px에서 700px로 바꿔도 실제 본문 위치 8,041~8,473px에서 스크롤과 읽기 기준점 변화가 모두 0px였다. 336px 사이드바도 포커스와 본문 스크롤 잠금을 유지했다.
- 다음 파생상품 공백은 공개 운용 원장의 디스퍼전 손익, 여러 신용 경매와 같은 날짜의 트랜치 호가 비교, 전력·천연가스·귀금속·연성원자재의 인도 규칙, 추가 관할의 제재·법인세와 조각투자 시장 개장 뒤 사례다. 철학·세계사·경제사의 대학 교과과정 공백과 이전 형식 544편의 깊이 재검수도 계속한다.

### 2026-10-07 · 375편 운영 확인

- 파생상품 적용 장부 6편을 커밋 `b08048528f901527785e357ef57f567d9ac6f09f`로 배포했고 GitHub Pages 실행 `37566696383`이 919편 전체 CI 검사와 배포를 통과했다.
- 운영 주소에서 여섯 글을 데스크톱·모바일로 검사하고 모바일 높이 변화와 사이드바를 확인한 결과 22개 항목이 모두 통과했다. 기록은 `output/playwright/derivative-applied-ledgers-production/2026-10-07/summary.json`에 남겼다.
- 390px 화면에서 문서·도식·버튼의 가로 넘침은 모두 0이고, 각 글의 그림 3개는 x=372px 안에 들어왔다. 숫자 흐름 화살표는 27px였다. 높이를 844px에서 700px로 바꿔도 실제 본문 기준점이 움직이지 않았으며, 336px 사이드바는 포커스를 받은 대화상자로 열리고 본문 스크롤을 잠갔다. 콘솔 오류·페이지 오류·실패 요청은 없었다.
- 전체 목표는 계속 진행 중이다. 파생상품의 남은 적용 사례, 철학·세계사·경제사의 교과과정 공백, 이전 형식 544편의 재작성을 이어간다.

### Teach-system 전수 개선: 381편 중간 저장 (2026-10-07)

- MIT 14.731의 근대 기업·불평등·응용 경제사 질문과 Oxford 도산법의 청산·재조정 비교, 국제기구의 공식 제도·통계 자료를 대조해 경제사의 다음 여섯 빈칸을 독립 글로 만들었다. 상법·도산, 협동조합, 개발은행, 부과방식 연금, 지역 GDP와 가계소득, 부가가치 무역과 공급망 재편을 제도 이름보다 실제 자산·표·현금·소득의 이동으로 설명한다.
- 상법·도산 글은 청산에서 `70−5−40−10=15`, 일반채권 회수율 30%와 재조정 회수율 70%를 비교했다. 협동조합 글은 잉여 `140−110=30`을 적립 12·교육 3·이용고 배당 15로 맞추고 거래 비중 10%의 배당 1.5를 계산했다. 개발은행 글은 민간 `100→75`, 정책금융 `30→45`에서 총신용 `130→120`, 완충 15와 남은 감소 10을 나눴다.
- 부과방식 연금 글은 `100×100×12%=1,200`을 25명에게 나눈 급여 48과 노동자 80명·수급자 32명에서 같은 급여에 필요한 보험료율 19.2%를 계산했다. 지역계정 글은 1인당 GDP 격차 3배와 가계 처분가능소득 격차 약 1.33배를 비교했다. 부가가치 무역 글은 총수출 100을 국내 60·외국 40으로 나누고 외국 투입 10을 국내가 대신하면 70·30이 되는 장부를 추적했다. 모든 수치는 설명용 가정으로 표시했다.
- UNCITRAL·미국 연방법원·ICA·ILO·세계은행·OECD·Eurostat·WTO의 공식 문서와 연구로 제도와 통계 작성 범위를 확인했다. OECD TiVA는 2025년 수정판과 2023년 판의 76개 경제·1995~2020년 범위를 섞지 않도록 문장을 바로잡았고, 대학 과정은 인과 증거가 아닌 누락 검사표로만 사용했다.
- 공개 catalog는 925편이며 실제 본문 검토는 누적 381편이다. 이 가운데 재작성·추가 339편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,212개·관계 6,519개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 479개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·시각화·읽기 경험·순서·문장 호흡·쉬운 한국어·용어 밀도와 전체 저장소 ESLint가 통과했다. 8GB Node 한도에서 TypeScript가 통과했고, 최종 빌드는 9.75초에 7,280개 모듈과 정적 공개 경로 1,954개 및 404 fallback을 만들었다.
- 새 여섯 글을 390px·1440px로 12회, 모바일 높이 변화 6회와 사이드바 4개 항목을 더해 총 22개 로컬·운영 검사가 각각 통과했다. 390px에서 문서·그림·버튼의 가로 넘침은 모두 0, 그림은 x=372px 안, 숫자 화살표는 27px였다. 높이를 844px에서 700px로 바꿔도 실제 본문 위치 8,914~9,062px에서 스크롤과 읽기 기준점 변화가 모두 0px였고, 336px 사이드바는 포커스와 본문 스크롤 잠금을 유지했다. 운영 결과는 `output/playwright/economic-history-institutions-production/2026-10-07/summary.json`에 기록했다.
- 파생상품은 대학 가격이론, 파생상품투자권유자문인력의 상품·권유·법규·윤리, 은행 FP·PB의 고객 장부·투자설계, FRM의 위험·운영 통제를 고정 검사축으로 계속 쓴다. 다음 작업은 국가별 상법·복지·정책금융과 지역 내부 분포계정의 실측 비교, 철학·세계사의 다음 교과과정 공백, 이전 형식 544편의 깊이 재검수다.

### 2026-10-07 · 381편 운영 확인

- 경제사 제도·측정 확장 6편을 커밋 `2041cd817271558507967bc32ef017ad561579e7`로 배포했고 GitHub Pages 실행 `37569422649`가 925편 전체 CI 검사와 배포를 통과했다.
- 운영 주소에서 여섯 글을 데스크톱·모바일로 검사하고 모바일 높이 변화와 사이드바를 확인한 결과 22개 항목이 모두 통과했다. 기록은 `output/playwright/economic-history-institutions-production/2026-10-07/summary.json`에 남겼다.
- 390px 화면에서 문서·도식·버튼의 가로 넘침은 모두 0이고 각 글의 그림 3개는 x=372px 안에 들어왔다. 숫자 흐름 화살표는 27px였다. 화면 높이 변화에도 기준점이 움직이지 않았고 336px 사이드바는 포커스를 받은 `aria-modal` 대화상자로 열려 본문 스크롤을 잠갔다. 콘솔 오류·페이지 오류·실패 요청은 없었다.
- 전체 목표는 계속 진행 중이다. 경제사·철학·세계사의 다음 교과과정 공백, 파생상품의 자격·은행 실무 범위에서 남은 적용 사례, 이전 형식 544편의 재작성을 이어간다.

### Teach-system 전수 개선: 387편 중간 저장 (2026-10-07)

- 대학 철학 과정에서 비어 있던 근현대 여섯 흐름을 독립 글로 만들었다. 독일 관념론의 자기의식·상호 인정, 실존주의의 사실성·자유·나쁜 믿음, 해석학의 부분과 전체·선이해·지평 융합, 비판이론의 내재적 비판·이데올로기·해방, 논리경험주의의 관찰·확인·이론 언어, 일상언어철학의 쓰임·맥락·말행위를 다룬다. 여섯 흐름을 한 줄의 발전 단계처럼 배열하지 않고, 같은 시기에 겹치며 서로 비판한 별도 축으로 표시했다.
- 독일 관념론 글은 책상 사용 60분을 `60:0`과 `30:30`으로 비교한다. 실존주의 글은 하루 24시간에서 잠 8·일 9·돌봄 3·이동 2를 뺀 선택 가능 시간 2를 추적한다. 해석학 글은 네 단어 메시지와 앞선 여섯 메시지를 함께 읽을 때 해석이 바뀌는 과정을 따라간다.
- 비판이론 글은 보너스 100을 열 명에게 10씩 준다는 약속과 실제 여섯 명에게만 지급한 결과를 비교한다. 논리경험주의 글은 센서 시험 열 번 중 여덟 번의 일치와 두 번의 불일치, 1.5도 보정 문제를 나눈다. 일상언어철학 글은 같은 한 문장이 세 맥락에서 약속·예측·명령으로 달라지고, 권한과 절차가 없으면 행위가 성립하지 않는 경우를 추적한다. 모든 수치는 설명용 가정으로 표시했다.
- Stanford Encyclopedia of Philosophy의 각 항목, MIT의 보부아르 강의 자료, Oxford의 헤겔·비판이론 및 분석철학사 자료를 원문과 대조했다. 논리경험주의를 하나의 고정 교리로 단순화하지 않았고, 실존주의를 무제한 선택으로, 해석학을 마음대로 해석하는 기술로, 비판이론을 외부 정답표로, 일상언어철학을 사전 뜻 찾기로 축소하지 않도록 경계를 넣었다.
- 공개 catalog는 931편이며 실제 본문 검토는 누적 387편이다. 이 가운데 재작성·추가 345편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,230개·관계 6,537개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 479개를 등록했다. 전체 goal은 진행 중이며 남은 기존 글은 544편이다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어 검사와 전체 저장소 ESLint가 통과했다. 8GB Node 한도에서 TypeScript와 production build가 통과했다. 최종 로컬 빌드는 10.30초에 7,287개 모듈과 정적 공개 경로 1,966개 및 404 fallback을 만들었다.
- 새 여섯 글을 390px·1440px로 12회 열고, 모바일 높이 변화 6회와 사이드바를 추가로 확인했다. 로컬과 운영 주소 모두 문서·그림·버튼의 가로 넘침이 0이었고 글마다 그림 3개가 화면 안에 들어왔다. 화면 높이를 844px에서 700px로 바꿔도 실제 본문 기준점과 스크롤 위치가 움직이지 않았다. 운영 화면의 세로 화살표 경계는 최대 18×45px였으며, 336px 사이드바는 포커스를 받은 `aria-modal` 대화상자로 열리고 본문 스크롤을 잠갔다. 운영 결과는 `output/playwright/philosophy-modern-six-production/2026-10-07/summary.json`에 기록했다.
- 파생상품은 대학 가격이론, 파생상품투자권유자문인력의 상품·권유·법규·윤리·세제·자금세탁방지·분쟁, 은행 FP·PB의 고객 자료·재무 목표·상품 조합·사후관리, FRM의 시장·신용·운영·유동성 위험을 고정 검사축으로 계속 쓴다. 다음 작업은 동아시아·아프리카 철학의 추가 흐름과 논리·종교철학·메타윤리·응용 윤리, 세계사의 지역별 정치·사회·생활사, 이전 형식 544편의 깊이 재검수다.

### 2026-10-07 · 387편 운영 확인

- 근현대 철학사 확장 6편을 커밋 `a9c6ab01d39c9bda5584591529607ffd4408640b`로 배포했고 GitHub Pages 실행 `37572535795`가 931편 전체 CI 검사와 배포를 통과했다.
- 운영 주소에서 여섯 글을 데스크톱·모바일로 검사하고 모바일 높이 변화와 사이드바를 확인했다. 문서·그림·버튼의 가로 넘침, 기준점 이동, 콘솔 오류와 경고는 모두 0이었다.
- 전체 목표는 계속 진행 중이다. 대학 교과과정과 공식 근거로 남은 철학·세계사·경제사 빈칸을 채우고, 파생상품의 자격·은행 실무 적용 사례와 이전 형식 544편의 재작성을 이어간다.

### Teach-system 전수 개선: 393편 중간 저장 (2026-10-07)

- 세계사를 왕조와 전쟁의 목록으로 시작하지 않고 `생존과 이동 → 농경과 정착 → 도시·문자·법 → 학습 기관과 문헌 전승 → 이동목축 사회와 정착 도시 → 열린 웹과 플랫폼 선별`의 생활 기반으로 잇는 여섯 편을 추가했다. 한 방향의 발전 단계로 단정하지 않고, 각 경로의 이익·비용·권력·증거 한계를 따로 설명했다.
- 식량 100이 가뭄과 관계망을 거쳐 85가 되는 장부, 수확과 종자·소비·비축의 배분, 빠진 곡물 10, 학습 공동체의 운영 자원, 가축 100이 한 해 뒤 90이 되는 흐름, 발행 100개가 실제 노출 5개가 되는 경로를 추적했다. 설명용 수치와 사료·공식 통계의 수치를 구분했다.
- 공개 catalog는 937편이며 실제 본문 검토는 누적 393편이다. 이 가운데 재작성·추가 351편, 기존 수업 흐름 유지 검증 42편이다. 개념 4,248개·관계 6,555개, 전체 글마다 기초 6문제·심화 4문제와 읽기 목록 91개·선수 관계 479개를 등록했다. 전체 목표는 진행 중이며 남은 기존 글은 544편이다.
- 전체 학습 계약·개념 그래프·수식·글 구조·토폴로지·읽기 경험·순서·문장 호흡·쉬운 한국어와 전체 저장소 ESLint가 통과했다. 8GB Node 한도에서 TypeScript와 production build가 통과했고, 빌드는 7,294개 모듈과 정적 공개 경로 1,978개 및 404 fallback을 만들었다.
- GitHub Pages 실행 `37578408168`이 성공했다. 운영 주소의 여섯 글을 390px·1440px에서 검사한 결과 문서·그림·버튼의 가로 넘침은 모두 0이었다. 화면 높이를 844px에서 700px로 바꿨을 때 실제 본문 기준점과 스크롤 변화는 2px 이내였고, 336px 사이드바는 282px 폭의 포커스된 대화상자로 열려 본문 스크롤을 잠갔다.

### Teach-system 전수 개선: 394편 중간 저장 (2026-10-07)

- `추측 디코딩 변형` 글을 “작은 부품이 후보를 미리 쓰고, 큰 모델의 한 번 검증으로 맞은 토큰 여러 개를 확정해 순차 생성 횟수를 줄인다”라는 한 문장 결론에서 출발하도록 다시 썼다. 이어서 왜 여러 토큰 확정이 호출 횟수를 줄이는지, 첫 오답 뒤 후보가 왜 버려지는지, 후보의 출처와 모양을 왜 바꾸는지, 어떤 시간 장부에서 실제로 빨라지는지를 순서대로 답한다.
- 기존 teach-system의 `전략 → 블랙박스 → 부품`과 `S → B → 0 → … → 7` 흐름은 유지했다. 여기에 `한 문장 답 → 꼬리 질문 → 병목 → 해결 발상 → 막히는 이유 → 변형이 생긴 이유 → 선택 기준`을 겹쳐 쓰도록 v0.9 규칙을 정리했고, v0.10에서는 수식을 설명할 때 기호의 뜻을 수식 바로 안이나 옆에 표시하도록 규칙을 추가했다.
- 현재 글의 핵심 수식 5개에는 `평균 확정 수`, `후보 준비`, `큰 모델 검증`, `기록 정리`처럼 그 자리에서 필요한 뜻을 `underbrace`와 줄바꿈으로 넣었다. 저장소 전체의 1,472개 수식은 기존 명시성 감사를 통과했으며, 이번 체크포인트에서 수식 내부 의미 표기를 직접 고친 범위는 이 글의 핵심 수식 5개다.
- 26개로 흩어져 있던 본문 절을 인과 순서의 12개 절로 줄였고, 논문 근거·구현 세부·유도 과정은 관련 질문 아래의 보충 설명 10개로 옮겼다. 맥락을 주지 않은 새 독자 검사는 글의 결론과 속도 판단 조건을 정확히 복원했고, 독립적으로 떠 있는 목록이 없다고 판정했다. 검사에서 나온 용어 노출 순서·표기 통일 문제는 배포 전에 고쳤다.
- 로컬과 운영 주소 모두 390px에서 보충 설명을 전부 펼친 뒤에도 문서·그림·버튼·수식의 가로 넘침이 0이었다. 렌더링된 KaTeX display 15개는 숫자 대입식까지 내부 넘침 0, KaTeX 오류 0이었다. 390×844에서 390×700으로 높이를 바꾼 실제 문단의 이동은 2px 이내였다. 336px 사이드바도 화면 안에서 포커스·본문 스크롤 잠금·닫은 뒤 포커스 복귀를 유지했다.
- 커밋 `df5133fa1578f8d46304115313e081d6cb5cf36d`의 GitHub Pages 실행 `37583016169`은 937편 전체 감사, production build와 배포를 통과했다. 공개 catalog는 937편이고 실제 본문 검토는 누적 394편이다. 재작성·추가 352편, 기존 수업 흐름 유지 검증 42편이며 남은 기존 글은 543편이다. 전체 목표는 계속 진행 중이다.

### Teach-system 전수 개선: 395편 중간 저장 (2026-10-07)

- 추측 디코딩 글 두 편의 역할을 분명히 나눴다. `기본 원리와 vLLM 구현`은 후보 검증, 첫 거부, 원래 분포 복원, KV 기록과 전체 시간 손익을 맡고, `변형 비교`는 Medusa·LayerSkip·MTP·SuffixDecoding이 후보의 출처와 모양을 어떻게 바꾸는지 맡는다. 두 글 첫머리에서 상대 글의 범위와 읽는 순서를 바로 안내한다.
- vLLM 글의 A·B·B·A 사례를 제안 → 왼쪽부터 수락 → 첫 거부 뒤 폐기 → 부족분 표집 → 확정의 다섯 장면으로 잇고, 각 장면에 대응하는 의사코드 한 줄을 함께 강조한다. 변형 글의 RAY 트리도 후보 트리 → 경로 선택 → KV 모으기와 압축 → 확정의 네 줄로 연결했다.
- 공통 `AlgorithmBlock`을 정적인 코드 목록에서 단계별 과정 Viz로 바꿨다. 입력, 현재 실행 줄과 그 설명, 완료한 줄, 출력이 같은 블록에서 움직이며 320px에서도 단계 버튼과 이전·다음 조작부가 화면을 넘지 않는다. `teach-system` v0.16과 글 재작성 계약에도 이 규칙을 넣었다.
- 재귀 설명 계약은 14개 도입 개념과 그 선수 글까지 이어진다. 공개 글 937편의 학습 계약, 개념 4,248개·관계 6,555개의 그래프, 수식 1,472개, 글 구조·토폴로지·읽기 순서·문장 호흡·쉬운 한국어 검사가 모두 통과했다.
- 로컬 production build는 Node 8GB 한도에서 7,294개 모듈과 정적 공개 경로 1,978개 및 404 fallback을 만들었다. 커밋 `342bd568e9bc1c78d07049605e6fc5fb08828bb5`의 GitHub Pages 실행 `37616159164`도 전체 CI와 배포를 통과했다.
- 운영 주소에서 기본 원리 글은 320px, 변형 비교 글은 390px로 확인했다. 문서·본문 너비는 viewport와 같았고 화면보다 넓은 버튼, KaTeX 오류, 콘솔 오류는 모두 0이었다. 공개 catalog는 937편이고 실제 본문 검토는 누적 395편이다. 재작성·추가 353편, 기존 수업 흐름 유지 검증 42편이며 남은 기존 글은 542편이다. 전체 목표는 계속 진행 중이다.

### 의사코드 과정 Viz 전역 게이트 (2026-10-07)

- 공개 937편의 실제 import 경로를 다시 훑어 순차 절차의 의사코드가 공통 `AlgorithmBlock` 219개와 장면에 직접 연결한 전용 Viz 2개로 표현되는지 확인했다. 논문 의사코드와 현재 구현의 차이를 설명한 네 파일은 실행 블록이 아니므로 변환 대상에서 제외했다.
- `audit:pseudocode`를 추가했다. 앞으로 의사코드를 정적 `CodePanel`이나 `<pre>`에 넣으면 배포가 실패하며, 공통 블록에서 입력·현재 줄·완료 줄·출력·이전·다음 조작이 빠져도 실패한다.
- 320px에서 대표 공통 블록을 실행해 첫 줄이 현재 단계로 바뀌고 값의 의미가 함께 나타나는 것을 확인했다. 문서·본문 폭은 320px, 블록 폭은 284px였고 화면 밖으로 나간 단계·이전·다음 버튼은 0개였다. 1440px에서도 문서 폭과 단계 상태가 정상이다.
- 전역 학습 계약·개념 그래프·수식·글 구조·토폴로지·읽기 경험·문장·한국어·Viz 감사가 통과했다. Node 8GB 한도의 production build도 7,294개 모듈과 정적 공개 경로 1,978개 및 404 fallback을 만들었다. 전체 목표는 계속 진행 중이며 남은 기존 글은 542편이다.

### Teach-system 전수 개선: 409편 중간 저장 (2026-10-08)

- 취업·이직용 AWS·Azure 자격증을 별도 `Cloud / Certification` 카테고리의 14편으로 만들었다. 목표 직무에서 시험을 거꾸로 고르는 로드맵 1편, 공유 책임·권한·네트워크·실행·저장·복구의 공통 기초 6편, AWS 3편, Azure 4편이다. 모든 글은 한 문장 답과 그 답이 낳는 질문에서 시작해 같은 숫자 사례, 선택 기준, 단계형 의사코드, 공식 범위와 실습 과제로 이어진다.
- AWS는 CLF-C02, SAA-C03, DVA-C02와 현행 명칭 CloudOps Engineer Associate인 SOA-C03을 역할별로 나눴다. Azure는 AZ-900, AZ-104, AZ-305, AZ-400과 2026년 7월 31일 폐지된 AZ-204를 구분했다. 공식 경로 재검토에서 현행 AI-200 Azure AI Cloud Developer Associate를 확인해 별도 글로 추가했다. AI-200은 범용 개발 시험의 이름 변경으로 다루지 않고 컨테이너·벡터 데이터·메시징·보안·관측을 잇는 AI 백엔드 자격으로 설명했다.
- 공식 시험 가이드의 확인일과 영역 비중을 글에 표시했다. 모든 26개 외부 근거 URL을 다시 열었다. 폐지된 AWS 데이터베이스 지침 주소는 2026년 6월 갱신된 AWS Decision Guide 정본으로 교체했고, 26개 모두 HTTP 200을 확인했다. 한국어 SOA-C03 시험이 2026년 11월 19일 이후 폐지된다는 현행 공지도 일정 경고로 넣었다.
- 공개 catalog는 951편이며 실제 본문 검토는 누적 409편이다. 이 가운데 재작성·추가 367편, 기존 수업 흐름 유지 검증 42편이다. 기존 글의 남은 깊이 재검수는 542편이다. 개념 4,276개·관계 6,581개, 모든 951편에 기초 6문제·심화 4문제를 등록했고 읽기 목록 94개·선수 관계 487개를 확인했다.
- 학습 계약·개념 그래프·글 구조·토폴로지·시각화·읽기 경험·읽기 순서·용어·수식·문장 호흡·쉬운 한국어·의사코드 Viz와 ESLint가 통과했다. `AlgorithmBlock`은 220개이며 이번 14편의 판단 절차도 입력→현재 줄→변한 값→출력으로 직접 넘겨 볼 수 있다.
- Node 8GB 한도의 production build는 7,315개 모듈과 정적 공개 경로 2,008개 및 404 fallback을 만들었다.
- 로컬 운영 빌드의 14편을 390px·1440px에서 총 28회 열었다. 문서·도식·버튼의 가로 넘침과 콘솔 오류는 0이었고, 모든 의사코드의 다음 단계 전환과 모바일 사이드바 대화상자가 동작했다. 화살표의 가장 큰 경계는 31.5px였다. 대표 세 글에서 화면 높이를 844px에서 700px로 바꿔도 읽던 기준점과 스크롤 위치 변화는 모두 0px였다. 결과와 화면은 `output/playwright/cloud-certification-local-2026-10-08/`에 남겼다.
- 전체 목표는 계속 진행 중이다. 이번 묶음은 자격증 학습에 필요한 현행 경로와 공통 필수 개념을 닫았으며, 이전 형식 542편의 깊이 재검수는 이어간다.

### 2026-10-08 · 409편 운영 확인

- AWS·Azure 자격증 학습 축 14편을 커밋 `75f0d46111027b9d3416164911f2e11a01199fed`로 배포했고 GitHub Pages 실행 `37642766325`가 951편 전체 감사와 배포를 통과했다.
- 운영 카테고리는 14개 글을 모두 노출했다. 각 글을 390×844와 1440×1000에서 총 28회 열어 HTTP 200, 문서·도식·버튼의 가로 넘침 0, 단계형 의사코드의 다음 장면 전환을 확인했다. 늦게 불러온 구성 요소 한 건은 `networkidle`과 마지막 절 렌더링 뒤 다시 검사해 그림 4개와 단계 전환이 정상임을 확인했다.
- 모바일 14편의 사이드바는 모두 336px 안에서 포커스를 받은 `aria-modal` 대화상자로 열렸고 본문 스크롤을 잠갔다. 화살표의 최대 경계는 22.5px였으며 콘솔 오류와 페이지 오류는 없었다.
- 대표 세 글의 실제 본문 문단을 화면 위에서 약 220px에 둔 뒤 높이를 844px에서 700px로 바꿨다. 문단 위치와 스크롤 위치 변화가 모두 0px여서 주소 표시줄이 나타나는 상황에도 읽던 줄이 유지됐다. SOA-C03 글의 한국어 시험 종료 공지와 AWS 공식 링크도 운영 화면에서 확인했다.

### AI 인프라 솔루션 엔지니어 지원용 P0 보강 착수 (2026-10-08)

- 기존 GPU 카테고리의 정본을 대조했다. PCIe·NVLink, RDMA·RoCE, NCCL collective, DGX B300 switchless, 일반 전력·냉각, 데이터센터 site readiness는 이미 있으므로 중복 글을 만들지 않는다.
- 남은 공백을 여섯 arc로 고정했다: `B300 128 GPU 통합 설계`, `소프트웨어 호환성 원장`, `Kubernetes와 Slurm 선택`, `AI 학습 스토리지`, `B300 랙 전력·냉각 산정`, `구축·검수·인수인계`.
- 실제 싱가포르 프로젝트의 미공개 정보를 사용하지 않는다. 공개 NVIDIA·Kubernetes·SchedMD·싱가포르 IMDA/BCA·KISA 자료와 명시한 설명용 가정만 사용한다.
- 구현·학습 계약·개념 그래프·근거·읽기 경로·브라우저 검증은 진행 중이다.

### AI 인프라 솔루션 엔지니어 지원용 P0 보강 완료 (2026-10-08)

- GPU 128개를 8-GPU 노드 16대로 펼치는 B300 통합 설계, OS·driver·CUDA·NCCL·DOCA-OFED 호환성, Kubernetes와 Slurm 선택, AI storage I/O, rack 전력·냉각, FAT·SAT·운영 인수의 여섯 글을 추가했다. 실제 회사 결정을 자신이 설계했다고 포장하지 않고 공개 사양을 이용한 별도 역설계라는 경계를 모든 관련 글에 남겼다.
- 각 글은 `S → B → 0 → … → 7`의 열 절, 하나의 수치 사례, 선택표, 용어 경계, 단계형 의사코드, 공식 근거 두 개와 복습 질문 세 개를 갖는다. GPU 128개=16노드, 분산 HBM 36,864GB, storage 기준선 1.6Tb/s·200GB/s, DGX B300 16대의 평균 232kW·피크 304kW, 설명용 액체 유량 약 5.0kg/s를 같은 인과 흐름에서 계산했다.
- 사용자가 제시한 미눅스 영상 7개를 RAID·인프라 입문·장애 원인·화재와 연속성·현장 커뮤니케이션의 보충 강의로 분류했다. NVIDIA GTC의 NCCL·AI 데이터센터 세션, Texas A&M Slurm 실습, Virginia Tech local storage 실습, Open Compute Project와 University of Lille의 액체 냉각 강의도 시청 목적과 적용 경계를 적어 연결했다. 제품 수치와 호환성 판단은 NVIDIA·Kubernetes·SchedMD·IMDA·KISA 공식 문서에 귀속했다.
- 공개 catalog는 957편, 개념 그래프는 4,288개 개념·6,594개 관계가 됐다. 새 여섯 글 모두 기초 6문제·심화 4문제, 근거 manifest, editorial ownership, GPU 읽기 경로를 등록했다.
- 글 계약·학습 계약·개념 그래프·시각화·읽기 경험·읽기 순서·문장 호흡·쉬운 한국어·용어 밀도·의사코드 Viz·토폴로지 감사와 전체 ESLint가 통과했다. `ko-natural` 문서형·합니다체·실무자 어휘 검사도 오류 0건이며, 남은 길이 경고는 TypeScript object 한 줄에 여러 UI 필드를 둔 구조와 전문 용어가 포함된 긴 필드를 문맥에서 검토한 결과다.
- 기본 4GB Node heap의 첫 production build는 TypeScript 단계에서 메모리가 부족했다. 8GB heap으로 같은 명령을 다시 실행해 7,323개 모듈과 정적 공개 경로 2,020개 및 404 fallback을 만들었다.
- 로컬 production 빌드의 여섯 글을 1440×1000과 390×844에서 총 12회 열었다. 전체 화면에서 열 절·수치 카드·선택표·용어·의사코드·공식 근거·복습 문제가 렌더링됐고 모바일은 한 열로 자연스럽게 쌓였다. 콘솔 오류·경고는 0건이며 화면은 `output/playwright/*ai-*`, `output/playwright/*slurm*`, `output/playwright/*b300*` 파일에 남겼다.

### HW·Cloud 깊이 재판정과 전수 보강 착수 (2026-10-08)

- 위의 P0 여섯 글은 구조·학습 계약·화면 검사는 통과했지만, 본문이 절마다 두 문단과 근거 두 개에
  머물렀다. 실제 BOM·port map, 호환성 명령과 출력, Slurm/Kubernetes 설정, I/O benchmark,
  배전·냉각 원장, FAT/SAT evidence가 부족하므로 **심화 완료를 철회하고 입문 초안으로 재분류**했다.
- Cloud 14편도 현행 시험 경로와 공통 개념을 찾는 지도 역할은 하지만, 실제 IAM policy evaluation,
  route·NAT·private endpoint, Terraform state와 drift, CLI/API 결과, 장애 주입과 복구가 부족하다.
  지도 글은 보존하고 별도의 engineering canon과 실습 경로를 연결한다.
- 기존 HW 14편은 깊이가 균일하지 않다. memory·network·power/cooling처럼 수식과 설계 판단이 있는
  글도 있으나 실제 BMC/Redfish·EDAC/MCE·ethtool/devlink·RDMA·fio·NCCL 명령과 정상/실패 출력,
  BOM·cable ledger·rack elevation·acceptance 문서가 전반적으로 부족하다.
- 전수 보강의 공통 완료 기준을 rewrite contract 7.2에 추가했다. 첫 작업 묶음은 지원 시점에 바로
  쓰는 AI 인프라 P0 여섯 글이며, 이후 HW의 부품→topology→운영 경로와 Cloud의 요청→권한→망→
  compute→data→관측→복구 경로 순서로 진행한다.
- 이번 상태는 **진행 중**이다. 글별 실물·실패 추적·근거·한국어·브라우저 검사를 모두 통과하기
  전에는 HW·Cloud 전체 완료로 보고하지 않는다.

### AI 인프라 P0·HW·Cloud 첫 심화 패스 완료 (2026-10-08)

- P0 여섯 글을 입문 초안에서 실제 검토용 자료로 다시 보강했다. `128 B300 GPU=8-GPU node 16대`
  기준의 요구사항→BOM 추적, DGX OS·kernel·driver·CUDA·NCCL·DOCA-OFED·NIC firmware·container
  toolkit 호환성 원장, Slurm/Kubernetes 설정과 실패 상태, fio·IOR·mdtest storage 시험, AC/DC
  rack 전력과 물측 열수송 sanity check, FAT→SAT→node→cluster→workload→운영 인수 evidence를 넣었다.
  공개 release snapshot과 설명용 가정, 실제 현장 측정값을 서로 구분했다.
- 기존 HW 15편에는 각 부품을 실제로 확인하는 field lab을 붙였다. GPU·CPU·memory·NVMe·shared
  storage·power/cooling·site·Ethernet·NVLink·RDMA·NCCL마다 판단 원장, 실제 명령, 정상/실패 예시
  출력, 장애 격리 순서와 공식 근거를 제공한다. 예시 출력은 실측이 아니라는 표식을 공통으로 렌더링한다.
- Cloud 14편에는 자격증 지도를 보존하면서 별도의 engineering lab을 붙였다. account와 identity를
  먼저 확인한 뒤 IAM/RBAC, DNS→route→filter→listener, compute health, object/database recovery,
  Terraform plan·CloudFormation drift·Bicep what-if, telemetry·fault injection·rollback으로 한 요청과
  변경 한 건을 끝까지 추적한다.
- 사용자 제공 미눅스 영상 7개, 대학 강의와 NVIDIA/OCP 세션을 학습 보조 자료로 연결했다. Velog는
  초보자가 막히는 질문을 찾는 용도로 검토했지만 제품 사양의 근거로 채택하지 않았다. Google·Meta·
  CoreWeave·Clio Labs·Azure Engineering 자료는 대규모 fabric, RoCE, scheduler goodput, multi-node
  장애, 안전한 배포의 운영 사례로만 사용하고, version·전력·명령 semantics는 공식 문서에 귀속했다.
- 이번 심화 범위는 P0 6편+기존 HW 15편+Cloud 14편, 모두 35편이다. 첫 전수 심화 패스는 닫았지만
  실제 싱가포르 현장의 OEM BOM·port map·PDU 계측·수질·유량·FAT/SAT 원본을 확보한 상태는 아니다.
  따라서 글의 수치는 견적 승인이나 설비 시공 승인이 아니라 면접·사전 설계 검토의 기준선이다.
- 공개 957편의 TypeScript, 글·학습 계약, 개념 그래프 4,288개·관계 6,594개, 읽기 순서, 문장 호흡,
  쉬운 한국어, 용어, 수식, 시각화, 의사코드와 topology 검사가 통과했다. Node 8GB 한도의 production
  build는 7,328개 모듈과 정적 공개 경로 2,020개 및 404 fallback을 만들었다.
- 같은 UI 변경 묶음에서 대표 P0·HW·Cloud 글을 390px와 1440px로 열어 공통 실습 블록, 표의
  가로 scroll 경계와 문서 폭을 확인했다. 마지막 출처 행 보강 뒤에는 관리 환경의 새 port binding이
  허용되지 않아 preview를 재기동하지 못했으나 TypeScript와 production build는 다시 통과했다.

### 아티클 첫 진입 404·KaTeX 렌더링 복구 (2026-10-08)

- GitHub Pages의 `/blog/` 하위 배포에서 이전 글의 `<a href="/cs/…">`가 도메인 root로 빠지던 경로를
  확인했다. runtime base-path bridge가 기존 root-relative 내부 링크의 실제 `href`에 `/blog`를 붙이고,
  같은 탭의 일반 클릭은 React Router로 넘긴다. 새 탭 열기와 주소 복사도 배포 base를 포함한다.
- 배포가 교체되는 순간 이전 문서가 사라진 lazy chunk를 요청하는 경우도 분리했다. 동적 import의
  module-load 오류는 route별 session guard 아래 문서를 한 번만 다시 받고, 반복 실패는 무한 새로고침
  대신 본문 error boundary와 수동 재시도 버튼으로 남긴다.
- data object 기반 공통 글 template에 section별 구조화 formula field를 추가했다. AI 인프라 P0 여섯
  글의 노드 수, 호환성 gate, scheduler wave, storage throughput, 전력·수측 유량, 검수 evidence 계산을
  `ExplainedFormula`로 렌더링하며 질문·연산·기호·전제·해석을 함께 보여 준다. 일반 문장의 기호를
  정규식으로 추측해 수식으로 바꾸지는 않는다.
- KaTeX renderer는 각 결과에 `rendered/error` 상태 표식을 남긴다. 새 식과 연산 조각 26개를 KaTeX의
  `throwOnError`로 직접 검사해 오류 0건을 확인했고, production CSS와 font asset도 산출물에 포함됐다.
- `audit:runtime`을 CI에 추가해 base-path bridge, SPA navigation, lazy chunk 1회 복구, error boundary,
  정적 404 fallback, KaTeX CSS·상태 표식, 구조화 수식과 P0 여섯 글 적용을 계속 검사한다. 수식·한국어·
  topology·문장·글·학습·읽기 계약, ESLint와 `/blog/` production build가 통과했으며 7,331개 모듈,
  정적 공개 경로 2,020개와 404 fallback을 생성했다.
- 이번 변경의 새 브라우저 자동 검사는 관리 환경의 Chromium macOS sandbox가 `Input/output error (5)`로
  시작되지 않아 실행하지 못했다. 대신 정적 route shell이 root와 동일한 최신 asset을 가리키는지,
  번들에 복구 코드가 포함됐는지, KaTeX CSS·font와 26개 식의 parser 결과를 산출물에서 확인했다.

### 계산 과정을 머릿속에서 복원하지 않게 하는 전수 보강 (2026-10-08)

- 독자가 `8×2×2=32`를 보며 각 2가 무엇인지 앞 문단에서 되찾아야 했던 문제를 전역 편집 기준으로
  올렸다. `teach-system` v0.17은 작업 범위 고정 → 모양 → 원소 수 → 값마다 byte → 반복 읽기·쓰기
  → 전체 traffic → 같은 범위의 비율 순서를 요구하며, 반복 횟수와 생략한 비용을 결과보다 먼저 밝힌다.
- `CalculationWalkthrough`를 추가했다. 세 번 이상 단위가 바뀌거나 장부 가정을 비교하는 계산은
  구할 값·단위가 붙은 식·결과·그 행이 필요한 이유를 세로로 보여 주며 320px에서도 가로 표나 큰
  화살표 없이 한 열로 읽힌다.
- `attention-kernel-anatomy-and-backends`의 128/320바이트와 4/1.6FLOP/B를 배열 모양부터 다시
  유도했다. Decode의 `4×8×2`는 QK 32FLOP와 PV 32FLOP로 분리했고, 4,096길이의 prefill·decode·
  GQA·16GiB 전송·roofline 기준도 같은 장부로 펼쳤다.
- 공개 957편에서 세 항 이상 곱, byte·FLOP·throughput 비율처럼 범위를 섞기 쉬운 계산을 검사했다.
  정제된 첫 목록은 31편 50곳이었다. 공간 크기 표기처럼 계산이 아닌 경우는 그 뜻을 밝혔고, 실제
  계산은 각 항의 이름·단위·반복 이유를 바로 붙여 전부 수정했다. 현재 `audit:calculations --strict`는
  미전환 0편/0곳이며 CI에도 같은 검사를 넣었다.
- 수식 주석 1,474개, 계산 설명, 문장 호흡, 한국어, 대상 글의 learning·article·Viz 계약, TypeScript와
  production build를 다시 검사했다. 빌드는 7,332개 module과 정적 public route 2,020개를 생성했다.
- 390×844와 1,440×1,000 실제 Chromium 확인은 현재 실행 환경이 local port와 Chromium의 macOS
  rendezvous 등록을 모두 거부해 실행하지 못했다. 정적 Viz 검사와 build는 통과했지만, 이 화면 검사는
  환경 제한이 풀린 뒤 남은 확인 항목이다.
- 전역 topology 감사에서 이번 계산 보강으로 바뀐 fingerprint는 갱신했다. 아직 실패로 남는 항목은
  동시에 진행 중인 cloud 자격증 글 14편의 stale fingerprint이며, 계산 설명 31편에는 남은 항목이 없다.

### 계산 구조 시각화와 학습 순서 정렬 보강 (2026-10-08)

- 텍스트 계산 장부만 있어도 시각화가 있다고 판정하던 검사를 고쳤다. 공개 957편에서 세 항 이상 곱,
  byte·FLOP·대역폭 비율처럼 범위를 섞기 쉬운 계산은 계산 장부와 별도로 셀·묶음·이동 경로·공간을
  실제 도형으로 보여 줘야 한다. 강화한 `audit:calculations -- --strict`의 미전환 결과는 0편/0곳이다.
- `attention-kernel-anatomy-and-backends`의 7·11·12·18절에는 QK/PV 셀, Q·K·V·O의 128B 배열,
  K/V 재읽기로 320B가 되는 경로, decode 72B, prefill 정사각형과 decode 한 행, GQA 공유, Triton
  36개 후보의 생성·15개 탈락·9개 생존·실측 선택을 각각 실제 장면으로 추가했다.
- 계산 구조가 빠졌던 MoE, imitation learning, 추론 비용, KV cache, 지수, admission, roofline,
  지도학습 tensor, 학습 메모리, Word2Vec, 유한체·hash·PLONK, MOS capacitor, CUTLASS·CuTe와 GPU
  memory 글에도 결과 숫자를 직접 셀 수 있는 구조 Viz를 연결했다.
- article listing은 category reading path, 검토한 subcategory 커리큘럼, 시작 글, 같은 목록의 선수 관계,
  manifest fallback 순서로 정렬한다. NLP는 tokenizer→분포 의미론→RNN, LLM 이론은 학습 단계→data→
  SFT→RLHF→RL 기초·reward→preference 방법, LLM serving은 KV cache→vLLM→scheduler→prefill/decode→
  paged cache→kernel→추측 디코딩→분산·운영, GPU는 CUDA 실행→thread→architecture→memory→profile→
  CUTLASS·Triton, 파생상품은 선도·선물→무차익·청산→옵션→평가·그릭스→스왑·금리·신용→위험·운영
  순서가 되도록 고정했다.
- `audit:order -- --strict`는 94개 목록과 474개 적용 prerequisite edge를 검사한다. 명시 커리큘럼의
  누락·중복·stale slug·역순과 전체가 등록된 category featured curriculum의 역순도 실패로 처리한다.
- 학습 계약 957편, 개념 그래프 4,288개·관계 6,594개, 수식 주석 1,474개, 문장 호흡 재검토 0건,
  쉬운 한국어 오류 0건, 읽기 경험·의사코드·runtime·topology·Viz 정적 검사가 통과했다. 본문과 공통
  실습 블록이 바뀐 27편의 topology fingerprint는 기존 keep 판단과 shared gate를 다시 확인해 갱신했다.
- Node 8GB 한도의 production build는 7,339개 module과 정적 공개 경로 2,020개 및 404 fallback을
  생성했다. 390px·1,440px 브라우저 재검사는 관리 환경이 `127.0.0.1` listen을 `EPERM`으로 거부했고
  Playwright CLI도 browser session을 만들지 못해 완료하지 못했다. 이번 새 Viz의 실제 화면 검사는
  정적 overflow 계약과 build 통과까지만 확인된 상태다.

### AI 클러스터 스토리지 심화와 Elice 자료 반영 (2026-10-08)

- `ai-cluster-storage-io`를 제품·최대 GB/s 소개에서 한 I/O의 완료 경로와 복구 acceptance 글로 다시
  썼다. 4MiB 요청이 application→page cache·VFS→blk-mq 또는 remote protocol→device·durable tier를
  지나는 과정, 8GiB/s를 2,048 IOPS와 평균 8.2 in-flight로 바꾸는 계산, `write`·`fsync`·rename·directory
  `fsync`와 distributed checkpoint publish의 서로 다른 완료 경계를 포함한다.
- Raw 2PB를 8+2 EC와 20% reserve를 거쳐 1.28PB 계획 용량으로 바꾸고, workload fingerprint·benchmark→
  application·raw→recoverable·정상→degraded→rebuild→restore 원장을 추가했다. fio·IOR·mdtest와 실제
  data loader, PyTorch DCP async save, Ceph recovery 예시는 각각 증명하는 범위를 분리했다.
- Elice Cloud 도움말에서 ECI의 block·object·PFS와 DataHub의 S3 호환 공개 범위를 확인했다. Elice B300
  기술 글에서는 GPU·NIC·NVMe inventory, topology, host/guest 동일 version·benchmark 대조법만
  가져왔다. 공개되지 않은 PFS 제품·보호 방식·storage GB/s는 추정하지 않고 discovery·PoC 질문으로
  남겼으며 NCCL 결과를 storage 결과로 바꾸지 않았다.
- NAVER D2 Alluxio, Kakao Iceberg, 우아한형제들 Aurora, 당근 DynamoDB→S3 사례는 당시 제품 숫자가
  아니라 source of truth·cache invalidation·small file와 compaction·실제 workload 측정·online source
  격리라는 운영 질문으로 사용했다. Linux·NVMe·Ceph·MLCommons·PyTorch 공식 문서를 semantics와
  현재 시험 절차의 1차 근거로 두었다.
- 글·학습·개념 그래프·한국어·문장 호흡·용어·수식·계산·읽기 경험·Viz·의사코드·runtime 감사가
  통과했다. Node 8GB 한도의 production build는 7,339개 module과 정적 공개 경로 2,020개 및 404
  fallback을 생성했다. 정적 route shell, 본문 bundle, KaTeX CSS·font와 `data-math-status`도 확인했다.
  실제 Chromium 검사는 관리 환경이 `127.0.0.1:4173` listen을 `EPERM`으로 거부해 실행하지 못했다.

### HW·Infra·Cloud 35편의 teach-system 인과 흐름 재이관 (2026-10-08)

- 사용자 검토에서 첫 심화 패스가 근거·표·명령은 늘렸지만, 독자가 한 사건의 꼬리 질문을 따라가는
  수업 흐름은 부족하다고 판정됐다. 특히 정답 선언으로 시작하고 작은 사례 직후 설계 원장이 끼어들며,
  제품·약어 비교가 기본 방식의 실패 이유보다 먼저 보이는 문제가 있었다. 따라서 앞선 “심화 패스 완료”는
  자료 coverage 완료로만 해석하고 teach-system 본문 완료 판정은 철회했다.
- P0 6편과 Cloud 14편은 첫 문단을 결론 정의에서 실제 실패 사건으로 바꿨다. 같은 글의 B→0→1→2→3
  절이 그 사건의 책임 경로·작은 수치·잘못된 첫 해법·부품이 필요한 이유·표준 이름으로 이어지고,
  설계 원장은 층위 4 이후에만 나타나도록 위치를 옮겼다.
- 기존 HW 15편에는 공통 요약 상자가 아니라 실제 본문인 `HardwareTeachOpening`을 연결했다. 글마다 서로
  다른 `(가정)` 사건과 수치를 사용하며 `S 사건 → B 이름 없는 전체 경로 → 0 계산 → 1 세 관문 그림 →
  2 관문을 나눈 이유 → 3 역할·표준 이름·경계`를 읽는다. 이어 `HardwareTeachMechanism`이 기존 구현·수식
  본문을 4단계로 연결하고, 현장 드릴은 `실제 명령 5 → 정상 출력 추적 6 → 실패 출력·조치 7`을 드러낸다.
  GPU 비교, vendor 비교, server/desktop, server CPU, NVMe, storage, memory, 전력·냉각, site readiness,
  Ethernet, interconnect, RDMA, collective, 개조 4090, B300 switchless의 사례를 서로 복제하지 않았다.
- Storage 기준 글은 Linux master의 실제 `struct address_space`를 2026-10-08 원문과 다시 대조하고,
  PyTorch DCP 2.14 tutorial의 반복 `async_save`·Future 대기 코드를 주석만 덜어 실었다. Elice 자료는
  block·object·PFS 공개 interface와 B300의 inventory·topology·동일 조건 비교 방법까지만 사용하며,
  공개되지 않은 storage 구현·성능을 계속 PoC 질문으로 남겼다.
- `audit:hw-cloud-teach`를 추가했다. 구조화된 P0·Cloud 20편의 overview가 `(가정)` 사건으로 시작하는지,
  결론 선언이 먼저 나오지 않는지, 기존 HW 15편이 S→3 입구를 실제 route에 연결했는지, 층위 0~2에
  설계 원장이 끼어들지 않는지를 검사한다. 또한 기존 HW가 4단계 본문 연결과 5~7 현장 드릴을 실제
  route에 포함하는지 검사한다. 35편별 사건과 근거 경계는 `docs/hw-infra-cloud-teach-system-ledger.md`에
  고정했다. 이 검사는 인과 흐름의 회귀 방지이며, 실제 현장 원본과 브라우저 DoD를 대신하지 않는다.
- 레거시 HW 15편의 topology를 다시 판정했다. GPU·memory·NVMe·network·RDMA·collective·전력·site 등
  각 글이 유지해야 할 단일 질문과 shared gate를 등록했고, 본문 변경 뒤 오래된 HW·Cloud 지문 29개를
  실제 import closure와 대조해 갱신했다. 전역 topology strict 검사가 다시 통과한다.
- TypeScript, ESLint, 957편 learning·article·graph, 한국어·문장 호흡, 용어, 수식·계산, 읽기 경험,
  Viz·의사코드·runtime·topology와 `audit:hw-cloud-teach`를 다시 검사했다. Node 8GB production build는
  7,341개 module과 정적 공개 route 2,020개, 최신 asset을 가리키는 404 fallback 및 KaTeX CSS·font를
  만들었다. 390px·1,440px 브라우저 재검사는 실행 환경이 `127.0.0.1:4173` listen을 `EPERM`으로
  거부해 실행하지 못했으며, 이는 완료되지 않은 화면 검수 항목으로 남긴다.

### NCA-AIIO 자격 로드맵 추가 (2026-10-08 · 검수 중)

- NVIDIA의 현행 NCA-AIIO 자격 페이지와 2026년 1월 공식 Study Guide를 기준으로 시험 형식·역할·세 영역을
  다시 확인했다. 확인값은 영어 50문항·60분·미화 125달러·2년 유효이며, 비중은 AI 기초 38%·인프라
  40%·운영 22%다. 가격·정책·범위는 응시 직전 재확인하도록 근거 날짜를 고정했다.
- 새 글 `nvidia-nca-aiio-study-guide`는 자격 정의로 시작하지 않는다. GPU 16개가 보이지만 2-node 작업이
  시작하지 못하는 사건에서 출발해 네 책임 구간을 열고, 38·40·22%를 19·20·11개의 학습 장부로 바꾼 뒤
  exam blueprint·evidence map·role boundary라는 이름을 붙인다.
- 공식 목표를 GPU·network·software compatibility·scheduler·storage·power/cooling·commissioning의 기존
  P0 정본과 연결했다. `nvidia-smi`·DCGM 첫 점검의 정상·실패 예시와 3주 32시간 설명용 계획을 두되,
  실제 B300 계측이나 합격 보장으로 표현하지 않았다.
- Associate 자격의 기초 개념 설명과 NCP-AII의 배포·검증, NCP-AIO의 운영·최적화, 실제 지원 포트폴리오의
  BOM·RFP·시설·인수 증거를 분리했다. 학습 계약·개념 그래프·근거·편집 소유권·topology·읽기 경로와
  HW·Cloud 전수 감사를 36편 기준으로 갱신했다.
- 958편의 learning·graph·article·formula·calculation·reading·runtime·order·prose·Korean·terms·topology와
  HW·Cloud 36편 감사를 통과했다. ESLint와 Node 8GB 조건의 production build도 통과해 7,344개 module,
  정적 public route 2,022개와 404 fallback을 생성했다. 새 route HTML·bundle, KaTeX CSS·font와
  `data-math-status` 계약을 정적으로 확인했다.
- 390px·1,440px 실제 브라우저 검수는 관리 환경이 `127.0.0.1:4173` listen을 `EPERM`으로 거부해
  실행하지 못했다. 따라서 화면 검수는 완료로 표시하지 않는다.

### freeCodeCamp AI infrastructure 네 강의 gap 보강 (2026-10-08)

- `Inside the AI Hardware Engine`은 한 GPU가 설계·foundry·HBM·advanced packaging·network·data center로
  이어지는 지도로 사용했다. B300 정본에는 die·HBM·package·server/fabric·facility 지연을 BOM 행, 대체
  SKU, 재검수 조건으로 연결한 공급 위험 원장을 추가했다. 강의의 시장·roadmap 서술은 현재 사양이나
  계약 납기의 근거로 쓰지 않고 NVIDIA·TSMC 공식 자료와 OEM 문서로 다시 확인하도록 경계를 남겼다.
- `GLM-5.3-Flash From Scratch`의 25.7M 교육용 축소 모델과 공개 model card의 320B total·18B active 모델을
  분리했다. B300 글은 total parameter, active parameter/token, context, dtype·quantization, runtime
  workspace와 동시성 계측을 받은 뒤에만 VRAM·GPU 수·fabric·storage를 결정한다. 교육 코드의 VRAM과
  synthetic 결과를 production sizing 값으로 확대하지 않는다.
- `Kubernetes Operator Best Practices`에서 빠져 있던 controller 생애를 scheduler 정본에 넣었다.
  `generation/observedGeneration`, `resourceVersion`과 409 conflict, idempotent reconcile, finalizer,
  `MaxConcurrentReconciles`를 GPU Operator의 `ClusterPolicy` 관측 절차와 정상·실패 출력으로 연결했다.
  Operator의 node software 수렴과 Kubernetes·Slurm의 workload scheduling 책임도 분리했다.
- `NCA-AIIO Free Study Course`는 GPU·CUDA/driver, Container Toolkit, Triton, Slurm, Base Command Manager,
  GPU Operator·DCGM을 하나의 제품 목록이 아닌 책임 경로로 다시 썼다. host `nvidia-smi`→container GPU
  주입→Triton readiness→Slurm allocation→DCGM health를 같은 incident에서 검사하되 각 초록불이
  증명하는 범위를 구분하는 lab ladder를 추가했다.
- 강의별 정본·빈칸·제외 범위와 URL은 `docs/freecodecamp-ai-infra-gap-ledger.md`에 고정했다. 영상은 학습
  지도와 빈칸 발견에 쓰고, 본문 수치·API 의미·명령은 NVIDIA·Kubernetes·SchedMD·공식 model card로
  검증한다는 규칙도 글쓰기 계약에 추가했다.
- 958편 learning·article·formula·한국어와 HW·Infra·Cloud teach-system 36편 감사를 통과했다. ESLint와
  Node 8GB TypeScript/production build도 통과했고, GitHub Pages의 `/blog/` base 조건에서 7,344개 module,
  정적 public route 2,022개와 404 fallback을 다시 생성했다. 세 정본과 세 legacy route의 실제 HTML,
  `/blog/assets/…` 참조, KaTeX CSS·font, 1,474개 수식 렌더 계약을 정적으로 확인했다.
- 실제 390px·1,440px Chromium 검수는 시도했으나 관리 환경이 local listen을 `EPERM`으로 거부하고
  Chromium도 macOS MachPort rendezvous 등록 권한 오류로 종료했다. 그러므로 새로고침 후 DOM·overflow
  검수는 완료로 표시하지 않으며, 정적 경로·fallback·lazy chunk 1회 복구·본문 error boundary까지가
  이 환경에서 확인한 범위다.

### Fine-tuning·MLflow·Kubernetes 과정과 CKA 브라우저 실습 보강 (2026-10-08)

- freeCodeCamp의 LLM Fine-Tuning, MLflow·Databricks MLOps, Kubernetes 6시간 과정, CKA 2026 과정을
  개념 목록으로 옮기지 않고 기존 정본의 빠진 운영 경계를 찾는 데 사용했다. Fine-tuning 글에는 adapter
  저장과 optimizer·scheduler·RNG·data cursor를 포함한 resume checkpoint를 분리했고, MLflow 글에는
  고정 response trace와 scorer code·judge prompt/model의 versioned evaluation lineage를 추가했다.
  Registry 글에는 Unity Catalog의 `catalog.schema.model`·alias·고정 version과 endpoint loaded revision의
  차이를 넣었다.
- 새 `kubernetes-request-path-and-cka` 글은 3 desired·2 Ready 사건에서 API server→scheduler→kubelet→
  CRI/CNI/CSI→readiness→EndpointSlice로 내려간다. 계획 105 req/s, 현재 70 req/s, 유입 90 req/s에서
  초당 20건이 밀리는 같은 사례를 수식·명령·정상/실패 출력·연습문제로 유지한다. CKA v1.35의 공식
  영역은 40시간 설명용 실습 원장으로 바꿨다.
- KodeKloud 공개 노트는 Core concepts→scheduling→maintenance→security→storage→networking→
  design/kubeadm→troubleshooting의 8단계 링크 지도로 연결했다. 저장소 루트에서 명시적 license 파일을
  확인하지 못해 PNG를 복제하지 않고 원본 image index를 링크했으며, 본문 그림은 반응형 React/CSS로
  새로 작성했다.
- 여덟 공개 CKA lab의 self-contained task, 시간 제한, web terminal, 결과 상태 검증 구조를 비교해
  Pending scheduling·Service selector·NotReady runtime 세 문제를 새로 만들었다. Browser CLI는 실제
  shell이나 cluster credential을 쓰지 않는 deterministic simulator이며 context→diagnosis→fix→verify
  evidence로 채점한다. 실제 동작은 연결된 kind·kubeadm lab에서 다시 검증한다.
- 네 글의 learning contract와 4,298개 concept·6,610개 relation graph, topology, Korean, term pair,
  formula·calculation, runtime·KaTeX·404 fallback, Viz와 ESLint를 검사했다. Node 8GB production build는
  7,347개 module과 정적 public route 2,024개를 생성했고 새 route HTML과 interactive lab bundle을
  확인했다. 실제 브라우저 검수는 local listen이 `EPERM`으로 차단되어 완료로 표시하지 않는다.

### Cloud·온프레미스 읽기 순서와 배포 자산 복구 보강 (2026-10-09)

- Cloud 입구를 목표 직무 → 공통 책임·권한·망·실행·저장·복구 → Kubernetes 요청·패킷 경로 → AWS →
  Azure 순서로 고정했다. 추천 글이 실제 읽기 단계에 속하는지도 `audit:order`가 검사한다. 잘못 남아 있던
  암호학·P2P 추천 주소 두 개도 현재 글 주소로 바로잡았다.
- 온프레미스 Kubernetes 추론 글은 담당자 결정 → 요청을 받을 서버 선택 → 여러 Pod를 한 복제본으로 묶기
  → 고정 GPU 용량 → 도입 판단 순서로 다시 배열했다. 시작 화면에는 Kubernetes 요청 경로와 Kubernetes·
  Slurm 선택 글을 선수 경로로 보이게 했다. 독자가 아직 보지 않은 `추상`, `확장점`, `원장`, `제어면` 같은
  말은 실제 동작을 보여 준 뒤에만 쓰도록 줄였다.
- Kubernetes 요청 글은 저장 → 노드 선택 → 컨테이너 시작 → 준비 확인 → 요청 대상 등록을 먼저 보여 주고
  API server·scheduler·kubelet 이름은 뒤에서 붙인다. 패킷 글은 전체 경로 → 고정 GET 요청 → 세부 부품
  순서로 바꿨으며, 편집 과정이나 다른 글과의 중복 처리 방식을 설명하던 문장은 실제 다음 읽기 경로로
  교체했다.
- Cloud 공통 심화 블록의 `원장`, `artifact`, `fixture`, `release gate`를 독자가 수행할 확인·결과·시험·
  배포 판단으로 풀었다. 넓은 네 칸 표는 모바일에서 한 열 카드로 바뀌고, 패킷 Viz와 CKA 실습 버튼은
  390px 화면에서 두 열 또는 줄바꿈으로 배치된다.
- 글쓰기 계약에는 편집 과정 문구 금지, 동작 뒤에 이름 붙이기, 다른 하위 분야의 선수 경로 표시, 수식이
  실제 판단 규칙일 때만 쓰는 기준을 추가했다. 범위 상자도 `편집 명세·정본 재사용` 대신 `이 글에서
  답하는 것·이어 읽을 내용·판단에 사용한 자료`로 표시한다.
- 오래된 HTML이 새 배포에서 사라진 해시 파일을 가리킬 때 React가 시작되기 전에도 한 번만 최신 HTML을
  다시 받도록 시작 단계 복구 코드를 넣었다. 재시도에도 자산을 받지 못하면 빈 화면 대신 최신 페이지
  불러오기 버튼을 보여 준다. GitHub Pages 조건의 빌드에서 HTML의 `/blog/assets/…` 참조 5개가 모두
  실제 파일과 일치했고, 문제로 보고된 `vendor-react`, `systemsData`, Cloud reliability 글도 새 해시 파일로
  생성됐다.
- 960편 learning·article·formula·calculation·reading·runtime·order·prose·Korean·terms·topology와
  HW·Cloud teach-system 감사를 통과했다. 수식 1,473개는 모두 기호 옆 의미와 연산 설명을 갖고, 계산
  설명의 고위험 미전환은 0곳이다. GitHub Pages production build는 7,350개 module과 정적 public route
  2,026개 및 404 fallback을 만들었다.
- 실제 390px·1,440px Chromium 검수는 재시도했으나 관리 환경이 `127.0.0.1:4173` listen을 `EPERM`으로
  거부했고, 직접 실행한 Chromium도 MachPort rendezvous 등록을 `Permission denied (1100)`로 종료했다.
  따라서 DOM 가로 넘침과 사이드바 클릭은 완료로 표시하지 않으며, 모바일 정적 계약과 production build
  검증까지가 이 환경에서 확인한 범위다.

### 10월 신규 정본 248편 사실 감사·수정과 수식 주석 전면 재작성 (2026-10-09)

- 2026-10-01 이후 추가된 정본 248편을 10개 분야로 나눠 1차 자료를 직접 열어 대조했다(원장 `docs/fact-audit-2026-10-09/`). 발견은 모두 308건이다. 시험 수치·제품 사양·수치 계산은 거의 전부 맞았고, 결함은 인용문 비원문·이동한 링크·서지 오기·빠진 제도·연도에 몰려 있었다. 대표 정정: Past & Present 2018 논문 저자(Griffin), Met 소장품 번호(327069), 알가잘리 인과 논의(17번째), Ricardo 초판 외국무역 장(6장), Malthus 1798 쪽수, DVA-C03 전환(2026-10-27 등록·DVA-C02는 11-30 마감), EIP-7732·7928 Last Call, Cilium 1.20 stable·Gateway API v1.6.x 버전 표기, KISA CSAP 주소, ERC-4337 prefund의 paymaster 전제.
- 빠진 내용은 1차 자료로 확인한 것만 채웠다: 한국 가맹사업법(정보공개서 14일·가맹금 예치·영업지역·필수품목·리뉴얼 비용 40%), 상가임대차보호법(환산보증금 식·지역 한도·5% 상한·관리비 내역 청구권), 점포철거비 폐업일별 한도, 주요 경제사 제도·연도, FIPS 203 ML-KEM-768 파라미터와 실패 확률, I2C 속도 모드와 중재, 수율의 음이항 모형, Gidney 2025 RSA-2048 추정, 파생상품 모형 계보(CRR·Black-Scholes·HJM drift·Vasicek·FD 안정 조건·Bachelier·CVA). 1차 자료로 확인하지 못한 항목은 본문에 넣지 않고 각 원장의 `## 후속 작업`에 남겼다.
- 이관 스크립트가 남긴 뜻 없는 수식 주석(`…이(가) 식의 결과에 기여하는 방식을 계산합니다`, `오른쪽 항으로 결과 계산`, 중첩 underbrace, `기준량당 비율`·`판정 조건 결합` 같은 범용 라벨)을 약 480개 파일에서 다시 썼다. 각 항·분자·분모에 그 글에서의 뜻을 붙이고 글의 수치를 대입했다. 이 과정에서 실제 식 오류도 고쳤다: 해시 commitment 벡터 길이 k+2→k+3, Montgomery n′/N′ 혼용과 T<pR 전제, `\gets`·`\lesssim` 깨짐, `quad` 백슬래시 누락, 범위를 벗어난 underbrace 다수.
- 감사에서 바뀐 공용 파일 수정은 `docs/fact-audit-2026-10-09/apply-shared.py`로 원장의 old→new 목록을 그대로 적용하고, 같은 문자열이 남아 있던 `src/content/registrations/*.ts`에도 반영해 다음 병합 때 되돌아가지 않게 했다.
- 학습 계약의 기계 생성 개념 역할 36개와 Cloud 범위 상자 13개의 템플릿 문장을 사람이 읽는 문장으로 바꿨다.
- learning·graph·formula·calculation·pseudocode·article·topology·reading·order·prose·Korean·runtime·HW·Cloud 감사, ESLint, tsc, GitHub Pages production build(7,350 modules)를 통과했다. topology 지문 156건은 HEAD와 구조 항목을 대조해 바뀐 것이 파생상품 공통 컴포넌트의 수식 렌더 추가와 수율 글 식 1개뿐임을 확인한 뒤 갱신했다. prose baseline 167건은 점수 상승 0건(지문 변화만)을 확인하고 해당 지문만 바꿨다.
- 브라우저 점검(Chromium 1,440px·390px, 변경 route 약 440개)에서 KaTeX `\text{}` 안 아래첨자 4곳과 `\left\lfloor` 안 underbrace가 SVG 경로를 깨뜨리는 식 4곳을 고쳤고, 저장소 전체 KaTeX 식 7,172개를 파싱 오류 0으로 확인했다. 함께 발견한 기존 결함인 파생상품 두 글의 중복 복습 질문(React 중복 key)과 `FlowRail` 카드의 모바일 가로 넘침도 고쳤다. 남은 실패는 이번 변경과 무관한 기존 Viz 높이(844px 초과)·장면 전환 흔들림 기준이며 별도 회차로 남긴다.
- 같은 날 2차로 원장 7개의 후속 작업 약 53항목을 1차 자료로 처리했다. 대표 반영: Williamson(1979) 거래 특유 투자 절 신설(`firms/why-firms-exist` 13절), DSA 제38조·한국 생산자책임재활용제도 조문과 사례, Spence 분리 조건·Ostrom 설계 원리 대응, Prebisch 1950 교역조건 표, 노예제 폐지 연도와 영국 보상, 무하렘 칙령·OPEC 창립, 프로이센 10월 칙령·러시아 해방령, 미국 1978 파산개혁법과 DIP·영국 관리인, MI355X HBM3E와 CDNA4 LDS, Dupire 국소변동성 식, CME 스왑션 MSABR 3단계, KRX·LME·NYMEX·CBOT 규정 원문 대조. 반영 중 기존 본문 오류 다섯 곳(KRX ETF 괴리율 현행 기준, NYMEX 인수 통지 순서, CBOT 할인 조건, Slurm DRAIN 출력, 깃대 반례 귀속)을 정정했다. 낡은 등록 모듈이 병합 때 정본을 되돌리던 문제는 정본에서 등록 모듈을 다시 만드는 `scripts/sync-registrations-from-canonical.mjs`로 닫았다.
- 3차(2026-10-10): 2차에서 보류한 항목을 다시 열어 반영했다 — Riello & Roy 2009(OAPEN)·Donaldson 2018·Pomeranz 2000·Englund 2011·1833년 노예제폐지법 제정본·1883년 인도 이민법, Ghana Cocoa Board 법령, Eichengreen–Hausmann 1999 원죄, IMF 1975 연차보고서 oil facility, PNA VDS, Ricardo 1817 차액지대·1801년 인클로저법, OECD TiVA 2025 지표명, Port Houston Ideal X·ISO 668 범위, 연준 Trading Manual의 FRA 결제식, KRX 파생상품시장 업무규정 현행 최종결제 방식(통화선물만 실물인수도), 운용사 공시의 커버드콜 ETF 종목명 변경, SNIA PTS 2.0.2 Steady State 정의. 함께 기존 Viz 기준 위반 238건을 정리했다: 모바일 화면보다 큰 프레임 192건은 공용 학습 흐름 Viz 하나를 모바일 압축 레이아웃으로 바꿔 해결했고, 장면 전환 흔들림은 sweep 측정 결함(smooth scroll·숨은 버튼)을 고친 뒤 남은 37개 Viz 파일에 실측 min-height를 주어 없앴다. 보류: 금감원 소비자경보 원 주소(사이트 점검), ISO 668 치수 표, Englund 1998 원문.
- 4차(2026-10-12): fss.or.kr 점검이 끝나 금감원 커버드콜 소비자경보 원 게시물(nttId=137396)을 찾아 첨부 HWP 본문으로 인용 두 문장·919원 표·배포/보도일을 다시 대조했고(모두 일치), `markets/covered-calls-and-income-funds`의 출처 주소를 삼성화재 사본에서 원 게시물로 바꿨다. Englund 1998은 ZORA 공개본(doi:10.5167/uzh-151545)을 찾았으나 봇 차단 때문에 다운로드 승인 전까지 보류, 1947년 마케팅 보드 조례는 온라인 사본이 없어 보류.
- NVLS·CORVAULT(2026-10-12): 사용자 요청으로 NVIDIA NVLink SHARP를 `gpu/gpu-collective-network`의 busbw 경계 사례로, Seagate Exos CORVAULT의 ADAPT·ADR을 `gpu/ai-cluster-storage-io` 10절 재구축 사례로 1차 자료(NVIDIA 블로그·NCCL 문서·release note·source·PTX ISA, Seagate 데이터시트·관리 가이드·CLI 가이드·ADAPT 문서)를 열어 반영했다. 원장 `docs/fact-audit-2026-10-09/H-nvls-corvault.md`.
- LLM 추론 영상 대조(2026-10-14): 붙여 넣은 시스템 설계 영상의 주제를 블로그와 대조해 빠진 7개(등급별 GPU 비중과 정밀도 등급, clock 저하, 긴 문맥 KV 잠식과 격리, token 예약·정산, sheddable 저하 순서, 2단 scheduling과 tokenizer 불일치, cache 가격)를 5개 글에 1차 자료로 보강했다. 원장 `docs/fact-audit-2026-10-09/I-llm-inference-gaps.md`.

### 이더리움 노드 아키텍처 시범 개편 (2026-10-23 현재)

- `blockchain/node-architecture`는 A가 B에게 10 ETH를 보내는 한 후보에서 시작한다. 첫 그림은 제품 이름을
  숨긴 채 거래를 계산하는 프로그램과 기록을 고르는 프로그램, 두 저장소와 외부 경계만 보여 준다. 그림을
  읽은 뒤에 합의 클라이언트(CL), 실행 클라이언트(EL), Engine API라는 표준 이름을 붙인다.
- 한 요청 추적은 `전체 지도 → 송금 접수 → 후보 수신 → 실행 계산 → 실행 판정 → 기록 선택 → 남은 상태`의
  일곱 장면이다. 송금, 후보, 판정, 선택 결과만 움직이고 노드의 위치는 유지한다. 독자는 이전·다음·재생
  버튼과 방향키로 장면을 제어할 수 있으며 reduced motion에서는 움직이는 표시를 멈춘다.
- 잔액 계산, 실행 판정과 기록 선택의 분리, 두 저장소의 책임을 각각 독립 그림으로 설명한다. 실행 판정과
  기록 선택이 실제 코드에서 갈리는 위치는 Reth v2.2.0 고정 소스를 여는 두 코드 버튼으로 연결했다.
- Reth와 Prysm 하위 글 열 편은 부모 지도의 좌표를 재사용하는 링크 지도를 연결했다. 각 글은 검색으로
  바로 들어와도 확인할 수 있도록 A→B 10 ETH 사례의 원문 위치를 링크하고, 아래 고정 예시의 block·slot·
  address가 그 사례의 무엇에 해당하는지 밝힌 뒤 구현 용어로 내려간다.
- 이 항목의 최종 화면·전수 브라우저 결과는 아래 전수 개편 항목의 최신 검증만 근거로 삼는다. 과거 초안의
  H100·H101 이름, 미연결 복구 그림, 한 번만 재생되는 여섯 장면 설명은 현재 공개 렌더의 근거로 세지 않는다.

### 전체 지도에서 재귀적으로 확대하는 전수 개편 (2026-10-23 시작)

- 목표를 `대분류 위치 → 현재 글의 전체 지도 → 같은 사례 한 경로 → 질문이 남은 영역의 하위 지도 →
  코드·명세·로그·측정 근거 → 전체 지도로 복귀`로 고정했다. 하위 지도 단계 수는 미리 정하지 않고,
  형제 영역도 질문이 끝나는 깊이에서 각각 멈춘다.
- 현재 전수 기준선은 공개 990편, teach-system 검토 397편, 미검토 593편, 장부 미등록 0편이다.
  `current-coverage.json`과 전수 장부를 현재 catalog에 맞췄다. 따라서 공통 UI나 기존 자동 감사 통과를
  전수 완료로 세지 않는다.
- 1차 공통 작업은 모든 글의 대분류·카테고리·소분류·현재 글 위치를 본문 앞에서 보여 주는 탐색 지도다.
  2차는 Ethereum 노드처럼 시스템 family별 canonical overview와 recursive child locator를 연결한다.
  3차는 시간·선택·동시성·장애·복구가 핵심인 글만 실제 상태 변화 애니메이션으로 바꾸고, 나머지는
  단계 선택형 또는 정적 구조도로 유지한다.
- 완료 조건은 글별 내용 검수, 학습 계약, 실제 근거, strict Viz 감사, 1,440px·390px 브라우저 확인,
  production build다. 이 목록을 통과하지 않은 글은 계속 진행 중으로 표시한다.
- 1차 공통 구현에서 모든 공개 글에 `대분류 → 카테고리 → 중첩 소분류 → 현재 글` 위치 지도를 붙였다.
  위치 지도는 현재 글의 핵심 질문과 분리해, 긴 설명 때문에 단계 이름이 잘리거나 가로로 넘치지 않게 했다.
  1,440×1,000과 390×844 Chromium에서 다섯 단계 경로가 모두 보이고 문서 가로 넘침이 없음을 확인했다.
- Ethereum 시범 family의 Prysm 5편과 Reth 5편에는 도입 사례 다음에 CL·EL 내부 책임 지도를
  연결했다. 상위 지도에서 강조한 CL 또는 EL을 그대로 확대하고, gossip·sync·state transition·
  fork choice·finality·Engine API·provider·execution store 가운데 현재 글이 맡는 영역을 표시한다. 이 지도는
  구현마다 달라질 수 있는 package 구성을 확정 배선처럼 쓰지 않고 책임 경계라는 점을 함께 밝힌다.
- 시각화가 없던 `p2p/discv4`에는 출발 → bootnode 응답 확인 → Alice 응답 확인 → FINDNODE → NEIGHBORS →
  ENR 갱신 → RLPx 인계의 일곱 장면을 추가했다. FINDNODE에 답하기 전에 bootnode가 Alice의 PONG을
  기억해야 한다는 반대 방향 확인도 별도 장면으로 보여 준다. 장면은 5.2초 간격으로 반복되며 packet 방향만 점으로
  움직이고 박스 전체를 깜빡이지 않는다. 일시정지·이전·다음·키보드와 reduced motion 정지 상태를 제공한다.
  390×844 Chromium에서 1→2 장면 자동 진행, 690px canvas 안의 세로 배치, 가로 넘침 없음과 콘솔 오류 0을
  확인했다.
- 전수 작업 목록 `architecture-flow-current.json`과 `audit:architecture-flow`를 추가했다. 이 감사는 전용
  시각화·동작 애니메이션·재귀 위치 지도·근거 연결 여부를 990편 모두 기록하지만, 문자열 신호를 설명 품질
  완료로 오해하지 않는다. 검수 장부에 빠졌던 30편도 `pending-full-review`로 등록해 미등록 수를 0으로
  만들었다. 현재 실제 본문 검토 완료는 397편, 남은 검토는 593편이다.
- Kubernetes family 10편에는 공통 시스템 지도를 연결했다. `API 요청 → 저장된 리소스 → Controller →
  Scheduler·kubelet → 상태·Event`를 주 경로로 두고 자원·네트워크·스토리지·변경·운영을 같은 Pod를
  지탱하는 별도 경로로 배치했다. 전체 지도 글에서는 자기 자신으로 돌아오는 링크를 숨기고, 하위 글에서는
  담당 영역을 굵게 표시한다. 2026-10-23 최종 빌드 뒤 1,440×1,000과 390×844 Chromium에서 열 영역의
  표시와 조작 경로를 다시 검사한다.
- 직접 설계한 흐름이 있는 글에만 `글의 전체 흐름`을 남겼다. 절 제목을 자동으로 추려 만든 흐름과 본문에
  없는 단계를 채우던 공통 생성 로직은 제거했다. 이 흐름은 자동 재생하지 않으며, 독자가 단계와 설명을
  직접 선택한다.
- 나머지 글은 핵심 질문과 첫 설명으로 바로 가는 링크만 보여 준다. 모바일 위치 지도도 긴 가로 카드 대신
  `대분류 › 소분류 또는 카테고리 › 현재 글` 한 줄로 줄여 현재 위치가 첫 화면 밖으로 밀리지 않게 했다.
- 단계 이름에 식별자가 필요할 때만 밑줄·구분 기호·camelCase 경계를 줄바꿈 지점으로 허용한다. 일반적인
  한국어 어절과 영문 단어 중간을 잘라 카드 안에 욱여넣지 않는다.
- 이 변경은 990편의 공통 진입 경험을 개선한 것이며 개별 본문 990편의 의미 검토가 끝났다는 뜻은 아니다.
  현재 개별 검토 완료는 397편, 남은 검토는 593편이다. 전용 시각화가 필요한 후보 중 동작 애니메이션이
  아직 없는 글과 알려진 문장 압축 후보는 내용 검토를 거쳐 순서대로 보강한다.
- 브라우저 전수 검사는 Suspense의 로딩 문구가 아니라 실제 lazy article의 마운트를 기다린다. 빠른 검사는
  공통 입구와 페이지 폭을 보고, 전체 검사는 본문 시각화의 장면 전환·조작부·가로 넘침까지 잰다. 숨김이나
  잘라내기 영역도 안전한 넘침 경계로 간주하지 않는다.
- 배포 workflow에는 ESLint와 용어·용어 조합·아키텍처 흐름·teach-system 장부 검사에 더해 실제 공개
  catalog의 입구 브라우저 검사를 네 조각으로 나눠 실행하는 단계를 추가했다.
- 별도 표본 검토에서도 공통 지도만으로는 개별 글의 사례 우선 설명, 한 요청 추적, 하위 구조 지도까지
  검토됐다고 볼 수 없음을 확인했다. 따라서 593편은 배포 뒤에도 `pending-full-review`로 유지하며,
  공통 UI 배포 완료와 본문 의미 검토 완료를 서로 다른 상태로 관리한다.
- 이번 개편은 기존 글의 목차·분량·예시·주제 경계를 보존하는 작업이 아니다. 기존 글은 사실과 근거를
  찾는 자료로 사용하고, 독자가 빠르게 이해하는 데 필요한 순서로 다시 배치한다. 기본 읽기 경로는
  `전체 지도 → 같은 사례의 한 경로 → 질문이 남은 영역만 재귀적으로 확대 → 확인한 결과를 부모 지도에
  다시 배치`이며, 중복되거나 학습 목표와 무관한 설명은 본문 밖으로 옮기거나 제거할 수 있다.
- Opus의 마지막 소스 검토에서 수동 장면 선택 뒤 화면 재진입 시 자동 재생이 다시 켜지는 문제와 44px보다
  작은 설명 단계 버튼을 찾았다. 재생 상태와 화면 노출 상태를 분리하고 설명 단계 버튼을 44px로 키운 뒤
  같은 항목을 다시 검토해 중대한 문제가 남지 않았음을 확인했다. 정적 검토에서 제기된 Discv4 높이
  추정은 실제 390px Chromium에서 일곱 장면을 모두 넘겨 측정했고, 프레임 이동 0px·가로 넘침 0으로
  확인되어 임의로 높이를 늘리지 않았다.
- 공개 990편을 1,440×1,000과 390×844 Chromium에서 여덟 조각으로 나눠 검사했다. 실제 lazy 본문
  마운트, 문서 가로 넘침, KaTeX 오류, 공통 입구, 장면 조작, 내부 스크롤의 마지막 내용과 조작부 도달을
  확인했으며 1,980개 화면에서 실패가 없었다. 결과는
  `output/playwright/fast-learning-full-release-noscreen/shard-{0..7}/2026-10-23T03-38-36/summary.json`에
  남겼다. 마지막 재생·버튼 수정이 영향을 주는 Ethereum 11편, Kubernetes 4편, Discv4 1편은 GitHub
  Pages 설정으로 다시 빌드한 뒤 32개 화면을 재검사했고 실패가 없었다. 결과는
  `output/playwright/fast-learning-final-current/2026-10-23T03-59-01/summary.json`이다. Discv4 모바일은
  별도 상호작용 검사에서 세 번째 장면을 선택한 뒤 화면 밖으로 나갔다 돌아와도 `3 / 7 · Alice 확인`과
  일시정지 상태가 유지됐다.
- 최종 production build는 7,867개 module과 정적 public route 2,086개 및 404 fallback을 생성했다.
  ESLint와 아키텍처 흐름·teach-system 장부·읽기 흐름·Viz·topology·prose·한국어 검사를 통과했다.
  이 검증은 공통 UI와 렌더링 안정성을 뜻한다. 글별 의미 검토 완료는 여전히 397편이며 593편은 다음
  시스템 계열별 개편 대상으로 남는다.
- 다음 의미 검토 묶음은 Kubernetes family다. 기존 공통 위치 지도, 개념 지도의 질문→글 그래프,
  요청 경로 글의 여섯 전환이 서로 다른 지도를 보여 주므로 먼저 `checkout replicas 3 · Ready 2 ·
  Pod당 35 req/s` 사례 하나로 통일한다. 공통 위치 지도는 `API 저장 → Controller → Scheduler →
  kubelet 실행 → Ready·요청 전달`을 부모 경로로 삼고, 자원·상태·스토리지는 해당 단계의 확대,
  변경·운영은 시간축으로 분리한다. 글 번호와 질문 번호는 독자가 외워야 할 개념이 아니므로 탐색의
  중심에서 제거하고, Linux 글은 선수 과목이 아니라 필요한 단계에서 내려가는 하위 설명으로 둔다.
  첫 패치는 공통 위치 지도·개념 글·개념 시각화 세 파일에만 적용한 뒤 데스크톱·모바일에서 장면과
  읽기 순서를 검증한다. 이 검증을 통과하기 전에는 Kubernetes 10편을 의미 검토 완료로 올리지 않는다.

### Kubernetes 전체 경로 의미 검토 (2026-10-23)

- Kubernetes 개념 글의 기준 경로를 `replicas 변경 저장 → Pod 객체 생성 → Node 선택 → 실행 준비 →
  Ready endpoint로 요청 전달`로 통일했다. 사례는 checkout Deployment의 replicas를 2에서 3으로
  늘리는 순간부터 시작한다. ReplicaSet controller는 Ready 수가 아니라 존재하는 Pod 수를 맞춘다는 점을
  본문·시각화·연습문제에 명시했다.
- 처음 보는 독자를 위해 Deployment·Pod·Node·Service를 경로보다 먼저 짧게 정의했다. Service가 직접
  endpoint를 모으는 것처럼 보이던 문장은 EndpointSlice controller와 Node 데이터 경로의 책임으로
  나눴다. Node NotReady는 kubelet이 Ready=False를 보고하는 경우와 하트비트 단절 뒤 Ready=Unknown이
  되는 경우를 구분했고, Event 필터와 시간순 정렬 명령도 분리했다.
- 공통 위치 지도는 하위 글이 부모의 checkout 사례를 그대로 반복한다고 주장하지 않는다. 각 하위 글이
  부모 경로의 어느 단계를 자체 사례로 확대하는지 별도 문장으로 잇는다. 자원·상태·스토리지처럼 여러
  단계에 걸친 글은 확대 영역만 현재 위치로 표시해 `aria-current`가 중복되지 않게 했다. 모바일에서는
  다섯 단계 레일과 현재 위치를 먼저 보여 주고 나머지 확대 지도는 접어서 본문을 밀어내지 않는다.
- 동작 그림은 화면에 55% 이상 들어온 뒤 8초 간격으로 시작하며 여섯 장면을 반복한다. 단계 상자는
  고정하고 현재 담당자·성공 증거·대표 실패만 바뀐다. 모바일에서는 번호와 연결선을 가진 한 줄 경로로
  전체 순서를 유지한다. 공개 장애와 CKA 표는 기본 흐름 뒤에서 필요할 때 펼치도록 바꿨다.
- Opus 반대 검토에서 ReplicaSet의 Ready 수 오해, 정의되지 않은 첫 용어, 하위 사례의 거짓 연속성,
  현재 위치 중복, 모바일 위치 지도의 과도한 높이를 찾아 모두 수정했다. 재검토에서 EndpointSlice의
  `ready=false`와 endpoint 삭제를 혼동한 문장, Service 리소스를 실행 주체처럼 적은 마지막 단계,
  장면에 따라 생겼다 사라지는 담당자 줄을 추가로 찾아 고쳤다. 사용자가 재생을 멈춘 뒤 화면 밖으로
  나갔다 돌아와도 자동 재생이 다시 켜지지 않는 것도 실제 브라우저에서 확인했다. CKA v1.37과 2시간
  시험은 Linux Foundation과 CNCF curriculum을 2026-10-23 다시 확인해 날짜를 맞췄다.
- GitHub Pages 조건 production build는 7,867개 module과 정적 public route 2,086개 및 404 fallback을
  생성했다. Kubernetes 10편을 1,440×1,000과 390×844에서 다시 검사한 20개 화면은 가로 넘침,
  장면·조작부 흔들림, 끝 내용 도달 실패, 콘솔 오류가 모두 0건이었다. 결과는
  `output/playwright/kubernetes-production-final/2026-10-23T06-44-38/summary.json`에 남겼다. 이번에 본문 의미까지
  검토한 `cloud/kubernetes-concept-map`만 완료로 올리고, 공통 지도 렌더만 확인한 나머지 9편은 계속
  `pending-full-review`로 둔다.
- GitHub Actions run `39915182643`은 전체 엄격 감사, production build, 공개 글 990편 브라우저 검사와
  Pages 배포를 모두 통과했다. 배포 뒤 개념 글과 Controller 글을 공개 주소에서 데스크톱·모바일로
  다시 열어 4개 화면 모두 통과했으며, 결과는
  `output/playwright/kubernetes-live-final/2026-10-23T07-38-19/summary.json`에 남겼다. 이에 개념 글의
  상태를 `reviewed-production`으로 올렸다.

### AI부터 철학사까지 전수 의미 검토 (2026-10-24 시작)

- Kubernetes 시범 묶음에서 검증한 `전체 지도 → 같은 사례 추적 → 필요한 영역만 확대 → 근거 → 부모
  지도 반환` 구조를 AI부터 철학사까지 실제 catalog 순서로 확장한다. 기존 완료 글은 다시 작성하지 않고,
  `current-coverage.json`에서 첫 `pending` route부터 family 단위로 처리한다.
- 시작 기준선은 공개 990편, 검토 완료 398편, 남은 592편, 미등록 0편이다. 공통 locator나 기존 Viz가
  있다는 사실만으로 완료 처리하지 않는다.
- 첫 묶음은 `autoencoder → linear autoencoder와 PCA → denoising·masked autoencoder → reconstruction
  anomaly detection`이다. 앞의 세 글은 concept, 마지막 글은 practice로 분리한다. 네 글의 부모·질문·
  공통 수치 사례와 시각화 순서는 `docs/teach-system-audit/ai-foundations-batch-01-plan.md`에 기록했다.
- 가정·수식·계산·상태 변화는 `blog-rewrite-contract.md` 1.4와 `viz-design-standard.md`의 기존 규칙대로
  시각 자료를 긴 설명보다 먼저 둔다. 그림은 값을 셀 수 있어야 하며, 장식용 카드·반복 페이드는 완료
  근거로 세지 않는다.
- 다른 작업이 만든 미추적 `AutoencoderRoundTripViz.tsx`는 수정·삭제·커밋하지 않는다. 해당 파일 없이
  공개 import closure가 빌드되어야 한다.
- `ai/autoencoder` 부모 글은 네 자리 입력 `x=[1.0,0.0,0.8,0.2]` 하나를 중간값·복원·MSE 0.01까지
  같은 그림과 학습 카드에서 추적하도록 다시 구성했다. 데스크톱은 전체 경로, 모바일은 현재 장면 하나를
  보여 주며 두 화면 모두 가로 overflow 0을 확인했다. 재생은 3.2초 간격으로 한 번만 진행하고 마지막
  장면에서 멈추며, 키보드 이동과 reduced-motion도 통과했다.
- Production build는 Node heap 8GB에서 통과했다. `ai/autoencoder`를 검토 완료 no-script 등록부에 넣고
  JavaScript를 끈 390×844 브라우저에서 `overview → bottleneck → reconstruction → evaluation` 네 절,
  본문 7,695자, body width 390을 확인했다. 묶음 전체 배포 전이므로 전수 장부 상태는 아직 올리지 않는다.

### Autoencoder 묶음 로컬 완료 (2026-10-24)

- `ai/autoencoder`, `ai/linear-autoencoder-pca`, `ai/denoising-masked-autoencoders`를 concept,
  `ai/reconstruction-anomaly-detection`을 practice로 분류했다. 네 글은 같은 위치 지도를 사용하며 세부
  concept 글은 확인한 사실을 직속 부모 지도에 되돌려 놓고, practice 글은 복원 목적과 identity failure의
  정확한 anchor에서 출발한다.
- 앞의 세 글은 `x=[1.0,0.0,0.8,0.2]`를 공통 사례로 쓴다. 부모 글은 `z=[0.9,0.1]`,
  `xhat=[0.9,0.1,0.9,0.1]`, MSE 0.01을 계산한다. Linear PCA 글은 같은 네 수를 두 점으로 다시 묶어
  평균·중심화·rank-1 직선과 covariance 고유값 0.02·0을 추적한다. Denoising 글은 보이지 않던 0을
  가리는 대신 셋째 값 0.8을 가려 입력과 clean target의 차이가 실제로 보이게 했다.
- Anomaly practice 글은 model score, 검증 fixture, 판정 버전, 배포 상태의 writer를 분리했다. 정상 100건과
  확인된 이상 20건은 실험 설계용 가정이며 precision·recall·false alarms/day는 `[M] 미측정`으로 남겼다.
  그림자 배포, 직전 threshold 또는 규칙 기반 경보로의 rollback, 결정을 뒤집는 조건과 ADR까지 연결했다.
- 1,440×1,000과 390×844에서 네 글의 핵심 동작 그림을 확인했다. Denoising과 anomaly 모바일 figure는
  354×754이며 가로 overflow가 0이다. Anomaly의 소유권·검증·배포 도식은 각각 681px·590px·686px로
  모바일 viewport 높이 안에 들어온다. 키보드 이동, 한 번만 재생하고 정지, reduced-motion의 자동 진행
  중단도 확인했다.
- Node heap 8GB production build는 7,873개 module, 정적 public route 2,086개, 검토 완료 no-script 본문
  14편을 생성했다. JavaScript를 끈 390×844 브라우저에서 네 글 모두 제목과 네 절, 전체 정적 본문,
  가로 overflow 0을 확인했다. 공개 배포 검증 전 상태는 `rewritten-local-verified`로 기록한다.

### Multimodal 생성·검색 묶음 로컬 완료 (2026-10-24)

- `ai/vision-language-model-architecture`와 `ai/multimodal-retrieval-and-visual-grounding`을 concept 글로
  다시 썼다. 첫 글은 생성형 VLM의 `image → patch → vision encoder → projector → LLM sequence`를,
  둘째 글은 dual encoder 검색의 `text query → image embedding → cosine → top-1`과 그 뒤의
  grounding을 맡는다. 두 경로를 하나의 연속 pipeline처럼 설명하던 기존 배치를 제거했다.
- 생성 글은 LLaVA 공개 설정인 224×224·patch 14·256×1024·projector 1024→5120을 한 이미지에서
  끝까지 추적한다. LLaVA·Flamingo·BLIP-2는 visual 정보를 줄이는 방식과 LLM에 연결하는 위치를
  비교하되 성능 순위로 확대하지 않는다.
- 검색 글은 교육용 정규화 벡터 `q=(1,0)`, `A=(0.8,0.6)`, `B=(0,1)`, `C=(−0.6,0.8)`을 써
  cosine `0.8·0·−0.6`과 top-1 A를 직접 계산한다. 후보 선택이 끝난 뒤에만 box·point·mask로
  위치를 표현한다. ColPali는 OCR 경로와 screenshot multi-vector 경로의 차이를 설명하는 범위로
  한정했다.
- 모바일에서 길던 connector 비교와 grounding primitive 도표를 정보 손실 없는 짧은 비교 행으로
  바꿔 data canvas 높이를 902→661px, 796→499px로 줄였다. 1,440×1,000과 390×844에서 키보드
  `→`가 1/5→2/5로 이동하고, 가로 overflow와 console 오류는 모두 0이었다. reduced-motion에서는
  재생이 비활성화되며 자동 시작하지 않는다.
- 엄격 learning·graph·formula·calculation·reading·order·prose·terms·term-pairs·Viz·pseudocode·
  architecture-flow·runtime 감사와 변경 파일 ESLint를 통과했다. Production build는 7,875개 module,
  정적 public route 2,086개, no-script 본문 16편을 생성했다. JavaScript를 끈 모바일에서 두 글의
  제목·5개 절·전체 본문과 overflow 0을 확인했다. 공개 배포 전 상태는
  `rewritten-local-verified`로 기록한다.

### AI 서빙 경로 재구성 (2026-10-24 진행 중)

- 요청의 수명·지연·스케줄링·KV 상태를 다루는 앞 두 묶음은 `요청 → 측정 → 선택 → 묶음 → 단계 →
  기록 → 수용 → 재사용` 부모 지도에 연결했다. 요청 결정을 다루는 5편과 실행 묶음·KV 공간을 다루는
  5편은 공개 검증을 마쳤다. 후자는 commit `30deb7c4`, GitHub Actions 실행 `40091426927`에서 전체
  감사·build·990개 공개 글 브라우저 검사를 통과했고, 다섯 공개 URL도 390×844에서 HTTP 200,
  부모 지도·현재 위치·반환 지도, 가로 넘침 0, console 오류 0을 확인했다.
- 다음 묶음은 한 replica가 요청을 받기 전후의 경계를 `메모리 예산 → 런타임 기동 → 실제 수용량 →
  멀티모달 확장`으로 다시 배열한다. 기존 curriculum의 구현체 이름 순서를 따르지 않고 공통 원리를 먼저
  배치한다.
- `sglang-runtime-anatomy`와 `llama-cpp-local-inference`는 공통 원리 다음의 처리 단계가 아니라, 같은
  문제를 고정한 실제 코드에서 확인하는 reference 가지로 분리한다.
- `llm-serving-capacity`에 포함돼 있던 특정 모델 배포 판단은 concept 글의 질문과 다른 층위이므로 렌더
  경로에서 제외한다. 배포·채택 판단은 요구사항과 측정값에서 시작하는 별도 practice 글이 맡는다.
- 여섯 글의 계획과 근거 경계는 `docs/teach-system-audit/ai-serving-batch-04-plan.md`에 기록했다. 로컬
  브라우저·정적 본문·공개 경로를 확인하기 전에는 완료 상태로 올리지 않는다.
- 여섯 글은 로컬 390×844·1440×900에서 가로 넘침 0, 현재 위치·반환 지도 표시, 키보드 장면 이동,
  reduced-motion 정지 상태를 확인했다. JavaScript를 끈 390×844 정적 문서에서도 HTTP 200, 제목과
  본문 절, 부모 지도, 가로 넘침 0을 확인했다. commit `d241ab29`와 GitHub Pages run
  `40093925099`가 전체 감사·build·990개 공개 글 브라우저 검사와 배포를 통과했다. 여섯 공개 URL도
  390×844에서 HTTP 200, 부모 지도·현재 위치·반환 지도, 가로 넘침 0, console 오류 0을 다시 확인했다.

### AI GPU 실행 경로 묶음 로컬 완료 (2026-10-24)

- `launch-overhead-and-cpu-gpu-synchronization → cuda-graph-capture → flash-attention-io-aware-kernel →
  attention-kernel-anatomy-and-backends`를 `CPU 제출 → 반복 실행 재생 → HBM 이동 절감 → kernel 선택`의
  공통 원리 순서로 연결했다. `tensorrt-llm-kv-cache-and-kernels`와 `inference-engine-design-axes`는 뒤에
  이어지는 처리 단계가 아니라 실제 엔진이 앞의 결정을 어떻게 조합하는지 확인하는 reference 가지로
  분리했다.
- 여섯 글 모두 본문 설명보다 현재 영역 지도와 핵심 시각 자료가 먼저 나오며, 글 끝에서 확인한 사실을
  GPU 실행 지도에 되돌려 놓는다. 기존 글의 수치 사례, 고정 소스, 설명용 가정과 실측의 경계는 보존했다.
- 엄격 learning·graph·formula·calculation·reading·order·prose·Korean·terms·term-pairs·Viz·pseudocode·
  topology·architecture-flow·runtime·coverage 감사와 production build를 통과했다. 빌드는 7,891개 module,
  정적 public route 2,086개와 검토 완료 no-script 본문 96편을 생성했다.
- 390×844와 1,440×900에서 여섯 글 모두 HTTP 200, 부모 지도·현재 위치·반환 지도, 문서 가로 넘침 0,
  console 오류 0을 확인했다. 모든 `data-viz-canvas`의 모바일 내부 넘침도 검사했고, 엔진 비교 시간축의
  끝 숫자가 6px 벗어나던 문제를 경계 안 정렬로 수정했다. 키보드 장면 이동·Space 재생/정지,
  reduced-motion, JavaScript 비활성 정적 본문도 통과했다. commit `752af9c5`, GitHub Pages run
  `40095994311`에서 전체 감사·build·990개 공개 글 검사가 성공했고, 여섯 공개 URL도 모바일에서
  HTTP 200, 부모 지도·반환 지도, 가로 넘침 0, console 오류 0을 확인했다.

### AI 추측 디코딩 묶음 로컬 완료 (2026-10-24)

- `vllm-spec-decode`는 concept, `speculative-decoding-variants`는 reference로 분리했다. 두 글은
  `확정 원리 → 후보 전략` 부모 지도를 공유하며, 첫 글이 정확한 출력·KV 확정 규칙을 설명한 뒤 둘째
  글이 후보 출처와 후보 모양의 선택지를 비교한다.
- A→B→B→A의 첫 거부 장면과 R→A→Y의 후보 트리를 각 글의 긴 설명보다 먼저 배치했다. 기존의 잔여
  분포 계산, tree mask, KV 기록 이동, 고정 소스와 논문 근거, 설명용 가정과 저자 측정의 경계는
  유지했다.
- 엄격 learning·graph·formula·calculation·reading·order·prose·Korean·terms·term-pairs·Viz·
  pseudocode·topology·architecture-flow·runtime·coverage 감사와 Node heap 8GB production build를
  통과했다. 빌드는 7,892개 module, 정적 public route 2,086개와 no-script 본문 98편을 생성했다.
- 390×844와 1,440×900에서 두 글의 부모 지도·현재 위치·지도 반환, 문서와 모든 data canvas의 가로
  넘침 0, console 오류 0을 확인했다. 키보드 ArrowRight로 1번 제안에서 2번 수락으로 이동했고,
  reduced-motion과 JavaScript 비활성 정적 본문도 통과했다. commit `752af9c5`, GitHub Pages run
  `40095994311`에서 전체 감사·build·990개 공개 글 검사가 성공했고, 두 공개 URL도 모바일에서
  HTTP 200, 부모 지도·반환 지도, 가로 넘침 0, console 오류 0을 확인했다.

### AI 요청별 GPU 상태 묶음 공개 완료 (2026-10-24)

- `multi-adapter-serving`, `hybrid-kv-cache-allocation`, `sliding-window-kv-and-attention-sinks`를 한
  replica가 요청마다 달라지는 GPU 상태라는 직속 부모에 연결했다. Adapter는 요청이 선택해 적재하는
  상태이고 KV는 token 생성과 함께 늘어 allocator가 회수하는 상태이므로, 같은 선형 단계로 합치지 않고
  부모 지도에서 두 갈래로 분리했다.
- 세 글 모두 긴 설명과 계산보다 부모 지도와 핵심 시각 자료가 먼저 나온다. 글 끝에서는 adapter 격리,
  local attention과 physical allocation의 차이, 창 밖 block과 attention sink의 경계를 부모 지도에
  되돌려 놓는다. 기존 수치 사례·고정 소스·설명용 가정·저자 측정의 경계는 유지했다.
- 대상 파일 ESLint, TypeScript, 엄격 topology·architecture-flow·reading-order·coverage 감사와 Node
  heap 8GB production build를 통과했다. 빌드는 7,893개 module, 정적 public route 2,086개와 no-script
  본문 101편을 생성했다.
- 390×844와 1,440×900에서 세 글 모두 부모 지도·현재 위치·반환 지도, 문서와 data canvas의 가로 넘침
  0, console 오류 0을 확인했다. Sliding-window 장면은 키보드 ArrowRight·ArrowLeft로 왕복했고,
  reduced-motion에서 2.5초 뒤에도 첫 장면과 `재생 꺼짐` 상태를 유지했다. JavaScript 비활성 정적
  문서에서도 세 글의 제목·부모 지도·반환 지도와 모든 장면 순서를 확인했다. commit `114887d8`,
  GitHub Pages run `40098731732`에서 전체 감사·build·990개 공개 글 검사가 성공했다. 배포 뒤 세 공개
  경로를 390×844 Chromium으로 다시 열어 HTTP 200, 현재 위치 href 일치, 부모·반환 지도 각 1개,
  문서와 모든 data canvas 가로 넘침 0, console warning/error 0을 확인했다.

### AI 하이브리드 기억 묶음 공개 완료 (2026-10-24)

- `qwen36-hybrid-architecture`와 `qwen36-hybrid-runtime`을 concept,
  `qwen38-flash-next-architecture`를 reference로 분류했다. 세 글은
  `기억의 모양 → 요청 상태의 수명 → 희소 변형`이라는 직속 부모 지도를 공유한다.
- Qwen3.6 구조 글은 3 DeltaNet + 1 Attention 반복과 48·16 집계를 긴 설명보다 먼저 보여 준다.
  런타임 글은 KV·recurrent matrix·convolution history가 prefill·decode·MTP를 지나 같은 accepted
  prefix에 맞춰 확정되거나 폐기되는 과정을 먼저 보여 준다. Qwen3.8 글은 같은 3:1 리듬에서
  full attention이 희소 조회로 바뀌고 indexer key가 추가되는 차이를 부모 원리에 연결했다.
- 모바일 figure를 단순히 고정 높이에 넣지 않고 실제 정보와 조작부가 겹치지 않는지 확인했다.
  Qwen3.6 구조 그림은 recurrent matrix와 제어부 사이 겹침 0, 런타임 그림은 두 상태 카드와 제어부
  사이 겹침 0이다. 세 경로는 390×844와 1,440×900에서 문서·data canvas 가로 넘침 0을 유지한다.
- 장면은 명시적인 Space·화살표 키·버튼 입력 전까지 시작하지 않는다. 화면 밖으로 나가면 선택한
  장면을 유지한 채 정지하고, 다시 들어와도 자동 재개하지 않는다. reduced-motion에서는 첫 장면과
  `재생 꺼짐` 상태를 유지한다.
- 대상 파일 ESLint와 TypeScript, 엄격 topology·architecture-flow·reading-order 감사를 통과했다.
  production build는 7,894개 module, 정적 public route 2,086개와 no-script 본문 104편을 생성했다.
  JavaScript를 끈 390×844 정적 문서에서도 세 글의 제목·직속 부모 지도·반환 지도와 모든 장면 순서를
  확인했다. GitHub Pages run `40102878051`이 전체 검증과 배포를 통과한 뒤, 세 공개 경로에서 HTTP 200,
  부모 지도·현재 위치·반환 지도 각 1개, 문서·바깥 시각화 가로 넘침 0, console warning/error 0을
  다시 확인했다.

### AI 여러 GPU 실행 묶음 공개 완료 (2026-10-24)

- `expert-parallelism-moe-systems`와 `tensor-and-pipeline-parallel-inference`를 concept,
  `parallelism-strategy-and-placement`를 practice로 분류했습니다. 세 글은
  `선택 계산 → 분할 축 → 물리 배치`라는 직속 부모 지도를 공유합니다. Prefill·decode 분리는
  모델 내부 분할 축이 아니라 요청 단계 사이의 상태 인계 문제이므로 다음 묶음으로 분리했습니다.
- 세 글 모두 부모 지도와 핵심 동작 그림을 긴 설명보다 먼저 보여 줍니다. Expert 글은 token 입력과
  결과의 왕복 및 hot expert 완료 지연을, TP·PP 글은 나눈 행렬·층·context가 만드는 통신을,
  배치 글은 같은 GPU 수에서도 빠른 링크 안에 둘 축이 달라지는 이유를 부모 지도에 되돌려 놓습니다.
- 390×844와 1,440×900에서 세 글 모두 현재 위치·반환 지도, 문서와 모든 data canvas의 가로 넘침 0,
  console 오류 0을 확인했습니다. 첫 동작 그림에서 `ArrowRight`가 두 번째 장면으로 이동하며,
  Space 재생 뒤 화면 밖으로 나가면 선택 장면을 유지한 채 정지합니다. reduced-motion에서는 첫 장면과
  `재생 꺼짐`을 유지합니다.
- JavaScript 비활성 정적 문서에는 각 그림의 모든 장면과 결론이 순서대로 남습니다. 시각화 안의
  `<noscript>`와 페이지 전체 정적 fallback이 중첩되어 본문이 두 번 보일 수 있던 문제는,
  앱 root 안에서만 감추는 `static-reading-only` 목록으로 바꿔 해결했습니다.
- 변경 파일 ESLint, TypeScript와 production build, 엄격 topology·architecture-flow·reading-order·
  coverage 감사를 통과했습니다. GitHub Pages run `40106525022`가 전체 감사·build·990개 공개 글
  브라우저 검사를 통과한 뒤 세 공개 URL을 390×844에서 다시 열었습니다. HTTP 200, 부모 지도·현재
  위치·반환 지도, 문서와 모든 시각화 가로 넘침 0, console warning/error 0을 확인했습니다.

### AI 서빙 판단 묶음 로컬 완료 (2026-10-25)

- `disaggregated-prefill-decode-serving`과 `inference-optimization-layers`를 concept,
  `serving-benchmark-methodology`와 `inference-cost-and-capacity-planning`을 practice로 분류했습니다.
  네 글은 `상태 인계 → 개선 위치 → 동일 조건 측정 → 용량 결정`이라는 직속 부모 지도를 공유합니다.
- 분산 추론 글은 요청 R의 128B 기록을 준비·복사·완료 확인 뒤 넘기는 과정을 맡고, 최적화 글은 같은
  100ms 요청에서 한 구간을 줄여도 남은 구간이 상한을 만드는 이유를 맡습니다. 두 실무 글은 이 원리를
  고정 조건의 부하 실험과 GPU 수·여유·비용 계산으로 이어 갑니다.
- 벤치마크 글은 열린 부하와 닫힌 부하, 준비·증가·정상·종료 구간을 분리했습니다. 보편적 2σ 판정
  규칙을 제거하고 vLLM v0.27.0·AIPerf v0.13.0 공식 문서로 도구 경계를 고정했습니다. 용량 글은
  20 RPS×300 token, 1,000 tokens/s/GPU, 목표 이용률 0.7이라는 설명용 가정에서 9장을 계산하고,
  평균·peak, raw·계획 여유, 고정·reserved+autoscale을 구분했습니다.
- JavaScript 비활성 정적 문서에서는 현재 장면용 차트와 SVG를 숨기고 모든 장면의 순서와 결론을
  표시합니다. 이 변경으로 Recharts의 서버 렌더링 기본 폭 600px가 390px 모바일 문서를 642px로
  늘리던 문제를 없앴습니다. 네 글의 움직이는 그림 10개는 정적 장면 목록을 갖습니다.
- 변경 파일 ESLint, TypeScript, production build와 엄격 topology·architecture-flow·reading-order·
  coverage 감사를 통과했습니다. 빌드는 7,896개 module, 정적 public route 2,086개와 no-script 본문
  111편을 생성했습니다. 390×844·1,440×1,000의 네 경로×두 viewport 검사에서 실패 0, 문서와 바깥
  시각화 가로 넘침 0, console 오류 0이었습니다. 키보드·명시적 재생·화면 이탈 정지·reduced-motion과
  JavaScript 비활성 전체 장면도 확인했습니다. 공개 배포 경로 검증은 남아 있습니다.

### AI 배포·이식 경계 묶음 로컬 완료 (2026-10-25)

- `moe-decode-kernel-roofline`은 reference, `qwen36-long-context-deployment`는 practice,
  `region-agnostic-inference-routing`과 `inference-stack-standard-levels`는 concept로 분류했습니다.
  네 글은 `측정 사례 → 배포 범위 → 요청 경로 → 이식 경계`라는 직속 부모 지도를 공유합니다.
- 특정 TP8 측정값을 모든 배포 환경의 결론으로 확대하지 않고, 장비·정밀도·배치·소스 버전과 함께
  읽도록 했습니다. 긴 입력 배포는 위치 표현, 가중치와 요청 상태의 메모리 하한, 런타임 최고점,
  위치별 정보 회수를 한 릴리스에서 함께 확인하는 실무 절차로 연결했습니다.
- 리전 독립 요청 경로는 엣지·모델·리전·클러스터·복제본 선택을 한 요청으로 추적하고, 재시도 가능
  구간과 첫 응답 청크 뒤의 경계를 구분합니다. 이식성 글은 표준 API, 요청 경로 구현, 운영 선언을
  나누어 어느 층을 그대로 옮기고 어느 층을 다시 구성하는지 보여 줍니다.
- 공통 `StepViz`는 `ArrowLeft`·`ArrowRight` 조작을 지원하고, reduced-motion에서는 전환 시간을
  없애며, JavaScript가 꺼진 문서에서는 움직이는 장면과 조작부 대신 전체 정적 순서를 보여 줍니다.
  기존에 자동으로 시작되던 긴 컨텍스트 그림도 명시적 입력 전에는 첫 장면을 유지합니다.
- Node heap 8GB production build는 7,897개 module, 정적 public route 2,086개와 no-script 본문
  115편을 생성했습니다. 390×844·1,440×1,000에서 네 경로×두 viewport를 검사한 결과 HTTP 200,
  부모 지도·현재 위치·반환 지도, 문서와 모든 data canvas의 가로 넘침 0, console 오류 0이었습니다.
  키보드 이동, reduced-motion, JavaScript 비활성 전체 장면도 통과했습니다. 공개 배포 경로 검증은
  남아 있습니다.

### AI 추론 운영·용량 묶음 로컬 완료 (2026-10-25)

- `llm-serving-ops`와 `inference-failure-absorption`을 concept,
  `onprem-k8s-inference-platform`과 `own-vs-rent-inference-capacity`를 practice로 분류했습니다.
  네 글은 `운영 계약 → 클러스터 실행 → 장애 흡수 → 용량 조달`이라는 직속 부모 지도를 공유합니다.
- 운영 글은 GPU 처리량이 아니라 요청 종류별 TTFT·ITL·완료율·비용 계약에서 시작합니다. 자체 클러스터
  글은 gateway·request selector·workload API·scheduler가 쓰는 상태를 분리하고, 장애 글은 고장 난
  계층과 요청 진행 상태를 함께 봅니다. 용량 글은 소유·상시 임대·탄력 임대의 분모를 맞추고 예비
  용량을 판매 가능한 처리량에서 뺍니다.
- 핵심 지도와 장애·비용 그림을 긴 설명과 가정보다 먼저 배치했습니다. 움직이는 그림 10개는 명시적
  입력 전에는 시작하지 않고, JavaScript 비활성 문서에서는 현재 장면과 조작부 대신 전체 장면의
  순서와 결론을 보여 줍니다. `닫는다`를 운영 결정을 뜻하는 표현으로 쓰던 문장도 `확정한다`와
  `보수적으로 제한한다`로 고쳤습니다.
- 변경 파일 ESLint, TypeScript, production build를 통과했습니다. 빌드는 7,898개 module, 정적 public
  route 2,086개와 no-script 본문 119편을 생성했습니다. 390×844·1,440×1,000의 네 경로×두 viewport에서
  HTTP 200, 부모 지도·현재 위치·반환 지도, 문서와 모든 data canvas의 가로 넘침 0, console 오류 0을
  확인했습니다. 키보드·명시적 재생·reduced-motion·JavaScript 비활성 전체 장면도 통과했습니다.
  공개 배포 경로 검증은 남아 있습니다.

### AI 시계열 예측 묶음 로컬 완료 (2026-10-25)

- `arima`를 concept, `lstm-timeseries`를 practice로 분류했습니다. 두 글은
  `예측 계약 → 해석 가능한 기준선 → 신경망 적용`이라는 직속 부모 지도를 공유합니다.
- ARIMA 글은 관측 간격·예측 범위·cutoff를 먼저 정한 뒤 차분, AR·MA 기억, 시간 순서 검증과
  확장 조건으로 내려갑니다. LSTM 글은 같은 계약을 과거 6개 step과 미래 3개 step의 window,
  tensor와 state, 누출 없는 학습, 동일 origin의 모델 비교로 옮깁니다.
- 각 절의 핵심 그림을 설명과 수식보다 먼저 배치했습니다. ARIMA concept 글에 있던 canary·rollback
  문장은 제거하고, 실제 채택과 배포 판단은 LSTM practice 글의 release gate에 남겼습니다.
- 390×844와 1,440×1,000에서 두 경로 모두 HTTP 200, 부모 지도·현재 위치·반환 지도, 문서와 모든
  figure의 가로 넘침 0, console 오류 0을 확인했습니다. 키보드 초점 이동과 reduced-motion,
  JavaScript 비활성 정적 지도·본문·결론도 확인했습니다.
- Production build는 7,899개 module, 정적 public route 2,086개와 no-script 본문 121편을
  생성했습니다. 전체 strict audit을 통과했고 공개 배포 경로 검증만 남아 있습니다.

### AI 생성 모델 계열 묶음 로컬 완료 (2026-10-25)

- `generative-theory`를 공통 개념 지도, `autoregressive-generative-models`,
  `latent-variable-generative-models`, `normalizing-flows`, `adversarial-density-ratios`,
  `score-based-generative-models`를 서로 다른 계산을 선택하는 개념 갈래로 분류했습니다. 다섯 계열은
  순차 파이프라인이 아니라 `공통 생성 문제 → {조건부 분해 | 숨은 원인 | 가역 밀도 | 비교 신호 |
  점수 방향}`으로 분기합니다.
- 여섯 글 모두 직속 부모와 현재 갈래를 먼저 보여 주고, 핵심 동작 그림을 용어 설명과 수식보다 앞에
  배치했습니다. 글 끝에서는 각 계산이 얻는 것과 포기하는 것을 공통 생성 문제에 되돌려 놓습니다.
- 장면 제목의 `release`, `joint`, `finite training` 같은 번역투를 결과 평가·결합확률·유한 학습으로
  고쳤습니다. 정식 영문 용어는 필요할 때 본문과 수식에 남겨 검색 가능성과 정확성을 유지했습니다.
- 공통 장면 컴포넌트가 실제 DOM에 없는 식별자를 관찰해 화면 이탈 정지가 동작하지 않던 원인을
  고쳤습니다. 이제 명시적 입력 전에는 시작하지 않고, 화면을 벗어나면 선택한 장면에서 멈추며,
  다시 들어와도 자동 재생하지 않습니다.
- 390×844와 1,440×1,000에서 여섯 경로 모두 HTTP 200, 부모·반환 지도, 현재 링크, 문서와 모든
  시각화 overflow 0, SVG 글자 잘림 0, console 오류 0을 확인했습니다. 키보드 장면 순서,
  reduced-motion, JavaScript 비활성 전체 장면도 통과했습니다. Production build는 7,900개 module,
  정적 public route 2,086개와 no-script 본문 127편을 생성했고 전체 strict audit을 통과했습니다.
  공개 배포 경로 검증만 남아 있습니다.

### AI GAN 학습 묶음 로컬 완료 (2026-10-25)

- `gan`, `gan-training-dynamics`, `gan-wasserstein-critics`를 concept,
  `gan-conditional-evaluation`을 practice로 분류했습니다. 네 글은
  `생성 모델 · 비교 신호 → 분포 게임 → 교대 학습 → 판별 함수 제약 → 조건과 평가`라는 직속 부모
  지도를 공유합니다.
- GAN 글은 잠재값이 생성 표본이 되고 판별 점수의 입력 기울기가 생성기로 돌아오는 한 경로를 먼저
  보여 줍니다. 학습 동역학 글은 판별기 단계와 생성기 단계의 갱신·연결 경계를 분리하고, Wasserstein
  글은 같은 두 표본 사이에서 함수 경사 제약과 가중치 제약의 위치를 구분합니다.
- 조건부 평가 글은 조건 충실도·표본 품질·분포 포괄·실행 비용을 하나의 점수로 뭉치지 않고 서로 다른
  열로 기록합니다. 모든 글은 핵심 동작 그림을 용어와 수식보다 먼저 배치하고 확인한 사실을 부모
  지도에 되돌려 놓습니다.
- 390×844와 1,440×1,000에서 네 경로 모두 HTTP 200, 부모·반환 지도, 현재 링크, 문서와 모든
  시각화 overflow 0, SVG 글자 잘림 0, console 오류 0을 확인했습니다. 명시적 재생 전 첫 장면 유지,
  키보드 장면 순서, 화면 이탈 정지와 재진입 자동 재생 없음, reduced-motion, JavaScript 비활성 전체
  장면도 통과했습니다. 공개 배포 경로 검증은 남아 있습니다.

### AI 확산 모델 학습 묶음 로컬 완료 (2026-10-25)

- `diffusion-models`, `diffusion-continuous-time`, `visual-representation-tokenizers`,
  `diffusion-transformer-architecture`, `diffusion-language-models`를 concept,
  `latent-diffusion-guidance`를 practice, `modern-image-model-stack`을 reference로 분류했습니다.
- 확산을 제품 이름의 단선적 계보로 두지 않고 `손상과 복원 → 연속시간 전송`이라는 공통 원리 뒤에서
  `이미지: 잠재공간 → 표현 → DiT → 전체 조립`과 `언어: MASK 복원`으로 갈라지는 지도를 만들었습니다.
  이미지와 언어가 공유하는 생성 원리와 서로 다른 상태 공간·실행 비용을 동시에 볼 수 있습니다.
- 일곱 글 모두 직속 부모와 현재 위치를 먼저 보여 주고, 핵심 동작·구조 그림을 용어·수식·가정보다
  앞에 배치했습니다. 네 개의 움직이는 그림은 명시적인 입력 전까지 시작하지 않고, 정적 세 글은
  JavaScript나 모션 없이 같은 텐서 계약과 책임 경계를 제공합니다.
- 모바일 확산 지도는 비현재 설명을 접은 2열 구조로 882px에서 675px로 줄였습니다. DiT의 가로 카드
  847px 넘침은 `입력→패치 / 복원기 / 출력→격자`의 3행 구조로 바꿔 0으로 만들었고, 첫 그림 전체
  높이도 1,072px에서 832px로 줄였습니다. 영문 이름이 카드 안에서 단어 중간에 갈라지던 이미지
  스택은 한국어 역할 이름으로 바꿨습니다.
- Production build는 7,902개 module, 정적 public route 2,086개와 no-script 본문 138편을
  생성했습니다. 390×844·1,440×1,000의 일곱 경로×두 viewport에서 HTTP 200, 부모·반환 지도,
  현재 링크, 문서와 모든 시각화 overflow 0, SVG 글자 잘림 0, console 오류 0을 확인했습니다.
  reduced-motion과 JavaScript 비활성 전체 장면도 통과했습니다. 공개 배포 경로 검증은 남아 있습니다.

### AI 에이전트 실행 수명·도구 선택 묶음 로컬 완료 (2026-10-25)

- 독립 검토에서 한 글이 실행 메커니즘과 제품 선택·운영 실험을 함께 다루고 있다는 문제가 확인되어,
  `agent-frameworks`를 concept 글로 남기고 `agent-runtime-selection`을 practice 글로 분리했습니다.
- 두 글은 같은 환불 요청 `A-104`, 실행 식별자 `refund-8472`, 외부 작업 키
  `refund:refund-8472:A-104`를 끝까지 사용합니다. concept 글은 승인 대기·저장 지점·worker 종료·복원·
  영수증 확인을 추적하고, practice 글은 그 메커니즘을 전제로 직접 반복문과 runtime 후보를 같은 장애
  조건에서 비교합니다.
- 첫 시각화를 설명보다 앞에 배치했습니다. 장면은 자동 재생하지 않으며 키보드로 이동할 수 있고,
  reduced-motion과 JavaScript 비활성 문서에서도 같은 순서와 결론을 제공합니다. 제품 기능은 `[O]`,
  아직 수행하지 않은 장애 실험은 `[M] 미측정`, 채택 기준은 `[A]`로 분리했습니다.
- TypeScript와 production build를 통과했습니다. 빌드는 7,929개 module, 정적 public route 2,088개와
  no-script 본문 210편을 생성했습니다. 390×844·1,440×1,000에서 두 경로의 모든 장면을 확인했고,
  부모 지도·현재 위치·반환 지도, 문서와 시각화의 가로 넘침 0, SVG 글자 잘림 0, console 오류 0,
  키보드·reduced-motion·JavaScript 비활성 상태를 검증했습니다. 공개 배포 경로 검증은 남아 있습니다.

### AI Qwen 한국어 출력 선택 묶음 로컬 완료 (2026-10-25)

- `qwen-korean-consistency`를 practice, `smoothie-qwen-weight-editing`과
  `qwen-korean-reasoning-posttraining`을 reference로 분류했습니다. 세 글은
  `출력 경로 → 현상 진단 → 출력층 보정 → 정책 재학습 → 비교·배포`라는 직속 부모 지도를 공유합니다.
- 세 글 모두 `9,600÷3=3,200`과 사용자가 요청한 중국어 번역 `首尔`을 같은 평가 사례로 사용합니다.
  정상 번역은 보존하면서 예상하지 않은 언어 전환만 줄여야 하므로, 문자 탐지 결과만으로 성공을
  판정하지 않습니다.
- Smoothie-Qwen 글은 token risk가 `lm_head` 행 배율과 logit을 거쳐 vocabulary 전체 softmax 경쟁을
  바꾸는 경로를 추적합니다. Post-training 글은 논문의 Smoothie Qwen3 14B 출발점에서 고정 SFT
  예시, 현재 policy rollout, 네 reward, frozen Judge, Dr.GRPO, 단계별 평가를 구분합니다. 두 방법은
  독립 후보로 비교할 수도 있지만 해당 논문 실험은 출력층 보정 뒤 SFT·RL을 더한 조합임을 밝혔습니다.
- Opus의 독립 검토에서 발견한 다음 글 링크, 고정 사례 누락, 논문 사실과 설명용 사례의 혼합,
  Judge 근거 범위, 장면 강조 오류를 수정했습니다. ko-natural 검사에서는 사용자 대상 본문의
  합니다체 오류가 0이 되도록 다듬었습니다.
- Production build는 7,931개 module, 정적 public route 2,088개와 no-script 본문 213편을
  생성했습니다. 390×844·1,440×1,000에서 세 경로 모두 HTTP 200, 부모·반환 지도, 첫 시각 자료,
  문서와 시각화 overflow 0, console 오류 0을 확인했습니다. 명시적 입력 전 정지, 키보드 장면 순서,
  reduced-motion, JavaScript 비활성 전체 장면도 통과했습니다. 직접 Playwright API 실행 전후에
  브라우저 프로세스가 추가되지 않았고, 공개 배포 경로 확인만 남아 있습니다.

### AI 이미지 Backbone 비용 글 로컬 완료 (2026-10-25)

- `image-backbone-scaling`을 concept 글로 다시 썼습니다. 같은 224px 사진과 P=16에서 시작해
  CNN의 공간 위치와 ViT의 patch token·전역 attention 항목을 계산한 뒤, 448px에서 각각 4배와
  16배가 되는 경로를 한 사례로 추적합니다.
- EfficientNet의 compound scaling은 α=1.2, β=1.1, γ=1.15를 φ=1에 대입해
  `1.2×1.1²×1.15²=1.92027`을 직접 계산했습니다. 이 값은 convolutional compute 근사이며 실제
  장비의 지연이나 모든 구조의 최적 비율을 뜻하지 않는다는 경계를 함께 적었습니다.
- 본문을 고친 뒤 자동 학습 문제에 남아 있던 five seeds·release gate·rollback 같은 실무 판단을
  제거했습니다. 설명용 A·B·C 후보는 Pareto 지배 관계까지만 보여 주고, 실제 Backbone 선택과 롤백은
  별도의 practice 글로 넘겼습니다.
- 390×844와 1,440×1,000에서 모바일 전용 흐름과 데스크톱 두 경로를 확인했습니다. 명시적 재생,
  버튼·키보드 장면 이동, 마지막 장면 정지, reduced-motion 재생 비활성화를 검증했습니다. Production
  build는 7,920개 module과 정적 public route 2,088개를 만들었고, no-script 본문 217편을 생성했습니다.
  JavaScript 비활성 두 viewport에서도 부모 지도·네 장면·수식·결론이 그대로 보였습니다. 공개 배포
  경로 확인은 남아 있습니다.

### AI Laya·이미지 데이터 경계 공개 검증 완료 (2026-10-25)

- GitHub Pages run `40163432467`은 전체 strict audit, production build, 공개 991개 글의 실제 브라우저
  검사와 배포를 모두 통과했습니다.
- `laya-system1-decision-model`은 1,440×1,000 공개 경로에서 새 제목과 전체 본문, 가로 overflow 0,
  console 오류 0을 확인했습니다. `image-classification-pipeline`은 390×844 공개 경로에서 새 제목과
  부모 지도, 가로 overflow 0, console 오류 0을 확인했습니다.
- 이미지 데이터 경계 글은 reduced-motion에서 다섯 정적 장면과 비활성 재생 버튼이 유지됐고,
  두 글 모두 JavaScript 비활성 공개 경로에서 정적 읽기 본문 전체가 나타났습니다.

### AI 이미지 학습 단계 글 로컬 완료 (2026-10-25)

- `image-training-stages`를 concept 글로 다시 써서, 같은 학습 run `img-cls-07`이 160px 기준
  학습에서 320px 해상도를 넘겨받고 임시 label 학습으로 이어지는 경로를 추적했습니다.
  64×4×1과 16×4×4가 모두 update당 256장이 되는 이유를 세로 계산 장부로 풀었습니다.
- label이 없는 이미지 `u-042`는 약한 변형의 신발 확률 0.96이 기준 0.95를 넘어 임시
  label을 얻고, 강한 변형의 확률 0.72에서 `−ln(0.72)=0.3285`의 loss를 만듭니다. 논문이
  다룬 범위와 글의 설명용 수치를 구분했습니다.
- 해상도와 임시 label을 한 번에 바꾸지 않고 각각의 가지를 따로 그려, 어떤 변화가 결과를
  바꾸었는지 분리하는 것을 이 글의 하나의 질문으로 유지했습니다. 8개 절을 나누지 않는 판단과
  소스 지문을 topology 장부에 기록했습니다.
- 390×844·1,440×1,000에서 명시적 재생, 5.2초 간격, 마지막 장면 정지, 키보드 이동,
  reduced-motion, JavaScript 비활성 전체 순서와 가로 넘침 0을 확인했습니다. 전역 감사가
  통과했고 전수 장부는 공개 991편 중 검토 570편·미검토 421편으로 바뀌었습니다. 공개 배포
  경로 확인은 남아 있습니다.

### AI 이미지 확률 판정 글 로컬 검증 (2026-10-25)

- `image-probability-decisions`를 concept 글로 다시 써서 같은 예측 `pred-184`가 raw logit,
  temperature 보정, TTA·model 결합, threshold 비교를 지나 `검토 대기`가 되는 경로를
  하나의 숫자 사례로 연결했습니다.
- 설명용 보정 집합에서 `T=1.0·1.5·2.0`의 평균 NLL을 비교하고, `T=1.5`를 적용한
  probability `(.750,.198,.052)`를 계산했습니다. 이어서 `.7×.725+.3×.620=.6935`와
  `.6935<.700`을 같은 판정 ID 아래에서 추적했습니다.
- 감시·latency·rollback처럼 환경별 선택이 필요한 항목은 실무 글로 분리하고, 이 글은
  logit·보정 probability·top class·업무 행동을 구분하는 메커니즘에 집중했습니다.
- 1,440×1,000에서 시각화의 불필요한 고정 높이를 내용 높이 627px로 줄였고, 390×844에서는
  754px 안에 네 단계와 50×50px 조작부가 들어오는 것을 확인했습니다. 두 viewport 모두
  문서 가로 넘침은 0입니다. 프로덕션 build 뒤 JavaScript 비활성 경로에서도 부모 지도,
  네 단계, 수식, 출처와 결론이 같은 순서로 나타났습니다. 공개 경로 검증만 남아 있습니다.

### AI 도메인 적응 묶음 로컬 검증 (2026-10-26)

- `domain-finetuning`을 공통 판단 지도, `continued-pretraining`, `domain-task-finetuning`,
  `domain-data-governance`를 이어지는 개념 갈래로 정리했습니다. 네 글은 같은 부모 지도에서
  현재 위치와 다음 갈래를 보여 주며, 각 글의 결과를 다시 공통 판단 지도에 돌려놓습니다.
- 데이터 거버넌스 글은 환자 네 명의 방문 열두 건을 따라 독립 단위, group·time split,
  삭제 lineage, 평가 coverage를 차례로 추적합니다. 모바일 네 장면의 figure 높이를 776px로
  맞춰 문장 길이가 달라도 조작부가 움직이거나 390×844 화면을 넘지 않게 했습니다.
- 움직이는 그림의 공개 식별자와 재생 관찰 대상을 분리해 두었던 탓에 화면 이탈 정지가 붙지 않는
  문제를 확인했습니다. 실제 DOM에는 훅이 만든 고유 `id`를 쓰고 설명용 식별자는 `data-viz-id`에
  남겼습니다. HMR 상태만 믿지 않고 완전 새로고침 뒤 네 글 모두 화면 이탈 시 정지하고, 재진입해도
  자동 재생하지 않는 것을 확인했습니다.
- 네 글은 시각화 감사, 자연스러운 한국어, 용어 밀도, 읽기 순서와 `git diff --check`를 통과했습니다.
  데이터 거버넌스 글은 390×844에서 키보드 이동, 6.2초 장면 간격, reduced-motion의 마지막 장면과
  재생 비활성화, console 오류 0을 확인했습니다. Production build는 7,997개 module과 정적 public
  route 2,088개를 생성했습니다. JavaScript 비활성 화면에서도 부모 지도, 네 장면 전체, 두 수식,
  출처, 부모 지도 반환과 확인 질문이 같은 순서로 나타났고 공개 배포 경로 검증만 남아 있습니다.
- 첫 Pages 실행은 8개 section의 부모 글에 topology 결정이 없다는 전수 감사에서 멈췄습니다. 이미
  부모와 세 자식 글로 분할한 현재 구조를 `split/implemented`로 기록하고, 같은 네 route를 분할
  결과로 고정했습니다.
- 두 번째 Pages 실행은 구조 결함이 아니라 `architecture-flow-current.json`이 새 제목과 재귀 위치
  지도를 반영하지 않은 상태라 멈췄습니다. 공개 991편 기준 장부를 다시 생성해 네 route의 제목,
  전용 시각화, 움직이는 메커니즘, 재귀 위치 지도를 현재 소스와 맞췄습니다.

### AI 임베딩 실무 사례 · 증류 파이프라인 로컬 검증 (2026-10-26)

- `ai/retrieval-embedding-distillation-pipeline`를 임베딩 개념 정본이 아니라 `practice` 트랙으로 분류했습니다. 직속 부모는
  `embedding-evaluation#release`이며, 앞선 여섯 개념 글에서 정리한 정답 집합·검색·서빙·평가
  경계를 실제 데이터·증류 파이프라인에서 어떤 artifact로 이어야 하는지 답합니다.
- query `q-ko-017`과 positive 문서 `doc-104`·`doc-219`를 corpus manifest → relevance graph →
  mining snapshot → teacher scalar score → student run → robustness report까지 추적합니다. 외부
  논문 `[O]`, 내부 측정 `[M]`, 설계 분석 `[A]`, 미공개 값 `[?]`을 분리했으며 teacher 정체와
  결합식, 최종 benchmark 수치는 추정하지 않았습니다.
- 모바일은 여섯 단계를 3×2 지도에 넣고 현재 artifact의 필드만 크게 보여 줍니다. 390×844와
  1440×1000 모두 문서 가로 넘침과 그림 내부 세로 scroll이 0이며, 조작부는 44px 이상입니다.
  사용자가 재생하기 전에는 움직이지 않고 장면당 6.2초로 진행합니다. 화면 밖에서는 멈추며,
  다시 들어와도 재생되지 않습니다. reduced-motion에서는 마지막 slice 결과와 꺼진 재생 버튼을
  표시합니다.
- 직접 실행한 Vite production build는 7,997개 module을 만들었고 정적 public route 2,088개와
  no-script 본문 248편을 생성했습니다. JavaScript 비활성 390×844에서 부모 지도, 여섯 장면의
  정적 목록, 전체 본문과 부모 지도 반환을 확인했습니다. GitHub Pages 공개 경로 검증은 배포 뒤
  진행합니다.

### AI 임베딩 학습 묶음 로컬 검증 (2026-10-26)

- `sentence-embeddings`에서 문장 벡터의 형태와 관계의 의미를 분리한 뒤,
  `bi-encoder-retrieval`의 사전 계산과 후보 경계, `embedding-serving-contract`의 입력·색인 세대,
  `image-embedding-pipeline`의 전처리·풀링, `image-text-contrastive-pretraining`의 짝 학습,
  `embedding-evaluation`의 정답 집합과 평가로 이어지는 여섯 글의 부모 지도를 만들었습니다.
- 각 글은 `concept` 트랙으로 분류했습니다. 직속 부모, 현재 영역, 같은 트랙의 앞뒤 글을 첫 화면에
  표시하고, 하나의 숫자 사례와 내부 동작을 추적한 뒤 확인한 사실을 `return-map`에 되돌려 놓습니다.
- 움직이는 그림은 사용자가 재생하기 전에는 시작하지 않고 장면당 6.2초를 사용합니다. 화면 밖으로
  나가면 멈추며 다시 들어와도 자동으로 재생하지 않습니다. 마지막 장면에서 반복하지 않고,
  reduced-motion에서는 마지막 상태와 비활성 재생 버튼을 바로 보여 줍니다.
- 이미지 계열의 480단위 SVG를 휴대전화 폭에 억지로 줄이지 않고 720px의 읽을 수 있는 크기로
  유지했습니다. 그림 안에서만 좌우로 살펴보게 하고, 문서의 가로 overflow와 중첩된 세로 scroll은
  모두 0으로 유지했습니다. JavaScript가 꺼지면 같은 장면을 순서 있는 정적 목록으로 제공합니다.
- 390×844와 1,440×1,000에서 여섯 경로의 부모 지도, 문서 overflow 0, 모든 시각화의 세로 높이,
  키보드 이동, 화면 이탈 정지, reduced-motion, console 오류 0을 확인했습니다. 직접 실행한 Vite
  production build는 8,000개 module과 정적 public route 2,088개, no-script 본문 247편을
  생성했습니다. 로컬 `tsc -b`를 포함한 전체 `npm run build`는 약 4.4GB에서 메모리 부족으로
  종료되므로 통과했다고 기록하지 않았으며, GitHub Pages 실행과 공개 경로 검증이 남아 있습니다.

### 양자화 학습 묶음 로컬 검증 (2026-10-26)

- `quantization`을 공통 개념 지도로 정했습니다. `ptq-calibration`,
  `quantization-formats-and-granularity`, `quantization-aware-training`,
  `weight-only-quantization`, `smoothquant-activation-smoothing`은 같은 개념 트랙의 갈래로
  정리했습니다. `quantized-model-deployment`는 앞선 개념 네 곳을 실제 배포 판단으로 연결하는
  실무 트랙으로 분리했습니다.
- 일곱 글은 직속 부모, 현재 위치, 같은 트랙의 이웃 글을 첫 화면에서 보여 줍니다. 각 글은
  하나의 수치 사례를 끝까지 추적한 뒤 새로 확인한 사실을 공통 지도에 되돌려 놓습니다.
  배포 글은 개념을 반복해서 설명하지 않고 정확한 anchor에서 시작해 용량, 품질, 지연,
  처리량과 최대 메모리를 함께 확인하는 흐름으로 이어집니다.
- 움직이는 그림은 사용자가 재생하기 전에는 시작하지 않으며 장면당 6.2초로 진행합니다.
  화면 밖으로 나가면 멈추고, 다시 들어와도 자동으로 재생하지 않습니다. 마지막 장면에서
  반복하지 않으며 reduced-motion에서는 마지막 상태와 비활성 재생 버튼을 표시합니다.
- 390×844와 1,440×1,000에서 일곱 경로의 문서 가로 넘침과 모든 그림의 내부 세로 넘침이
  0인 것을 확인했습니다. 조작 버튼은 모바일에서 49.5px이며, 긴 장면 이름 대신 짧은 탐색
  이름을 사용해 데스크톱 조작부 높이를 65px 이하로 유지했습니다. 키보드 이동, 화면 이탈
  정지, 재진입 후 정지 유지와 console 오류 0도 확인했습니다.
- 직접 실행한 Vite production build는 정적 public route 2,088개와 no-script 본문 255편을
  생성했습니다. 최대 상주 메모리는 약 4.33GB였습니다. JavaScript 비활성 390×844 화면에서
  일곱 경로의 부모 지도, 모든 장면의 정적 목록, 결론과 지도 반환을 확인했습니다. 학습 계약,
  글 구조, 개념 그래프, 읽기 순서, 시각화, 수식, 계산, 한국어와 용어 검사를 통과했으며,
  GitHub Pages 배포와 공개 경로 검증이 남아 있습니다.

### 가지치기 학습 묶음 로컬 검증 (2026-10-26)

- `pruning`을 공통 개념 지도로 정했습니다. `unstructured-pruning`,
  `structured-pruning`, `one-shot-llm-pruning`은 같은 개념 트랙에서 제거 단위와
  mask 결정 방법을 나누고, `pruning-recovery-deployment`는 recovery·engine build·배포
  승인을 다루는 실무 트랙으로 분리했습니다.
- 다섯 글은 직속 부모, 현재 위치, 같은 트랙의 이웃 글을 첫 화면에서 보여 줍니다. Weight
  열 개 중 네 개를 남기는 공통 사례에서 출발해 불규칙 value·index 저장, channel shape
  전파와 2:4 패턴, SparseGPT·Wanda의 calibration 근거, 고정 mask recovery와 release
  rollback까지 추적한 뒤 결과를 공통 지도에 되돌려 놓습니다.
- 배포 글에는 base checkpoint, mask generation, optimizer state, engine artifact, active
  release의 기준 저장소와 쓰는 주체를 구분했습니다. Mask를 되돌리는 것과 검증된 이전
  revision으로 트래픽을 돌리는 rollback도 별도 절차로 나눴습니다. 측정하지 않은 품질과
  지연시간은 배포 결과로 쓰지 않고 실험 대기로 남깁니다.
- 움직이는 그림은 명시적인 재생 전에는 정지하며 장면당 6.2초로 진행합니다. 화면 밖으로
  나가면 멈추고 다시 들어와도 재생하지 않으며, 마지막 장면에서 반복하지 않습니다.
  reduced-motion에서는 마지막 상태와 비활성 재생 버튼을 보여 주고, JavaScript가 꺼지면
  같은 세·네 장면을 순서 있는 정적 목록으로 제공합니다.
- 390×844와 1,440×1,000에서 다섯 경로 모두 문서 가로 넘침 0, 50px 조작 버튼, 부모 지도와
  지도 반환, console 오류 0을 확인했습니다. Production build는 8,001개 module과 정적 public
  route 2,088개, no-script 본문 260편을 생성했습니다. 토폴로지·아키텍처 흐름·전수 장부·
  런타임 복구·ESLint·diff 검사를 통과했으며, GitHub Pages 배포와 공개 경로 검증이 남아 있습니다.

### 지식 증류 학습 묶음 로컬 검증 (2026-10-26)

- `knowledge-distillation`의 공유 출력에서 시작해 `sequence-distillation`의 문자열,
  `on-policy-distillation`의 student 방문 상태, `self-distillation`의 세대로 이어지는
  네 갈래 개념 지도를 만들었습니다. 각 글은 직속 부모와 현재 영역, 같은 트랙의 앞뒤 글을
  첫 화면에 표시하고 확인한 사실을 같은 지도에 돌려놓습니다.
- 첫 시각화는 teacher 신호가 student 학습 단위로 바뀌는 네 단계를 먼저 보여 줍니다.
  공유 vocabulary가 없을 때는 문자열과 생성 기록을 남기고, on-policy에서는 student가 실제로
  방문한 prefix를 다시 채점합니다. Self-distillation은 teacher 세대와 artifact를 고정한 뒤
  agreement와 정답 quality를 따로 검사합니다.
- 움직이는 그림은 사용자가 재생하기 전에는 시작하지 않고 장면당 6.2초로 진행합니다. 마지막
  장면에서 멈추며, 화면 밖에서는 정지하고 다시 들어와도 자동 재생하지 않습니다. 키보드 이동과
  reduced-motion의 마지막 정적 상태도 확인했습니다.
- 390×844에서는 캔버스 577px 안에 521px 흐름과 50×50px 조작부가 들어갑니다. 1024×768에서는
  캔버스 559px 안에 504px 흐름, 1,440×1,000에서는 캔버스 745px 안에 최대 623px 흐름이
  들어가며 네 글 모두 문서 가로 넘침과 console 오류가 없습니다.
- Vite production build는 8,003개 module을 생성했습니다. 정적 public route 2,088개와 no-script
  본문 264편을 만들었고, JavaScript 비활성 390×844 화면에서 네 글의 부모 지도, 전체 본문,
  네 장면 정적 목록과 가로 넘침 0을 확인했습니다. 전체 감사와 GitHub Pages 공개 경로 검증은
  이어서 진행합니다.

### RAG 전체 지도 공개 검증 완료 (2026-10-26)

- `rag-pipeline`을 LLM 응용 묶음의 첫 글로 옮겼습니다. 부모 글이 검색 세부 개념을 선수 지식으로
  요구하던 순서를 바로잡고, 전체 경로에서 문서 수집·청킹과 검색·재순위 글로 내려가도록
  커리큘럼을 정리했습니다.
- 설명용 요청 `q-731`을 원문 `policy-v17`, 파생 chunk `c-8f31`, `index-v42`, 답변의 claim `c2`까지
  추적합니다. 원문 갱신 경로와 사용자 질문 경로를 나란히 두고, 틀린 답에서는 역순으로 첫 실패
  단계와 상태 소유자를 찾습니다.
- 각 절은 제목 다음에 시각화를 먼저 배치했습니다. 전체 경로·검색 단위·검색 공간·후보 선택·문맥
  구성·단계별 평가의 여섯 영역을 같은 지도에서 보고 세부 글로 내려갈 수 있습니다.
- 390×844, 1024×900, 1440×1000에서 문서와 8개 시각화의 가로 넘침이 없었습니다. 키보드 장면
  이동, 명시적 재생 전 정지, reduced-motion 마지막 장면, JavaScript 비활성 정적 본문과 console
  오류 0을 확인했습니다.
- Production build는 8,008개 module과 정적 public route 2,088개, no-script 본문 266편을
  생성했습니다. 빌드의 최대 상주 메모리는 약 6.38GB였습니다. GitHub Pages run
  40238545026 성공 뒤 360px 공개 경로에서 HTTP 200, 가로 넘침 0과 page error 0을
  확인했으며 Playwright와 Vite는 검증 직후 종료했습니다.

### Knowledge Graph 구축 글 공개 검증 완료 (2026-10-26)

- `rag-pipeline#retrieval`에서 내려와 문서 세 건을 그래프로 바꾸는 개념 글로 분류했습니다.
  d-17·d-22·d-31의 원문에서 mention 7개와 관계 후보 4개를 뽑고, 관계 이름 정규화와
  entity resolution을 거쳐 검증된 node 5개·edge 4개만 kg-v43에 기록하는 한 사례를
  처음부터 끝까지 추적합니다.
- Entity resolution을 cosine threshold 하나로 설명하던 부분을 blocking, matching,
  clustering, fusion으로 나눴습니다. 21쌍에서 Person 후보 3쌍만 남기는 85.7%는 정확도가
  아니라 비교량 감소율임을 명시했습니다. RDF 설명도 현재 RDF 1.2의 triple term과
  reifier 경계에 맞게 고쳤습니다.
- 390×844에서 주 흐름 여섯 장면은 442~613px, 식별 다섯 장면은 486~571px 안에 들어갑니다.
  문서 가로 넘침은 0이며, 모바일에서는 현재 장면만 높이에 반영해 보이지 않는 장면 때문에
  빈 공간이 생기지 않습니다. 1440×1000에서도 최종 그래프와 설명이 겹치지 않습니다.
- 명시적인 재생 전 6.5초 동안 첫 장면이 유지되고, 키보드 ArrowRight 이동과 reduced-motion의
  비활성 재생 상태를 확인했습니다. JavaScript 비활성 390×844 정적 경로에는 두 그림의 장면
  11개가 같은 순서로 남고 live 조작부는 보이지 않습니다.
- Vite production build는 8,016개 module을 만들었고 최대 상주 메모리는 약 4.41GB였습니다.
  전체 TypeScript 검사도 통과했으며 최대 상주 메모리는 약 6.31GB, swap은 0이었습니다. 정적
  public route 2,088개와 no-script 본문 271편을 생성했습니다.
- GitHub Pages run 40245292327에서 전역 감사, production build, 991개 공개 글의 데스크톱·모바일
  브라우저 검사가 모두 통과했습니다. 공개 Knowledge Graph 경로를 390×844에서 다시 열어 제목,
  U-42, kg-v43, 부모 지도 반환, 가로 넘침 0, console 오류 0과 키보드 초점을 확인했습니다.
  검증 뒤 Playwright와 Chromium 프로세스를 모두 종료했습니다.

### LSM 저장 엔진 개념·실무 분리 공개 검증 완료 (2026-10-27)

- `lsm-tree`는 `concept`, `lsm-engine-validation`은 `practice`로 분리했습니다. 두 글은 저장
  엔진 학습 지도에서 직속 부모, 현재 위치, 같은 트랙의 이웃 글을 먼저 보여 줍니다. 실무 글은
  개념 글의 쓰기·읽기·compaction·stall anchor에서 시작하며 전체 메커니즘을 다시 설명하지 않습니다.
- 개념 글은 키 A의 `A@41=7`, `A@52=9`, `A@60=tombstone`을 끝까지 추적합니다. Snapshot 55와
  61의 읽기 결과, 활성 snapshot을 보존하는 compaction, 설명용 write amplification 5와
  compaction debt 20MB/s, 남은 50초를 같은 사례에서 계산합니다.
- 실무 글은 환경 manifest, baseline과 candidate, 동일 operation trace, kill point, 독립 oracle,
  지표 receipt, rollback과 ADR의 상태 소유자를 나눴습니다. 대상 환경에서 실행한 성능 결과는
  없으므로 모든 우위와 임계값을 `[M] 미측정`으로 남기고 결론을 `proposed`로 표시했습니다.
- 두 그림은 사용자가 재생하기 전에는 움직이지 않고 마지막 장면에서 멈춥니다. 390×844와
  1,440×1,000에서 문서 가로 넘침과 console 오류가 없고 장면 전환 시 frame·조작부 이동은
  0px입니다. 모바일 조작부는 50×50px이며 키보드 이동, 화면 이탈 정지, 재진입 후 정지 유지와
  reduced-motion의 비활성 재생을 확인했습니다.
- 학습 계약, 지식 그래프, topology, 읽기 순서, 시각화, 수식, 계산, 한국어와 용어 검사를
  통과했습니다. Production build는 8,061개 module과 정적 public route 2,092개, no-script
  본문 301편을 생성했고 최대 상주 메모리는 약 6.42GB, swap은 0이었습니다. JavaScript 비활성
  390×844 화면에서 두 글 모두 직속 부모, 여섯 정적 장면, 핵심 사례, 부모 지도 반환이 보이고
  live 조작부와 문서 가로 넘침은 없었습니다.
- GitHub Pages run `40378899670`에서 전역 감사, production build와 993개 공개 글의 실제 브라우저
  검사가 모두 통과했습니다. 공개 LSM 두 경로를 390×844에서 다시 열어 HTTP 200, 직속 부모와
  개념 anchor, 핵심 사례, 가로 넘침 0, console 오류 0과 6.4초 무자동재생을 확인했습니다.

### EIP-4844 Blob 제출 글 공개 검증 완료 (2026-10-27)

- `reth-eip4844`를 한 Blob 제출이 transaction과 sidecar로 나뉘고 다시 결속되는 개념 글로
  재작성했습니다. B₀ 131,072 bytes에서 C₀·π₀ 각 48 bytes와 h₀ 32 bytes를 만들고, index 0의
  두 기록을 개수·reference·KZG proof의 세 검사로 다시 묶는 한 사례를 끝까지 추적합니다.
- EIP-4844 명세, Reth v2.8.1 commit `d763342fa185`, Reth가 고정한 Alloy v2.5.0 source를
  저장했습니다. Reth는 sidecar version과 transaction-pool 결과를 맡고, Alloy는 목록 결속과
  versioned hash·KZG proof 검증을 맡는 실제 책임 경계를 code sidebar에서 확인할 수 있습니다.
- 여섯 장면은 자동으로 시작하지 않습니다. 데스크톱에서는 705px canvas 안에 전체 구조가 한 번에
  들어가고, 모바일에서는 여섯 단계 경로와 현재 상태만 크게 표시합니다. 390×844와 1,440×1,000에서
  문서 가로 넘침과 그림 내부 세로 scroll이 0이며, 키보드 이동과 reduced-motion을 확인했습니다.
- ESLint, 글 구조, 학습 계약, 계산, pseudocode, 시각화, 한국어, 아키텍처 흐름, 읽기 순서와
  지식 그래프 검사가 통과했습니다. 이어지는 `reth-blob-admission`, `reth-blob-storage`,
  `reth-blob-reorg-release`의 실제 책임 범위를 읽고 topology 결정을 기록해 전역 strict 검사도
  통과했습니다. 정적 public route 2,106개와
  no-script 본문 316편을 생성했고, JavaScript 비활성 390×844에서 여섯 장면 목록, 전체 본문,
  부모 지도 반환과 가로 넘침 0을 확인했습니다. GitHub Pages run `40447405534`에서 commit
  `7d005b2a`의 전역 감사, production build, 1,000편 실제 브라우저 검사와 배포가 모두
  통과했습니다. 공개 경로를 390×844에서 다시 열어 폭 390=390, 의도 전 장면 0 유지,
  키보드 0→5 이동, 49.5px 조작부와 console 오류 0건을 확인했습니다.

### Reth Blob Admission 글 공개 검증 완료 (2026-10-28)

- 기존 글의 합성 `reth v1.x` 예시를 없애고 Reth v2.8.1 commit `d763342fa185`에서 고정한
  validator와 pool insertion 구현을 직접 발췌했습니다. 이미 decode된 transaction을 받는
  `validate_stateless`를 Blob 원문의 bounded decode처럼 설명하던 오류도 교정했습니다.
- type-3·nonce 7·Blob reference 한 개와 v0 sidecar 한 개인 T₀를 stateless, state provider,
  account, sidecar, typed outcome, Pool insertion의 일곱 장면으로 끝까지 추적합니다. `Valid`는
  최종 수용이 아니라 insertion 시도 자격이며, capacity 탈락과 BlobStore 보관은 뒤의 별도
  상태라는 경계를 시각화와 실제 코드로 함께 보여 줍니다.
- 1,440×1,000과 390×844에서 자동 재생 없이 장면 0 유지, 키보드 0→6 이동, 장면 높이 고정,
  모바일 49.5px 조작부, 문서 가로 넘침과 console 오류 0을 확인했습니다. reduced-motion에서는
  재생이 비활성화되고 수동 이동은 유지됩니다.
- 학습 계약, 지식 그래프, 수식, 계산, pseudocode, 읽기 순서, 한국어, 용어, topology와
  아키텍처 흐름의 strict 감사를 통과했습니다. Production build는 8,053개 module과 정적
  public route 2,106개, no-script 본문 317편을 생성했고 최대 상주 메모리는 약 6.50GB,
  swap은 0이었습니다. JavaScript 비활성 390×844 화면에서 noscript 본문, 일곱 정적 장면,
  부모 반환 링크, visible button 0과 가로 넘침 0을 확인했습니다. Commit `7570024c`의 GitHub
  Pages run `40546596786`에서 전역 감사, production build, 1,000편 실제 브라우저 검사와
  배포가 모두 통과했습니다. 공개 경로도 390×844에서 폭 390=390, 7초 무자동재생,
  키보드 0→6 이동, 49.5px 조작부와 console 오류 0건을 다시 확인했습니다.

### Reth BlobStore 글 공개 검증 완료 (2026-10-28)

- 기존 글이 사용하던 합성 `reth v1.x` 발췌를 제거하고 Reth v2.8.1 commit
  `d763342fa185`의 BlobStore trait, Disk backend, canonical tracker, maintenance loop와 Pool
  경계를 고정했습니다. 실제 구현에 없는 digest·generation·atomic write receipt와 restart
  복구 계약도 본문에서 명시적으로 교정했습니다.
- 앞 글에서 Pool insertion을 통과한 T₀의 sidecar S₀를 transaction hash H₀로 보관하는
  경로를 일곱 장면에서 추적합니다. Pool 결과, 저장 key, Disk insert, cache·file read,
  canonical tracker, finalized deletion queue, cleanup을 같은 식별자로 연결했습니다.
- Disk insert는 versioned-hash index와 LRU cache를 먼저 갱신한 뒤 파일을 씁니다. 따라서
  cache와 file은 한 원자적 receipt가 아닙니다. `contains`는 파일 존재까지만 보고 `get`은
  decode하며, 파일 없음·decode 실패·`get_exact` 누락을 서로 다른 결과로 구분했습니다.
- Canonical block에 포함된 Blob transaction hash는 finality 전 reorg 재주입을 위해 남고,
  finalized 뒤 Disk deletion queue와 background cleanup으로 정리됩니다. Disk store는 시작할
  때 이전 blob directory를 지우므로 consensus data availability나 장기 archive로 확대하지
  않았습니다.
- 1,440×1,000과 390×844에서 자동 재생 없이 첫 장면 유지, 키보드 0→6 이동, 고정된 그림
  높이, 모바일 49.5px 조작부, 문서 가로 넘침과 console 오류 0을 확인했습니다.
  reduced-motion에서는 재생이 비활성화되고 수동·키보드 이동은 유지됐으며, 실제 source
  sidebar에서 고정한 v2.8.1 발췌가 열렸습니다. Production build는 8,054개 module과 정적
  public route 2,106개, no-script 본문 318편을 생성했고 최대 상주 메모리는 약 6.69GB,
  swap은 0이었습니다. JavaScript 비활성 390×844 화면에서는 일곱 정적 장면과 부모 지도
  반환이 남고 visible button은 0개였습니다. Commit `c127ab4a`의 GitHub Pages run
  `40671350526`에서 전역 감사, production build, 공개 1,000편 브라우저 검사와 배포가 모두
  통과했습니다. 공개 390×844 경로에서도 폭 390=390, 8초 무자동재생, 키보드 0→1 이동,
  49.5px 조작부와 console 오류 0건을 다시 확인했습니다.

### EIP-4844 Blob 가격 글 공개 배포 완료 (2026-10-28)

- 기존 글의 Cancun 역사값과 현재 규칙이 한 흐름에 섞인 부분을 바로잡았습니다. 현재 메인넷 BPO2의
  target 14·max 21·update fraction 11,684,671, EIP-7918의 reserve-price 분기, Geth
  v1.17.10 commit `1df30b18d9ed35ee9d28ffd4648442c2204554ad` 구현을 각각 고정했습니다.
- 부모 excess 2개분·used 18개분·실행 기본료 1 Gwei에서 자식 설정 선택, target 검사,
  EIP-7918 조건, excess 8개분, 정수 기본료 1 wei/blob gas, 헤더 재검산까지 일곱 장면으로
  추적합니다. 기존 식만 적용한 비교값 6은 다른 활성 규칙의 결과로 분리했습니다.
- 정수 fake-exponential을 같은 순서로 실행해 BPO2의 임계값 0~61→1, 62~97→2,
  98~123→3, 124~143→4 wei/blob gas를 검산했습니다. 본문·시각화의 한국어는
  `ko-natural` 문서·합니다체·expert 린트에서 error 0, warn 0을 확인했습니다.
- 1,440×1,000과 390×844에서 자동 재생 없이 첫 장면을 유지하고 키보드 이동, 44px 이상
  조작부, 문서 가로 넘침 0과 reduced-motion의 재생 비활성·수동 이동 유지를 확인했습니다.
  JavaScript 비활성 390×844 화면에는 직속 부모, 일곱 정적 장면, 전체 본문, 부모 지도 반환이
  남고 visible button은 0개였습니다.
- Node heap 8GB에서 TypeScript 검사와 production build가 통과했습니다. 정적 public route
  2,106개와 no-script 본문 319편을 다시 생성했으며, 정적 생성기의 최대 상주 메모리는 약
  1.35GB이고 swap은 0이었습니다. Commit `a2e9495e`의 GitHub Pages run
  `40680752486`에서 모든 감사, production build, 공개 1,000편 브라우저 전수 검사와 배포가
  통과했습니다.
- 공개 주소를 390×844와 1,440×1,000에서 다시 열어 가로 넘침 0, 8초 무자동재생,
  키보드 0→1 이동, 50px 조작부와 console 오류 0건을 확인했습니다. reduced-motion에서는
  재생이 비활성화되고 수동 이동은 유지됐습니다. JavaScript 비활성 공개 경로에도 정적 읽기
  안내, 직속 부모, 일곱 장면, 전체 본문과 부모 지도 반환이 남았습니다.

### RAILGUN 개념·실무 묶음 로컬 검증 완료 (2026-10-29)

- `railgun`은 값 10인 note 한 개가 값 6과 4인 새 note로 바뀌는 개념 글로,
  `railgun-validation`은 같은 fixture로 contract·circuit·wallet engine 변경을 검증하는
  실무 글로 분리했습니다. 두 글은 같은 부모 지도와 용어를 쓰며 실무 글은 개념 글의
  note·nullifier·commitment·state anchor에서 시작합니다.
- 개념 글은 Wallet이 가진 private witness와 계약에 공개되는 root·boundParams hash·nullifier·
  commitment를 구분하고, 회로 검증에서 EVM state 반영까지 같은 거래를 일곱 장면으로
  추적합니다. 실무 글은 고정 manifest, 정상 실행, nullifier 재사용, 결속 필드 변조,
  동기화 중단, 호환 artifact 복구와 결정 순서로 구성했습니다. 대상 환경 측정이 없으므로
  성능 우위는 `proposed`로 남겼습니다.
- 두 그림은 사용자가 재생하기 전에는 시작하지 않고 마지막 장면에서 멈춥니다. 390×844와
  1,440×1,000에서 일곱 장면을 모두 확인했으며 문서 가로 넘침, 그림 내부 잘림과 console
  오류가 없습니다. 모바일 조작부는 49.5px이고 키보드 이동, 화면 이탈 정지, reduced-motion의
  재생 비활성·수동 이동도 확인했습니다.
- 학습 계약, 지식 그래프, topology, 읽기 순서, 시각화, 수식, 계산, 한국어, 용어와 런타임
  감사를 통과했습니다. Production build는 8,080개 module과 정적 public route 2,118개,
  no-script 본문 332편을 생성했고 최대 상주 메모리는 약 6.27GB, swap은 0이었습니다.
  JavaScript 비활성 390×844와 1,440×1,000 화면에서는 두 글 모두 직속 부모, 일곱 정적 장면,
  전체 본문과 부모 지도 반환이 보이며 live 조작부와 가로 넘침은 없습니다. 공개 배포와 공개
  경로 재검증은 다음 단계입니다.

### Kohaku Provider 개념·실무 분리 공개 검증 완료 (2026-10-29)

- `kohaku-provider`는 같은 `getLogs` 호출이 Helios의 기본 경로와 execution RPC 우회 경로에서
  어떻게 갈라지는지 설명하는 개념 글로 다시 구성했습니다. 공통 API와 타입이 호출 모양은
  맞추지만 backend·검증 경로·지원 범위까지 같게 만들지는 않는다는 경계를 추적합니다.
- `kohaku-provider-validation`은 고정한 provider bundle의 값·오류·실제 경로·receipt 대기·
  signer 재시도·복구를 다루는 실무 글로 분리했습니다. 공식 근거는
  `@kohaku-eth/provider 0.1.0-alpha.13`, commit
  `b4ad096ef738a06f3f7025aa2870875527f9e6c7`에 고정했습니다.
- 개념 글은 `logs-17` 한 건이 공통 interface에서 Helios 기본 경로 또는 execution RPC
  우회로 갈라지고 다시 `TxLog[]`로 정규화되는 일곱 장면을 추적합니다. 실무 글은 같은
  bundle을 고정하고 fixture·경로·값과 오류·실패·복구를 판정하는 여섯 장면으로 구성했습니다.
- 1,440×1,000과 390×844 화면에서 두 글 모두 가로 넘침이 없고, 장면 0은 명시적인 조작 전까지
  유지됩니다. 실무 글의 고정 폭 비교표는 모바일에서 현재 단계의 입력·경로·판정 카드 세 장으로
  바뀝니다. 키보드 이동과 reduced-motion의 수동 이동도 유지되며 console 오류·경고는 0건입니다.
  모바일 코드 패널은 키보드 `Enter`로 닫은 뒤 DOM에서 제거되고 문서 폭은 390px로 돌아옵니다.
- JavaScript 비활성 모바일·데스크톱 직접 경로에는 조작 버튼 없이 개념 7장면, 실무 6장면,
  직속 부모 지도, 실무의 정확한 개념 anchor와 전체 본문이 남습니다. 정적 경로는 trailing
  slash가 있는 directory index로 확인했습니다.
- 관련 학습 계약·지식 그래프·수식·계산·글 구조·topology·읽기 순서·한국어·용어·
  architecture-flow·coverage·runtime 검사와 선택 ESLint, TypeScript, production build,
  `git diff --check`를 통과했습니다. Build는 8,119개 module, 2,120개 정적 공개 경로와
  no-script 본문 342편을 생성했고 최대 RSS는 약 6.47GB, swap은 0이었습니다.
- GitHub Pages run `40799154628`이 성공한 뒤 공개 개념·실무 경로를 다시 열었습니다.
  개념 글은 1,440×1,000에서 `scrollWidth=clientWidth=1440`, 390×844에서
  `scrollWidth=clientWidth=390`이고 article 폭은 354px입니다. 키보드 장면 0→1 이동,
  reduced-motion, JavaScript 비활성 정적 7장면, console 오류·경고 0건을 확인했습니다.
  실무 글도 390×844에서 같은 문서 폭, 정적 6장면과 부모 지도 반환을 확인했습니다.
  현재 두 글은 `reviewed-production`입니다.

### Reth 동기화 개념 글 공개 검증 완료 (2026-10-30)

- 로컬 canonical block 1,000에서 CL이 head 1,008을 가리키지만 부모 1,001–1,007이 없는
  한 요청을 기준으로 글을 다시 구성했습니다. 모르는 head에는 `SYNCING`과 자료 요청을
  반환하고, 짧은 누락은 downloader와 engine tree가, 큰 누락은 backfill pipeline이
  처리한 뒤 저장 head를 맞춰 live 경로로 돌아오는 순서를 여덟 장면으로 추적합니다.
- `downloaded`, `executed`, `canonical`, `persisted`를 분리하고, backfill의
  `Idle → Pending → PendingRevalidation → Active` 상태와 canonical writer를 표시했습니다.
  Pipeline은 필수 stage checkpoint의 최솟값만 공통 진척으로 공개하며 검증 실패에는 뒤
  stage부터 역순으로 unwind합니다. ExEx는 마지막 알림 소비자이며 동기화 방식이 아닙니다.
- 근거는 Reth v2.8.1 commit `d763342fa185e4e90ee79dc65f6a5706168b0bcb`의 engine
  tree·backfill·pipeline 구현과 Ethereum Execution APIs commit
  `3d627c95a4d3510a8187dd02e0250ecb4331d27e`에 고정했습니다. 대상 장비의 처리량과
  복구 시간은 측정하지 않았습니다.
- 1,440×1,000에서 문서 폭 1,440px, article 711px, 390×844에서 문서 폭 390px,
  article 354px, viz 334px이고 가로 넘침이 없습니다. 모바일의 개별 장면은 관련 노드만
  남겨 높이 554px 안에 설명과 조작부가 함께 보이며, 전체 지도 장면도 766px입니다.
  무자동재생, 키보드 0→1 이동, reduced-motion의 재생 비활성·수동 이동을 확인했습니다.
- JavaScript 비활성 production preview에는 직속 부모, 정적 여덟 장면, 전체 본문,
  확인 질문과 부모 지도 반환이 남고 live 조작부는 사라집니다. 글 단위 학습 계약·지식
  그래프·문장·한국어·용어·읽기 순서, 전체 수식·topology·TypeScript와 production build를
  통과했습니다. Build는 8,118개 module, 정적 public route 2,120개, no-script 본문
  344편을 생성했고 최대 RSS는 약 6.46GB, swap은 0이었습니다. GitHub Pages run
  `40901121815`가 성공한 뒤 공개 390×844 경로에서 제목·시각화·문서 폭 390=390과
  console 오류·경고 0건을 다시 확인했습니다. 현재 상태는 `rewritten-production-verified`입니다.

### WEBCAT 프런트엔드 무결성 개념 글 공개 검증 완료 (2026-10-30)

- 정상 HTTPS로 전달된 `/app.js` 한 건을 기준으로 배포 전 증거 고정과 사용자 요청 시 검증을
  같은 지도에 배치했습니다. 사이트 등록, manifest 서명, 페이지 요청, 로컬 검증, 변조 차단과
  보장 경계를 일곱 장면으로 추적합니다.
- Enrollment preload, 사이트 enrollment, signed manifest·transparency proof, 실제 resource
  hash와 CSP가 각각 어떤 증거를 제공하는지 분리했습니다. HTTPS는 전송 채널을 보호하지만
  개발자가 승인한 배포물과의 일치까지 증명하지 않는다는 결론을 부모 지도에 반환합니다.
- 공식 WEBCAT concepts·threat model 문서와 SecureDrop의 2026년 3월 3일 alpha 공개 범위만
  근거로 사용했습니다. 승인된 코드의 취약점, 악의적인 개발자, WEBCAT 자체 공급망, 대상
  환경의 지연과 production 안정성은 확인되지 않은 경계로 남겼습니다.
- 1,440×1,000과 390×844에서 명시적인 조작 전 무자동재생, 키보드 0→1 이동, 44px 이상
  조작부, 가로 넘침 0, reduced-motion의 재생 비활성·수동 이동 유지와 console 오류·경고
  0건을 확인했습니다. JavaScript 비활성 390×844 화면에는 직속 부모, 일곱 정적 장면,
  전체 본문과 부모 지도 반환이 남고 조작부가 사라집니다.
- TypeScript 검사와 production build를 통과했습니다. 8,121개 module, 정적 public route
  2,120개와 no-script 본문 343편을 생성했으며 최대 RSS는 약 6.71GB, swap은 0이었습니다.
  GitHub Pages run `40901121815`가 성공한 뒤 공개 390×844 경로에서 제목·시각화·문서 폭
  390=390과 console 오류·경고 0건을 다시 확인했습니다. 현재 상태는
  `rewritten-production-verified`입니다.

### Reth와 MEV 개념 글 로컬 검증 완료 (2026-10-30)

- Parent P 위에 local L(value 4)과 external Bid A(value 5·parent P), Bid B(value 9·parent Q),
  Bid C(value 7·parent P)가 준비되는 한 slot을 기준으로 글을 다시 구성했습니다. 숫자는 선택
  순서를 설명하는 임의 단위이며 대상 환경의 수익이나 실제 bid 분포가 아닙니다.
- Reth local payload job, external builder, relay, mev-boost와 consensus client의 상태 소유권을
  분리했습니다. Local·external 병렬 준비에서 Builder API의 header 선택·blinded 서명·body
  전달, 문맥 검증, deadline 선택과 실패 경계까지 여덟 장면으로 추적합니다. Private bundle
  제출은 proposer-side Builder API와 별도 경로로 표시했습니다.
- 근거는 Ethereum Builder Specifications commit `78a5546d`, Flashbots mev-boost commit
  `203bb965`, rbuilder commit `6037fa72`에 고정했습니다. Relay latency, bid 분포, realized
  value, cutoff와 proposal success는 측정하지 않았습니다.
- 1,440×1,000에서 문서 폭 1,440px, 시각화 711×808.4px이고 11초 동안 첫 장면을 유지했습니다.
  390×844에서는 문서 폭 390px, 시각화 354×697.8px와 약 49.5px 조작부가 화면 안에 들어갑니다.
  키보드 0→1 이동, reduced-motion의 재생 비활성·수동 이동과 console 오류·경고 0건을
  확인했습니다.
- JavaScript 비활성 390×844 경로에는 live 조작부 대신 정적 여덟 장면, 본문 9,004자와 결론이
  남고 가로 넘침이 없습니다. TypeScript와 production build를 통과했으며 8,090개 module,
  정적 public route 2,120개와 no-script 본문 347편을 생성했습니다. 최대 RSS는 약 6.09GB,
  swap은 0이었습니다. 공개 배포와 공개 경로 재검증은 다음 단계입니다.

### Prysm SSZ 개념 글 로컬 검증 완료 (2026-10-30)

- 설명용 `DemoRecord {slot:1, validators:[10,20], epoch:3}` 하나가 schema에서 canonical
  wire bytes, bounded decode, 32-byte chunk, Merkle root와 field proof로 이어지는 경로를
  여덟 장면으로 다시 구성했습니다. DemoRecord와 hash 값은 설명용 fixture이며 실제 protocol
  object나 대상 환경 측정값이 아닙니다.
- Fixed part `8+4+4=16 B`와 variable part `2×8=16 B`를 이어 32 B payload를 만들고,
  validators gindex 5의 sibling payload를 `2×32=64 B`로 계산했습니다. Validators root는
  `96477593…e8c266`, container root는 `9dfd6779…410832cc`입니다.
- 근거는 Ethereum consensus-specs v1.6.1 commit `5fa6edcca8ab4cf548653e6680b17b9d3e04d225`,
  Prysm v7.3.1 commit `96d418cd964b083e37519a9df274030a1beac7db`, methodical-ssz
  commit `932cc7380128`에 고정했습니다. SSZ 표현 검증과 signature·state transition·fork choice·
  finalized chain 판단을 서로 다른 경계로 표시했습니다.
- 1,440×1,000에서 문서 폭 1,440px와 article 711px, 390×844에서 문서 폭 390px와 article
  354px, live 시각화 334×682.9px를 확인했습니다. 두 화면 모두 무자동재생이며 키보드
  `ArrowRight`로 장면 0→1이 이동합니다. Reduced-motion에서는 실행 중 animation 0건과 재생
  비활성·수동 이동을 확인했습니다.
- JavaScript 비활성 390×844 경로에는 live 영역 대신 정적 여덟 장면, 글의 질문과 부모 지도
  반환이 남고 가로 넘침이 없습니다. 학습 계약·지식 그래프·수식·계산·시각화·글 구조·
  topology·읽기 순서·한국어·용어·architecture-flow·runtime·pseudocode 검사, 선택 ESLint,
  TypeScript와 production build를 통과했습니다. Build는 8,086개 module, 정적 public route
  2,120개와 no-script 본문 348편을 생성했고 최대 RSS는 약 6.11GiB, swap은 0이었습니다.
  공개 배포와 공개 경로 재검증은 다음 단계입니다.

### Prysm BLS 개념 글 로컬 검증 완료 (2026-10-30)

- 직전 SSZ 글의 DemoRecord object root `9dfd6779…410832cc` 한 건이 설명용 zero
  domain과 다시 SSZ로 묶여 signing root `740450ab…05ae86`이 되고, point validation,
  pairing, aggregate 또는 batch 경계로 이어지는 순서를 여덟 장면으로 다시 구성했습니다.
- Public key 48 bytes는 `KeyValidate()`로 subgroup과 infinity를, signature 96 bytes는
  `SigValidate(false)`로 group을 확인한 뒤에만 BLST 연산으로 넘어갑니다. 같은 signing
  root의 서명 세 개는 288 bytes에서 aggregate point 하나 96 bytes로 표현되지만 참여자
  목록은 별도 consensus 자료에 남습니다.
- 서로 다른 signing root의 독립 signature 식은 무작위 가중 batch로 함께 판정합니다.
  Batch 실패만으로 잘못된 item은 드러나지 않으며, Prysm v7.3.1의
  `VerifyVerbosely()`는 각 signature를 다시 단일 Verify합니다. BLS PASS와 state
  transition·fork choice·slashing 판정을 분리했습니다.
- 근거는 Ethereum consensus-specs v1.6.1 commit
  `5fa6edcca8ab4cf548653e6680b17b9d3e04d225`, Prysm v7.3.1 commit
  `96d418cd964b083e37519a9df274030a1beac7db`, BLST v0.3.16 commit
  `e7f90de551e8df682f3cc99067d204d8b90d27ad`와 만료된 CFRG BLS draft-06의
  범위에 고정했습니다. 실제 validator key·duty domain, 처리량과 latency는 측정하지
  않았습니다.
- 1,440×1,000에서 문서 폭 1,440px, live 시각화 664×901.3px이고, 390×844에서는
  문서 폭 390px와 시각화 334×752.8px입니다. 모든 여덟 장면에서 가로 넘침과 보이는
  자식 요소 탈출이 없고, 조작부는 약 49.5px입니다. 무자동재생, 키보드 0→7 이동,
  포인터 재생·일시정지와 console 오류·경고 0건을 확인했습니다.
- Reduced-motion에서는 실행 중 animation 0건과 재생 비활성·수동 이동을 확인했습니다.
  JavaScript 비활성 390×844 경로에는 live 조작부 대신 정적 여덟 장면, 질문·확인 질문,
  부모 지도 반환이 남습니다. Production build는 8,086개 module, 정적 public route
  2,120개와 no-script 본문 349편을 생성했고 최대 RSS는 약 6.37GB, swap은 0이었습니다.
  공개 배포와 공개 경로 재검증은 다음 단계입니다.

### Prysm 가지 선택 개념 글 로컬 검증 완료 (2026-10-30)

- Fulu slot 353의 justified root J320 아래 A353·B353이 모두 유효한 한 사례를 기준으로 글을
  다시 구성했습니다. Latest-vote weight A=96·B=80에서 active balance 3,200÷32=100,
  proposer score 40%인 임시 40이 B에 더해져 B=120이 되고, slot 354에서 boost가 사라지면
  A=96>B=80으로 head가 다시 바뀌는 순서를 여덟 장면으로 추적합니다. Root와 수치는
  설명용이며 실제 chain block이나 성능 측정값이 아닙니다.
- ForkChoice·Store·Node·Vote의 상태 소유권, `ProcessAttestation`의 current·next vote,
  `updateBalances`의 old/new delta와 회전, timely boost gate, subtree weight, viable
  best-descendant, `Head`와 `NewSlot`의 호출 순서를 분리했습니다. Head reorg와 finalized
  checkpoint 이동·prune·Engine VALID 판정도 서로 다른 상태로 표시했습니다.
- 근거는 Ethereum consensus-specs v1.7.0-beta.4 commit
  `aa16bb4c156184e9548a997d53efaf2a228a6304`와 OffchainLabs Prysm v7.3.1 commit
  `96d418cd964b083e37519a9df274030a1beac7db`에 고정했습니다. 본문에서 여는 11개 코드
  근거는 한국어 의사 코드가 아니라 해당 릴리스의 실제 source이며, 생략 구간만 `// ...`로
  표시했습니다.
- 1,440×1,000에서 문서 폭 1,440px, live 시각화 664×753px이고, 390×844에서는 문서 폭
  390px와 시각화 334×726px입니다. 전체·Boost·Head·Tick 장면에서 상태 숫자와 선택선,
  설명과 조작부가 겹치지 않았습니다. 모바일 장면 탭의 의도된 8px 내부 스크롤 외 문서
  가로 넘침과 텍스트 잘림은 없으며 console 오류·경고는 0건입니다.
- 3.5초 동안 첫 장면이 유지되고 키보드 `ArrowRight` 0→1, `ArrowLeft` 1→0이
  동작했습니다. Reduced-motion으로 새로 로드하면 실행 중 animation은 0건이고 재생은
  비활성화되지만 수동 이동은 유지됩니다. JavaScript 비활성 390×844 경로에는 질문,
  정적 여덟 장면, 전체 본문, 두 공식 근거, 확인 질문과 부모 지도 반환이 남습니다.
- TypeScript와 production build를 통과했습니다. Build는 8,093개 module, 정적 public
  route 2,120개와 no-script 본문 355편을 생성했고 최대 RSS는 6,737,870,848 bytes,
  swap은 0이었습니다. Playwright 세션과 preview 서버는 검증 직후 종료했으며 보호 대상
  `AutoencoderRoundTripViz.tsx`의 SHA-256은
  `a76cf06f9042fb7785f152b52d19da42989af146054685063aff41dfe7e29ad9`로 유지됩니다.
  공개 배포와 공개 경로 재검증은 다음 단계입니다.

# Uniswap V3 가격 구간 교환 개념 글 로컬 검증 완료 (2026-10-31)

- Alice가 √P 1~3에 L=60, Bob이 2.5~3.5에 L=40을 둔 상태에서 token1 40을 정확입력하는
  한 교환으로 글을 다시 구성했습니다. 첫 구간에서는 Alice의 유동성 60만 사용하고, √P=2.5의
  경계를 지난 뒤 Bob의 `liquidityNet +40`을 반영해 유동성 100으로 남은 입력을 처리합니다.
- 설명용 연속값에서 첫 단계의 순입력은 30, 총입력은 약 30.0903, token0 출력은 6입니다.
  둘째 단계는 순입력 9.88로 √P를 2.5에서 2.5988로 옮기며 총출력은 약 7.5207, 수수료는
  0.12가 됩니다. 실제 core의 Q64.96·Q128 정수 반올림 결과나 mainnet 성능으로 일반화하지
  않았습니다.
- 기존 글이 source commit으로 적었던 `ef64f51d`는 annotated tag object였습니다. 이 tag가
  가리키는 실제 v1.0.0 commit `e3589b192d0be27e100cd0daaf6c97204fdb1899`를 고정하고,
  Pool swap loop·SwapMath·Tick crossing·Position update·callback 잔액 확인을 다섯 코드 근거로
  연결했습니다.
- 격리한 공식 저장소에서 Solidity 0.7.6 계약 62개를 컴파일하고 `SwapMath`, `Tick`, Pool swap
  테스트 283개를 실행했습니다. 29.22초, 최대 RSS 1,112,539,136 bytes, swap 0이었습니다.
  2021년 TypeChain 선언과 현재 TypeScript 실행기의 호환 문제는 transpile-only로 우회했으며,
  이 결과를 본문의 연속값 fixture 실행으로 확대하지 않았습니다.
- 1,440×900과 390×844에서 무자동재생, 키보드 0→7 이동, 모바일 활성 탭 자동 이동, 49.5px
  조작부, CodeSidebar와 문서 가로 넘침 0을 확인했습니다. 장식용 선택점 무한 pulse를 공통
  개념 지도에서 제거해 reduced-motion 새로고침의 실행 중 animation도 0개가 되었습니다.
- JavaScript 비활성 390×844 production 경로에는 제목·직속 부모·8개 정적 장면·전체 본문과
  부모 지도 반환이 남고 visible button은 0개입니다. 같은 조건을 이미 검증한 Uniswap V2도
  정적 본문 생성 목록에 함께 등록했습니다.
- Node heap 8GB에서 전체 TypeScript와 production build가 통과했습니다. 8,160개 module,
  정적 public route 2,120개와 no-script 본문 374편을 생성했고 130.72초, 최대 RSS
  6,629,933,056 bytes, swap 0이었습니다. 현재 전수 장부는 1,007편 중 717편 검토,
  290편 미검토이며 공개 배포와 공개 경로 재검증이 남아 있습니다.
# Rust 유한체 값 경로 로컬 검증 완료 (2026-10-31)

- `blockchain/impl-field-arithmetic`를 설명용 소수체 `F13`에서 `0x05 × 0x09 → 0x06` 한 건으로 다시 썼습니다. 공개 bytes, canonical 정수와 Montgomery residue를 서로 다른 표현으로 분리하고 일곱 장면에서 같은 값의 뜻이 보존되는 과정을 추적합니다.
- arkworks algebra commit `6a28df57ddf1f0cb9735ec22d6e9e7f8785980b5`를 고정했습니다. `Fp` 저장 형태, `MontConfig`, `from_bigint`, CIOS reduction과 canonical serialization을 실제 Rust source와 대조했습니다.
- `p=13`, `R=16`, `n′=11`에서 `5→2`, `9→1`, `T=2`, `m=6`, 내부 결과 `5`, 공개 결과 `6`을 독립 계산했습니다. 이는 내부 경계를 손으로 확인하기 위한 축소 사례이며 성능·timing·배포 결과는 아닙니다.
- 1,440×900과 390×844에서 가로 넘침이 없습니다. 모바일에서는 단계 최소 너비를 유지하고 선택 장면으로 가로 탐색 영역이 이동합니다. 첫 장면은 자동으로 바뀌지 않으며 키보드 이동, reduced-motion, CodeSidebar와 console 오류·경고 0건을 확인했습니다.
- JavaScript 비활성 trailing-slash 경로에는 live 조작부 없이 정적 일곱 장면, 전체 수식·본문, 직속 부모와 다음 타원곡선 글이 남습니다. 공개 배포 검증 뒤 production 상태로 올립니다.

# Rust 타원곡선 점 경로 로컬 검증 완료 (2026-10-31)

- `blockchain/impl-elliptic-curve`를 설명용 곡선 `E: y²=x³+2x+2 mod17`의 압축 입력 `0x03 0x05` 한 건으로 다시 썼습니다. `x=5`, 두 제곱근 `1·16`, 홀수 `y=1`, `P=(5,1)`, `[19]P=O`, `2P=(6,3)`, 출력 `0x03 0x06`을 여덟 장면에서 추적합니다.
- Node로 affine point 18개와 무한원점, `P`의 차수 19, 두 배 결과를 독립 계산했습니다. 이 숫자와 두-byte 형식은 입력·연산 경계를 손으로 확인하는 축소 사례이며 BN254의 실제 parameter나 encoding이 아닙니다.
- arkworks algebra commit `6a28df57ddf1f0cb9735ec22d6e9e7f8785980b5`의 compressed decode·`Valid::check`·Jacobian double과 curves commit `e2d16a27e2cfa9f972ae9772df827a22730011b4`의 BN254 `BnConfig`를 pinned source로 연결했습니다.
- 1,440×900과 390×844에서 document 가로 넘침이 없습니다. 첫 장면은 4.2초 뒤에도 유지됐고, 키보드 0→1, 마지막 장면의 두 내부 strip 자동 이동, reduced-motion 재생 비활성·수동 이동과 한국어 CodeSidebar를 확인했습니다.
- JavaScript 비활성 390×844 경로에는 live 조작부 대신 정적 여덟 장면, 전체 본문·수식·직속 부모와 다음 글이 남습니다. Production build와 모든 관련 감사가 통과했으며 공개 배포 검증 뒤 production 상태로 올립니다.

# Uniswap V4 unlock 정산 개념 글 로컬 검증 완료 (2026-10-31)

- 기존의 임의 pool A·B와 `+30/-20` 예시를 v4-core v4.0.0 공식 테스트의 한 거래로 교체했습니다. Router가 token0 100을 정확입력하면 공식 기대 이벤트는 amount0 -100, amount1 +98입니다. 이 부호를 router의 debt·credit으로 읽고 `sync·transfer·settle`과 `take`로 모두 0으로 만드는 과정을 여덟 장면으로 추적합니다.
- Singleton을 하나의 공통 가격 장부로 오해하지 않도록 PoolManager 계약 하나와 PoolKey 전체를 해시한 PoolId별 가격·tick·liquidity state를 분리했습니다. Hook 주소의 하위 14비트가 callback surface와 delta 반환 권한을 표시하지만 hook의 경제 정책·권한·업그레이드 안전을 보장하지 않는다는 경계를 같은 흐름에 연결했습니다.
- Permissioned Pools의 제품·운영 구조는 core 메커니즘을 설명하는 큰 절에서 제거하고 hook 응용이라는 짧은 경계로 축소했습니다. 특정 제품 채택·감사·배포 롤백은 개념 글이 아니라 별도 실무 글의 책임으로 남겼습니다.
- GitHub의 lightweight tag `v4.0.0`이 commit `e50237c43811bd9b526eff40f26772152a42daba`를 직접 가리키는 것을 확인했습니다. PoolManager, PoolKey/PoolId, Hooks와 공식 PoolSwapTest를 여섯 code reference로 연결했습니다. 현재 환경에는 Foundry가 없어 official test를 다시 실행하지 않았으며 source 대조를 측정 결과로 표현하지 않았습니다.
- 1,440×900과 390×844에서 무자동재생, 키보드 장면 이동, 모바일 활성 tab 자동 이동, 49.5px 조작부와 실제 코드 사이드바를 확인했습니다. 모바일의 여덟 장면은 높이 518.78px로 고정되고 잘린 요소와 문서 가로 넘침, console 오류·경고는 없습니다. Reduced-motion에서는 실행 중 animation 0개와 재생 비활성화를 확인했습니다.
- JavaScript 비활성 390×844 production 경로에는 제목·직속 부모·정적 여덟 장면·7,087자 본문·공식 근거·부모 지도 반환이 남습니다. Live 장면과 visible button은 0개이고 문서 폭은 390px로 맞습니다.
- Node heap 8GB의 전체 build가 8,161개 module, 정적 public route 2,120개와 no-script 본문 375편을 생성했습니다. 129.69초, 최대 RSS 6,069,551,104 bytes, swap 0이었습니다. 공개 배포와 공개 URL 재검증 뒤 production 상태로 전환합니다.

# Curve StableSwap 출력 계산 개념 글 로컬 검증 완료 (2026-10-31)

- `blockchain/curve-stable`을 공식 StableSwap-NG plain-token fixture의 한 교환으로 다시 썼습니다. 각 자산 1,500,000개, A=2000, fee 0.01%인 균형 pool에 token0 1,000개를 넣고 raw balance가 rate 정규화, D와 y 반복 계산, fee와 `min_dy` 검사를 거쳐 약 999.899666 token1 출력으로 바뀌는 과정을 여덟 장면으로 추적합니다.
- StableSwap whitepaper와 StableSwap-NG commit `2abe778f40206a6c0fd108a0a53ad3266cbedeee`를 고정했습니다. `_stored_rates`, `_xp_mem`, `_exchange`, `__exchange`, `get_D`, `get_y`, `_A`와 공식 `test_min_dy` fixture를 여섯 코드 근거로 연결했습니다.
- 고정 source의 정수식을 독립 실행해 D가 1회, y가 8회에 수렴하고 fee 전 약 999.9996668332, fee 약 0.0999999667, 최종 약 999.8996668665가 되는 경로를 확인했습니다. 이 환경에서는 Titanoboa contract test를 새로 실행하지 않았으므로 측정 결과로 표현하지 않았습니다.
- 기존 글에 섞여 있던 token·rate·A 배포 gate는 개념 글에서 제거했습니다. 본문은 StableSwap이 균형 부근 slippage를 줄이는 곡선이지만 peg·issuer solvency·depeg 손실을 보장하지 않는다는 경계에서 끝납니다.
- 1,440×900과 390×844 production 경로에서 문서 가로 넘침이 없고, 모바일 여덟 장면 높이는 모두 623px입니다. 첫 장면은 5.4초 뒤에도 유지되며 visual focus 뒤 키보드 0→1 이동, 49.5px 조작부, 390px 코드 사이드바와 한국어 주석, console 오류·경고 0건을 확인했습니다.
- Reduced-motion에서는 실행 중 animation 0개와 재생 비활성화를 확인했습니다. JavaScript 비활성 390×844 경로에는 직속 부모, 정적 여덟 장면, 7,629자 본문, 고정 source와 부모 지도 반환이 남고 보이는 live element와 button은 없습니다.
- Node heap 8GB의 전체 build가 통과했습니다. 8,163개 module, 정적 public route 2,120개와 no-script 본문 376편을 생성했고 154.09초, 최대 RSS 5,772,050,432 bytes, swap 0이었습니다. 공개 배포와 공개 URL 재검증 뒤 production 상태로 전환합니다.

# Cosmos SDK transaction 상태 경계 개념 글 로컬 검증 완료 (2026-10-31)

- `blockchain/cosmos-sdk`를 Alice 100·Bob 20·sequence 7에서 fee 1과 송금 10을 처리하는 transaction 한 건으로 다시 썼습니다. CheckTx·Finalize ante·MsgSend child·Working AppHash·Commit을 여덟 장면에서 추적합니다.
- Cosmos SDK v0.55.0 tag가 가리키는 commit `64fd208a11fb54f7ffdca1a1290c2cfbbc254e49`의 BaseApp·ABCI·auth ante·bank MsgServer를 다시 읽었습니다. CheckTx를 즉시 폐기 branch로 설명한 기존 오류를 고쳐, ante state는 node-local check state에 누적되지만 committed query는 바꾸지 않는다는 경계를 반영했습니다.
- 고정 commit의 `TestBaseAppAnteHandler`와 `TestABCI_CheckTx`를 직접 재실행했습니다. 45.59초, 최대 RSS 1,342,226,432 bytes, swap 0이었으며 전체 SDK 성능 측정으로 읽지 않도록 범위를 표시했습니다.
- 1,440×900에서 여덟 장면의 상태 전환·고정 높이·키보드 이동을 확인했습니다. 첫 장면은 5.2초 뒤에도 유지됐고 reduced-motion에서도 자동 재생되지 않았습니다. 코드 패널은 코드 영역에 focus를 두고 node-local·committed 경계의 한국어 주석을 보여 줍니다.
- 390×844에서 문서 폭은 390px로 맞고, 가장 긴 장면은 768px로 고정 헤더 아래의 조작부까지 한 화면에 들어옵니다. 상태 카드를 2×2로 유지하고 장면 설명을 상태 변화 중심으로 줄여 본문과 시각화의 역할을 나눐습니다.
- Node heap 8GB의 최종 production build는 8,166개 module, 정적 public route 2,120개와 no-script 본문 377편을 생성했습니다. 150.93초, 최대 RSS 6,386,286,592 bytes, swap 0이었습니다.
- GitHub Pages run `41115651921`가 성공한 뒤 공개 390×844 경로에서 제목·질문·문서 폭 390=390, 첫 장면과 5.2초 무자동재생, console 오류·경고 0건을 확인했습니다. JavaScript 비활성 공개 경로도 HTTP 200, 폭 390=390, 정적 여덟 장면과 부모 지도 반환이 남아 현재 상태는 `rewritten-production-verified`입니다.

# CometBFT 결정 증거 타입 개념 글 로컬 검증 완료 (2026-10-31)

- `blockchain/cometbft-types`를 높이 41의 historical ValidatorSet A 40·B 35·C 25와 Block B41 한 건으로 다시 구성했습니다. Header hash HB41, canonical precommit, A+B의 75/100 Commit과 A의 상충 서명이 Evidence 후보로 갈라지는 과정을 여덟 장면으로 추적합니다.
- 기존 코드 패널은 v0.40.0 실제 source처럼 보이지만 손으로 단순화한 snapshot이었습니다. CometBFT v0.40.0 content commit `0880b4d378f347ab16e54ec677ff50d803f37d62`의 `types/block.go`, `vote.go`, `canonical.go`, `validation.go`, `validator_set.go`, `evidence.go`와 `evidence/verify.go`의 실제 연속 구간으로 교체했습니다. 특히 `MakePartSet`의 실제 `ToProto`·`proto.Marshal`, proposer priority의 rescale·centering, duplicate vote의 historical membership·power·두 signature 검증을 반영했습니다.
- A 40+B 35=75, total 100, 75>66⅔을 장면·수식·연습문제에서 같은 fixture로 확인했습니다. C의 absent는 HB41의 signed power에 더하지 않고, proposer priority는 Commit certificate가 아니라 다음 proposer를 고르는 실행 상태로 분리했습니다.
- 1,440×900에서 문서 폭 1,440=1,440, 390×844에서 390=390이며 모바일 live 시각화는 첫 장면 약 668px, 가장 긴 Evidence 장면 약 680px로 조작부까지 한 화면에 들어옵니다. 6초 무자동재생, 장면 버튼, visual focus 뒤 ArrowRight, Space 재생, reduced-motion의 재생 비활성·수동 이동과 실제 코드 패널을 확인했습니다.
- JavaScript 비활성 390×844 정적 경로는 HTTP 200, 정적 여덟 장면, live UI 0개, visible button 0개이며 질문·직속 부모·반환 사실·고정 commit 근거가 남습니다. TypeScript, Vite production build, 정적 경로 생성과 관련 strict 감사를 통과했습니다. Vite 최대 RSS 4,363,173,888 bytes, 정적 생성 최대 RSS 1,633,681,408 bytes, swap 0이었고 no-script 본문은 379편으로 늘었습니다. 공개 배포와 공개 URL 재검증이 남아 있습니다.

# 공개 글 1,007편 teach-system 전수 감사 로컬 완료 (2026-11-03)

- 공개 catalog 1,007편이 모두 teach-system 검토 목록과 연결됐고, 미검토·미등록 경로는 0편입니다. 학습 계약, 지식 그래프, 수식 의미, 계산 설명, 의사코드 시각화, 글 순서, 문장 가독성, 한국어 자연스러움, 용어 밀도, 토폴로지 결정과 runtime 복원력 strict 감사를 모두 통과했습니다.
- 최종 Chromium 전수 점검은 네 shard에서 각 글을 1,440×1,000과 390×844로 열었습니다. 처음 발견한 `constitutional-ai` 모바일 제목 overflow와 `risc0` KaTeX 밑줄 parse 오류를 수정한 뒤 두 경로를 재검사해, 최종 1,007편 × 2 viewport의 console·동적 import·문서 overflow·KaTeX 실패가 모두 0입니다.
- 최종 production build는 8,298개 module을 변환했고 정적 public route 2,120개와 404 fallback, 검토 완료 글 414편의 no-script 본문을 생성했습니다. TypeScript와 수정 파일 ESLint, `git diff --check`도 통과했습니다.
- 이번 작업 범위는 사용자 요청에 따라 로컬 커밋까지입니다. 원격 push, GitHub Pages 배포와 공개 URL 재검증은 별도 단계로 남깁니다.

# KV cache 기본 글 7·8·16~18·20·22절 시각 설명 보강 (2026-11-04)

- 사용자 요청: 긴 곱셈이 글자로만 있어 이해하기 어려우니 별도 페이지가 아니라 글 안에서 아래에 자세히 설명할 것. 기준은 `blog-rewrite-contract.md` 1.4에 병합했습니다.
- `ai/kv-cache-fundamentals`의 `model-configs`, `kv-shape-runtime`, `cache-representation-design` 세 절을 `질문 → Viz → 풀이`로 다시 구성하고 Viz 다섯 개와 계산 장부 두 개를 추가했습니다. 이어서 `request-trace`, `attention-read`, `position-key`, `capacity-bandwidth` 네 절도 같은 순서로 바꾸고 Viz 네 개를 추가했습니다. 고정 config 세 개의 층 종류·KV head·폭·window와 gemma4 K/V 경로는 소스에서 다시 확인했습니다.
- window 회수 곡선의 182MiB와 대용 계산 분해(320MiB + 2,400MiB)는 config 값에서 유도한 논리 계산이며 측정값이 아닙니다.
- 새 문단은 `audit:korean`과 `audit:prose`로 확인했습니다. `humanize-korean` 윤문은 이 단계에서는 거치지 않았고 아래 항목에서 진행했습니다.
- GitHub Pages run `41780167351`(`f5bf7e95`, 커밋 `51ce39c9` 포함)이 성공한 뒤 공개 URL을 1,440×1000과 390×844에서 다시 열었습니다. 문서 가로 넘침과 console 오류·경고는 없고 새 Viz 아홉 개가 모두 보이며 `request-trace` Viz의 키보드 장면 이동을 확인했습니다. 나머지 Viz의 장면별 검사는 배포 전 로컬에서 했고, JavaScript를 끈 화면은 no-script 영역에 Viz 아홉 개가 들어 있는지만 DOM에서 확인했습니다.
- 윤문(humanize-korean v2.3, light, 보수 강도): 7·8·16~18·20·22절과 21절 gpu-util 문단에서 커밋 `51ce39c9` 이후 새로 쓴 `<p>` 45개를 대상으로 해 12개를 고쳤습니다. 주로 연결어미 뒤 쉼표를 덜어 내고 잘게 끊긴 문장을 이었으며, finalize에서 쉼표 5곳을 되돌렸습니다. 17절 `attention_k_eq_v=true` 문장은 앞 문단을 받도록 조사를 고쳤습니다. 표·계산 장부·Viz 문구는 대상이 아닙니다.
- 게이트: 문자율 0.3%, `ending_comma_rate` z +2.78 → +0.48, 문장 터치율 14.2%이고 exit 1입니다. 경고 사유인 golden `footnote_anchor` FAIL 3건은 오탐입니다. 게이트의 각주 정규식이 `(1,2)` 같은 좌표의 뒷숫자를 각주로 읽었고 입력에 실제 각주는 없습니다. 숫자·식별자·태그 토큰은 문단별로 일치합니다.
- `ko-natural`: `audit:korean` strict에서 이 글의 지적은 0건입니다.
- 버튼 위치: 로컬 dev 서버의 390×844와 1440×1000에서 Viz 13개의 모든 장면을 키보드로 넘기며 쟀습니다. 버튼 이동은 가로세로 0px이고 frame 높이도 일정합니다(reduced motion 기준). `TpKvPlacementViz` 4장면을 포함하며, 앞 커밋에서 남은 미측정 항목을 닫습니다. 문서 가로 넘침과 console 오류도 0입니다.
- CI와 같은 lint·전역 감사 15개·`audit:runtime`, build(NODE_OPTIONS 8192)가 통과했습니다. CI의 브라우저 감사 단계는 로컬에서 돌리지 않았습니다. 이 윤문은 커밋 `a2588cb4`로 배포했습니다.

# 장면 Viz 조작부 안정화와 서빙 글 윤문 (2026-11-05)

- 사용자 요청: KV cache 글에서 고친 문제가 다른 글에도 있는지 보고 개선할 것. 버튼 흔들림, 설명 없는 줄임말, 윤문 누락 세 유형으로 나눠 전수 조사했습니다.
- `playbackId`: `useAnimatedScenes`를 쓰는 Viz 384개에 빠져 있어 장면 전환 때 안쪽 스크롤 복귀와 화면 밖 재생 정지가 꺼져 있었습니다. 모두 연결했고, 앵커 id가 있는 14개는 `{ playbackId: id }` 옵션으로 재사용합니다. `autoPlay: true`인 파일은 없어 자동 재생이 사라지는 경우는 없습니다. `audit:runtime`에 `animatedScenesBindPlaybackRoot` 검사를 추가했고 기준은 `viz-design-standard.md`에 병합했습니다.
- 조작부 흔들림: 공개 catalog 1,011 route × 1,440·390px sweep에서 처음에 실패 route 229개, 흔들림 305건이 나왔습니다. CI는 `--entry-only`로 돌아 Viz 흔들림을 재지 않기 때문에 그동안 보이지 않았습니다. 고정 높이 figure에는 CSS sticky를 추가했고(주석만 있고 규칙이 없었습니다), `useAnimatedScenes`는 Viz가 화면 근처에 오면 모든 장면을 동기 렌더해 조작부 위치와 높이의 최댓값을 예약합니다.
- 재측정: 흔들림 305건 → 10건(모두 9px 이하: `lotus-mpool`·`prysm-sync-committee`·`latent-variable-generative-models`·`helios-config`·`vdf`·`shop-unit-economics`·`lotus-state`·`shop-site-selection`·`prysm-beacon-api`). 콘솔 오류와 문서 가로 넘침은 0입니다. 미통과로 남깁니다.
- 프레임이 viewport보다 큰 경우 80건(68 route, 대부분 mobile)은 고치지 않았습니다. 대부분 명시적으로 고른 `documentFlow`이고 18건은 `kimi-k3-shared`의 `animated-story`입니다. 기준을 어떻게 적용할지 사용자 판단이 필요합니다.
- `gpu-util`: `mla-kv-replication-and-decode-context-parallel`, `CapacityGridViz`, `serving-architecture-matrix`에 뜻을 풀어 적었습니다. 다른 줄임말의 전수 조사는 하지 않았습니다.
- 윤문(humanize-korean v2.3, heavy): 서빙 보강 때 새로 쓰고 윤문을 거치지 않은 17개 파일 103문단(19,882자)을 진단 1콜, 청크 3개 병렬, finalize 1콜로 처리해 62문단을 고쳤습니다. finalize가 원문에 없던 인과 표현과 출처 범위 변경 등 14곳을 되돌렸습니다. 게이트 exit 1: 문자율 1.3%, `ending_comma_rate` z +4.47 → −0.52 달성, `comma_segment_length` z +2.22 → +3.02 미달(문장을 이으면서 생긴 부작용), golden PASS, 터치율 32.8%. 토큰 차이는 문중으로 옮긴 `Dense → dense` 1건입니다.
- 검수: lint, 전역 감사 15개, `audit:runtime`, build가 통과했습니다. 소스 지문이 Viz의 `id` 한 줄로 바뀐 topology 77건과 prose baseline 2건(점수 동일)은 지문만 갱신했습니다. 바뀐 Viz 385개에 `audit:viz --strict`를 돌렸고 exit 0입니다.
- 남은 위험: 화면 근처에서 동기 측정이 일어나 scroll anchoring이 없는 브라우저(일부 Safari)에서는 위에서 내려오지 않고 아래에서 올라올 때 문단이 한 번 밀릴 수 있습니다. Safari 실기기는 확인하지 않았습니다.

# Viz 잔여 결함 정리와 CI 흔들림 검사 (2026-11-06)

- 사용자 결정: 명시적 `documentFlow` Viz는 viewport 높이 검사에서 제외하고, Kimi 공용 컴포넌트는 고친다. CI는 Viz를 바꾼 글의 흔들림을 잰다. 기준은 `viz-design-standard.md`에 병합했습니다.
- `!h-auto`로 고정 높이를 풀던 VizFrame 49개(35개 파일)에 `documentFlow`를 명시했습니다. 앞 커밋의 sticky가 이들에서 버튼 줄을 viewport 아래에 띄우던 회귀도 함께 해결됩니다.
- `StoryShell`(`animated-story`): 모바일에서 figure 하나가 스크롤을 맡고 재생 버튼과 장면 탭만 위에 붙습니다. 장면을 넘기면 탭은 그대로 두고 새 장면 첫 줄을 탭 바로 아래로 맞춥니다. 390px에서 장면 전환 전후 탭 위치가 같음을 재고 화면을 확인했습니다.
- `useAnimatedScenes`: margin을 실제 위치에 맞을 때까지 반복 조정해 여백 상쇄로 남던 3~9px을 없앴고, 루트가 스스로 스크롤할 때 위치를 잘못 재던 오류를 고쳤습니다.
- CI: `scripts/changed-viz-routes.mjs`가 import 경로로 바뀐 글을 찾아 sweep을 돌립니다. 공용 Viz 코드나 전역 CSS가 바뀌면 catalog 표본 약 60개를 더합니다. 이전 커밋이 없거나 가져올 수 없으면 건너뜁니다. 취소된 배포 실행이 다뤘어야 할 변경은 다음 실행의 비교 범위에 들어오지 않으므로, 공용 코드를 크게 바꿀 때는 `--catalog` 전수 검사를 따로 돌립니다.
- 검수: 로컬 전수 sweep 1,011 route × 2 viewport 실패 0, lint, 전역 감사 15개, `audit:runtime`, 바뀐 Viz `audit:viz --strict`, build 통과.

# 미확인 항목 정리: WebKit·약어·윤문 후보 (2026-11-06)

- WebKit: 아래에서 위로 500px씩 스크롤하며 읽던 문단 위치를 3개 글에서 Chromium과 비교했고 밀림은 둘 다 0px입니다. Playwright WebKit 기준이며 실제 iPhone Safari에서 본 것은 아닙니다.
- 약어: 설정 이름을 줄인 표현은 `gpu-util` 하나뿐이었습니다. 사이트 특유 약어 14종의 풀이 후보 138건 중 숫자를 읽는 데 뜻이 필요한데 글 안에 풀이가 없는 25곳에 짧은 풀이를 넣었습니다. 블록체인 검증 글의 "운영 SLO" 같은 정형 표현과 선수 글을 전제로 한 GPU 시리즈의 약어는 남겼습니다. 풀이 판정은 정규식과 문맥 읽기로 했으므로 전수 보증은 아닙니다.
- 윤문 후보: 공개 글의 `<p>` 본문을 shim 지표로 계산하면 route_hint heavy 8편, standard 144편입니다. 지표는 AI 티 위험도이며 윤문 이력을 뜻하지 않습니다. 대량 윤문은 비용 때문에 사용자 결정을 기다립니다.

# 지표 상위 7편 윤문 (2026-11-06)

- 사용자 결정: 윤문 후보 중 heavy를 먼저 처리하고 결과를 본 뒤 다음을 정한다. `kv-cache-fundamentals`는 새 문단을 이미 윤문해 뺐습니다.
- 대상: `attention-kernel-anatomy-and-backends`, `claw-bash`, `math-variance-sampling`, `speculative-decoding-variants`, `vllm-spec-decode`, `word2vec-prediction-objectives`, `cuda-sync-streams`의 본문 `<p>` 674문단(110,953자). 표·목록·Viz 안의 문장은 다루지 않았습니다.
- 윤문(humanize-korean v2.3, heavy): 진단 7콜, 윤문 18콜(15,000자 미만 2편은 단일 콜, 나머지는 청크), finalize 7콜로 439문단을 고쳤습니다. finalize가 원문보다 강해진 단정과 주어 변경 등 54곳을 되돌리거나 고쳤습니다.
- 게이트: 문자 변경률 1.3~3.7%, 문장 터치율 32.6~50.1%. `cuda-sync-streams`의 `comma_segment_length`는 z +2.56 → +2.63으로 목표를 못 채웠습니다. `math-variance-sampling`과 `vllm-spec-decode`의 golden 각주 FAIL은 `(1+0+0+1)`, `(.3,0)` 같은 수식 괄호를 각주로 읽은 오탐이며, 문단별 수치·식별자 대조에서 불일치가 없었습니다.
- 수치·식별자·마크업 대조에 걸린 3문단(`spec-variants` P101, `cuda-sync` P055·P059)은 읽어 보고 뜻이 같아 남겼습니다.
- 함께 고친 결함: `claw-bash`에서 줄바꿈 때문에 조사와 `<code>`·`<strong>`이 붙어 보이던 22곳에 공백을 넣었습니다.
- 남은 항목: `claw-bash`의 설명 호흡 점수는 138로 그대로입니다. 문장을 다듬어도 문단 구조와 내부 용어 밀도는 바뀌지 않으므로, 낮추려면 재작성이 필요합니다. baseline은 이 글의 지문만 갱신했습니다.

# 에이전트 글 주제 중심 재편: 시범 승인과 샌드박스 (2026-11-06)

- 사용자 결정: 에이전트 글을 특정 구현이 아니라 주제 중심으로 본다. Claw Code 19편과 OpenClaw 1편은 사례로 낮추는 방향이며, 권한·샌드박스로 시범을 먼저 한다. 기준은 계약 문서 2.8절에 병합했다.
- 조사 근거: `docs/agent-landscape-2026-11-06.md`. OpenClaw 저장소는 활발해 낡았다고 보기 어렵고, 시리즈가 커밋에 고정된 쪽은 Claw Code다(2026-08-06, 이후 177커밋).
- 새 글 `ai/agent-approval-and-sandbox`: 명령 5개(가정)를 네 설정에 넣어 피해 3→1→1→0건, 물음 0→2→0→1번을 세고, 아홉 구현의 기본값을 비교한다. 격리 기술, 목적지 통제, deny·ask·allow 순서는 기존 글로 연결했다.
- 사례 표시: `claw-bash`, `claw-permissions` 입구에 기준 커밋과 새 글 링크를 넣었다. URL과 본문은 유지했다.
- 확인 방법: 글에 쓴 기본값을 공식 문서와 고정 커밋 소스로 다시 대조했다. Claude Code, Cursor, Antigravity는 소스가 없어 문서로만 확인했고, OpenCode의 운영체제 샌드박스 부재는 공개 문서 범위의 관찰로 적었다. 코드 칸은 정적 읽기이며 실행해 보지 않았다.
- 윤문: humanize-korean light 1콜, 19문단 변경, 변경률 0.2%. 쉼표 정리 위주라 진단과 finalize는 생략했다.
- 남은 항목: 대응표는 슬러그 검색 누락으로 `sandbox-*` 글을 빠뜨린 적이 있어, 다른 주제를 시작할 때 다시 세야 한다. 나머지 `claw-*` 17편의 사례 표시와 다른 주제의 재편은 시범 결과를 본 뒤 정한다. `claw-bash`와 `claw-permissions`의 설명 호흡 점수는 그대로이므로 baseline은 지문만 갱신했다.
- 배포: 첫 실행(`a99f0615`)은 바뀐 글이 3개라 빈 조각이 실패해 배포가 건너뛰어졌고, `7cc609bb`가 빈 조각을 건너뛰게 고친 뒤 배포됐다. 공개 URL에서 절 10개, Viz 2개, 표 9행, 390px·1440px 가로 넘침 0, 사례 글 2편의 안내와 링크를 확인했다.

# 데이터센터 운영 시범: 전기 인입 경로 (2026-12-12)

- 범위: 운영 글 12편(`docs/ops-articles-playbook.md`)의 시범 1편. 사전 단계로 하위분류 `hw-dc-ops`(gpu, `hw-ai-cluster` 다음)와 `cloud-devops`(cloud, Kubernetes 다음)를 만들고 읽기 경로 stage를 넣었다. 커리큘럼은 글이 모인 뒤 넣는다.
- 새 글 `gpu/dc-power-intake-path`: 정격 30A 랙 PDU 두 개(가정)에서 18A+18A가 한쪽 상실 시 36A(120%)로 차단되고 12A+12A면 24A(80%)로 버티는 사례, 2회선 전환 0.167초 대 서버 0.004~0.0167초, B쪽 정비 중 정전 한 건(3초 판정·8초 전환·배터리 300초 대 900초)을 S→B→0→2→3→4→5→6→7→review로 따라간다. Viz 3개(장면 4·5·7개).
- 근거: `docs/datacenter-operations-research-2026-12-11/01-power-intake.md`. 노트의 확인 결과 절이 정정한 값(22.9kV 예외 상한 40,000kW, 2회선 기본 원칙은 같은 변전소의 다른 주변압기, 소방 기준에 초 단위 기동 시간 없음, 보조원 2명, 업종별 배터리 시간 표, OVH 원인 미확정, 판교 BMS 미감지 주장 배제)만 썼다. 경험담은 본문에 (경험담)으로, 해석은 (해석)으로 표시했다.
- 기존 글과의 경계: `datacenter-site-readiness`(설치 전 회로 사이징·각 경로 전체 부하 요건)와 `hw-power-cooling#rack-power`는 선수 개념과 링크로만 쓰고 기존 글은 고치지 않았다.
- 윤문: humanize-korean 스킬은 돌리지 않고 작성자가 직접 문단 단위로 다시 읽어 고쳤다. `audit:korean` 오류 0건.
- 남은 항목: 브라우저 sweep은 로컬 dev 서버에서 글꼴 403(심볼릭 링크된 node_modules가 Vite 허용 목록 밖)을 빼면 통과했고, 빌드 결과물 기준 sweep으로 다시 확인했다.

# 데이터센터 운영과 DevOps 운영 11편 (2026-12-12)

- 범위: 시범 `gpu/dc-power-intake-path`에 이은 11편. 데이터센터(`hw-dc-ops`) 전력 사용·요금, 냉각, 랙 현장, 장애 대응 4편과 DevOps(`cloud-devops`) CI/CD, 배포·변경 관리, IaC·클라우드 비용, 관측·온콜, 날짜가 되면 터지는 것, AIOps, AI 보안 7편.
- 근거: `docs/datacenter-operations-research-2026-12-11/02~05`와 `docs/devops-operations-research-2026-12-11/01~07`. 노트의 확인 결과 절이 정정한 값만 썼고, 원문 미확인 주장은 뺐다. 발표 자막·경험담·해석은 본문에 그 성격을 밝혔다.
- 구성: 모두 S→B→0→2→3→4→5→6→7→review 10절, Viz 3개, 연습문제 기초 6개·심화 4개. 글마다 공유 숫자 사례 하나를 끝까지 따라간다.
- 기존 글과의 경계: 기존 글은 고치지 않고 선수 개념과 링크로만 썼다.

# 회사 운영 흐름 시범: TIPS 흐름 (2026-12-12)

- 범위: "회사가 돌아가는 큰 흐름" 9편의 시범 1편. 사전 단계로 business 카테고리에 하위분류 `business-company`("회사 운영 흐름")를 만들고 읽기 경로 stage `03 · 회사`를 넣었다. 커리큘럼은 이 글 하나로 시작한다.
- 새 글 `business/tips-program-flow`(공개 경로 `/economics/business/tips-program-flow`): 900,000주 회사(가정)가 운영사 2억 원(프리머니 18억 원, 10%)과 정부 8억 원(지분 0%)을 받는 사례로 투자→추천→사전 검토→평가→협약→정산→기술료를 S→B→0→2→3→4→5→6→7→review로 따라간다. Viz 3개(장면 5·5·4개).
- 근거: `docs/company-operations-research-2026-12-12/01` 5절(2026 TIPS 공고)과 `02` 5절(국가연구개발혁신법·시행령). 확인 결과 절에서 원문 대조된 값만 썼고, 현금 비율의 분모·시행령 별표·사용 기준 고시는 미확인으로 본문에 밝혔다. 원문에 없는 제도 이유는 (해석)으로 표시했다.
- 남은 항목: 브라우저 sweep과 build는 통합 단계에서 돌린다(장부 상태 `pending-full-review`).

# 회사 운영 흐름 8편 (2026-12-12)

- 범위: 시범 `business/tips-program-flow`에 이은 8편. 투자 라운드와 지분 희석, 투자계약 조항과 스톡옵션, 정부 R&D 컨소시엄과 바우처, 정책금융과 런웨이, B2B 계약에서 현금까지, 공공조달, 정관·결의·등기, 세금 달력과 세액공제.
- 근거: `docs/company-operations-research-2026-12-12/01~03`. 노트 확인 결과 절의 값만 썼고, 2차 자료와 원문 미대조 값은 본문과 limits 절에 밝혔다. 법률·세무 자문이 아니라 공고·법령 기준 일반 흐름으로 쓰고 사례 회사는 모두 가정이다.
- 구성: 모두 10절, Viz 3개, 연습문제 기초 6개·심화 4개. 커리큘럼은 지분 희석 → TIPS → 투자계약 → 정부 R&D → 정책금융 → B2B → 공공조달 → 서류 사슬 → 세금 달력.

# 쇼츠형 설명 시범: LLM 추론 큰 그림 (2026-12-24)

- 범위: 블로그 그림을 "그림 + 짧은 설명"으로 읽히게 하는 공용 컴포넌트 `ShortExplainer`와 그 시범 글 1편. 규칙은 `docs/ops-articles-playbook.md` 8절.
- 새 컴포넌트: `src/components/viz/ShortExplainer.tsx`(어두운 카드, 진행 막대, 장면당 결론 한 줄, 자동 재생·읽어 주기, 확대 경로, 요청·값 두 종류의 움직이는 점), `short-explainer-types.ts`, `short-explainer-check.ts`(그림-설명 일치 검사). 감사 `scripts/audit-short-explainer.mjs`(`npm run audit:short-explainer`, CI 추가).
- 기존 감사 수정: `audit:topology`의 Viz 수와 `audit:calculations`의 구조 그림 판정 정규식에 `ShortExplainer`를 더함. 기존 글의 결과·fingerprint는 바뀌지 않음.
- 새 글 `ai/llm-token-big-picture`(ai-llm-serving, KV 캐시 기초 다음): 1분 요약(8장면)과 절마다 장면 묶음(총 11개, 장면 54개). 정수 ID [42, 17](가정), Q=[1,0]·K_A=[2,0]·K_B=[0,2]→0.80·0.20, 토큰당 128 KiB, 4 GiB 두 배치의 200 대 50 토큰/s, Qwen3-32B 32.8B 대 Qwen3-30B-A3B 30.5B·활성 3.3B를 S→B→0→1→2→3→4→5→6→6→7→7→review로 따라간다. 기존 글은 고치지 않고 링크로만 이었다.
- 근거: Qwen3 두 모델은 공식 config.json·모델 카드를 열어 확인. Llama 3.1 8B 공식 저장소는 로그인·동의가 필요해 공개 사본(unsloth/Llama-3.1-8B)의 config.json으로 확인했고 본문 limits 절에 밝혔다.

# 네트워크와 서버 운영 글 8편 (2026-12-24)
- 범위: 네트워크·서버 운영 큰 그림 지도(`/cs/cloud/map`)에서 카드로만 정리했던 주제 8개를 글로 썼다. 새 서랍 `cloud-netops`(네트워크·서버 운영)에 실무 단계 넷으로 묶었다.
- 읽는 순서: `l2-switching-vlan-stp-lacp` → `ip-addressing-arp-routing-basics` → `firewall-policy-nat-ha` → `l4-l7-load-balancing` → `server-bringup-raid-lvm` → `ops-automation-partial-failure` → `network-device-monitoring-snmp-syslog` → `network-fault-isolation`. 여덟 편 모두 뼈대다.
- 그림은 절마다 `ShortExplainer` 장면 묶음이다. 지도 카드의 더 읽기는 새 글의 해당 절로 이었고, 글 머리에는 지도 배너를 달았다.
- 지도 카드 보정: 글이 원문을 더 정확히 확인한 네 곳(XFS 줄이기, 전통적 RAID 1+0의 최소 디스크 수, Linux SYN 재시도 약 127초와 reject 방화벽, duplex 불일치의 범위)을 카드에 반영했다.

# 에이전트 1~6장 다시 쓰기 (2026-12-24)
- 범위: AI 3권(에이전트) 1장 `agent-loop-foundations`, 2장 `tool-calling-lifecycle-and-costs`, 5장 `context-engineering`을 같은 주소로 다시 쓰고, 6장 `agent-prompt-cache-and-cost`를 새로 썼다. 공유 사례는 "실패한 테스트 하나를 고쳐 달라"이고 고정 앞부분 954토큰·턴당 1,500토큰 같은 숫자를 장 사이에 맞췄다.
- 근거: 제공사 공식 문서와 엔지니어링 글을 2026-12-24에 직접 열어 확인했고, 열지 못한 부분은 본문 "확인하지 못한 것"에 적었다. 서버에 API 키가 없어 실제 호출 응답은 확보하지 못했다.
- 검증: strict 감사, 쇼츠 렌더(360~430px), sweep, 서랍 모바일 검사.

## 혼잡 제어 원리편 두 글 (2026-12-24)

- `gpu/roce-congestion-host-vs-switch`: 한 번 넘칠 때 스위치가 멈추게 할지(PFC) 서버가 덜 보낼지(ECN·DCQCN)를 incast 손 계산과 쇼츠로 따라가고, PFC 운영 사고, 호스트 쪽 대 스위치 쪽 접근, 추론에서 RDMA가 필요한 지점, 공급자 수치 읽는 법을 다룬다.
- `gpu/rdma-congestion-signals`: 혼잡 신호를 표시·지연·스위치 내부 측정값·손실 네 가지로 가르고 신호마다 조절 대상과 깨지는 곳을 계산으로 보인다. 손실을 견디는 전송과 패킷 살포의 순서 문제를 포함한다.
- 두 글 모두 논문 서지를 본문에 나열하지 않고 핵심 아이디어를 쓴다. 공급자·사업자 주장은 "누가 주장"으로 표시했고 확인하지 못한 것은 글 끝 상자에 적었다.

## AI 망 사례편 두 글 (2026-12-24)

- `gpu/ai-fabric-ecmp-skew-and-placement`: 흐름이 적고 클 때 해시가 치우치는 손 계산, 레일 배선과 작업 배치, 연결 수와 출발 포트 조정, 서버 안에서 시작되는 PFC 사고, 링크 깜빡임과 설정 초기화, 작은 클러스터의 점검 순서를 공개 자료의 사례로 다룬다.
- `gpu/ethernet-ai-fabric-cases`: 패킷을 뿌렸을 때 순서를 누가 맞추나, 스케줄드 패브릭, 같은 진단에서 반대 결론이 나온 쟁점, "이더넷 기반"이라는 말에서 어느 층이 열려 있는지를 묻는 법, 추론과의 관련과 한계를 다룬다.
- 사례는 모두 공개 자료의 제3자 사례로 "누가 주장"을 붙여 썼고, 다시 확인하지 못한 수치는 싣지 않았다.

## 운영 공백 주제 아홉 글 (2026-12-24)

- GPU 노드 고장 분류와 ETTR, GPU 조각남과 꽉 채우기·줄이는 순서, 다중 클러스터 큐, KV 캐시 계층화(옮길까 다시 계산할까), 모델 재우기·깨우기와 로딩 시간, 배치 추론 차선과 한 풀 나눠 쓰기, 추측 길이 조절, 소프트웨어 L4 분산기의 속, 보낸 사람에 묶는 토큰을 새 글로 썼다.
- 1차 자료를 직접 열어 확인한 것만 쓰고, 열지 못한 것은 각 글 끝 "확인하지 못한 것"에 적었다. 수치는 모두 설명용 가정과 계산식이거나 저자 평가로 표시했다.

## 월드 모델 상 네 글 (2026-12-24)

- 월드 모델이라는 말이 가리키는 다섯 가지, 상상 속에서 배우기(전이 모델에서 Dreamer까지), 조작할 수 있는 영상 월드 모델, 실시간 월드 모델 서빙을 새 글로 썼고 기존 `world-model-latent-planning`은 세 군데만 고쳤다.
- 1권 책 목차에 월드 모델 장을 새로 두고 실시간 서빙 글은 2권 "다른 엔진과 특정 모델" 장에 두었다.

## 사진에서 3D 장면으로 다섯 글 (2026-12-24)

- 큰 그림, 카메라와 삼각측량, NeRF, 3D 가우시안 스플래팅, 피드포워드 복원을 새 글로 썼다. 3D 그림은 `Scene3DCanvas`에 2D 대체 그림을 함께 두었다.
- 원 구현의 비상업 라이선스 때문에 코드와 학습된 장면은 싣지 않았다. 1권에 `scene-3d` 장을 새로 두었다.

## 양자컴퓨팅과 양자내성암호 열다섯 글 (2026-12-24)

- 새 카테고리 `quantum`에 큐비트·얽힘·게이트·간섭·푸리에 변환과 Shor·하드웨어 지표·표면 부호·결함 허용 게이트·자원 추정 읽기 열 편을 썼다.
- crypto 양자 서랍에는 PQC 표준 지도, 하이브리드 키 교환, 인증서와 서명 크기, 전환 일정, QKD 거리와 장치 공격 다섯 편을 더했고 기존 양자 글 다섯 편을 2026-12 기준으로 고쳤다.

## 한국 AI 데이터센터와 네트워크 장비 여섯 글 (2026-12-25)

- `gpu/dc-ai-build-korea-map`: 한국에서 AI 데이터센터를 짓는 흐름(입지·전력·냉각·계약)을 관문 순서로 보이는 큰 그림
- `gpu/dc-floor-load-structure`: 랙 무게를 바닥 하중(kPa)으로 바꿔 확인하는 계산과 이중마루 하중 경로
- `gpu/dc-liquid-cooling-building-retrofit`: 공기와 물의 열 운반 차이와, 액체 냉각이 건물 배관·바닥에 요구하는 것
- `gpu/dc-grid-impact-assessment-korea`: 전력계통 영향평가의 기한을 달력으로 따라가고 변압기 부하율을 계산
- `gpu/dc-colocation-due-diligence-ai`: 코로케이션 계약에서 MW 세 숫자와 랙당 kW 한도를 확인하는 목록
- `cloud/dc-network-equipment-field-guide`: 스위치·방화벽·부하분산 장비의 모델명과 사양표 읽는 법, 가격 범위, 광·케이블, 랙 설치 방향

## 장치 입출력 길 일곱 글 (2026-12-25)

- `gpu/device-addresses-and-pinning`: 장치가 쓰는 세 주소와 메모리 고정(pinning)의 비용
- `gpu/pcie-packets-and-links`: PCIe 패킷과 링크 폭·세대에 따른 처리량 계산
- `gpu/pcie-bar-mmio-dma`: BAR 창과 MMIO, DMA가 일어나는 순서
- `gpu/iommu-acs-and-device-isolation`: IOMMU 모드와 ACS가 장치 격리와 P2P에 미치는 영향
- `gpu/rdma-verbs-queues-and-doorbells`: RDMA verbs의 큐와 초인종(doorbell)이 한 번의 쓰기를 보내는 순서
- `gpu/gpudirect-rdma-address-path`: GPU 메모리를 NIC가 직접 읽게 하는 등록 사슬과 두 길(peermem·dma-buf)
- `gpu/device-io-path-diagnostics`: 조용히 느린 길로 떨어지는 함정을 증상에서 확인하는 표

## 공개 모델 맞춤 절차 열한 글 (2026-12-25)

- `ai/model-adaptation-project-map`: 틀린 답을 지식·형식·능력으로 나눠 맞춤 수단을 고르는 열두 걸음
- `ai/base-model-selection`: 라이선스·크기·한국어 토큰 수로 기본 모델 후보를 거르기
- `ai/finetuning-data-sourcing`: 자료 출처와 건수, 학습 곡선으로 얼마나 필요한지 가늠하기
- `ai/synthetic-training-data-recipes`: 합성 자료의 생성·거르기·섞기 절차와 손계산
- `ai/training-data-quality-gates`: 누수·중복·개인정보를 학습 전에 거르는 검문
- `ai/chat-format-and-loss-masking`: 대화 템플릿과 손실을 걸 칸을 가리는 방법
- `ai/finetuning-run-guide`: 학습 설정과 메모리 견적, 손실 곡선 읽기
- `ai/finetune-evaluation-and-acceptance`: 맞춘 모델 한 건의 합격 기준과 신뢰구간 계산
- `ai/encoder-classifier-finetuning`: 공개 데이터로 인코더 분류기를 맞추는 절차
- `ai/embedding-finetuning-walkthrough`: 공개 데이터로 임베딩 모델을 맞추는 절차와 어려운 음성 고르기
- `ai/grounded-qa-lora-walkthrough`: 조문을 근거로 인용해 답하는 모델을 LoRA로 맞추는 한 건

## 추론 효율 다섯 글 (2026-12-25)

- `ai/thinking-tokens-and-effort`: 생각 토큰과 노력 설정이 지연과 청구서를 바꾸는 방식
- `ai/cost-per-solved-task`: 토큰 단가가 아니라 풀린 과제 하나당 비용으로 세기
- `ai/learned-sparse-attention`: 인덱서가 고른 토큰만 계산하는 학습형 희소 어텐션
- `ai/block-scaled-fp4-formats`: 블록마다 크기 조절값을 두는 4비트 부동소수 형식
- `ai/small-language-model-design`: 단어표·깊이·폭·맥락 저장량으로 작은 모델의 예산 계산

## 온톨로지 실무와 현장 프로젝트 여섯 글 (2026-12-25)

- `ai/late-order-ontology-walkthrough`: 납기 지연 주문 하나로 결정에서 화면까지 온톨로지를 따라가는 예제 허브
- `ai/ontology-design-from-decisions`: 결정 문장과 역량 질문에서 개체·관계를 뽑는 설계 절차
- `ai/ontology-identifiers-time-history`: 식별자·유효 시간과 기록 시간·이력을 두는 자리
- `ai/source-tables-to-objects-entity-resolution`: 표 세 장을 객체로 올리는 정규화·차단·확률 모형과 품질 관문
- `ai/ontology-actions-writeback-permissions`: 행위와 원 시스템 되쓰기 순서, 실패 처리, 권한
- `ai/forward-deployed-engineering-role`: 현장 엔지니어의 직무와 자갈길을 고속도로로 만드는 일반화
- `ai/forward-deployed-field-cases`: 현장 엔지니어가 마주친 문제와 해결·실패를 출처 성격을 밝힌 장면으로
- `ai/field-project-twelve-weeks`: 현장 프로젝트 12주를 장면으로 따라가고 지어낸 부분과 실제 사례를 구분

## 공개 모델 맞춤 보강 네 글 (2026-12-25)

- `ai/tokenizer-adaptation-practice`: 남의 토크나이저를 세어 보고, 토큰을 더하고, 새로 학습하는 절차
- `ai/model-and-data-licensing`: 모델·자료·출력의 이용 조건을 원문에서 읽는 법
- `ai/korean-text-preprocessing`: 유니코드 정규화와 문체 정리 등 한국어 학습 자료 전처리
- `ai/adapter-export-and-serving`: 어댑터를 병합·변환·적재하고 되돌리는 절차

## 추론 효율 보강 일곱 글 (2026-12-26)

- `ai/llm-efficiency-map`: 효율의 이득이 나오는 네 곳과 과장 거르는 표를 한 장으로 보는 길잡이
- `ai/on-device-llm-constraints`: 기기 안에서 모델이 느려지는 이유: 메모리 대역폭, 발열, NPU 읽기 폭
- `ai/total-vs-active-parameters`: 총 파라미터와 활성 파라미터, 가속기 밖 표와 입력·출력 비대칭을 설정 곱셈으로 재계산
- `ai/looped-depth-and-recursive-models`: 같은 층을 다시 지나가는 루프 구조와 재귀 추론 모델의 저장 대 통과 계산
- `ai/matrix-orthogonal-optimizers`: 갱신을 직교화하는 옵티마이저와 그 이득 논쟁
- `ai/capability-price-and-benchmark-saturation`: 같은 점수의 값이 얼마나 내려갔는지와 벤치마크 포화
- `ai/sub-4bit-quantization`: 4비트 아래 양자화의 품질 절벽과 한계

## 온톨로지와 현장 엔지니어링 보강 다섯 글 (2026-12-26)

- `ai/ontology-four-traditions`: 같은 주문 라인을 트리플·속성 그래프·업무 객체·지표 정의로 적어 비교
- `ai/owl-inference-shacl-validation-sparql`: OWL 추론과 SHACL 검사, SPARQL 점검 질의가 같은 규칙에서 다르게 동작하는 모습
- `ai/ontology-schema-evolution-and-failures`: 스키마 변경이 깨뜨리는 것과 흔한 실패
- `ai/ontology-as-agent-tools`: 에이전트에게 객체·링크·행위를 도구로 노출할 때 정할 것
- `ai/field-data-discovery-and-access`: 낯선 회사의 데이터를 일주일 안에 읽는 프로파일링 순서와 접근·보안

## 한국 AI 데이터센터 보강 여덟 글 (2026-12-26)

- `gpu/dc-site-tier-telecom-entry`: 입지·등급 표준·통신 인입 이중 경로를 가용도 계산으로 보는 글
- `gpu/dc-water-use-cooling`: 증발식 냉각탑의 물 사용량, 농축 배수, 물 사용 효율, 건식 냉각 폐회로
- `gpu/dc-rack-hvdc-power`: 랙 전력 밀도와 50V 모선의 한계, 직류 배전과 전력 옆 랙
- `gpu/dc-construction-commissioning`: 인허가에서 시운전까지 공사 일정과 장납기가 달력에 미치는 영향
- `gpu/dc-korea-siting-permits-opposition`: 한국의 입지·인허가와 주민 반대 사례, 행정심판
- `gpu/dc-korea-power-price-ppa-selfgen`: 전기요금 구조와 인상, 직접 구매·자가 발전 규제
- `gpu/dc-korea-project-status-2026`: 한국 AI 데이터센터 사업 현황을 날짜가 붙은 사례로
- `gpu/dc-overseas-grid-rules`: 대형 부하 연결을 다루는 해외 전력계통 규칙 비교

## 광·케이블과 공개 모델 맞춤 보강 다섯 글 (2026-12-26)

- `cloud/optics-cabling-field-guide`: 광 모듈 이름 코드, 링크 예산, 직접 연결 케이블과 광 케이블 고르기
- `ai/lora-variants-and-settings`: LoRA 변형과 랭크·배율 설정을 작은 실험으로 비교
- `ai/reranker-finetuning`: 교차 인코더 리랭커를 공개 데이터로 맞추는 절차
- `ai/image-lora-dataset-and-captions`: 이미지 LoRA의 자료 고르기와 캡션 달기, 검증 그림
- `ai/response-distillation-practice`: 큰 모델의 답으로 작은 모델을 가르치는 절차

## 표현을 예측하는 모델 네 글 (2026-12-25)

- `ai/jepa-predict-representations`: 픽셀 대신 표현을 맞히는 이유와 가리고 맞히기, 공개 코드와 논문 손실 대조
- `ai/jepa-collapse-and-regularizers`: 표현이 한 점으로 모이는 붕괴를 막는 방법들의 비교와 작은 숫자 표
- `ai/jepa-action-conditioned-planning`: 행동을 받는 예측기와 표현 공간 계획, 성공률 표와 계획 시간
- `ai/jepa-followups-and-open-questions`: 후속 연구와 계획 범위 한계, 보인 것과 못 보인 것

## 글 머리 큰 그림 1차: 1권 1부 1장 (2026-12-26)

- 범위: `ai/llm-token-big-picture`(12절), `ai/tokenizer`(5절), `ai/llm-sampling-strategies`(5절). 각 글 머리에 장 흐름 그림에서 이 글의 칸이 켜진 위치 그림과 이 글의 큰 그림(장면 하나 = 본문 절 하나)을 먼저 보이고, 모든 본문 절 머리에 그 절의 흐름 그림을 둔다. 책 목차에서 장을 열면 장 흐름 그림이 바로 보인다.
- 같은 걸음으로 세 글을 평서체로 옮기고 옮기기 전과 문단 단위로 대조했다(복원: tokenizer 쇼츠 두 곳의 한계 문장).
- 검수: 실제 브라우저에서 390×800·1440×900 첫 화면 안에 큰 그림 무대가 들어오는지, 모든 장면과 절 이동 클릭, 360·390·430·1440 렌더, 절 머리 그림 누락 0을 확인했다. 그림 없이 이어지는 가장 긴 글자 구간(390px)은 1,807·3,786·3,343px로, 기준을 정하기 위한 측정값이다.
- 같은 날 보완: 1장 세 글의 수식 네 곳(tokenizer BPE·Comparison, sampling top-k·top-p)이 390px에서 수식 안쪽 가로 스크롤로 가려지던 것을 모바일 수식 속성을 더해 360·390·430·1440 모두 0px로 줄였다.

## 글 머리 큰 그림 2차: 1권 1부 2장 (2026-12-26)

- 범위: `ai/word2vec`(본문 절 19개), `ai/distributional-semantics`(절 4개). 장 흐름 그림(word-vectors)과 두 글의 글 머리 큰 그림을 절 1:1로 두고, 모든 본문 절 머리에 그 절의 흐름 그림을 둔다. 두 글을 평서체로 옮기고 옮기기 전과 문단 단위로 대조했다(복원 0, 지적은 모두 어미 변경이나 문장 이어 붙임). 연습문제 값 −1.171은 ln(76/49)−ln 5 = −1.1705의 세 자리 반올림으로 통일했다.
- 정리: 어느 글도 쓰지 않던 옛 파일 `word2vec/viz/ModernWord2VecViz.tsx`를 지웠다.

## 글 머리 큰 그림 3차: 1권 2부 3장 (2026-12-26)

- 범위: `ai/deep-learning-overview`(본문 절 10개), `ai/supervised-learning-loop`(11개), `ai/train-validation-test`(10개). 2부와 3장의 흐름 그림, 세 글의 글 머리 큰 그림(절 1:1), 모든 본문 절 머리 그림을 더하고 평서체로 옮겼다(원문 대조: 복원 0).
- 정리: 어디서도 쓰지 않던 옛 그림 파일 22개를 `deep-learning-overview`에서 지웠고(공개된 적 없는 내용), 6절 표는 모바일 카드 표로 바꿨다. `train-validation-test`의 분할 그림 막대 비율을 본문 800/200/200에 맞췄다.

## 글 머리 큰 그림 4차: 1권 2부 4장 (2026-12-26)

- 범위: `ai/math-vectors-inner-products`(본문 절 13개), `ai/math-matrices-svd`(16개). 4장 흐름 그림과 두 글의 글 머리 큰 그림(절 1:1), 모든 본문 절 머리 그림, 평서체 전환, 식 6곳의 모바일 수식 속성을 더했다. 4.1 글은 큰 그림 id를 24자 이내로 줄였다.
- 정리: 어디서도 쓰지 않던 옛 절 파일과 그림 파일(vectors 5개, matrices 5개)을 지웠다. 4.2의 4절 그림은 1절 끝에 있어 "아래 그림"이 가리키던 그림이 절 안에 없었으므로 절 머리로 옮겼다.

## 글 머리 큰 그림 5차: 1권 2부 5장 (2026-12-26)

- 범위: `ai/math-functions-composition`(본문 절 10개), `ai/math-functions-derivatives-gradients`(11개), `ai/math-gradients-jacobians`(11개). 5장 흐름 그림과 세 글의 글 머리 큰 그림(절 1:1), 모든 본문 절 머리 그림, 평서체 전환, 식 2곳의 모바일 수식 속성을 더했다.
- 정리: 어디서도 쓰지 않던 옛 절·그림 파일 7개를 `math-functions-derivatives-gradients`에서 지웠다.

## 글 머리 큰 그림 6차: 1권 2부 6장 (2026-12-26)

- 범위: `ai/math-exponents-logarithms`(본문 절 14개), `ai/math-probability-expectation-variance`(14개), `ai/math-random-variables-expectation`(15개), `ai/math-variance-sampling`(19개). 6장 흐름 그림과 네 글의 글 머리 큰 그림(절 1:1), 모든 본문 절 머리 그림, 평서체 전환, 식 20곳의 모바일 수식 속성을 더했다.
- 정리: 어디서도 쓰지 않던 옛 절·그림 파일 14개를 지웠다(지수·로그 8개, 확률·기댓값·분산 6개).

## 글 머리 큰 그림 7차: 1권 2부 7장 (2026-12-26)

- 범위: `ai/perceptron`(본문 절 8개), `ai/neural-network`(8개), `ai/activation-functions`(11개), `ai/softmax`(10개), `ai/cross-entropy`(20개), `ai/reverse-mode-autodiff`(13개), `ai/backprop-optimization`(12개). 7장 흐름 그림과 일곱 글의 글 머리 큰 그림(절 1:1), 모든 본문 절 머리 그림, 평서체 전환을 더했다(원문 대조: 복원 0).
- 정리: 어디서도 쓰지 않던 옛 절·그림 파일 31개를 지웠다(activation-functions 7, cross-entropy 11, backprop-optimization 13). `softmax`는 `backprop-optimization` 폴더의 절 파일을 쓰므로 그 절의 그림 4개를 `softmax/viz/`로 복사해 평서체로 옮겼다.

## 글 머리 큰 그림 8차: 1권 2부 8장, 5부 14장, 6부 20장 (2026-12-26)

- 범위: `ai/optimizers`(본문 절 11개), `ai/momentum-optimizer`(11개), `ai/adam-optimizer`(12개), `ai/training-memory-budget`(8개), `ai/grammar-constrained-generation`·`ai/grammar-tokenizer-decoding`·`ai/structured-generation-serving`(7+4+4개), `ai/rnn`(3개), `ai/bptt`(6개), `ai/lstm`(3개), `ai/seq2seq`(5개). 각 장의 흐름 그림과 글 머리 큰 그림(절 1:1), 모든 본문 절 머리 그림, 평서체 전환, 연습문제 정답 반영을 더했다.
- 정리: 8장 `ActivationCheckpointViz`에 없던 x₀와 ZeRO 바이트당 막대 폭을 바로잡고, 1,000층 잔차 신경망 메모리 측정과 별도 배치 20개 속도 실험을 나누어 적었다.

## 글 머리 큰 그림 9차: 1권 3부·4부 9~13장 (2026-12-26)

- 범위: `ai/attention-theory`, `ai/transformer-architecture`, `ai/gated-activations`, `ai/hyper-connections-residual-streams`, `ai/yarn-rope-extension`, `ai/bert`, `ai/bert-input-packing`, `ai/bert-mlm-corruption`, `ai/llm-training-stages`, `ai/supervised-fine-tuning`, `ai/dpo`, `ai/rlhf`. 3부·4부와 9~13장의 흐름 그림, 글 머리 큰 그림(절 1:1), 모든 본문 절 머리 그림, 평서체 전환을 더했다.
- 원문 대조: 본문 숫자·한계·출처 표시가 빠진 곳은 없었다. 옮기며 잘못 이어 붙인 문장 1곳, 본문보다 넓게 말한 그림 문구 1곳, 뜻이 바뀐 절 제목 1곳, 흐린 그림 문구와 장부 문장을 고쳤다.
- 검수: 휴대폰 첫 화면에 큰 그림이 들어오도록 질문·태그·긴 장면 제목을 줄였다. 감사 스크립트는 하위 컴포넌트와 `header` 안의 절 제목까지 렌더 순서로 찾도록 고쳤다.
- 남은 원문 문제(미수정): `alignment-methods/DPO.tsx`의 "곱해진 β·log Z(x)"는 식에서는 더해진 항이다. `hyper-connections` 5절의 "norm이 커지거나 작아지지 않는다"는 doubly-stochastic이 보장하는 범위(상한)보다 넓다. `transformer-architecture`의 PaLM RMSNorm 서술은 원 논문 확인이 필요하다.

## 글 머리 큰 그림 10차: 1권 5부 15~19장, 6부 21~24장 (2026-12-26)

- 범위: 15장(긴 문맥 2편), 16장(MoE), 17장(효율·생각 3편), 18장(작은 모델), 19장(Kimi K3·Motif 3), 21장(오토인코더 4편), 22장(신호 수학 3편), 23장(생성 모델 4편), 24장(GAN 2편). 장 흐름 그림, 5부 부 그림, 글 머리 큰 그림(절 1:1), 본문 절 머리 그림, 평서체 전환을 더했다.
- 원문 대조: 되살린 것은 cost-per-solved-task의 "보고했다" 표시, 생성 이론 절 제목의 부정, denoising 글의 한계 문장, 장부의 뒤집힌 부정 등이다. 새 그림 문구의 수치·가정 표시도 본문에 맞췄다.
- 검수: 휴대폰 화면에 맞게 질문·태그·긴 장면 제목·위치 문구를 줄였다. article-head 감사는 `index.tsx` 글, 머리 컴포넌트, 장면에 등록한 `evidence` 절을 인식한다.
- 보류: 6부 "필요할 때 읽는 주제"의 부 그림. 장 12개가 장면 상한 9를 넘어 계층을 나누는 설계가 필요하다.

## 글 머리 큰 그림 11차: 1권 6부 25~31장 (2026-12-26)

- 범위: 25장(디퓨전 5편), 26장(이미지·영상 모델 3편), 27장(비전 5편), 28장(3D 장면 5편), 29장(월드 모델 8편), 30장(로봇 2편), 31장(시계열 2편). 장 흐름 그림, 글 머리 큰 그림(절 1:1), 본문 절 머리 그림, 평서체 전환을 더했다.
- 원문 대조: 원문보다 세진 단정, 빠진 저자 주장·가정 표시, 뜻이 뒤집힌 풀이 1곳 등을 되돌렸다.
- 남은 원문 문제(미수정): `multi-component-finetuning-vram`의 어댑터 메모리가 본문 0.12 GB, 연습문제 장부 0.14 GB다. `gaussian-splatting` 2절의 "뒤에서 다시 만난다"를 받는 절이 없다. 29장 일부 글의 "전용 글이 아직 없다"는 지금과 맞지 않는다.

## 글 머리 큰 그림 12차: 2권 1부 32~35장 (2026-12-26)

- 범위: 32장(띄우고 재기 6편), 33장(한 스텝 안 3편), 34장(KV 기록 4편), 35장(커널 3편). 부·장 흐름 그림, 글 머리 큰 그림(절 1:1), 본문 절 머리 그림, 평서체 전환을 더했다. 여러 글이 함께 쓰는 지도 상자와 안내 문구도 평서체로 옮겼다.
- 카탈로그 절 목록에 빠져 있던 `serving-memory-admission-and-preemption`의 긴 문맥 절과 `prefix-caching-radix-attention`의 캐시 단가 절을 넣었다.
- 남은 원문 문제(미수정): `model-vram-budgeting` 장부의 27.48 GiB가 본문 27.49와 다르다. `llm-serving-capacity` 소제목의 "9배"가 본문 9.5배와 다르다. `serving-memory-admission-and-preemption` 22절의 "약 362만 토큰·세션 36개"는 글 안에 계산 근거가 없다.

## 글 머리 큰 그림 13차: 2권 2부·3부 36~43장 (2026-12-26)

- 범위: 36~43장의 장 흐름 그림, 부 그림, 글 머리 큰 그림(절 1:1), 본문 절 머리 그림, 평서체 전환. GPU 하드웨어 글도 같은 기준을 적용하려고 `flow/gpu-articles.ts` 원장을 새로 두었다.
- `llm-serving-capacity` 첫 개요를 예산을 설명하는 절과 로그를 판정하는 절로 나눠, 갈 절이 없던 장면을 없앴다. article-head 감사는 이제 글 큰 그림의 `target: null`을 실패로 처리한다. 장·부 도입 장면 규칙은 그대로다.
- HW 글 6편의 실습 절에 `field-lab` id, 절 머리 그림, 장면을 더했다.
- 검수: 감사 전체, 빌드, eslint, 높이 실측(137편), 해시 이동, 고친 글 렌더, 절 밖 h2 점검을 통과했다.

## 글 머리 큰 그림 14차: 2권 4부 13~18장 (2026-12-26)

- 범위: 13~18장의 장 흐름 그림, 부 그림, 글 24편(AI 7·HW 17)의 글 머리 큰 그림(절 1:1), 본문 절 머리 그림, 평서체 전환.
- 17장 흐름의 표지를 "센터 운영"으로 바꿨다. `dc-liquid-cooling-building-retrofit`은 390px에서 머리말이 세 줄이 되어 제목을 줄였다.
- 검수: 감사 전체, 빌드, eslint, 높이 실측, 해시 이동, 고친 글과 목차 렌더, 절 밖 h2 점검을 통과했다. 2권 목차 렌더는 한 번 시간 초과가 나 단독으로 다시 돌려 문제 0을 확인했다.

## 글 머리 큰 그림 15차: 3권 에이전트 1~16장 (2026-12-26)

- 범위: 권·부·장 흐름 그림, 글 머리 큰 그림(절 1:1), 본문 절 머리 그림, 평서체 전환.
- 검수: 감사 전체(계산 설명 1건은 연습문제 답의 곱셈식을 중간값으로 나눠 고침), 빌드, eslint, 높이 실측(177편), 해시 이동, 고친 글과 목차 렌더, 절 밖 h2 점검을 통과했다.
- 여러 글이 함께 쓰는 위치 그림을 평서체로 바꿨다. 이를 쓰는 곁가지 7편(MCP 3편, multi-agent-implementation, agent-frameworks, agent-runtime-selection, llm-guardrails-and-output-validation)은 다음 커밋에서 본문을 같은 체로 맞춘다.

## 글 머리 큰 그림 16차: 1권 곁가지 62편과 3권 곁가지 7편 (2026-12-26)

- 범위: 글 머리 큰 그림(절 1:1), 본문 절 머리 그림, 평서체 전환. 1권 장 흐름 그림에는 곁가지 칸을 점선으로 더했다.
- 곁가지 글의 위치(입력·맡은 일·출력)는 장 장면이 아니라 `flow/ai-branches.ts`에 둔다. 글 머리 위치 띠와 article-head 감사가 이 원장을 읽는다.
- 390px에서 제목이 세 줄이던 두 편(`moe-routing-and-load-balancing`, `imitation-learning-and-policy-generalization`)은 제목을 줄였다.
- 검수: 감사 전체, 빌드, eslint, 높이 실측(246편), 해시 이동, 렌더, 절 밖 h2 점검. 실측·렌더에서 걸린 4편은 고친 뒤 다시 통과했다.

## 2권 그림의 장 번호 정정 (2026-12-26)

- 2권 그림 표지·설명·주석이 책 전체를 이어 센 번호(32~49장)를 써서 화면 머리말의 권별 번호(2권 1~18장)와 어긋났다. 57개 파일 162곳을 권별 번호로 바꿨다. GPU·사진·프레임 장수를 센 "장"은 그대로 두었다.

## 글 머리 큰 그림 17차: 2권·3권 곁가지 87편 (2026-12-26)

- 범위: 2권 40편과 3권 47편(16차에 넣은 7편을 합치면 3권 54편)의 글 머리 큰 그림, 절 머리 그림, 평서체 전환. 곁가지 위치는 `flow/ai-branches.ts`, 장 흐름의 점선 곁가지 칸은 `flow/ai/chapter-branches.ts`에 둔다.
- 2권 13장 흐름은 본편 칸 간격을 좁히고 낮은 상자에 곁가지 두 편씩 묶었다.
- 복습 절이 있는 6편과 2절 구성 글 1편에 절 머리 그림을 더했고, 서버 글 2편은 절 컴포넌트를 직접 가져오게 바꿨다.
- 검수: 감사 전체, tsc, 빌드, eslint, 높이 실측, 해시 이동, 렌더, 절 밖 h2 점검(333편 0건). 걸린 항목은 고친 뒤 다시 통과했다.
- 남은 것: 4권 통합. `ai/prompt-engineering` 같은 "더 읽기" 글의 큰 그림 누락은 4권 뒤 목차 대조로 확인한다.

## 글 머리 큰 그림 18차: 4권 93편 (2026-12-26)

- 범위: 4권 본문 글의 글 머리 큰 그림, 절 머리 그림, 평서체 전환과 권·부·장 흐름 그림. `training-pipeline` 장의 곁가지 7편은 위치 원장과 점선 칸으로 표시했다.
- 검수: 감사 전체, tsc, 빌드, eslint, 높이 실측(426편), 해시 이동, 렌더 95화면, 절 밖 h2 점검(426편 0건).
- 남은 것: 1권 6부 부 그림, "더 읽기" 글의 큰 그림 누락 대조.

## 19차 (2026-12-27): 4권 더 읽기·사례 76편
- 글마다 큰 그림(절 하나에 장면 하나), 절 첫 그림, 평서체, 곁가지 위치(`flow/ai-branches.ts`), 장 그림의 점선 곁가지 칸(4권 17개 장).
- 원문 대조 지적 600건 확인. 복원 1곳, 본문 정정: laya T 적용 순서, 온톨로지 그림 설명의 기대 답, prompt 그림 평균 84%, 양자화 장면 이름, LoRA 규모 절 수치 설명, sub-4bit 장부 2곳, dinov3 "다음 글" 안내, continual 장부 방향, adaptive 상태 이름(WAITING).
- 고치지 않고 남긴 것: continual-learning TTA·cadence 설명의 내부 어긋남, 라이선스 9절 "여섯 라이선스"(3절 표는 다섯), few-shot 그림의 "mixed" label.
- 확인: 감사 21종, tsc, build, eslint, 큰 그림 실측 502, 해시 이동, 렌더 113 + 정정 10, 절 밖 제목 0.

## 20차 (2026-12-27): 19차에서 남긴 세 곳 대조
- continual-learning: TTA 설명 두 곳이 내부 모순(재학습 필요 서술과 어긋남, parameter 갱신 누락)이라 본문·그림·장부를 고쳤다. 근거 TENT arXiv 2006.10726 §3, 증거 `.ops-logs/plain/continual-learning-foundations.left-check.md`.
- 라이선스 "여섯": 3절의 다섯에 4절 Gemma 4를 더한 수라 모순은 아니었고, 어느 여섯인지 밝혔다.
- few-shot "mixed": 허용 label 집합을 둘로 선언한 곳이 없어 모순이 아니다. 고치지 않았다.
- 확인: 감사 21종, tsc, eslint, build, 두 글 렌더.

### AI 두 글의 절 도착 위치와 구조 재검토 (2026-12-27)

- `ai/motif-3-architecture`의 근거 절에서 제목 바로 아래에 그림을 놓고, 긴 제목을 줄였다. 토큰 하나가 쓰는 매개변수, 잔차 경로 네 개, 교사 모델 일곱 개를 [기술 보고서](https://arxiv.org/html/2608.09119v1)와 대조했다. 구성 요소 실험에서 나온 9.2%의 의미를 완성 모델의 점수와 구분했다. 문장 호흡 재검토 대상에서 빠져 이 글의 예전 예외 항목을 삭제했다.
- `ai/vector-search-and-ann-indexes`에서 검색어 하나가 문서 하나에 도달하는 과정을 다섯 장면으로 확인했다. 구역 1,000개의 중심과 구역 열 곳의 문서 10,000개를 비교하면 11,000회다. 벡터 하나는 768 × 4바이트이고 압축 부호 여덟 개는 8바이트다. 이 수치는 거리 비교 횟수와 벡터당 공간을 설명한다. 첫 장면을 동작 줄이기 설정에서도 표시하고 다섯 장면을 320·360·390·430·768·1440px에서 대조했다.
- 질문과 절 순서가 유지돼 두 편 모두 기존 구성으로 뒀다. 공개 글 1,150편의 구조 및 문장 호흡 검사에서 추가 검토 항목이 0건이었다. 글 머리 556편, 4,370개 장면을 대상으로 원장 및 위치 검사와 공통 테스트 43개를 통과했다. 배포 전 브라우저 검수는 별도로 계속한다.

## 21차 (2026-12-27): cloud 책 목차와 1장
- cloud 책 4권 13장 54편의 목차(`src/content/book-toc/cloud.ts`)와 책·권·부·장 그림, 곁가지 2편을 넣었다. 글 원장·분기 원장은 category를 가리지 않게 고쳤다.
- 1장 4편(자격 로드맵, 책임·리전, ID·접근, 네트워크 요청 경로): 글 머리 큰 그림(장면=절), 절 머리 그림, 평서체.
- 확인: 감사 21종, tsc, eslint, build, 큰 그림 실측·해시 이동(두 폭), cloud 글 4편·권 화면 4개·AI 표본 2편 렌더. AI 전편 렌더는 다시 돌리지 않았다.
- 남김: 카탈로그 일부(`content/cloud/index.ts`, `articles.ts`, `category-reading-paths.ts`)는 DVA-C02, 글 데이터는 DVA-C03이다. AI-200 학습 안내 링크가 두 곳에서 다르다(`ab-200`/`ai-200`). 실서비스 실습은 하지 않았다.

## 22차 (2026-12-27): cloud 2장·3장
- 2장 3편(컴퓨트, 저장소·DB, 신뢰성·관측·IaC), 3장 6편(커널·프로세스, cgroup·namespace, VFS·fsync, 네트워크, 관측, SRE): 글 머리 큰 그림(장면=절), 절 머리 그림, 평서체.
- 원문 대조로 고침: cgroup 글의 throttled_usec 값(CPU별 run queue 합이라 4배)·Ambient 조건·파일 capability 직접 실행 조건, SRE 글의 호출 시각·타이머 줄 수·조각 수. 증거 `.ops-logs/plain/*.left-check.md`. 파일 capability 조합은 원문 추적만 했고 런타임에서 실행해 보지는 않았다.
- 판단 남김: SRE 글에서 "4시간 뒤 가득 찰 디스크"를 3·4절은 ticket, 11절은 호출 예외로 적는다. 원문으로 한쪽을 정할 수 없어 고치지 않았다.
- 확인: 감사 21종, tsc, eslint, build, 큰 그림 실측·해시 이동(두 폭), 9편 렌더.

## 23차 (2026-12-27): cloud 4장
- 장애 지도, 메모리·OOM, 디스크·inode, 프로세스·신호, TCP, systemd 6편: 글 머리 큰 그림(장면=절), 절 머리 그림(복습 절 포함), 평서체.
- 확인: 감사 21종(수정 뒤 관련 감사 재실행), tsc, build, 큰 그림 실측·해시 이동(두 폭), 6편 렌더.

## 24차 (2026-12-27): cloud 5장~9장
- 쿠버네티스, 네트워크, 서버 인수·운영까지 21편: 글 머리 큰 그림(장면=절), 절 머리 그림, 평서체. netops-map 카드의 절 제목 표기도 새 제목에 맞췄다.
- 원문 대조로 고침: L4/L7 상태 확인의 최악 시간(17s/21s)과 502→500, 네트워크 장비·광 모듈 숫자, PVC StatefulSet 강제 삭제 전제, Pod 7번째 재시작 14s, rollout 새 Pod 수.
- 확인: 감사 21종, tsc, eslint, build, 큰 그림 실측·해시 이동(두 폭), 21편 렌더. 390 첫 화면 1px 초과 2편은 카탈로그 제목을 줄여 다시 재었다.

## 25차 (2026-12-27): cloud 10장~13장, SRE 교정
- 배포 변경, 운영 4편, 자격 시험 경로까지 14편: 글 머리 큰 그림(장면=절), 절 머리 그림, 평서체. `prediction-questions` 절은 장면 없이 절 머리 그림만 둔다.
- SRE 디스크·소진율 글: 예시 수치는 두고, 그 수치로는 1h/5m 호출이 울리지 않고 6h/30m은 평소부터 켜져 있음을 본문·그림·장부에 바로 적었다(별도 가정 예를 더함). ticket 판단은 Google 규정이 아니라 글의 판단으로 적었다.
- 확인: 감사 21종, tsc, build, eslint, 큰 그림 실측·해시 이동(두 폭), 15편 렌더.

## 26차 (2026-12-27): 자격 시험 표기 정정
- 현행 시험 표기를 DVA-C03으로 바꾸고 C02는 마지막 응시일(11월 30일)만 남겼다. AI-200 학습 가이드 링크를 `ai-200`으로 통일하고 학습 장부의 데이터 영역 비중을 30–35%로 고쳤다.
- 남김: 통일한 `ai-200` 주소는 지금 10월 7일 개정 전 판(25–30%)을 보여 준다. 30–35%는 `ab-200` 주소의 "as of October 7, 2026" 요약에서 확인했다. DVA의 "12월 1일 제공 시작"은 AWS 블로그에서 확인하지 못했다.
- 확인: 감사 21종, tsc, build, eslint, 실측·해시 이동, 자격 글 8편 렌더.

## 27차 (2026-12-27): 전자공학 22편
- 회로·반도체·소자·임베디드 22편에 글 머리 큰 그림, 절 첫 그림, 평서체를 적용하고 분류별 글 원장 4개를 등록했다.
- 통합 때 고침: 임베디드 일정 글의 ShortExplainer import, 도핑 글의 빈 공간 과다 장면, MOSFET 글의 겹친 그림 id(el-fet-*), 짧은 연결 설명 4개, MOS 전하량 1.7265×10⁻¹³ C, 바뀐 제목의 구조 검토 지문.
- 두 글이 함께 쓰는 연결 설명 5개는 먼저 적용한 글의 문장을 남겼다(뜻은 같다).
- 확인: 빌드, eslint, 실측, 해시 이동, 22편 렌더 통과. 감사 21종 가운데 prose 1건(ai/motif-3-architecture 설명 호흡)은 별도 사본의 583043b4a에서 고쳤고 다음 merge로 들어온다.

## 28차 (2026-12-27): 목차 커밋 1–11번과 12번 반영
- after-upper 1–11번을 차례로 적용했다(73f317600). SaaS와 클라우드가 다르게 고친 공유 연결 설명 1곳은 먼저 반영한 클라우드 문장을 남겼다.
- 확인: 73f317600에서 감사 21종과 정적 빌드 통과. 목차의 브라우저 확인은 별도 사본(books-joined) 결과를 따르며 여기서 다시 재지 않았다.
- 12번 28c4a5970(경제 8·금융 6·P2P 5편)을 fast-forward로 반영했다. 검사 근거는 별도 사본의 check-19 기록이며 메인에서는 역사 통합 검사 때 함께 다시 확인한다.

## 29차 (2026-12-27): 역사 51편
- 증언·기록 숫자·자료 추론·세계사·경제사 51편을 평서체로 다시 쓰고 글 머리 큰 그림과 절 그림을 1:1로 붙였다. 원문 대조에서 확인한 오류는 고쳤고, 확인하지 못한 항목은 값을 그대로 두었다.
- 확인: 감사 21종, 타입 검사, 정적 빌드, 51편의 높이·절 이동·화면 검사. 360·390px에서 참조 버튼 폭이 1px 달라져 줄바꿈이 바뀐 6편은 spec id 7개를 줄여 다시 통과시켰다.
- 글 머리 감사는 펼쳐 넘기는 data, 지역 data 상수, LessonSection, data.sections.map 뒤에 덧붙인 절도 읽게 했다.

## 30차 (2026-12-27): 철학 36편
- 논증·지식·윤리·정치·과학·언어·주제·전통·철학사 36편을 평서체로 쓰고 글 머리 큰 그림과 절 그림을 붙였다. 분류 설명 9곳도 평서체로 고쳤다.
- 확인: 타입 검사, 정적 빌드, 36편 높이·절 이동·화면 검사. consent 글은 점이 글자를 덮던 경로를 고쳐 다시 통과시켰다.
- 13–19번 반영분은 감사·빌드와 대표 화면 검사를 마쳤다. 원문 의심 항목의 교정은 다음 커밋에서 한다.

## 31차 (2026-12-27): 정치·법 18편과 원문 교정
- 헌법·형법·분쟁·선거·통치·법체계·사법·정치체 18편을 평서체로 쓰고 글 머리 큰 그림과 절 그림을 붙였다.
- 철학·정치·법의 사실 오류와 글 안 어긋남을 고쳤다. 법조문(민법 249·389·396·761조, 공직선거법 189조)은 법령 원문으로 대조했다. 확인하지 못한 항목은 고치지 않았다.
- 확인: 감사 21종, 타입 검사, 정적 빌드, 21편 높이·절 이동·화면 검사.

## 32차 (2026-12-27): 반영분 20–27번 통합 검사
- 가속기·GPU, 기업 재무와 파생상품, 정보보호 묶음 68편을 차례로 반영했다. 충돌은 연결 설명 파일 1곳이며 확인된 해결본을 썼다.
- 확인: 감사 21종, 타입 검사, 바뀐 소스·스크립트 572개 ESLint, 정적 빌드, 68편 높이·절 이동·화면 검사.

## 33차 (2026-12-27): 반영분 28–32번 통합 검사
- GPU 명령·메모리·CUDA, 점포·토지, 보험·의료·위험, 제도 생활 30편을 차례로 반영했다. 충돌 없음.
- 확인: 감사 21종, 타입 검사, 바뀐 파일 ESLint, 정적 빌드, 30편 높이·절 이동·화면 검사.

## 34차 (2026-12-27): 블록체인 책 목차 (반영분 33번)
- 7권·19부·47장 목차와 흐름 그림을 반영했다.
- 확인: 감사 21종, 타입 검사, 바뀐 파일 ESLint, 정적 빌드, 책 목차 두 화면, 등록된 블록체인 글 7편 표본의 높이·화면 검사. 글 전체 검사는 노트북의 확인 기록을 따른다.

## 35차 (2026-12-27): 정치·법 그림의 좁은 화면 교정
- 휴대폰에서 4.3–5.6px로 줄던 그림 5개를 좁은 세로 배치로 바꾸고, 거부권 그림의 겹침과 잘림을 고쳤다.
- 확인: 감사 21종, 타입 검사, 바뀐 파일 ESLint, 정적 빌드, 네 글의 높이·절 이동·화면 검사, 390px 그림 글자 최소 7.5px.
- 남음: 공용 단계 그림(StepViz)은 장면마다 높이가 달라진다(좁은 화면 최대 약 50px).

## 36차 (2026-12-27): 단계 그림의 높이 고정
- 공용 단계 그림(StepViz)은 모든 단계의 설명을 한 칸에 겹쳐 가장 긴 설명에 높이를 맞추고, 그림 영역은 같은 너비에서 본 가장 큰 높이를 유지한다. 권력 지수 그림의 휴대폰 도면 높이도 맞췄다.
- 확인: 감사 21종, 타입 검사, ESLint, 정적 빌드, 네 글 화면 검사. 표본 9개 그림의 360·1440px 버튼 이동은 1개만 남았다.
- 남음: 그림 내용이 뒤 단계에서 커지는 경우는 처음 넘길 때 한 번 움직인다(표본의 GPU MSM/NTT 그림, 최대 143px).

## 37차 (2026-12-31) 글의 위치와 절로 내려가는 그림

- 앞선 공개본과 같은 1,150편을 대상으로 삼았다. 글마다 전용 그림을 둔 범위가 878편에서 1,082편으로 늘었다. 204편에 1,390개 장면을 더했다. 기존 두 글의 절도 하나씩 보완해 장면과 연결된 본문 절이 7,365개에서 8,757개가 됐다. 나머지 68편에는 장의 위치 그림만 있다.
- 첫 화면에서 상위 장의 흐름을 펼쳐 현재 글, 앞에서 받은 내용, 다음에 넘기는 내용을 함께 보여 준다. 그 아래 글의 그림은 한 장면이 본문 주절 하나를 가리킨다. 독자가 장면에서 절로 내려가면 제목과 첫 그림이 나오고 뒤로 가면 선택한 장면으로 돌아온다.
- AI 454편의 주절 3,340개를 등록 목차와 대조한다. 복습과 참고 자료로 따로 확인한 부록은 주절 수에서 분리했다. 도입 단락을 포함한 본문 순서와 장면 번호, 절 제목을 각각 확인한다. 제목을 통째로 검색했을 때는 일부 단어가 겹치는 앞 절보다 제목이 일치하는 절을 먼저 표시한다.
- 책 4권 94장의 주 글과 보충 글을 대조했다. 같은 장에서 선택한 그림으로 돌아오는 길, 앞뒤 글을 오가는 길, 기존에 공유된 본문 주소도 검사한다.

## 38차 (2026-12-31) 작은 화면과 키보드로 그림 읽기

- 격자에 각 장면의 값과 상황을 설명하는 이름을 붙이고 휴대폰에서 마지막 행까지 보이게 했다. 계약 그림에서 기준액의 눈금과 비용 표식을 같은 축에 맞추고 vLLM 그림에서는 토큰 칸 사이의 여백까지 계산했다.
- ORPO의 첫 설명에서 제목과 겹치던 문구를 줄였다. 단계 단추 위에서 Enter나 스페이스바를 누르면 그 단계를 선택한다. 방향키로 다른 단계를 고르면 초점도 그 단추로 이동한다.
- 절 그림에서 독자가 스크롤로 읽을 위치를 정하고 끝 장면까지 갔을 때 반대쪽 화살표로 초점을 넘기며 화면이 다시 움직이던 문제를 고쳤다. 글 머리에 키보드로 처음 진입했을 때는 위치와 질문을 보이게 하는 동작을 유지한다.
- Chromium과 WebKit에서 320px, 390px 두 폭의 DPO 그림을 같은 방식으로 움직였다. 수정 전에는 문서가 각각 148px, 90px 움직였고 수정 뒤에는 두 브라우저에서 모두 0px였다. 토크나이저와 BERT의 키보드 이동, 터치, 자동 재생, 폭 전환도 함께 검사했다.

## 39차 (2026-12-31) 토크나이저의 첫 절과 그림으로 돌아가는 길

- 작은 화면에서는 토크나이저 첫 절에 들어가면 원문 한 줄만 보이고 다섯 단계가 숨었다. 이제 원문, 정규화, 경계, 번호 찾기, 완성을 세로로 놓는다. 넓은 화면에서는 같은 변환을 왼쪽에서 오른쪽으로 읽는다. 단계를 선택하면 그 값과 규칙을 함께 보여 준다.
- 글 머리 그림의 상자와 이름을 짝지어 모든 쌍이 무대 안에 있는지 검사한다. 토크나이저 첫 절에서는 다섯 단계의 이름과 값이 모두 보여야 한다. 원문만 남거나 결과 칸의 가장자리만 걸친 예를 검사에 넣었다.
- 절 이동 버튼에서 Enter를 누르고 곧바로 Tab을 눌러도 그 절에서 읽기를 잇는다. 주소가 바뀌자마자 뒤로 가거나, WordPiece와 BPE를 거친 뒤 두 번 돌아가도 처음 선택한 장면과 단추를 되찾는다. WebKit이 앞에서 받은 파일을 재사용해도 본문을 기다리는 동안 누른 Tab을 검사하도록 요청을 구분했다.
- 639px에서 640px로 넓힐 때 브라우저가 줄바꿈으로 스크롤을 보정해도 선택한 단추가 화면에 남는다. 이미 다음 절을 읽고 있거나 새 입력을 시작한 독자는 이전 그림으로 돌려보내지 않는다.
- 정적 서버가 목차 주소 끝에 붙이는 빗금을 허용한다. 주소의 권과 장, 절은 여전히 일치해야 한다.

## 40차 (2026-12-31) 그림에서 읽는 수와 단위

- 네 권의 책에서 글 머리 그림 28편과 장 그림 1곳을 다시 읽고 고쳤다. 장면 순서와 연결된 절은 유지했다. 삼중 손실 그림에는 두 거리의 기준이 되는 사진을 표시했다. LoRA의 랭크를 높인 예에서는 손실이 더디게 줄어든다는 점을 밝혔다.
- 같은 두 사람이 내린 합격·불합격 판정으로 일치 건수를 셌다. 종전 예시에서 두 사람의 합격 수가 70건과 60건이면 일치 건수는 항상 짝수이므로 100건 중 85건은 성립하지 않는다. 새 예시는 두 사람 모두 합격 115건, 첫째만 합격 25건, 둘째만 합격 5건, 모두 불합격 55건이다. 200건 중 170건이 일치한다. 관측 일치율 0.85와 우연 일치율 0.54로 구한 카파는 약 0.67이다. 별도 연습문제의 100건은 그대로 두었다.
- [Dreamer 4 원문](https://arxiv.org/html/2509.24527v1)에서 프레임마다 순전파를 4회 하고 Minecraft에서 공간 토큰 256개를 쓴다는 점을 확인했다. 네 번에 걸쳐 누적 1,024토큰을 처리한다. 본문과 두 그림, 계산 과정, 복습과 정답에서 두 단위를 구분했다.
- [V-JEPA 2 표 3](https://arxiv.org/html/2506.09985v1)에서 두 방식의 반복 횟수는 10회로 같다. 회당 표본이 800개와 80개이므로 행동 하나에 걸린 16초와 4분을 각각 8,000개와 800개로 나눴다. 후보당 2ms와 300ms는 묶음 처리 시간을 후보 수로 나눈 비교용 값이다.
- 글 머리 그림에서 상자와 이름, 수치의 일부가 가려지는 예를 검사에 넣었다. WebKit에서 같은 문서의 시작 시각이 약 1ms 차이 난 경우가 있어 문서 이동과 앱 내 이동을 판별할 때 실제 Document 객체와 문서 요청을 확인한다.

## TIPS 사례 재검토 (2026-12-31)

- 독자가 운영사의 판단과 정부 지원 절차를 구분할 수 있도록 질문과 사례를 순서대로 대조했다. 예시의 수치가 있는 막대 11개의 비율을 확인했다. 간접 지원액을 알 수 없는 경우에는 금액을 추정해 막대 길이로 표현하지 않는다.
- 목차 10절과 복습을 제외한 절 첫 그림 9개, 그림 안의 33장면을 대조했다. 새 개념 7개, 연습문제 10개, 정답 항목 34개, 근거 8개를 확인했다. Chromium과 WebKit의 390px 및 1440px 화면에서 예시를 끝까지 넘기고 문제와 근거 목록을 확인했다.

## 41차 (2026-12-31) 읽던 위치와 그림 단추

- 돌아온 글의 본문이 아직 열리지 않았을 때 검색 결과를 누르기만 하면 원래 위치를 보존한다. 휠로 본문을 옮기거나 Home으로 맨 위에 갔다면 새로 읽은 곳에서 이어 간다. 브라우저가 휠 입력을 알리기 전에 화면을 옮기는 경우도 검사한다.
- SupCon을 설명하는 그림 네 개는 각각 처음부터 가장 높은 장면이 들어갈 자리를 잡는다. 다른 그림에서도 단추를 누른 동안에는 뒤늦은 높이 측정을 미룬다. 누름과 뗌 사이에 높이 측정이 시작되는 조건을 만들어 클릭 횟수와 다음 장면, 측정 재개를 확인한다.
- 백업과 복구 글에서 마지막 눈금은 오후 1시 30분에 그대로 두고 글자를 시간축 안쪽에 맞췄다. 정오를 표시하는 세로선은 숫자 위에서 끝난다.
- 작은 화면을 검사할 때 요청한 주소와 응답 주소, 화면이 열린 뒤의 주소, 글 식별자, 배포 파일과 브라우저 종류를 기록해 대조한다. 첫 화면 검사와 절에 도착한 뒤의 검사는 각각 집계한다.

## 42차 (2026-12-31) 좁은 화면에서 그림의 숫자 읽기

- 글 10편에서 화면 폭이나 글꼴에 따라 도표의 첫 숫자, 마지막 단위, 요청 흐름의 일부가 잘렸다. 학습률 그림을 함께 쓰는 네 편을 더해 14편을 확인한다. 이 기록은 그림과 이동 경로를 다룬다.
- 같은 다섯 묶음의 점수를 비교할 때 모바일에서는 표에 값과 점을 함께 놓는다. 짝을 뺀 값은 셋째 묶음에서만 음수이고 평균은 0.0034다. 타이머에서는 세 번째 목표 시각과 실제 시작 시각을 두 방식으로 나눠 읽을 수 있다. 혼합 어텐션 그림은 두 종류의 층이 각각 얼마나 저장하는지도 글로 보여 준다.
- 티켓 생성 예에서는 한 요청이 지나가는 경로와 재시도에도 남는 작업 ID를 구별한다. 좁은 화면에서 같은 메시지가 stdio와 HTTP 중 한 경로를 택하는 모습, 권한 검사와 기존 영수증 조회가 보이게 했다.
- 짝 비교와 타이머 두 편은 정적 본문을 시험 생성해 두 엔진과 다섯 화면 폭에서 읽었다. 동작 줄이기를 켜고 방향키로 처음부터 끝까지 갔다가 돌아오는 과정에서 재생 단추 위치도 확인했다. 두 글의 원래 질문, 절 순서, 계산 예는 유지했다.
- 읽던 위치를 검사할 때는 도착한 글의 제목과 실제 본문이 함께 보이는지 확인한다. 지연시킨 페이지가 이전 글과 같은 절 이름을 쓰는 경우와 글꼴이 늦게 준비되는 경우도 따로 확인한다.

## 43차 (2027-01-01) 앞에서 구한 값이 다음 단계로 가는 과정

- 벡터 덧셈, 행렬 곱, 토크나이저에서 같은 입력을 끝까지 추적한다. 본문에 있는 수와 문자를 그대로 사용한다.
- 벡터의 시작점을 바꿔도 이동량이 같은지, 같은 행과 열로 구한 수가 알맞은 칸에 들어가는지, 어휘표에서 찾은 세 번호가 시작과 끝 번호 사이에 남는지 확인한다.
- 참고한 [머신러닝을 위한 수학 1강 1부](https://www.youtube.com/watch?v=HMK4zAJvmss)의 4분 47초부터는 좌표판에 이동 경로를 이어 그린다. 17분 56초부터는 답을 놓을 자리를 먼저 보여 주고 곱셈 결과를 한 칸씩 쌓는다.
- 실선 화살표가 모든 칸을 한 번씩 이어 주면 출발점부터 한 칸씩 밑줄을 긋는다. 글 머리 8,757장면 가운데 501편의 2,790장면이 여기에 해당한다. 점선, 순환, 합류, 갈림길, 신호마다 시차를 둔 그림은 원래 관계를 유지한다. 재생 중에 멈추면 선 위의 신호도 멈춘다.
- 벡터 (3,4)에 (−1,2)를 더할 때 둘째 화살표의 꼬리와 끝을 함께 옮긴 뒤 가로와 세로를 읽는다. 행렬 곱에서는 앞에서 채운 칸을 유지한 채 다음 열을 고른다. AB에서 BA로 바꿔도 선택한 칸은 같다. 두 그림을 담은 글에 정적 읽기 본문도 추가했다.
- ‘Ａ각!’을 정규화한 뒤 세 글자 밑에 각각 10, 20, 30을 놓고 양 끝에 1과 2를 붙인다. 바이트 병합에서는 ‘안’의 EC, 95, 88을 제자리에 둔 채 경계만 없앤다. 병합 규칙을 적용할 수 없는 경우와 나란히 놓고 본다.
- 10×10 어텐션 마스크에서 55칸 중 27칸만 남긴 뒤 0번 열에서 빠진 7칸을 표시한다. 창만 보는 층과 전체를 보는 층은 같은 눈금에 나란히 그렸다. 640px에서 계산량을 적은 열이 좁아 격자가 밀려나던 문제도 고쳤다.
- 절에서 돌아올 때 화면 폭이 달라졌다면 원래 누른 단추가 가려진 만큼만 화면을 옮긴다. 처음 폭으로 돌아와 같은 경로를 한 번 더 거치면 처음에 읽은 위치가 보인다.
- Chromium과 WebKit에서 행렬의 네 칸을 채우고 되감는 과정, 어휘표와 바이트 경계, 좌표와 격자의 위치를 대조했다. 행렬을 곱하는 두 순서에서 각각 정수 좌표 289쌍에 대해 두 규칙을 따로 적용한 값과 완성한 표로 계산한 값이 같았다.
- 휴대폰을 가로로 쥐면 왼쪽에 장의 흐름과 재생 단추를 놓고 오른쪽에 글 전체의 그림을 놓는다. 절 제목으로 이동하면 제목 아래에서 그림의 첫 낱말이나 수가 보이는지 확인한다. 568×320에서 장면 설명이 길면 마지막 줄은 내려서 읽는다.

## 44차 (2027-01-01) 계산을 끝낸 자리와 다음 장면

- 행렬 곱의 합을 식에서 먼저 밝힌 뒤 답을 적을 칸에서 같은 수가 나타나게 했다. 다른 빈칸을 가로지르며 답을 잘못 짚던 구간을 없앴다.
- 글 머리의 진행 막대가 직전 장면의 시간을 쓰던 문제를 고쳤다. 볼록성 글의 3~5번 장면은 15초, 6.2초, 15초다. 4번 장면이 끝날 무렵 41%에 머물던 막대가 이제 장면이 바뀔 때까지 찬다.
- 처음부터 동작 줄이기를 켜 뒀을 때는 설정을 풀어도 직접 재생하기 전까지 기다린다. 재생을 누르면 ‘Ａ각!’에서 임베딩까지 네 칸을 차례로 짚는다. Chromium과 WebKit에서 설정 변경과 일시정지, 실제 장면 전환 시간과 막대의 진행률을 `scripts/check-reading-motion.mjs`로 확인했다.
- AI·GPU·클라우드 22편의 위치 그림에서 입력과 출력을 짧게 썼다. FFT의 표본 네 개가 회전별 합 네 개로 바뀌고, 서버 요청을 처리할 작업의 상태와 CPU 몫이 다음 글의 입력이 된다. 전체 수치는 본문의 같은 계산에 남겼다.
- 글의 그림과 장의 그림 모두 재생 단추와 장면 번호가 보이게 배치했다. 높이 320px인 가로 화면은 장면 제목이 두 줄 이상이어도 첫 줄이 온전히 보이는지 검사한다. 세로로 짧은 화면은 벡터·어텐션·토큰 번호·바이트 병합 그림의 제목 둘레를 줄여 단추를 같은 화면에 놓았다.
- 강조한 칸은 1.25 굵기의 테두리를 유지하고 왼쪽 위에 작은 표식을 붙였다. 장면에 지정한 칸과 표식이 같은지, 글자와 기호가 잘리지 않는지 검사한다.

## 45차 (2027-01-01) 앞에서 구한 수로 다음 값을 예측하기

- 합성함수, 연쇄법칙, 야코비안 세 글을 그림이 있는 절에서 서로 오갈 수 있게 했다. 2에서 시작해 7과 49를 얻는다. 입력을 0.01 늘리면 중간값이 0.03 늘어난다. 출력의 변화 예측은 0.42이고 실제 변화는 0.4209다. 입력 둘의 합과 곱에서는 같은 두 변화량을 각 행에 넣는다. 곱의 오차 −0.0002를 두 변화량의 곱으로 확인한다.
- 방향미분에서는 기울기를 고정한다. 첫 방향에서 수선의 길이 1.4와 원점에서 수선의 발까지의 거리 4.8을 따로 읽는다. 방향이 반대일 때의 부호, 입력별 변화율과 현재 좌표, 작은 변화에 대한 예측과 실제 증가량도 구분한다.
- 토크나이저의 ‘Ａ각!’을 재생하면 아직 거치지 않은 칸에는 질문이 남는다. BPE 예에서는 단어 경계를 넘지 않고 병합할 때마다 빈도를 다시 세면 4회, 3회, 2회가 된다. ‘▁안녕’의 분할은 점수 표에 출발점을 적고 3에서 0까지 거꾸로 따라간다. 어휘표만 바꿨을 때 모델의 42107번 행이 그대로인 이유를 설명한다.
- 최근 창에 자기 자리를 넣을 때 길이 32,768인 문맥에서 8층 뒤에 닿는 7번과 9층 뒤에 닿는 0번을 확대했다. 순환 버퍼에 토큰 0~6을 하나씩 넣고 물리적인 저장 순서와 읽는 순서를 비교한다. 층별 저장량은 전체를 읽는 다섯 줄을 고정한 채 다른 25개 줄만 줄인다. Gemma 3 보고서의 그림 5와 6, 이 글에서 가정한 KV 캐시 비율의 분모를 구분했다.
- 계산 중에 멈추면 남은 장면 시간과 움직이던 숫자를 함께 보존한다. 앞서 구한 49는 새 값 49.4209가 나타나기 전에도 남는다. 창을 줄인 25개 줄은 동작 줄이기 설정에서 지연 없이 바뀐다. 매 장면의 마지막 값까지 확인하고 나면 자동으로 멈춘다.
- 개발 화면에서 13개 그림의 63단계를 검사했다. Chromium에서 여섯 화면 크기로 칸과 버튼 위치, 키보드 왕복, 계산 결과와 세 글의 연결을 확인했다. Chromium과 WebKit 두 엔진에서 도중에 멈추고 다시 재생했다. 재현 검사는 `scripts/check-worked-examples.mjs`와 `scripts/check-calculation-pause.mjs`로 나눴다. 두 검사에 `--base`로 미리보기 주소를 넘긴다. WebKit은 `--webkit`을 더한다.

## 46차 (2027-01-01) 그림에 있던 수를 식에 대입하기

- 합성함수에서는 2를 세 배 하고 1을 더해 얻은 7을 다음 줄에서 제곱한다. 연쇄법칙에서는 0.01 → 0.03 → 약 0.42를 따라간 다음 두 배율을 먼저 곱해 같은 값을 얻는다. 방향미분에서는 기울기의 길이 5와 단위 방향에 따른 변화율의 범위 −5부터 5까지를 구분한다. 야코비안은 합과 곱의 변화 예측이 각각 −0.01로 같아도 실제 곱의 변화에 −0.0002가 더 남는 이유를 보인다.
- 희소 어텐션에서는 한 행이 읽는 개수 w와 한 층에서 과거로 닿는 최대 거리 W를 구분한다. 현재를 포함해 4,096개를 읽으면 8층에서 최대 32,760칸을 이동한다. 32,767번에서 출발하면 7번까지 닿는다. 토크나이저에서는 병합 규칙을 하나만 적용할 때와 하나도 없을 때를 구분한다. 비터비 표에는 반올림 전 확률 0.01과 0.02를 다시 곱해 두 경로를 비교한다.
- 같은 본보기의 계산 24개를 해당 연산 밑에 놓았다. 수식과 연산 설명 사이에 겹치던 세로 여백을 정리하고 중괄호와 분수의 위아래가 잘리지 않는지도 검사한다. 구조와 본문 확인은 글 단위로, 공용 수식의 표시 검사는 화면 크기별로 구분한다.
- 개발 화면에서 7편의 수식과 연산을 Chromium으로 17개 폭에서 검사했다. WebKit에서 13개 그림의 63단계를 여섯 화면 크기로 조작했다. 최종 배포본의 수치·키보드·화면 검사는 별도 기록에 남긴다.

## 47차 (2027-01-01) 지금 보이는 계산까지만 진행하기

- 토크나이저에서는 처음에 다섯 단계를 펼쳐 놓는다. 재생하면 남은 칸의 값을 질문으로 바꾸고, 직접 다음 단계로 옮겨도 아직 고르지 않은 뒤쪽 칸은 질문으로 남겨 둔다. 설명은 토큰 번호가 놓일 자리를 먼저 묻는다.
- 13개 계산 그림은 실제 계산 영역이 상단 메뉴 뒤로 가리거나 화면에서 벗어나면 진행을 멈춘다. 조작부만 조금 보일 때도 같은 장면에서 이어 볼 수 있다. 390×800 개발 화면에서 Chromium과 WebKit으로 일시정지와 재생, 계산을 가리는 스크롤, 장면 직접 선택을 확인했다.
- 제곱 함수에서 실제 변화 Δf는 9.61−9=0.61이다. 접선을 따라 예측한 변화는 6×0.1=0.6이다. 등호가 붙은 줄에는 실제 변화를 쓰고 다음 줄에서 예측값을 더한다. 야코비안 표에서는 각 칸 위에 변화율을 두고 아래에서 입력별 기여를 계산한다.
- 가로 320px에서 글자 크기를 유지한 채 수식 안쪽의 좌우 여백을 줄였다. 개발 화면에서 AI 글 12편의 수식과 연산을 17가지 폭으로 확인했다. Chromium과 WebKit에서 각각 2,771건을 검사했다. 긴 수식을 자체 영역에서 가로로 읽는 다른 글과 이 표본을 구분한다.

## 48차 (2027-01-01) 계산이 끝난 자리에 다음 단계를 잇기

- [김유령의 수학 강의 4분 47초](https://www.youtube.com/watch?v=HMK4zAJvmss&t=287s)에서 화살표가 이어지는 순서와 [17분 56초](https://www.youtube.com/watch?v=HMK4zAJvmss&t=1076s)에서 행과 열을 짚고 결과 칸을 채우는 순서를 참고했다. 이 글에서는 같은 축과 표 위에 직접 계산한 수를 차례로 놓는다. 덧셈에서는 (3, 4)에 (−1, 2)를 이어 (2, 6)을 얻고, 행렬에서는 곱하는 순서가 바뀌면 무엇이 달라지는지도 따라간다.
- 합성함수에서 구한 49를 연쇄법칙의 출발점으로 쓴다. 한 변이 7인 정사각형의 가로와 세로를 0.03씩 늘린다. 띠 두 개의 넓이는 0.21씩이다. 모서리의 가로와 세로를 100배로 확대하면 예측에서 빠진 0.03 × 0.03이 보인다. 49 + 0.42 + 0.0009 = 49.4209로 돌아와 계산을 마친다.
- 토크나이저에서 같은 ‘안’을 병합 규칙에 따라 2토큰과 1토큰으로 나눈다. 같은 3바이트에서 시작해 글자 보존과 모델 비용까지 비교한다. [Kudo의 논문 3쪽](https://arxiv.org/pdf/1804.10959#page=3)에 따라 Unigram 학습에서 어휘를 줄일 때 말뭉치 전체의 로그 우도가 얼마나 줄어드는지 살핀다. ‘▁안녕’을 나누는 두 경로는 같은 비교 칸에 도착한다.
- [NSA 논문 10쪽](https://arxiv.org/pdf/2502.11089#page=10)의 설정으로 압축, 블록 선택, 최근 창을 같은 눈금에 그린다. 문맥 길이와 점수 순위는 예시다. 16개 중 항상 읽는 3개와 점수로 고른 13개를 모양으로 구별한다. 읽은 길이를 4,096에서 2,560으로 바꾸면 요약 수가 255에서 159로 바뀐다. [표 4의 디코딩 추정치](https://arxiv.org/pdf/2502.11089#page=14)는 순전파와 역전파의 측정값과 구분했다. 별도 복습 예제에서는 363,520 ÷ 2,621,440을 약 13.9%로 바로잡았다.
- 절 머리에서는 그림 뒤에 보이는 장면 단추부터 Tab으로 짚는다. 화면을 가로로 돌렸을 때도 계산이 실제로 보이는지 확인한다. 야코비안 표와 순환 버퍼, 층별 캐시의 현재 값과 설명을 보조 기술로 읽을 수 있게 했다.
- 개발 화면에서 일곱 글의 그림 57개에 든 269장면을 360·390·430·1440px로 검사했다. 320×568부터 1440×900까지 여덟 화면 크기에서 절 여섯 곳의 27장면을 Chromium과 WebKit으로 각각 216번 확인했다. 계산 그림 14개의 70단계와 공개 주소의 검사 결과는 배포 기록에 따로 남긴다.

## 49차 (2027-01-01) 휴대폰을 가로로 돌려도 첫 장면을 한눈에 보기

- 화면 높이가 280px일 때는 머리글과 여백을 빼면 그림에 232px이 남는다. 네 줄이 필요한 그림은 상자 중심 간격을 74px에서 62px로 줄였다. 화살표가 출발하고 닿는 곳, 선을 따라 이동하는 점, 상자 사이의 주석도 함께 옮겼다.
- 그림 왼쪽에서 지금 읽는 글이 앞 글에서 무엇을 받아 다음 글에 무엇을 넘기는지 읽을 수 있다. 짧은 화면에서는 ‘입력’과 ‘출력’을 값 옆에 놓는다. 재생 단추는 44px을 유지한다. 기본 글자 크기를 두 배로 키우면 상단 메뉴 높이도 한 줄에 맞춰 늘어난다.
- 글 1,082편의 8,757장면과 장 안내 그림 30개의 123장면에서 상자와 글자 위치를 계산했다. 개발 화면에서 긴 제목 61개를 560·568·640·667px 너비와 280px 높이로 열어 첫 장면을 확인했다. `node scripts/measure-article-head.mjs ai/tokenizer --base http://127.0.0.1:4291/blog --landscape`로 가로 화면 여덟 크기를 함께 잴 수 있다.

## 50차 (2027-01-01) 어텐션이 읽는 범위를 같은 눈금에서 비교하기

- 희소 어텐션 글에서 한 층을 더 지날 때 몇 칸을 거슬러 올라갈 수 있는지 살펴본다. 일곱 장면의 계산식을 같은 자리에 놓았다. 긴 계산이 나와도 독자가 보던 축이 밀리지 않는다.
- 층마다 기억하는 길이가 다를 때는 막대 30개의 시작점과 끝을 고정하고, 저장하는 만큼만 색을 채운다. 화면을 돌리면 모든 줄의 높이가 함께 바뀐다. 큰 글씨로 볼 때 막대를 놓을 폭이 부족하면 합계를 아래로 옮긴다.
- 압축, 선택, 최근 창은 같은 가로축을 쓴다. 질의가 바뀌어 읽은 토큰이 4,096개에서 2,560개로 줄면 경계 표시와 숫자가 함께 옮겨 간다. 숫자 셋을 한 줄에 넣기 어려울 때는 양 끝의 0과 4,096 아래에 현재 개수를 쓴다.
- 개발 화면에서 세 그림의 15단계를 화면 15가지와 글자 크기 세 가지로 검사했다. 휴대폰을 가로로 돌려 화면 높이가 320px보다 작아지면 앞뒤 글을 안내하는 부분의 줄 간격을 줄였다. Chromium과 WebKit에서 긴 제목 80개를 560×280, 568×280으로 열어 첫 장면을 확인했다.

## 51차 (2027-01-02) 계산식에서 두 경로를 따라가기

- 야코비안 글에서 합과 곱의 변화량을 예측하는 두 식을 번갈아 고를 수 있다. 식을 고르면 자동 재생이 멈추고 그 계산에 쓴 두 선이 입력에서 결과로 이어진다. 각 선에서 곱한 값과 둘을 더한 값을 함께 표시한다. 결과에 비중을 주고 반대로 따라가면 같은 네 선 위에서 x와 y에 대한 민감도를 구할 수 있다.
- 합성함수와 연쇄법칙, 벡터와 행렬, 토크나이저와 희소 어텐션 등은 글자를 두 배로 키워도 같은 단계의 숫자와 선을 비교할 수 있게 배치했다. 같은 계산판에서 앞뒤 단계로 이동할 때는 안쪽을 읽던 위치를 유지한다. 화면 폭이 좁으면 재생 단추를 세 개로 줄이고 출처 제목은 별도 줄에 놓는다.
- 글자를 키운 뒤 휴대폰을 가로로 돌리면 WebKit에서 세로 화면의 여백이 남아 어텐션의 계산식과 설명이 겹쳤다. 첫 행의 자동 여백을 없애고, 스크린샷을 찍기 전에 글자 위치를 쟀다. 두 브라우저에서 각각 165개 장면을 대조했다.
- `scripts/check-jacobian-flow.mjs`로 두 방향에서 식을 직접 고르고 곱셈, 두 선의 도착점, 결과와 재생 상태를 확인한다. Chromium과 WebKit 각각에서 화면과 글자 크기 8가지, 동작 설정 2가지, 식 4개를 검사했다. 동작을 줄이면 실선의 이동을 생략한다.
