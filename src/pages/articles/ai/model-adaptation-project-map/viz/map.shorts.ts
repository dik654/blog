import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R, SHORT_COL3 as C3, SHORT_COL3_W as W3 } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: shortfall(2절, 틀린 답 46건을 지식 20·형식 17·능력 9로 나눔) → fork(3절, 결핍마다 수단이 갈림).
 * 숫자는 ../../model-adaptation-project-map.tsx 머리 주석의 공유 숫자(모두 설명용 가정): 평가 100문항, 기준선 54점, 틀린 답 46건.
 */
const EVAL = (role: string): ShortNode => ({ id: "eval", label: "평가셋", role, x: C[0], y: R[0], tone: "store" });
const WRONG: ShortNode = { id: "wrong", label: "틀린 답", role: "46건", x: C[1], y: R[0], tone: "warn" };
const KNOW: ShortNode = { id: "know", label: "지식", role: "20건", x: C3[0], y: R[1], w: W3, tone: "base" };
const FORM: ShortNode = { id: "form", label: "형식", role: "17건", x: C3[1], y: R[1], w: W3, tone: "base" };
const SKILL: ShortNode = { id: "skill", label: "능력", role: "9건", x: C3[2], y: R[1], w: W3, tone: "base" };
const SEARCH: ShortNode = { id: "search", label: "검색", role: "문서", x: C3[0], y: R[2], w: W3, tone: "accent" };
const LORA: ShortNode = { id: "lora", label: "LoRA", role: "형식", x: C3[1], y: R[2], w: W3, tone: "accent" };
const TUNE: ShortNode = { id: "tune", label: "미세조정", role: "능력", x: C3[2], y: R[2], w: W3, tone: "accent" };

export const ADAPTATION_MAP_SHORT: ShortExplainerSpec = {
  id: "adaptation-shortfall-map",
  tag: "1장 · 무엇이 모자란가",
  question: "공개 모델이 내 일에서 틀릴 때, 무엇부터 해야 할까?",
  scenes: [
    {
      label: "재기",
      title: "먼저 평가셋으로 틀린 수를 잽니다",
      subtitle: "100문항 중 46건이 틀렸다고 합시다(가정)",
      diagram: {
        nodes: [EVAL("100문항"), WRONG],
        edges: [{ from: "eval", to: "wrong" }],
        pulses: [{ from: "eval", to: "wrong", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "100문항 중 54문항 정답", anchor: "middle", tone: "base" }, { x: 144, y: 126, text: "프롬프트만 쓴 기준선", anchor: "middle", tone: "muted" }],
        highlight: ["wrong"],
      },
      takeaway: "프롬프트만 쓴 기준선에서 **46건**이 틀립니다",
      narration: "수단을 고르기 전에 평가셋 100문항을 프롬프트만으로 풀게 해 봅니다. 54문항을 맞혔다면 틀린 답 46건이 풀어야 할 문제이고, 이 숫자가 뒤에 나오는 모든 수단을 견주는 기준이 됩니다.",
      mentions: ["평가셋", "틀린 답"],
    },
    {
      label: "나누기",
      title: "틀린 답을 이유로 나눕니다",
      subtitle: "지식이 모자란 것과 형식이 틀린 것은 다릅니다",
      diagram: {
        nodes: [EVAL("100문항"), WRONG, KNOW, FORM],
        edges: [
          { from: "eval", to: "wrong" },
          { from: "wrong", to: "know" },
          { from: "wrong", to: "form" },
        ],
        highlight: ["know", "form"],
      },
      takeaway: "조문을 모르는 답 **20건**, 인용 표기가 빠진 답 **17건**",
      narration: "틀린 46건을 하나씩 읽고 이유를 적어 보니 규정 내용을 몰라 지어낸 지식 문제가 20건, 내용은 맞는데 조문 번호 표기가 빠진 형식 문제가 17건이었습니다.",
      mentions: ["지식", "형식"],
    },
    {
      label: "나머지",
      title: "남은 9건은 풀이 자체가 틀렸습니다",
      subtitle: "자료를 줘도 추론이 어긋나는 경우입니다",
      diagram: {
        nodes: [EVAL("100문항"), WRONG, KNOW, FORM, SKILL],
        edges: [
          { from: "eval", to: "wrong" },
          { from: "wrong", to: "know" },
          { from: "wrong", to: "form" },
          { from: "wrong", to: "skill" },
        ],
        highlight: ["skill"],
      },
      takeaway: "20 + 17 + 9 = **46건**이 빠짐없이 나뉩니다",
      narration: "남은 9건은 근거를 줘도 풀이가 어긋난 능력 문제로, 여러 조문을 합쳐 날짜를 계산하는 문제가 그렇습니다. 세 덩어리를 더하면 틀린 답 46건과 딱 맞아야 분류가 빠짐없이 된 것입니다.",
      mentions: ["능력"],
    },
    {
      label: "검색",
      title: "지식이 모자라면 문서를 찾아 붙입니다",
      subtitle: "모델이 모르는 사실은 가중치가 아니라 문서에 둡니다",
      diagram: {
        nodes: [EVAL("100문항"), WRONG, KNOW, FORM, SKILL, SEARCH],
        edges: [{ from: "know", to: "search", label: "문서" }],
        pulses: [{ from: "know", to: "search", kind: "request" }],
        highlight: ["search"],
      },
      takeaway: "지식 20건은 **검색**으로 고칩니다",
      narration: "규정 조문을 질문과 함께 보여 주면 지어내는 답이 줄어듭니다. 규정이 바뀌어도 문서만 바꾸면 되니, 지식이 모자란 경우에는 학습보다 검색이 먼저입니다.",
      mentions: ["지식", "검색"],
    },
    {
      label: "형식",
      title: "형식이 틀리면 LoRA로 버릇을 고칩니다",
      subtitle: "예시 대화를 보여 주며 어댑터만 학습합니다",
      diagram: {
        nodes: [EVAL("100문항"), WRONG, KNOW, FORM, SKILL, SEARCH, LORA],
        edges: [{ from: "know", to: "search" }, { from: "form", to: "lora", label: "예시" }],
        pulses: [{ from: "form", to: "lora", kind: "payload" }],
        highlight: ["lora"],
      },
      takeaway: "형식 17건은 예시 대화로 **LoRA**를 학습합니다",
      narration: "조문 번호를 대괄호로 붙이는 버릇은 사실이 아니라 말투입니다. 좋은 예시 대화 몇백 건으로 어댑터를 학습해 두면 지시문에 매번 적지 않아도 형식이 지켜집니다.",
      mentions: ["형식", "LoRA"],
    },
    {
      label: "미세조정",
      title: "능력이 모자라면 라벨 붙은 글로 학습합니다",
      subtitle: "그리고 수단마다 같은 평가셋으로 다시 잽니다",
      diagram: {
        nodes: [EVAL("100문항"), WRONG, KNOW, FORM, SKILL, SEARCH, LORA, TUNE],
        edges: [{ from: "know", to: "search" }, { from: "form", to: "lora" }, { from: "skill", to: "tune", label: "라벨" }],
        pulses: [{ from: "skill", to: "tune", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "수단마다 같은 평가셋으로 다시 잰다", anchor: "middle", tone: "accent" }],
        highlight: ["tune"],
      },
      takeaway: "무엇이 모자란지 **먼저 재고**, 그 결핍이 수단을 정합니다",
      narration: "풀이 능력이 모자란 9건은 정답이 붙은 글로 미세조정해야 오릅니다. 어느 수단이든 끝나면 처음의 평가셋 100문항으로 다시 재서 정말 올랐는지 확인합니다.",
      mentions: ["능력", "미세조정", "평가셋"],
    },
  ],
};
