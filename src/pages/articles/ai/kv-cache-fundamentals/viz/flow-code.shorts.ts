import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #kv-shape, #shape-layout, #source-repeat-kv, #source-cache-update
 * 상자 셋은 길 C0·R0 → C0·R2 → C1·R2 → C1·R0에 놓고 장면마다 하나씩 더한다.
 */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[2] },
  { id: "c", x: C[1], y: R[2] },
  { id: "d", x: C[1], y: R[0] },
] as const;

function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = boxes.map(([name, role, tone], i) => ({ ...SLOTS[i], label: name, role, tone: tone ?? (i === boxes.length - 1 ? "accent" : "base") }));
  const edges = boxes.slice(1).map((_, i) => ({ from: SLOTS[i].id, to: SLOTS[i + 1].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const KV_NAMES_SHORT: ShortExplainerSpec = {
  id: "kv-names",
  tag: "Q·K·V",
  question: "Q·K·V는 무엇인가?",
  scenes: [
    scene("Q와 K", "Q로 묻고 K와 비교한다", "이름 붙이기",
      [["조회 벡터", "Query (Q)"], ["비교 기록", "Key (K)", "store"]],
      "**조회 벡터**가 **비교 기록**과 맞춰 본다",
      "조회 벡터를 Query, 비교할 기록을 Key라고 부른다. 비교 기록은 다음 실행에도 남는다.",
      ["조회 벡터", "비교 기록"]),
    scene("V", "비율에 따라 합치는 값이 Value다", "셋째 이름",
      [["조회 벡터", "Query (Q)"], ["비교 기록", "Key (K)", "store"], ["합칠 내용", "Value (V)", "store"]],
      "**합칠 내용**이 Value다",
      "비율에 따라 합칠 내용이 Value이고 K와 함께 남긴다.",
      ["합칠 내용"]),
    scene("cache", "남겨 둔 K와 V가 KV cache다", "저장 공간",
      [["조회 벡터", "Query (Q)"], ["비교 기록", "Key (K)", "store"], ["합칠 내용", "Value (V)", "store"], ["저장 공간", "KV cache", "store"]],
      "남겨 둔 K·V의 **저장 공간**이 KV cache다",
      "이전에 계산한 K와 V를 남긴 저장 공간을 KV cache라고 부른다.",
      ["저장 공간", "KV cache"]),
  ],
};

export const KV_LAYOUT_SHORT: ShortExplainerSpec = {
  id: "kv-layout",
  tag: "배열 모양",
  question: "길이가 왜 다를까?",
  scenes: [
    scene("만들기", "현재 위치에서 Q와 새 K·V를 만든다", "길이 1",
      [["현재 Q", "(1,4,1,2)"], ["새 K·V", "(1,2,1,2)"]],
      "**현재 Q**와 **새 K·V**는 위치 길이가 1이다",
      "요청이 1개일 때 현재 Q의 모양은 (1,4,1,2)이고 새 K·V는 (1,2,1,2)다.",
      ["현재 Q", "새 K·V"]),
    scene("붙이기", "새 K·V가 저장 배열 뒤에 붙는다", "길이 4",
      [["현재 Q", "(1,4,1,2)"], ["새 K·V", "(1,2,1,2)"], ["저장 K·V", "(1,2,4,2)", "store"]],
      "**저장 K·V**는 길이가 4로 는다",
      "갱신한 저장 K·V의 모양은 (1,2,4,2)다. 네 수는 요청, head, 위치, head 폭이다.",
      ["저장 K·V", "(1,2,4,2)"]),
    scene("식", "식은 위치 축을 앞에 쓴 모양이다", "논리적 표기",
      [["현재 Q", "(1,4,1,2)"], ["새 K·V", "(1,2,1,2)"], ["저장 K·V", "(1,2,4,2)", "store"], ["식의 모양", "T×H×D"]],
      "**식의 모양**은 요청 축을 뺀 T×H×D다",
      "본문의 식의 모양은 읽기 편하게 요청 축을 빼고 T×H×D 순서로 적는다.",
      ["식의 모양", "T×H×D"]),
  ],
};

export const KV_REPEAT_SHORT: ShortExplainerSpec = {
  id: "kv-repeat",
  tag: "repeat_kv",
  question: "펼치면 저장도 늘까?",
  scenes: [
    scene("펼치기", "저장한 두 head를 0·0·1·1로 펼친다", "repeat_kv",
      [["저장 K·V", "head 2개", "store"], ["펼친 배열", "0·0·1·1"]],
      "**펼친 배열**의 순서는 0·0·1·1이다",
      "저장 K·V의 head 두 개를 repeat_kv가 0·0·1·1 순서의 펼친 배열로 만든다.",
      ["저장 K·V", "펼친 배열"]),
    scene("점수", "펼친 네 head로 점수를 계산한다", "계산에만 쓴다",
      [["저장 K·V", "head 2개", "store"], ["펼친 배열", "0·0·1·1"], ["점수 계산", "head 4개"]],
      "**점수 계산**은 head 4개로 한다",
      "펼친 배열은 점수 계산에 쓴다.",
      ["점수 계산", "펼친 배열"]),
    scene("저장", "다음 실행까지 남는 양은 그대로다", "cache.update 결과",
      [["저장 K·V", "head 2개", "store"], ["펼친 배열", "0·0·1·1"], ["점수 계산", "head 4개"], ["원래 저장", "64byte", "store"]],
      "**원래 저장**은 64byte 그대로다",
      "펼친 값을 다시 저장하지 않으므로 다음 실행까지 남는 원래 저장은 64byte다.",
      ["원래 저장", "64byte"]),
  ],
};

export const KV_CAT_SHORT: ShortExplainerSpec = {
  id: "kv-cat",
  tag: "DynamicLayer",
  question: "새 기록은 어디 붙나?",
  scenes: [
    scene("두 조각", "길이 3의 기록과 길이 1의 새 값이 있다", "잇기 전",
      [["과거 K·V", "길이 3", "store"], ["새 K·V", "길이 1"]],
      "**과거 K·V** 옆에 **새 K·V**가 온다",
      "저장돼 있던 과거 K·V는 길이 3이고 새 K·V는 길이 1이다.",
      ["과거 K·V", "새 K·V"]),
    scene("잇기", "torch.cat이 위치 축에서 잇는다", "head 폭 앞의 축",
      [["과거 K·V", "길이 3", "store"], ["새 K·V", "길이 1"], ["torch.cat", "dim=-2"]],
      "**torch.cat**이 dim=-2에서 잇는다",
      "torch.cat이 dim=-2, 곧 위치 축에서 둘을 잇는다.",
      ["torch.cat", "dim=-2"]),
    scene("결과", "새 텐서의 길이는 4가 된다", "복사 비용은 별도",
      [["과거 K·V", "길이 3", "store"], ["새 K·V", "길이 1"], ["torch.cat", "dim=-2"], ["새 텐서", "길이 4", "store"]],
      "**새 텐서**의 길이는 4다",
      "결과는 새 텐서이고 길이 4가 된다. 물리 복사량은 용량 계산과 따로 봐야 한다.",
      ["새 텐서", "길이 4"]),
  ],
};
