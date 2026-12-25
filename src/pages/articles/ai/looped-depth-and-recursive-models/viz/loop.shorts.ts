import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: structure(2절) → ledger(3절) → count(4절).
 * 숫자: 앞 26 + 가운데 28 + 뒤 24 = 78층(공개 설정 파일), 2바퀴 106번. 1~4바퀴 표는 설명용 가정.
 */
export const LOOP_LEDGER_SHORT: ShortExplainerSpec = {
  id: "looped-depth-ledger",
  tag: "루프 구조 · 층을 다시 지나간다",
  question: "78층짜리 모델이 왜 106번 계산할까?",
  scenes: [
    {
      label: "세 묶음",
      title: "층 78개가 세 묶음으로 나뉩니다",
      subtitle: "앞 26 · 가운데 28 · 뒤 24",
      diagram: {
        nodes: [
          { id: "pre", label: "앞 묶음", role: "26층", x: C[0], y: R[0], tone: "base" },
          { id: "loop", label: "가운데 묶음", role: "28층", x: C[1], y: R[0], tone: "accent" },
          { id: "coda", label: "뒤 묶음", role: "24층", x: C[0], y: R[1], tone: "base" },
          { id: "all", label: "설정 파일", role: "은닉층 78", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "pre", to: "loop" }, { from: "loop", to: "coda" }, { from: "coda", to: "all", dir: "none" }],
        pulses: [{ from: "pre", to: "loop", kind: "payload" }],
        highlight: ["loop"],
      },
      takeaway: "설정 파일의 은닉층은 **78**이고 가운데 묶음이 28층입니다",
      narration: "앞 26층 다음에 가운데 28층이 있고 뒤 24층이 이어져 합이 78층입니다. 가운데 묶음이 이 글의 주인공입니다.",
      mentions: ["가운데 묶음", "설정 파일"],
    },
    {
      label: "되돌이",
      title: "가운데 묶음의 출력이 같은 묶음으로 돌아옵니다",
      subtitle: "가중치는 한 벌, 통과는 두 번",
      diagram: {
        nodes: [
          { id: "pre", label: "앞 묶음", role: "26층", x: C[0], y: R[0], tone: "muted" },
          { id: "loop", label: "가운데 묶음", role: "첫 바퀴", x: C[1], y: R[0], tone: "base" },
          { id: "again", label: "같은 28층", role: "둘째 바퀴", x: C[1], y: R[1], tone: "accent" },
          { id: "coda", label: "뒤 묶음", role: "24층", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [
          { from: "pre", to: "loop" },
          { from: "loop", to: "again", label: "은닉 상태" },
          { from: "again", to: "coda" },
        ],
        pulses: [{ from: "loop", to: "again", kind: "payload" }],
        highlight: ["again"],
      },
      takeaway: "둘째 바퀴는 **같은 가중치**를 다시 씁니다",
      narration: "첫 바퀴가 낸 은닉 상태를 토큰으로 바꾸지 않고 그대로 같은 28층에 다시 넣습니다. 새 층이 아니라 같은 층의 두 번째 통과입니다.",
      mentions: ["같은 28층", "둘째 바퀴", "은닉 상태"],
    },
    {
      label: "장부",
      title: "저장은 78층분, 계산은 106층분",
      subtitle: "26 + 28×2 + 24",
      diagram: {
        nodes: [
          { id: "again", label: "같은 28층", role: "둘째 바퀴", x: C[0], y: R[0], tone: "muted" },
          { id: "mem", label: "저장한 층", role: "78 (1바퀴)", x: C[1], y: R[0], tone: "store" },
          { id: "cmp", label: "지나간 층", role: "106 (2바퀴)", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "again", to: "mem", dir: "none", dashed: true }, { from: "again", to: "cmp" }],
        highlight: ["mem", "cmp"],
      },
      takeaway: "저장은 **78**, 입력이 지나가는 층은 **106**입니다",
      narration: "층 하나를 두 번 지나가도 저장한 층은 78 그대로입니다. 입력이 실제로 지나간 층은 26 + 28×2 + 24로 106입니다.",
      mentions: ["저장한 층", "지나간 층"],
    },
    {
      label: "비교",
      title: "메모리는 줄고 연산은 늘어납니다",
      subtitle: "106층을 따로 쌓은 모델, 78층 모델과 견줍니다",
      diagram: {
        nodes: [
          { id: "mem", label: "저장한 층", role: "78 (1바퀴)", x: C[0], y: R[0], tone: "store" },
          { id: "cmp", label: "지나간 층", role: "106 (2바퀴)", x: C[1], y: R[0], tone: "accent" },
          { id: "m2", label: "메모리", role: "0.736배", x: C[0], y: R[1], tone: "muted" },
          { id: "c2", label: "연산", role: "1.359배", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "mem", to: "m2" }, { from: "cmp", to: "c2" }],
        highlight: ["m2", "c2"],
      },
      takeaway: "**메모리는 줄고 연산은 늘어납니다**",
      narration: "저장하는 층이 78이라 메모리는 106층을 따로 쌓은 모델의 0.736배이고, 지나가는 층이 106이라 연산은 78층 모델보다 약 36퍼센트 늘어납니다.",
      mentions: ["메모리", "연산"],
    },
    {
      label: "바퀴 수",
      title: "바퀴를 바꾸면 같은 가중치로 계산량이 달라집니다",
      subtitle: "1~4바퀴(설명용 가정)",
      diagram: {
        nodes: [
          { id: "mem", label: "저장한 층", role: "78 (1바퀴)", x: C[0], y: R[0], tone: "muted" },
          { id: "cmp", label: "지나간 층", role: "106 (2바퀴)", x: C[1], y: R[0], tone: "base" },
          { id: "r3", label: "3바퀴", role: "134번", x: C[0], y: R[1], tone: "base" },
          { id: "r4", label: "4바퀴", role: "162번", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "mem", to: "cmp" }, { from: "r3", to: "r4" }],
        marks: [{ x: 144, y: 138, text: "28층씩 늘어남", anchor: "middle", tone: "muted" }],
        highlight: ["r3", "r4"],
      },
      takeaway: "바퀴마다 계산이 **28층씩** 늘어납니다",
      narration: "가운데 28층이 한 바퀴 늘 때마다 통과 횟수가 28씩 늘어 78, 106, 134, 162가 되고, 3바퀴와 4바퀴가 그 연장선입니다. 모델이 이 바퀴 수를 모두 지원한다는 뜻은 아니고 식을 확인하는 가정입니다.",
      mentions: ["3바퀴", "4바퀴", "28층씩"],
    },
    {
      label: "구조 확인",
      title: "설정 파일이 알려 주는 것",
      subtitle: "층 수와 바퀴 수는 확인됩니다",
      diagram: {
        nodes: [
          { id: "cmp", label: "지나간 층", role: "106 (2바퀴)", x: C[0], y: R[0], tone: "muted" },
          { id: "cfg", label: "설정 파일", role: "층 수·바퀴 수", x: C[1], y: R[0], tone: "accent" },
          { id: "card", label: "카드 문구", role: "조건 없음", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "cfg", to: "cmp", dir: "none" }, { from: "cfg", to: "card", dir: "none", dashed: true }],
        highlight: ["cfg", "card"],
      },
      takeaway: "구조는 설정 파일로 **확인**됩니다",
      narration: "층 수와 바퀴 수는 설정 파일에서 확인했습니다. 그러나 카드 문구의 2조~3조 파라미터급이라는 비교에는 조건이 적혀 있지 않습니다.",
      mentions: ["설정 파일", "카드 문구"],
    },
    {
      label: "검증 전",
      title: "남은 물음은 검증 전입니다",
      subtitle: "KV 캐시와 독립 평가",
      diagram: {
        nodes: [
          { id: "cfg", label: "설정 파일", role: "층 수·바퀴 수", x: C[0], y: R[0], tone: "muted" },
          { id: "card", label: "카드 문구", role: "조건 없음", x: C[1], y: R[0], tone: "muted" },
          { id: "kv", label: "KV 캐시", role: "바퀴별 저장 미확인", x: C[0], y: R[1], tone: "warn" },
          { id: "ind", label: "독립 평가", role: "찾지 못함", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "cfg", to: "kv", dir: "none", dashed: true }],
        highlight: ["kv", "ind"],
      },
      takeaway: "이득은 **검증 전**입니다",
      narration: "KV 캐시를 바퀴마다 따로 저장하는지는 확인되지 않았고 독립 평가도 찾지 못했습니다.",
      mentions: ["KV 캐시", "독립 평가"],
    },
  ],
};
