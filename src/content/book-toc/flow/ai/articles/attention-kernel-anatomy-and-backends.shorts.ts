/**
 * attention-kernel-anatomy-and-backends 글 머리 큰 그림. 2권 4장 "어텐션 커널" 칸에서 갈라지는 곁가지 글이다.
 * 장면 i ↔ 절 id (복습 review 제외)
 *   1 ↔ overview
 *   2 ↔ black-box
 *   3 ↔ case
 *   4 ↔ picture
 *   5 ↔ why
 *   6 ↔ names
 *   7 ↔ anatomy
 *   8 ↔ causal
 *   9 ↔ split-merge
 *  10 ↔ split-source
 *  11 ↔ regimes
 *  12 ↔ large-ledger
 *  13 ↔ generations
 *  14 ↔ pipeline
 *  15 ↔ scheduling
 *  16 ↔ backends
 *  17 ↔ backend-source
 *  18 ↔ autotune-source
 *  19 ↔ triton-trace
 *  20 ↔ limits
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const ZOOM = { path: ["2권 추론", "제출·커널", "어텐션 커널"], origin: { x: 66, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-attn-kernel",
  tag: "4장 곁가지",
  question: "미래를 안 보고 빨라지려면?",
  scenes: [
    {
      label: "갈라짐",
      title: "나눠 계산해도 4.5는 그대로다",
      subtitle: "어텐션 커널에서 갈라짐",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "여덟 값 평균", 0, 0, "accent"),
          N("b", "미래 가림", "앞만 본다", 1, 1, "accent"),
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        highlight: ["a", "b"], zoom: ZOOM,
      },
      takeaway: "**미래 가림**을 지킨 채 빨라져야 한다",
      narration: "어텐션 입력으로 여덟 값을 넣고 미래 가림을 적용해도 마지막 출력이 4.5인지 확인한다.",
      mentions: ["어텐션 입력", "미래 가림"],
    },
    {
      label: "계약",
      title: "마지막 위치는 여덟 값을 모두 본다",
      subtitle: "2절 · 입력과 출력",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "1~8→4.5", 0, 0, "accent"),
          N("b", "미래 가림", "둘째 1.5", 1, 1, "base"),
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        highlight: ["a"], zoom: ZOOM,
      },
      takeaway: "**여덟 값**과 가림이 답을 정한다",
      narration: "어텐션 입력의 값 1~8을 섞은 마지막 출력은 4.5이고, 미래 가림이 있는 둘째 위치의 출력은 1.5다.",
      mentions: ["어텐션 입력", "미래 가림"],
    },
    {
      label: "조각",
      title: "16조각 가운데 10조각만 처리한다",
      subtitle: "3절 · 둘씩 묶기",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "1~8→4.5", 0, 0, "base"),
          N("b", "미래 가림", "둘째 1.5", 1, 1, "base"),
          N("c", "2×2 조각", "16→10", 0, 1, "accent"),
        ],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "payload" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**2×2 조각**은 빼고 셀 수 있다",
      narration: "위치를 둘씩 묶은 2×2 조각은 16개이고 미래만 있는 것을 빼면 10개가 남는다.",
      mentions: ["2×2 조각", "16", "10"],
    },
    {
      label: "상태",
      title: "조각 사이에는 합과 개수가 남는다",
      subtitle: "4절 · 남길 상태",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "1~8→4.5", 0, 0, "base"),
          N("b", "미래 가림", "둘째 1.5", 1, 1, "base"),
          N("c", "2×2 조각", "16→10", 0, 1, "base"),
          N("d", "남길 상태", "합·개수", 1, 0, "accent"),
        ],
        edges: [{ from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**남길 상태**로 평균이 이어진다",
      narration: "점수는 조각마다 버리고 남길 상태인 합과 개수만 다음 조각으로 넘긴다.",
      mentions: ["남길 상태"],
    },
    {
      label: "비용",
      title: "나눈 만큼 합치는 일이 붙는다",
      subtitle: "5절 · 목적과 비용",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "1~8→4.5", 0, 0, "base"),
          N("b", "미래 가림", "둘째 1.5", 1, 1, "base"),
          N("c", "2×2 조각", "나눈 일감", 0, 1, "base"),
          N("d", "남길 상태", "합치기 비용", 1, 0, "accent"),
        ],
        edges: [{ from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**합치기 비용**도 함께 센다",
      narration: "일감을 나누면 동시에 일할 수 있지만 부분 결과의 합치기 비용과 이동이 따라온다.",
      mentions: ["합치기 비용"],
    },
    {
      label: "이름",
      title: "값은 Q·K·V, 가림은 causal mask",
      subtitle: "6절 · 코드의 이름",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "accent"),
          N("b", "미래 가림", "causal", 1, 1, "accent"),
          N("c", "2×2 조각", "tile", 0, 1, "accent"),
          N("d", "남길 상태", "합치기 비용", 1, 0, "store"),
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        highlight: ["a", "b", "c"], zoom: ZOOM,
      },
      takeaway: "**2×2 조각**의 이름은 tile이다",
      narration: "코드에서 어텐션 입력은 Q·K·V이고 미래 가림은 causal mask, 조각은 tile이라 부른다.",
      mentions: ["어텐션 입력", "미래 가림", "Q·K·V", "causal"],
    },
    {
      label: "계산량",
      title: "조각 하나는 32 FLOP와 exp 4회",
      subtitle: "7절 · 두 곱과 지수",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "causal", 1, 1, "base"),
          N("c", "2×2 조각", "32 FLOP·exp 4", 0, 1, "accent"),
          N("d", "남길 상태", "합치기 비용", 1, 0, "store"),
        ],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "payload" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**2×2 조각**의 지수 호출은 따로 센다",
      narration: "2×2 조각 하나에는 행렬곱 32 FLOP와 지수 호출 exp 4가 있고 둘은 합치지 않는다.",
      mentions: ["2×2 조각", "32 FLOP", "exp 4"],
    },
    {
      label: "범위",
      title: "10조각의 40칸 중 36칸만 허용한다",
      subtitle: "8절 · 원래 위치 7",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "accent"),
          N("c", "2×2 조각", "10조각 40칸", 0, 1, "accent"),
          N("d", "남길 상태", "합치기 비용", 1, 0, "store"),
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        highlight: ["b", "c"], zoom: ZOOM,
      },
      takeaway: "**미래 가림**은 원래 위치로 한다",
      narration: "10조각 40칸 가운데 36칸만 허용한다. 한 행만 남아도 7번 위치로 미래 가림을 한다.",
      mentions: ["미래 가림", "10조각", "36칸"],
    },
    {
      label: "합치기",
      title: "부분 평균에 비중을 곱한다",
      subtitle: "9절 · 3·3·2 분할",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "10조각 40칸", 0, 1, "base"),
          N("d", "남길 상태", "3/8·3/8·2/8", 1, 0, "accent"),
        ],
        edges: [{ from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**남길 상태**에 비중이 있어야 한다",
      narration: "세 부분 평균에 비중 3/8, 3/8, 2/8을 곱해야 4.5가 나오며 남길 상태가 그 근거다.",
      mentions: ["남길 상태", "3/8", "2/8"],
    },
    {
      label: "원문",
      title: "분할하면 커널 두 개가 실행된다",
      subtitle: "10절 · split-KV",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "10조각 40칸", 0, 1, "base"),
          N("d", "남길 상태", "3/8·3/8·2/8", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "accent"),
        ],
        edges: [{ from: "c", to: "f" }],
        pulses: [{ from: "c", to: "f", kind: "payload" }],
        highlight: ["f"], zoom: ZOOM,
      },
      takeaway: "**두 커널**이 임시 공간으로 이어진다",
      narration: "원문은 분할 수가 1보다 크면 부분 결과를 쓰고 합치는 두 커널을 실행한다.",
      mentions: ["두 커널"],
    },
    {
      label: "이동",
      title: "되읽으면 4가 1.6 FLOP/B가 된다",
      subtitle: "11절 · 이동량",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "512 FLOP", 0, 1, "base"),
          N("d", "남길 상태", "3/8·3/8·2/8", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "4→1.6", 0, 2, "accent"),
        ],
        edges: [{ from: "c", to: "e" }],
        pulses: [{ from: "c", to: "e", kind: "payload" }],
        highlight: ["e"], zoom: ZOOM,
      },
      takeaway: "**FLOP/B**는 되읽기에 따라 낮아진다",
      narration: "같은 512 FLOP라도 K·V를 되읽으면 FLOP/B는 4에서 1.6으로 내려간다.",
      mentions: ["FLOP/B", "512 FLOP", "1.6"],
    },
    {
      label: "큰 입력",
      title: "prefill은 2,048, decode는 약 1",
      subtitle: "12절 · 큰 장부",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "512 FLOP", 0, 1, "base"),
          N("d", "남길 상태", "3/8·3/8·2/8", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "2,048→약 1", 0, 2, "accent"),
        ],
        edges: [{ from: "c", to: "e" }],
        pulses: [{ from: "c", to: "e", kind: "payload" }],
        highlight: ["e"], zoom: ZOOM,
      },
      takeaway: "**FLOP/B**는 작업 범위가 정한다",
      narration: "큰 입력에서 한 번 읽기를 가정하면 FLOP/B는 prefill 2,048, decode 약 1이다.",
      mentions: ["FLOP/B", "2,048"],
    },
    {
      label: "행 분할",
      title: "출력 행을 나누면 합칠 일이 준다",
      subtitle: "13절 · warp 배치",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "512 FLOP", 0, 1, "base"),
          N("d", "남길 상태", "행을 나눔", 1, 0, "accent"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "2,048→약 1", 0, 2, "base"),
        ],
        edges: [{ from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**남길 상태**를 각 행이 끝낸다",
      narration: "출력 행을 일감에 나누면 남길 상태를 각자 끝내 부분 출력 합치기를 피한다.",
      mentions: ["남길 상태"],
    },
    {
      label: "겹치기",
      title: "의존성은 지키고 일감을 겹친다",
      subtitle: "14절 · 행렬곱과 지수",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "곱·지수 겹침", 0, 1, "accent"),
          N("d", "남길 상태", "행을 나눔", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "2,048→약 1", 0, 2, "base"),
        ],
        edges: [{ from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "payload" }],
        highlight: ["c"], zoom: ZOOM,
      },
      takeaway: "**2×2 조각** 안의 순서는 남는다",
      narration: "2×2 조각 안에서는 점수, 가중치, 혼합의 순서가 남아 다른 조각의 일과 겹쳐야 한다.",
      mentions: ["2×2 조각"],
    },
    {
      label: "배정",
      title: "긴 일부터 놓으면 5가 4가 된다",
      subtitle: "15절 · 일감 순서",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "곱·지수 겹침", 0, 1, "base"),
          N("d", "남길 상태", "종료 5→4", 1, 0, "accent"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "2,048→약 1", 0, 2, "base"),
        ],
        edges: [{ from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**종료 5→4**는 실행 장치를 정하지 않는다",
      narration: "가정한 모형에서는 긴 일부터 놓아 종료 5→4가 되지만 실행 장치 번호를 정하는 것은 아니다.",
      mentions: ["종료 5→4"],
    },
    {
      label: "구현",
      title: "지원하는 구현부터 고른다",
      subtitle: "16절 · 두 층의 선택",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "곱·지수 겹침", 0, 1, "base"),
          N("d", "남길 상태", "종료 5→4", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "2,048→약 1", 0, 2, "base"),
          N("g", "backend", "지원 확인", 0, 3, "accent"),
        ],
        edges: [{ from: "e", to: "g" }],
        pulses: [{ from: "e", to: "g", kind: "payload" }],
        highlight: ["g"], zoom: ZOOM,
      },
      takeaway: "**backend**를 먼저 고른다",
      narration: "서빙 엔진은 입력 조건을 지원하는 backend를 고르고 그 안에서 설정을 정한다.",
      mentions: ["backend"],
    },
    {
      label: "명시",
      title: "명시한 부적합 구현은 예외다",
      subtitle: "17절 · vLLM",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "곱·지수 겹침", 0, 1, "base"),
          N("d", "남길 상태", "종료 5→4", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "2,048→약 1", 0, 2, "base"),
          N("g", "backend", "명시는 예외", 0, 3, "accent"),
        ],
        edges: [{ from: "e", to: "g" }],
        pulses: [{ from: "e", to: "g", kind: "payload" }],
        highlight: ["g"], zoom: ZOOM,
      },
      takeaway: "**backend** 명시는 바꿔치지 않는다",
      narration: "버전을 고정한 vLLM은 명시한 backend가 조건에 맞지 않으면 다른 것으로 바꾸지 않고 예외를 낸다.",
      mentions: ["backend"],
    },
    {
      label: "설정",
      title: "36개를 만들고 9개만 잰다",
      subtitle: "18절 · autotune",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "곱·지수 겹침", 0, 1, "base"),
          N("d", "남길 상태", "종료 5→4", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "2,048→약 1", 0, 2, "base"),
          N("g", "backend", "명시는 예외", 0, 3, "base"),
          N("h", "실행 설정", "36→21→9", 1, 3, "accent"),
        ],
        edges: [{ from: "g", to: "h" }],
        pulses: [{ from: "g", to: "h", kind: "payload" }],
        highlight: ["h"], zoom: ZOOM,
      },
      takeaway: "**실행 설정**은 거른 뒤 시간을 잰다",
      narration: "Triton은 실행 설정 36→21→9로 거른 뒤 남은 것의 시간을 잰다.",
      mentions: ["실행 설정", "36→21→9"],
    },
    {
      label: "원문 구간",
      title: "대각선과 그 아래를 나눈다",
      subtitle: "19절 · STAGE 1·2",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "Q·K·V", 0, 0, "base"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "곱·지수 겹침", 0, 1, "base"),
          N("d", "남길 상태", "종료 5→4", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "2,048→약 1", 0, 2, "base"),
          N("g", "backend", "명시는 예외", 0, 3, "base"),
          N("h", "실행 설정", "STAGE 1·2", 1, 3, "accent"),
        ],
        edges: [{ from: "g", to: "h" }],
        pulses: [{ from: "g", to: "h", kind: "payload" }],
        highlight: ["h"], zoom: ZOOM,
      },
      takeaway: "**STAGE 1·2**에서 가림이 갈린다",
      narration: "튜토리얼 커널은 STAGE 1·2로 앞 범위와 대각선을 나누고 대각선에서만 가린다.",
      mentions: ["STAGE 1·2"],
    },
    {
      label: "비교",
      title: "같은 입력의 결과로 비교한다",
      subtitle: "20절 · 검증",
      diagram: {
        nodes: [
          N("a", "어텐션 입력", "같은 입력", 0, 0, "accent"),
          N("b", "미래 가림", "36칸, 7번", 1, 1, "base"),
          N("c", "2×2 조각", "곱·지수 겹침", 0, 1, "base"),
          N("d", "남길 상태", "종료 5→4", 1, 0, "store"),
          N("f", "두 커널", "분할·합치기", 1, 2, "base"),
          N("e", "FLOP/B", "이동량 측정", 0, 2, "accent"),
          N("g", "backend", "명시는 예외", 0, 3, "base"),
          N("h", "실행 설정", "STAGE 1·2", 1, 3, "base"),
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "payload" }],
        highlight: ["a", "e"], zoom: ZOOM,
      },
      takeaway: "**같은 입력**에서 오차와 시간을 본다",
      narration: "새 구현은 같은 입력과 마스크에서 출력 오차, 시간, 이동량을 함께 비교한다.",
      mentions: ["같은 입력", "이동량"],
    },
    {
      label: "점검",
      title: "계산을 나눠도 마지막 값이 4.5가 되려면 무엇을 지켜야 할까?",
      subtitle: "21절 · 예측",
      diagram: {
        nodes: [
          N("q0", "위치 8개", "마지막 답 4.5", 0, 0, "base"),
          N("q1", "계산 분할", "조각 건너뜀", 1, 0, "base"),
          N("q2", "보존 조건", "정렬·비중", 1, 1, "accent"),
        ],
        edges: [{ from: "q0", to: "q1" }, { from: "q1", to: "q2" }],
        pulses: [{ from: "q0", to: "q1", kind: "request" }, { from: "q1", to: "q2", kind: "request" }],
        highlight: ["q2"], zoom: ZOOM,
      },
      takeaway: "**보존 조건**은 위치의 정렬과 각 부분의 비중이다",
      narration: "마지막 위치는 여덟 값을 모두 읽어 36÷8=4.5를 낸다. 계산을 세 부분으로 나누면 각 부분이 차지하는 비중은 3/8, 3/8, 2/8이다. 세 평균에 이 비중을 곱해 더해야 4.5가 나온다.",
      mentions: ["보존 조건"],
    },
  ],
};
