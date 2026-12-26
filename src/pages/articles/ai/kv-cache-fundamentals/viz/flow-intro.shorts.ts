import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #overview, #black-box, #inside-cache, #why-cache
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

export const KV_REUSE_SHORT: ShortExplainerSpec = {
  id: "kv-reuse",
  tag: "다시 쓰기",
  question: "왜 결과를 남길까?",
  scenes: [
    scene("반복", "처음부터 다시 읽으면 같은 일이 되풀이된다", "문장을 이어 쓸 때",
      [["긴 문장", "이어 쓰는 중"], ["앞 계산", "이미 읽음"]],
      "**앞 계산**을 버리면 같은 일을 또 한다",
      "긴 문장을 이어 쓰는 모델이 앞 계산을 버리면 이미 읽은 부분을 매번 다시 계산하게 된다.",
      ["긴 문장", "앞 계산"]),
    scene("남기기", "계산 결과를 저장 공간에 남겨 둔다", "재사용할 자리",
      [["긴 문장", "이어 쓰는 중"], ["앞 계산", "이미 읽음"], ["저장 공간", "남겨 둔다", "store"]],
      "**저장 공간**에 결과를 남긴다",
      "앞 계산에서 만든 결과를 저장 공간에 남겨 둔다.",
      ["저장 공간", "앞 계산"]),
    scene("재사용", "새 위치는 남긴 결과를 다시 쓴다", "다음 처리",
      [["긴 문장", "이어 쓰는 중"], ["앞 계산", "이미 읽음"], ["저장 공간", "남겨 둔다", "store"], ["새 위치", "다시 쓴다"]],
      "**새 위치**가 남긴 것을 다시 쓴다",
      "새 위치를 처리할 때는 저장 공간에 남긴 결과를 다시 쓰면 된다.",
      ["새 위치", "저장 공간"]),
  ],
};

export const KV_INOUT_SHORT: ShortExplainerSpec = {
  id: "kv-inout",
  tag: "입력과 출력",
  question: "무엇이 들고 나나?",
  scenes: [
    scene("입력", "새 위치 하나와 과거 기록이 들어온다", "받는 것",
      [["새 위치", "하나"], ["과거 기록", "계산 끝남", "store"]],
      "**새 위치** 하나에 **과거 기록**이 함께 온다",
      "입력은 지금 처리할 새 위치 하나와 이미 계산해 둔 과거 기록이다.",
      ["새 위치", "과거 기록"]),
    scene("계산", "새 기록을 붙인 전체를 읽는다", "현재 계산",
      [["새 위치", "하나"], ["과거 기록", "계산 끝남", "store"], ["현재 계산", "붙이고 읽음"]],
      "**현재 계산**은 새 기록까지 붙여 읽는다",
      "현재 계산은 새 위치의 숫자를 만들고 새 기록을 과거 뒤에 붙인 다음 전체를 읽는다.",
      ["현재 계산", "새 위치"]),
    scene("출력", "계산 결과와 남길 기록이 나온다", "넘기는 것",
      [["새 위치", "하나"], ["과거 기록", "계산 끝남", "store"], ["현재 계산", "붙이고 읽음"], ["두 갈래", "출력·기록"]],
      "**두 갈래** 출력 가운데 하나가 기록이다",
      "출력은 두 갈래다. 다음 층으로 갈 계산 결과와 다음 실행에 남길 저장 기록이다.",
      ["두 갈래"]),
  ],
};

export const KV_LIFE_SHORT: ShortExplainerSpec = {
  id: "kv-life",
  tag: "수명 나누기",
  question: "무엇이 남나?",
  scenes: [
    scene("질문", "현재 질문은 참고할 정도를 정한다", "이번에만 쓰는 값",
      [["현재 질문", "Q 16byte"], ["비교 숫자", "K", "store"]],
      "**현재 질문**은 **비교 숫자**와 맞춰 본다",
      "현재 질문은 어느 과거 위치를 얼마나 참고할지 정하며, 남겨 둔 비교 숫자와 맞춰 본다.",
      ["현재 질문", "비교 숫자"]),
    scene("내용", "비율만큼 합칠 내용도 남긴다", "기록의 둘째 부분",
      [["현재 질문", "Q 16byte"], ["비교 숫자", "K", "store"], ["합칠 내용", "V", "store"]],
      "**합칠 내용**은 비율만큼 섞인다",
      "남겨 둔 기록의 둘째 부분은 비율에 따라 합칠 내용이다.",
      ["합칠 내용"]),
    scene("나눠 읽기", "관점 4개가 기록 두 묶음을 나눠 읽는다", "공유",
      [["현재 질문", "Q 16byte"], ["비교 숫자", "K", "store"], ["합칠 내용", "V", "store"], ["두 묶음", "관점 4개"]],
      "**두 묶음**을 관점 4개가 함께 읽는다",
      "조회 관점 4개 가운데 앞의 둘은 첫 묶음을, 뒤의 둘은 둘째 묶음을 읽는다. 두 묶음을 함께 쓰는 셈이다.",
      ["두 묶음"]),
  ],
};

export const KV_NOQ_SHORT: ShortExplainerSpec = {
  id: "kv-noq",
  tag: "과거 질문",
  question: "과거 질문도 남길까?",
  scenes: [
    scene("뒤에 붙임", "뒤에 붙여도 과거 결과는 그대로다", "앞만 참고하는 모델",
      [["새 위치", "뒤에 붙음"], ["과거 결과", "그대로", "store"]],
      "**과거 결과**는 새 위치가 와도 같다",
      "앞선 위치만 참고하는 모델에서는 새 위치를 붙여도 과거 결과가 달라지지 않는다.",
      ["새 위치", "과거 결과"]),
    scene("새 질문", "다음 질문은 새 입력에서 만든다", "다음 실행",
      [["새 위치", "뒤에 붙음"], ["과거 결과", "그대로", "store"], ["새 질문", "새 입력에서"]],
      "**새 질문**은 새 입력에서 나온다",
      "다음 위치의 새 질문은 새 입력에서 만들어진다.",
      ["새 질문"]),
    scene("버리기", "끝난 과거 질문은 남길 필요가 없다", "수명",
      [["새 위치", "뒤에 붙음"], ["과거 결과", "그대로", "store"], ["새 질문", "새 입력에서"], ["과거 질문", "안 남긴다", "warn"]],
      "**과거 질문**은 남기지 않는다",
      "끝난 출력을 다시 만들 일이 없으니 과거 질문까지 저장할 까닭이 없다.",
      ["과거 질문"]),
  ],
};
