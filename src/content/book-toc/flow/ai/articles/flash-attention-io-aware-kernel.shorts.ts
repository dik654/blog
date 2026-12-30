// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/flash-attention-io-aware-kernel(2권 1부 4장 4.3절). 장 층(chapter:kernel-runtime)의 "어텐션 커널" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 "질의 하나"(문장 속 한 위치가 앞의 네 위치를 참고)이고 장 층과 같은 자리(C0·R0)에 있다.
 * 숫자는 모두 글에 있는 가정 값이다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "제출·커널"], origin: { x: 66, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string) => N("req", "질의 하나", role, C[0], R[0], "accent");
const SCORES = (role: string, tone?: ShortNode["tone"]) => N("s", "점수 네 개", role, C[1], R[0], tone);
const M = (role: string, tone?: ShortNode["tone"]) => N("m", "기준값", role, C[0], R[1], tone ?? "store");
const VALUES = (role: string, tone?: ShortNode["tone"]) => N("v", "값 네 개", role, C[1], R[1], tone);
const LSUM = (role: string, tone?: ShortNode["tone"]) => N("l", "지수합", role, C[0], R[2], tone ?? "store");
const USUM = (role: string, tone?: ShortNode["tone"]) => N("u", "가중합", role, C[1], R[2], tone ?? "store");
const OUT = (label: string, role: string, tone?: ShortNode["tone"]) => N("o", label, role, C[0], R[3], tone);
const E_REQ = { from: "req", to: "s" };
const E_M = { from: "m", to: "l" };
const E_VU = { from: "v", to: "u" };
const E_O = { from: "l", to: "o" };
const E_UO = { from: "u", to: "o" };
const E_SM = { from: "s", to: "m" };
const E_MU = { from: "m", to: "u" };
const E_AVG = [E_REQ, E_SM, { from: "v", to: "m" }, { from: "m", to: "o" }];
const AVG = N("m", "값을 섞기", "점수로 비중 결정", C[0], R[1]);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-flash-attn",
  tag: "FlashAttention",
  question: "점수를 안 남겨도 같을까?",
  scenes: [
    {
      label: "질문",
      title: "네 위치를 참고하는 질의 하나의 답은 7.376113이다",
      subtitle: "1절 · 같은 답, 적은 왕복",
      diagram: {
        nodes: [REQ("네 위치 참고"), SCORES("1, 3, 2, 5", "accent"), VALUES("2, 4, 6, 8"), AVG, OUT("구할 답", "7.376113")],
        edges: E_AVG,
        pulses: [{ from: "req", to: "s", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s", "o"],
      },
      takeaway: "**점수 네 개**를 다 적어 두지 않고 **구할 답**에 닿는다",
      narration: "문장 속 한 위치에서 나온 질의 하나가 앞의 네 위치를 얼마나 참고할지 계산한다. 점수 네 개 1, 3, 2, 5로 값 네 개 2, 4, 6, 8을 섞으면 구할 답은 7.376113이다. 점수 전체를 메모리에 적지 않고도 이 답이 나오는지가 이 글의 질문이다. 사례는 가정이다.",
      mentions: ["질의 하나", "점수 네 개", "구할 답"],
    },
    {
      label: "입출력",
      title: "점수 네 개와 값 네 개를 받아 숫자 하나를 낸다",
      subtitle: "2절 · 입력과 출력",
      diagram: {
        nodes: [REQ("네 위치 참고"), SCORES("1, 3, 2, 5"), VALUES("2, 4, 6, 8", "accent"), AVG, OUT("구할 답", "가중평균 하나")],
        edges: E_AVG,
        zoom: ZOOM,
        highlight: ["v", "o"],
      },
      takeaway: "**점수 네 개**로 비중을 정해 **값 네 개**를 섞는다",
      narration: "입력은 점수 네 개와 각 위치에서 가져올 값 네 개 2, 4, 6, 8이다. 점수를 양수 가중치로 바꿔 값에 곱해 더하고 가중치의 합으로 나누면 가중평균 하나가 나온다. 구현을 바꿔도 같은 가중평균이어야 한다.",
      mentions: ["점수 네 개", "값 네 개", "가중평균 하나"],
    },
    {
      label: "한 번에",
      title: "한꺼번에 더하면 8.876695 ÷ 1.203438이다",
      subtitle: "3절 · 네 항을 직접 더하기",
      diagram: {
        nodes: [REQ("네 위치 참고"), SCORES("1, 3, 2, 5"), M("5를 빼고 지수"), VALUES("2, 4, 6, 8"), LSUM("1.203438", "accent"), USUM("8.876695", "accent"), OUT("구할 답", "7.376113")],
        edges: [E_REQ, E_SM, E_M, E_MU, E_VU, E_O, E_UO],
        zoom: ZOOM,
        highlight: ["l", "u"],
      },
      takeaway: "**지수합**과 **가중합** 두 수를 나누면 답이다",
      narration: "가장 큰 점수 5를 빼고 지수를 취해 더한 지수합이 1.203438이고, 각 항에 값을 곱해 더한 가중합이 8.876695다. 둘을 나누면 7.376113이다. 같은 수를 빼면 분자와 분모에 같은 배율이 붙으므로 비율은 그대로다.",
      mentions: ["지수합", "가중합"],
    },
    {
      label: "조각",
      title: "두 개만 읽고 버리면 기준값과 두 합만 남는다",
      subtitle: "4절 · 첫 조각 [1, 3]",
      diagram: {
        nodes: [REQ("네 위치 참고"), SCORES("먼저 1, 3"), M("첫 조각은 3", "accent"), VALUES("먼저 2, 4"), LSUM("1.135335"), USUM("4.270671"), OUT("둘째 조각", "기준 5로 갱신")],
        edges: [E_REQ, E_SM, E_M, E_MU, E_VU, E_O, E_UO],
        pulses: [{ from: "m", to: "l", kind: "request" }],
        zoom: ZOOM,
        highlight: ["m", "l", "u"],
      },
      takeaway: "다음 조각으로 넘기는 것은 **기준값**과 두 합뿐이다",
      narration: "첫 조각 1, 3을 읽으면 기준값은 3, 지수합은 1.135335, 가중합은 4.270671이다. 둘째 조각 2, 5에서 최대가 5로 바뀌면 옛 두 합을 e⁻²만큼 줄여 새 조각과 더한다. 읽은 점수는 버려도 된다.",
      mentions: ["기준값", "지수합", "가중합"],
    },
    {
      label: "왕복",
      title: "4,096위치면 점수와 가중치 왕복이 128 MiB가 된다",
      subtitle: "5절 · 각 배열을 한 번 쓰고 한 번 읽는다",
      diagram: {
        nodes: [N("req", "4,096위치", "원소당 2바이트", C[0], R[0], "accent"), N("s", "점수 배열", "32 MiB", C[1], R[0]), N("v", "확률 배열", "32 MiB", C[0], R[1]), N("x", "메모리 왕복", "128 MiB", C[1], R[1], "warn")],
        edges: [E_REQ, { from: "req", to: "v" }, { from: "s", to: "x" }, { from: "v", to: "x" }],
        zoom: ZOOM,
        highlight: ["x"],
      },
      takeaway: "점수와 확률 배열을 저장하면 **메모리 왕복**이 128 MiB다",
      narration: "위치 4,096개, 성분 64개, 값 2바이트를 가정하면 입력 세 배열은 512 KiB씩이지만 점수와 가중치 배열은 32 MiB씩이다. 둘을 한 번 쓰고 한 번 읽으면 메모리 왕복이 128 MiB다. 이 배열을 만들지 않는 설명용 구현이 그 왕복을 없앤다.",
      mentions: ["메모리 왕복"],
    },
    {
      label: "이름",
      title: "계산의 각 역할에 attention의 이름을 붙인다",
      subtitle: "6절 · FlashAttention",
      diagram: {
        nodes: [REQ("attention"), SCORES("softmax 입력"), M("기준 m=5"), VALUES("value V"), LSUM("ℓ 1.203438"), USUM("u 8.876695"), OUT("구할 답", "O = u ÷ ℓ", "accent"), N("x", "메모리 왕복", "IO-aware", C[1], R[3], "warn")],
        edges: [E_REQ, E_SM, E_M, E_MU, E_VU, E_O, E_UO],
        zoom: ZOOM,
        highlight: ["o", "x"],
      },
      takeaway: "이동 비용까지 세는 **IO-aware** 설계가 FlashAttention이다",
      narration: "네 위치를 참고하는 일이 attention이고, 점수를 확률로 바꾸는 것이 softmax, 섞는 값이 value V다. 기준 m과 지수합 ℓ, 가중합 u를 남기고 O = u ÷ ℓ로 끝낸다. 이동량을 비용으로 세는 IO-aware 설계이며, 연결을 근사로 줄이지는 않는다.",
      mentions: ["IO-aware", "value V", "기준 m"],
    },
    {
      label: "갱신",
      title: "옛 두 합에 e⁻²를 곱하면 중간 행렬이 필요 없다",
      subtitle: "7절 · 기준 3 → 5, 옛 두 합에 × e⁻²",
      diagram: {
        nodes: [REQ("네 위치 참고"), SCORES("둘째 2, 5"), M("3 → 5"), VALUES("6, 8 반영"), LSUM("1.203438", "accent"), USUM("8.876695", "accent"), OUT("구할 답", "7.376113"), N("x", "메모리 왕복", "행렬 없이", C[1], R[3], "muted")],
        edges: [E_REQ, E_SM, E_M, E_MU, E_VU, E_O, E_UO],
        pulses: [{ from: "m", to: "l", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["l", "u"],
      },
      takeaway: "**지수합**과 **가중합**을 같은 배율로 옮겨야 한다",
      narration: "기준값이 3에서 5가 되면 옛 합 전체에 e⁻²를 곱하고 새 항을 더한다. 지수합은 1.203438, 가중합은 8.876695가 된다. 지수합만 옮기고 가중합을 그대로 두면 출력이 10.444571로 틀린다.",
      mentions: ["지수합", "가중합"],
    },
    {
      label: "코드",
      title: "공식 코드는 row_scale로 옛 부분합을 줄인다",
      subtitle: "8절 · 커밋 e9515d5",
      diagram: {
        nodes: [REQ("네 위치 참고"), SCORES("lane이 분담"), M("3 → 5"), VALUES("6, 8 반영"), LSUM("lane별 부분합", "accent"), USUM("같은 배율"), OUT("구할 답", "7.376113"), N("code", "공식 코드", "row_scale e⁻²", C[1], R[3], "accent")],
        edges: [E_REQ, E_SM, E_M, E_MU, E_VU, E_O, E_UO],
        zoom: ZOOM,
        highlight: ["code", "l"],
      },
      takeaway: "**공식 코드**의 합은 lane별 부분합이라 끝에서 합친다",
      narration: "한 행을 lane 네 개가 나눠 맡는 일반 함수에서 row_scale은 lane별 부분합에 곱해진다. 네 부분합을 마지막에 더해야 1.203438이 된다. 분자 쪽에는 다른 보조 함수가 같은 배율을 곱한다. 공식 코드는 e9515d5 커밋이다.",
      mentions: ["공식 코드", "lane별 부분합"],
    },
    {
      label: "FA4",
      title: "FA4는 기준 3을 그대로 두고 더해도 같은 답이다",
      subtitle: "9절 · 조건부 기준 갱신",
      diagram: {
        nodes: [REQ("네 위치 참고"), SCORES("지수도 겹침"), M("3 유지", "accent"), VALUES("6, 8 반영"), LSUM("8.892271"), USUM("65.590396"), OUT("구할 답", "7.376113"), N("fa4", "FA4 분기", "임계값 비교", C[1], R[3], "accent")],
        edges: [E_REQ, E_SM, E_M, E_MU, E_VU, E_O, E_UO],
        zoom: ZOOM,
        highlight: ["fa4", "m"],
      },
      takeaway: "차이가 임계값 안쪽이면 **FA4 분기**는 기준을 유지한다",
      narration: "FA4 분기는 새 최대가 나와도 차이가 임계값 안쪽이면 옛 기준 3을 둔다. 지수합은 8.892271, 가중합은 65.590396으로 커지지만 비율은 7.376113이다. 큰 지수를 계속 허용하면 overflow가 생길 수 있어 조건과 dtype 범위를 함께 지켜야 한다.",
      mentions: ["FA4 분기", "지수합", "가중합"],
    },
    {
      label: "측정",
      title: "같은 답과 실제 시간은 따로 확인해야 한다",
      subtitle: "10절 · 조건 고정",
      diagram: {
        nodes: [REQ("네 위치 참고"), SCORES("같은 mask"), M("3 → 5"), VALUES("6, 8 반영"), LSUM("1.203438"), USUM("8.876695"), OUT("구할 답", "7.376113"), N("t", "시간 재기", "조건을 고정", C[1], R[3], "accent")],
        edges: [E_REQ, E_SM, E_M, E_MU, E_VU, E_O, E_UO],
        zoom: ZOOM,
        highlight: ["t"],
      },
      takeaway: "**시간 재기**는 batch·dtype·backend를 고정하고 따로 한다",
      narration: "네 점수의 CPU 검산은 GPU 성능 재현이 아니다. 시간 재기를 할 때는 batch, head, sequence, mask, dtype, dropout, backend 버전과 warmup, 반복 방식까지 같게 둔다. 출력의 동치, 수치 오차, 실제 시간은 각각 검증한다.",
      mentions: ["시간 재기"],
    },
  ],
};
