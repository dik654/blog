import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/sequence-distillation의 절 머리 흐름 그림. 값과 항목 이름은 해당 절 본문의 것이다. */
type Box = readonly [label: string, role: string, x: number, y: number];

/** 앞 장면의 상자를 그대로 두고 상자를 하나씩 잇는다. 마지막 상자가 새 요소다. */
function flow(boxes: readonly Box[], count: number) {
  const nodes: ShortNode[] = boxes.slice(0, count).map(([label, role, x, y], i) => ({ id: `b${i}`, label, role, x, y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = nodes.slice(1).map((node, i) => ({ from: `b${i}`, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], highlight: [`b${count - 1}`] };
}

const PROV: readonly Box[] = [
  ["출처", "prompt·rights", C[0], R[0]],
  ["생성 조건", "model·sampling", C[0], R[1]],
  ["검증 결과", "filter·dedup", C[1], R[1]],
  ["student 연결", "template·mask", C[1], R[2]],
];

export const SEQ_PROVENANCE: ShortExplainerSpec = {
  id: "seq-prov",
  tag: "2절 생성 이력",
  question: "무엇을 남겨 두나?",
  scenes: [
    {
      label: "생성",
      title: "누가 어떤 설정으로 만들었는지 잇는다",
      subtitle: "생성 쪽 기록",
      diagram: flow(PROV, 2),
      takeaway: "**생성 조건**이 같아야 다시 만든다",
      narration: "example 하나에는 먼저 출처로 prompt source와 rights, slice를 적고, 그 옆에 teacher version, system prompt, sampling을 생성 조건으로 남긴다.",
      mentions: ["출처", "생성 조건"],
    },
    {
      label: "검증",
      title: "통과했는지와 겹치는지를 적는다",
      subtitle: "검증 쪽 기록",
      diagram: flow(PROV, 3),
      takeaway: "**검증 결과**에 dedup group이 들어간다",
      narration: "filter와 verifier의 판정, dedup group을 검증 결과로 남긴다. 만든 곳이 teacher라는 사실만으로는 품질이 보장되지 않는다.",
      mentions: ["검증 결과"],
    },
    {
      label: "연결",
      title: "마지막에 student가 읽는 모양을 잇는다",
      subtitle: "학습 쪽 기록",
      diagram: flow(PROV, 4),
      takeaway: "**student 연결**까지 있어야 이력이 닫힌다",
      narration: "student template과 loss mask를 student 연결로 적으면 example 하나의 이력이 끝까지 이어진다.",
      mentions: ["student 연결"],
    },
  ],
};

const REL: readonly Box[] = [
  ["개수", "만든·남긴·버린", C[0], R[0]],
  ["겹침 검사", "유사·benchmark", C[0], R[1]],
  ["비율과 품질", "slice·student", C[1], R[1]],
  ["receipt", "한 장에 묶음", C[1], R[2]],
];

export const SEQ_RELEASE: ShortExplainerSpec = {
  id: "seq-release",
  tag: "3절 release",
  question: "무엇으로 내보내나?",
  scenes: [
    {
      label: "겹침",
      title: "닮은 문장과 시험 문제를 걸러 본다",
      subtitle: "독립 검증",
      diagram: flow(REL, 2),
      takeaway: "**겹침 검사**는 두 가지를 본다",
      narration: "만든 수와 남긴 수, 버린 수를 세어 개수로 적고 버린 까닭을 붙인 다음, near-duplicate cluster와 benchmark overlap은 겹침 검사로 확인한다.",
      mentions: ["개수", "겹침 검사"],
    },
    {
      label: "품질",
      title: "데이터 비율과 student 결과를 잰다",
      subtitle: "student만의 평가",
      diagram: flow(REL, 3),
      takeaway: "**비율과 품질**은 따로 읽는다",
      narration: "slice mixture로 빠진 묶음을 보고, student만의 품질을 재서 비율과 품질을 확인한다.",
      mentions: ["비율과 품질"],
    },
    {
      label: "묶기",
      title: "한 receipt로 묶어 다음 판단에 넘긴다",
      subtitle: "실수 prefix는 다음 글",
      diagram: flow(REL, 4),
      takeaway: "**receipt** 하나로 재현한다",
      narration: "지금까지의 항목을 한 receipt로 묶는다. student가 자기 실수 뒤를 배워야 한다면 다음 글의 몫이다.",
      mentions: ["receipt"],
    },
  ],
};
