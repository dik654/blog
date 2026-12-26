import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절(h2)의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문의 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AK_BLACKBOX: ShortExplainerSpec = {
  id: "ak-blackbox",
  tag: "2절 · 계약",
  question: "무엇을 넣고 무엇이?",
  scenes: [
    {
      label: "입력",
      title: "점수가 모두 같은 입력이다",
      subtitle: "관심 위치 · 비교 대상",
      diagram: {
        nodes: [
          N("q", "관심 위치", "전부 [0,0]", 0, 0, "base"),
          N("k", "비교·값", "[1,0]~[8,0]", 1, 1, "accent"),
        ],
        edges: [{ from: "q", to: "k" }],
        pulses: [{ from: "q", to: "k", kind: "payload" }],
        highlight: ["k"],
      },
      takeaway: "**비교·값**이 섞일 재료다",
      narration: "관심 위치의 수는 전부 [0,0]이고 비교·값은 [1,0]부터 [8,0]까지라 점수가 모두 같다.",
      mentions: ["관심 위치", "비교·값"],
    },
    {
      label: "가리기",
      title: "자기보다 뒤는 보지 않는다",
      subtitle: "미래를 가리는 조건",
      diagram: {
        nodes: [
          N("q", "관심 위치", "전부 [0,0]", 0, 0, "base"),
          N("k", "비교·값", "[1,0]~[8,0]", 1, 1, "store"),
          N("m", "미래 가림", "앞과 자신만", 0, 1, "accent"),
        ],
        edges: [{ from: "k", to: "m" }],
        pulses: [{ from: "k", to: "m", kind: "payload" }],
        highlight: ["m"],
      },
      takeaway: "**미래 가림**이 계약의 일부다",
      narration: "미래 가림 때문에 각 위치는 자기 앞과 자신의 값만 평균 낸다.",
      mentions: ["미래 가림"],
    },
    {
      label: "출력",
      title: "마지막 위치는 4.5를 낸다",
      subtitle: "둘째 위치는 1.5",
      diagram: {
        nodes: [
          N("q", "관심 위치", "전부 [0,0]", 0, 0, "base"),
          N("k", "비교·값", "[1,0]~[8,0]", 1, 1, "store"),
          N("m", "미래 가림", "앞과 자신만", 0, 1, "base"),
          N("o", "출력", "1.5 … 4.5", 0, 2, "accent"),
        ],
        edges: [{ from: "m", to: "o" }],
        pulses: [{ from: "m", to: "o", kind: "payload" }],
        highlight: ["o"],
      },
      takeaway: "**출력**은 위치마다 다르다",
      narration: "출력은 둘째 위치에서 1.5, 마지막 위치에서 4.5가 되며 계산을 나눠도 같아야 한다.",
      mentions: ["출력", "1.5", "4.5"],
    },
  ],
};

export const AK_CASE: ShortExplainerSpec = {
  id: "ak-case",
  tag: "3절 · 둘씩 묶기",
  question: "조각은 몇 개일까?",
  scenes: [
    {
      label: "조각",
      title: "둘씩 묶으면 점수 네 개다",
      subtitle: "2×2 조각",
      diagram: {
        nodes: [
          N("t", "한 조각", "점수 2×2", 0, 0, "base"),
          N("all", "전체", "16조각", 1, 1, "accent"),
        ],
        edges: [{ from: "t", to: "all" }],
        pulses: [{ from: "t", to: "all", kind: "payload" }],
        highlight: ["all"],
      },
      takeaway: "**전체**는 가로 네 줄과 세로 네 줄이다",
      narration: "한 조각은 점수 2×2개를 만들고, 여덟 위치를 둘씩 나눈 전체는 16조각이다.",
      mentions: ["한 조각", "전체", "2×2", "16조각"],
    },
    {
      label: "건너뛰기",
      title: "미래만 있는 조각은 뺀다",
      subtitle: "1+2+3+4",
      diagram: {
        nodes: [
          N("t", "한 조각", "점수 2×2", 0, 0, "base"),
          N("all", "전체", "16조각", 1, 1, "base"),
          N("c", "처리 조각", "10, 6 생략", 0, 1, "accent"),
        ],
        edges: [{ from: "all", to: "c" }],
        pulses: [{ from: "all", to: "c", kind: "payload" }],
        highlight: ["c"],
      },
      takeaway: "**처리 조각**은 16이 아니라 10이다",
      narration: "미래를 가리면 처리 조각은 10개이고 나머지 6개는 읽지 않는다.",
      mentions: ["처리 조각", "10", "6"],
    },
    {
      label: "대각선",
      title: "남긴 조각에도 가릴 칸이 있다",
      subtitle: "조각 수 ≠ 연결 수",
      diagram: {
        nodes: [
          N("t", "한 조각", "점수 2×2", 0, 0, "base"),
          N("all", "전체", "16조각", 1, 1, "base"),
          N("c", "처리 조각", "10, 6 생략", 0, 1, "base"),
          N("e", "허용 연결", "40칸 중 36", 0, 2, "accent"),
        ],
        edges: [{ from: "c", to: "e" }],
        pulses: [{ from: "c", to: "e", kind: "payload" }],
        highlight: ["e"],
      },
      takeaway: "**허용 연결**은 따로 센다",
      narration: "대각선 조각마다 한 칸을 더 가려 허용 연결은 40칸 중 36개다.",
      mentions: ["허용 연결", "40", "36"],
    },
  ],
};

export const AK_PICTURE: ShortExplainerSpec = {
  id: "ak-picture",
  tag: "4절 · 공간과 상태",
  question: "무엇을 남길까?",
  scenes: [
    {
      label: "두 공간",
      title: "작은 공간에는 조각만 올린다",
      subtitle: "저장 공간 둘",
      diagram: {
        nodes: [
          N("big", "큰 저장", "전체 입력", 0, 0, "store"),
          N("near", "가까운 곳", "두 위치씩", 1, 1, "accent"),
        ],
        edges: [{ from: "big", to: "near" }],
        pulses: [{ from: "big", to: "near", kind: "payload" }],
        highlight: ["near"],
      },
      takeaway: "**가까운 곳**은 지금 조각만 갖는다",
      narration: "큰 저장에서 가까운 곳으로 지금 처리할 두 위치씩만 가져온다.",
      mentions: ["큰 저장", "가까운 곳"],
    },
    {
      label: "상태",
      title: "점수는 버리고 상태만 남긴다",
      subtitle: "조각에서 조각으로",
      diagram: {
        nodes: [
          N("big", "큰 저장", "전체 입력", 0, 0, "store"),
          N("near", "가까운 곳", "두 위치씩", 1, 1, "base"),
          N("s", "남길 상태", "합과 개수", 0, 1, "accent"),
        ],
        edges: [{ from: "near", to: "s" }],
        pulses: [{ from: "near", to: "s", kind: "payload" }],
        highlight: ["s"],
      },
      takeaway: "**남길 상태**가 조각을 잇는다",
      narration: "계산한 점수는 버리고 남길 상태인 합과 개수만 다음 조각으로 넘긴다.",
      mentions: ["남길 상태"],
    },
    {
      label: "나눠 섞기",
      title: "개수를 잃으면 답이 틀린다",
      subtitle: "세 작업의 평균",
      diagram: {
        nodes: [
          N("big", "큰 저장", "전체 입력", 0, 0, "store"),
          N("near", "가까운 곳", "두 위치씩", 1, 1, "base"),
          N("s", "남길 상태", "합과 개수", 0, 1, "store"),
          N("p", "부분 평균", "2·5·7.5", 0, 2, "base"),
          N("w", "맡은 개수", "3·3·2", 1, 2, "accent"),
        ],
        edges: [{ from: "p", to: "w" }],
        pulses: [{ from: "p", to: "w", kind: "payload" }],
        highlight: ["w"],
      },
      takeaway: "**맡은 개수**가 비중이다",
      narration: "부분 평균 2, 5, 7.5를 똑같이 섞으면 어긋나므로 맡은 개수 3, 3, 2를 함께 남긴다.",
      mentions: ["부분 평균", "맡은 개수"],
    },
  ],
};

export const AK_WHY: ShortExplainerSpec = {
  id: "ak-why",
  tag: "5절 · 목적과 비용",
  question: "나누면 늘 빠를까?",
  scenes: [
    {
      label: "행",
      title: "행을 나누면 합칠 일이 없다",
      subtitle: "출력 행 분할",
      diagram: {
        nodes: [
          N("r", "행 나누기", "상태가 독립", 0, 0, "base"),
          N("one", "마지막 한 행", "일감 부족", 1, 1, "accent"),
        ],
        edges: [{ from: "r", to: "one" }],
        pulses: [{ from: "r", to: "one", kind: "payload" }],
        highlight: ["one"],
      },
      takeaway: "**마지막 한 행**은 행으로 못 나눈다",
      narration: "행 나누기는 작업끼리 합칠 일이 없지만 마지막 한 행만 계산하면 일감이 모자란다.",
      mentions: ["행 나누기", "마지막 한 행"],
    },
    {
      label: "비교 대상",
      title: "key를 나누면 합치기가 붙는다",
      subtitle: "일감과 비용",
      diagram: {
        nodes: [
          N("r", "행 나누기", "상태가 독립", 0, 0, "base"),
          N("one", "마지막 한 행", "일감 부족", 1, 1, "base"),
          N("k", "key 나누기", "합치기 비용", 0, 1, "accent"),
        ],
        edges: [{ from: "one", to: "k" }],
        pulses: [{ from: "one", to: "k", kind: "payload" }],
        highlight: ["k"],
      },
      takeaway: "**key 나누기**는 공짜가 아니다",
      narration: "key 나누기는 일감을 늘리지만 부분 평균을 합치는 단계와 임시 공간이 든다.",
      mentions: ["key 나누기"],
    },
    {
      label: "자리와 이동",
      title: "자리 크기와 이동량은 다르다",
      subtitle: "표 하나를 네 번 읽기",
      diagram: {
        nodes: [
          N("r", "행 나누기", "상태가 독립", 0, 0, "base"),
          N("one", "마지막 한 행", "일감 부족", 1, 1, "base"),
          N("k", "key 나누기", "합치기 비용", 0, 1, "base"),
          N("sz", "차지한 곳", "32바이트", 0, 2, "store"),
          N("mv", "옮긴 양", "128바이트", 1, 2, "accent"),
        ],
        edges: [{ from: "sz", to: "mv" }],
        pulses: [{ from: "sz", to: "mv", kind: "payload" }],
        highlight: ["mv"],
      },
      takeaway: "**옮긴 양**은 읽은 횟수만큼 는다",
      narration: "차지한 곳은 32바이트여도 네 번 읽으면 옮긴 양은 128바이트다.",
      mentions: ["차지한 곳", "옮긴 양", "32바이트", "128바이트"],
    },
  ],
};

export const AK_NAMES: ShortExplainerSpec = {
  id: "ak-names",
  tag: "6절 · 이름",
  question: "코드에서는 뭐라 할까?",
  scenes: [
    {
      label: "Q와 K",
      title: "관심은 Q, 비교는 K다",
      subtitle: "점수를 만드는 둘",
      diagram: {
        nodes: [
          N("q", "관심 위치", "query Q", 0, 0, "base"),
          N("k", "비교 대상", "key K", 1, 1, "accent"),
        ],
        edges: [{ from: "q", to: "k" }],
        pulses: [{ from: "q", to: "k", kind: "payload" }],
        highlight: ["k"],
      },
      takeaway: "**비교 대상**과의 곱이 점수다",
      narration: "관심 위치는 query Q, 비교 대상은 key K이고 둘의 곱이 점수다.",
      mentions: ["관심 위치", "비교 대상", "query Q", "key K"],
    },
    {
      label: "V와 mask",
      title: "점수로 value를 섞는다",
      subtitle: "점수에서 출력으로",
      diagram: {
        nodes: [
          N("q", "관심 위치", "query Q", 0, 0, "base"),
          N("k", "비교 대상", "key K", 1, 1, "base"),
          N("v", "가져올 값", "value V", 0, 1, "accent"),
        ],
        edges: [{ from: "k", to: "v" }],
        pulses: [{ from: "k", to: "v", kind: "payload" }],
        highlight: ["v"],
      },
      takeaway: "**가져올 값**에 가중치를 곱한다",
      narration: "점수를 가중치로 바꾸고 미래를 가린 뒤 그 비중으로 가져올 값인 value V를 섞는다.",
      mentions: ["가져올 값", "value V"],
    },
    {
      label: "실행",
      title: "조각은 tile, 함수는 kernel이다",
      subtitle: "저장 위치까지",
      diagram: {
        nodes: [
          N("q", "관심 위치", "query Q", 0, 0, "base"),
          N("k", "비교 대상", "key K", 1, 1, "base"),
          N("v", "가져올 값", "value V", 0, 1, "base"),
          N("t", "조각", "tile·kernel", 0, 2, "accent"),
          N("h", "저장", "HBM·칩 안", 1, 2, "store"),
        ],
        edges: [{ from: "t", to: "h" }],
        pulses: [{ from: "t", to: "h", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "**조각**을 계산하는 코드가 kernel이다",
      narration: "조각 단위를 tile, 그것을 계산하는 함수를 kernel이라 하고 저장은 HBM과 칩 안으로 나눈다.",
      mentions: ["조각", "저장", "tile", "kernel", "HBM"],
    },
  ],
};

export const AK_SPLITSRC: ShortExplainerSpec = {
  id: "ak-splitsrc",
  tag: "10절 · 원문",
  question: "커널은 하나일까?",
  scenes: [
    {
      label: "분기",
      title: "분할하면 커널이 둘이다",
      subtitle: "num_splits > 1",
      diagram: {
        nodes: [
          N("c", "호출 하나", "attention", 0, 0, "base"),
          N("s", "분할 커널", "부분 계산", 1, 1, "accent"),
        ],
        edges: [{ from: "c", to: "s" }],
        pulses: [{ from: "c", to: "s", kind: "payload" }],
        highlight: ["s"],
      },
      takeaway: "**호출 하나**가 커널 하나는 아니다",
      narration: "호출 하나라도 num_splits가 1보다 크면 분할 커널 말고 커널이 하나 더 붙는다.",
      mentions: ["호출 하나", "분할 커널"],
    },
    {
      label: "남기기",
      title: "부분 출력과 LSE를 쓴다",
      subtitle: "workspace",
      diagram: {
        nodes: [
          N("c", "호출 하나", "attention", 0, 0, "base"),
          N("s", "분할 커널", "부분 계산", 1, 1, "base"),
          N("w", "임시 공간", "O와 LSE", 0, 1, "accent"),
        ],
        edges: [{ from: "s", to: "w" }],
        pulses: [{ from: "s", to: "w", kind: "payload" }],
        highlight: ["w"],
      },
      takeaway: "**임시 공간**이 두 커널을 잇는다",
      narration: "분할 커널은 부분 출력 O와 부분 LSE를 임시 공간에 남긴다.",
      mentions: ["임시 공간", "LSE"],
    },
    {
      label: "합치기",
      title: "LSE에서 비중을 되살린다",
      subtitle: "exp(부분−전체)",
      diagram: {
        nodes: [
          N("c", "호출 하나", "attention", 0, 0, "base"),
          N("s", "분할 커널", "부분 계산", 1, 1, "base"),
          N("w", "임시 공간", "O와 LSE", 0, 1, "store"),
          N("m", "합치기", "비중 곱해 합", 0, 2, "accent"),
        ],
        edges: [{ from: "w", to: "m" }],
        pulses: [{ from: "w", to: "m", kind: "payload" }],
        highlight: ["m"],
      },
      takeaway: "**합치기**가 최종 출력을 만든다",
      narration: "합치기 커널은 전체 LSE를 구해 부분 출력에 비중을 곱해 더한다.",
      mentions: ["합치기", "LSE"],
    },
  ],
};

export const AK_GEN: ShortExplainerSpec = {
  id: "ak-gen",
  tag: "13절 · 행 분할",
  question: "합치기를 피하려면?",
  scenes: [
    {
      label: "일감",
      title: "block은 일감, SM은 장치다",
      subtitle: "warp의 묶음",
      diagram: {
        nodes: [
          N("b", "thread block", "warp 묶음", 0, 0, "accent"),
          N("sm", "SM", "물리 장치", 1, 1, "base"),
        ],
        edges: [{ from: "b", to: "sm" }],
        pulses: [{ from: "b", to: "sm", kind: "payload" }],
        highlight: ["b"],
      },
      takeaway: "**thread block** 수는 장치 수가 아니다",
      narration: "warp 묶음인 thread block은 일감이고 SM이 처리하며, 둘은 일대일로 묶이지 않는다.",
      mentions: ["thread block", "SM", "warp 묶음"],
    },
    {
      label: "K/V 배치",
      title: "K/V를 나누면 부분 합을 모은다",
      subtitle: "이전 배치",
      diagram: {
        nodes: [
          N("b", "thread block", "warp 묶음", 0, 0, "base"),
          N("sm", "SM", "물리 장치", 1, 1, "base"),
          N("kv", "K/V 나눔", "PV 합치기", 0, 1, "accent"),
        ],
        edges: [{ from: "sm", to: "kv" }],
        pulses: [{ from: "sm", to: "kv", kind: "payload" }],
        highlight: ["kv"],
      },
      takeaway: "**K/V 나눔**은 합치는 통신이 필요하다",
      narration: "K/V 나눔에서는 일감마다 만든 PV 부분 출력을 합쳐야 한다.",
      mentions: ["K/V 나눔", "PV"],
    },
    {
      label: "Q 배치",
      title: "Q 행을 나누면 각자 끝낸다",
      subtitle: "FA2의 배치",
      diagram: {
        nodes: [
          N("b", "thread block", "warp 묶음", 0, 0, "base"),
          N("sm", "SM", "물리 장치", 1, 1, "base"),
          N("kv", "K/V 나눔", "PV 합치기", 0, 1, "base"),
          N("q", "Q 행 나눔", "자기 행 완성", 0, 2, "accent"),
        ],
        edges: [{ from: "kv", to: "q" }],
        pulses: [{ from: "kv", to: "q", kind: "payload" }],
        highlight: ["q"],
      },
      takeaway: "**Q 행 나눔**이 부분 합치기를 피한다",
      narration: "Q 행 나눔에서는 각 warp가 자기 출력 행을 맡아 부분 출력 합치기를 피한다.",
      mentions: ["Q 행 나눔"],
    },
  ],
};

export const AK_BACKENDS: ShortExplainerSpec = {
  id: "ak-backends",
  tag: "16절 · 두 층",
  question: "무엇을 먼저 고를까?",
  scenes: [
    {
      label: "조건",
      title: "지원하는 입력이 서로 다르다",
      subtitle: "형식·head·배치",
      diagram: {
        nodes: [
          N("in", "요청 조건", "형식과 모양", 0, 0, "base"),
          N("c", "후보 A·B", "지원 확인", 1, 1, "accent"),
        ],
        edges: [{ from: "in", to: "c" }],
        pulses: [{ from: "in", to: "c", kind: "payload" }],
        highlight: ["c"],
      },
      takeaway: "**후보 A·B**는 조건부터 본다",
      narration: "요청 조건인 숫자 형식과 head 크기, KV 배치에 따라 후보 A·B의 지원 여부가 갈린다.",
      mentions: ["요청 조건", "후보 A·B"],
    },
    {
      label: "구현",
      title: "먼저 구현 경로를 고른다",
      subtitle: "backend",
      diagram: {
        nodes: [
          N("in", "요청 조건", "형식과 모양", 0, 0, "base"),
          N("c", "후보 A·B", "지원 확인", 1, 1, "base"),
          N("b", "backend", "구현 경로", 0, 1, "accent"),
        ],
        edges: [{ from: "c", to: "b" }],
        pulses: [{ from: "c", to: "b", kind: "payload" }],
        highlight: ["b"],
      },
      takeaway: "**backend**는 구현 경로다",
      narration: "지원하는 후보 가운데 attention을 실행할 backend를 먼저 고른다.",
      mentions: ["backend"],
    },
    {
      label: "설정",
      title: "그 안에서 조각 크기를 고른다",
      subtitle: "다음 층의 결정",
      diagram: {
        nodes: [
          N("in", "요청 조건", "형식과 모양", 0, 0, "base"),
          N("c", "후보 A·B", "지원 확인", 1, 1, "base"),
          N("b", "backend", "구현 경로", 0, 1, "base"),
          N("s", "실행 설정", "조각·warp", 0, 2, "accent"),
        ],
        edges: [{ from: "b", to: "s" }],
        pulses: [{ from: "b", to: "s", kind: "payload" }],
        highlight: ["s"],
      },
      takeaway: "**실행 설정**은 그다음이다",
      narration: "backend가 정해진 뒤에야 그 안의 실행 설정인 조각 크기와 warp 수를 고른다.",
      mentions: ["backend", "실행 설정"],
    },
  ],
};

export const AK_TRITON: ShortExplainerSpec = {
  id: "ak-triton",
  tag: "19절 · 원문 구간",
  question: "대각선은 어떻게?",
  scenes: [
    {
      label: "두 구간",
      title: "앞 범위와 대각선을 나눈다",
      subtitle: "_attn_fwd_inner",
      diagram: {
        nodes: [
          N("s1", "STAGE=1", "앞 key 범위", 0, 0, "base"),
          N("s2", "STAGE=2", "대각선 범위", 1, 1, "accent"),
        ],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "payload" }],
        highlight: ["s2"],
      },
      takeaway: "**STAGE=2**만 대각선이다",
      narration: "STAGE=1은 관심 묶음 앞의 key를, STAGE=2는 대각선 범위를 처리한다.",
      mentions: ["STAGE=1", "STAGE=2"],
    },
    {
      label: "가리기",
      title: "대각선에서만 비교해 가린다",
      subtitle: "미래 칸",
      diagram: {
        nodes: [
          N("s1", "STAGE=1", "앞 key 범위", 0, 0, "base"),
          N("s2", "STAGE=2", "대각선 범위", 1, 1, "base"),
          N("m", "미래 가림", "−1e6 더함", 0, 1, "accent"),
        ],
        edges: [{ from: "s2", to: "m" }],
        pulses: [{ from: "s2", to: "m", kind: "payload" }],
        highlight: ["m"],
      },
      takeaway: "**미래 가림**은 대각선에서만 한다",
      narration: "대각선 구간에서는 행과 열을 비교해 미래 가림으로 유한한 −1e6을 더한다.",
      mentions: ["미래 가림", "−1e6"],
    },
    {
      label: "저장",
      title: "출력과 지수합을 함께 남긴다",
      subtitle: "log₂ 기준",
      diagram: {
        nodes: [
          N("s1", "STAGE=1", "앞 key 범위", 0, 0, "base"),
          N("s2", "STAGE=2", "대각선 범위", 1, 1, "base"),
          N("m", "미래 가림", "−1e6 더함", 0, 1, "base"),
          N("o", "O와 M", "M은 log₂", 0, 2, "accent"),
        ],
        edges: [{ from: "m", to: "o" }],
        pulses: [{ from: "m", to: "o", kind: "payload" }],
        highlight: ["o"],
      },
      takeaway: "**O와 M**의 로그 밑을 구별한다",
      narration: "끝에서 O와 M을 저장하며 M은 log₂ 기준이라 자연로그 값과 섞을 수 없다.",
      mentions: ["O와 M", "M은 log₂"],
    },
  ],
};

export const AK_LIMITS: ShortExplainerSpec = {
  id: "ak-limits",
  tag: "20절 · 비교",
  question: "무엇으로 비교할까?",
  scenes: [
    {
      label: "같은 조건",
      title: "입력과 마스크를 먼저 고정한다",
      subtitle: "비교의 출발점",
      diagram: {
        nodes: [
          N("i", "같은 입력", "마스크·배치", 0, 0, "base"),
          N("e", "출력 오차", "허용 범위", 1, 1, "accent"),
        ],
        edges: [{ from: "i", to: "e" }],
        pulses: [{ from: "i", to: "e", kind: "payload" }],
        highlight: ["e"],
      },
      takeaway: "**출력 오차**부터 확인한다",
      narration: "같은 입력과 마스크, KV 배치에서 출력 오차가 허용 범위인지 먼저 본다.",
      mentions: ["출력 오차", "같은 입력"],
    },
    {
      label: "시간",
      title: "첫 호출과 반복을 나눈다",
      subtitle: "준비와 실행",
      diagram: {
        nodes: [
          N("i", "같은 입력", "마스크·배치", 0, 0, "base"),
          N("e", "출력 오차", "허용 범위", 1, 1, "base"),
          N("t", "시간 측정", "첫 호출·반복", 0, 1, "accent"),
        ],
        edges: [{ from: "e", to: "t" }],
        pulses: [{ from: "e", to: "t", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "**시간 측정**을 섞지 않는다",
      narration: "시간 측정에서는 컴파일과 계획 만들기가 든 첫 호출을 반복 kernel 시간과 구별한다.",
      mentions: ["시간 측정"],
    },
    {
      label: "이동",
      title: "이동량과 임시 공간도 잰다",
      subtitle: "저장량과 연결",
      diagram: {
        nodes: [
          N("i", "같은 입력", "마스크·배치", 0, 0, "base"),
          N("e", "출력 오차", "허용 범위", 1, 1, "base"),
          N("t", "시간 측정", "첫 호출·반복", 0, 1, "base"),
          N("m", "이동량", "HBM·workspace", 0, 2, "accent"),
        ],
        edges: [{ from: "t", to: "m" }],
        pulses: [{ from: "t", to: "m", kind: "payload" }],
        highlight: ["m"],
      },
      takeaway: "**이동량**이 추정을 검증한다",
      narration: "실제 HBM 이동량과 workspace까지 재야 저장량 추정과 시간 측정이 연결된다.",
      mentions: ["이동량", "HBM"],
    },
  ],
};
