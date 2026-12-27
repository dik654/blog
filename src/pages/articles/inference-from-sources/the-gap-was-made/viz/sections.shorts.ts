import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림 셋: how-it-vanished, what-was-lost, handoff. 주인공 "기록 한 줄"은 글 머리 그림과 같은 자리·색이다. */

const at = (col: 0 | 1, row: 0 | 1 | 2 | 3, id: string, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });
const record = (role: string) => at(0, 0, "record", "기록 한 줄", role, "accent");

/* how-it-vanished */
const stone = (step: number): ShortDiagram => ({
  nodes: [
    record("돌기둥의 글"),
    at(0, 1, "columns", "다섯 단", step === 0 ? "앞면" : "긁고 다듬음", step === 0 ? "base" : "warn"),
    ...(step >= 1 ? [at(1, 1, "guess", "이름 새기기", "편집자 짐작", "muted")] : []),
    ...(step >= 2 ? [at(1, 2, "unwritten", "새 글", "새기지 않음", "warn")] : []),
    ...(step >= 3 ? [at(1, 0, "louvre", "다른 자료", "이동 경위 설명", "store")] : []),
  ],
  edges: [
    { from: "record", to: "columns", dashed: step >= 1 },
    ...(step >= 1 ? [{ from: "columns", to: "guess", dashed: true, dir: "none" as const }] : []),
    ...(step >= 2 ? [{ from: "guess", to: "unwritten", dashed: true }] : []),
    ...(step >= 3 ? [{ from: "louvre", to: "record", dashed: true, dir: "none" as const }] : []),
  ],
  highlight: [step === 0 ? "columns" : step === 1 ? "guess" : step === 2 ? "unwritten" : "louvre"],
});

export const GAP_STONE_SHORT: ShortExplainerSpec = {
  id: "hi-gap-stone",
  tag: "사라진 방식",
  question: "깨진 걸까, 지운 걸까?",
  scenes: [
    {
      label: "돌기둥",
      title: "조각은 맞췄지만 다섯 단은 비었다",
      subtitle: "남은 것과 빈 곳",
      diagram: stone(0),
      takeaway: "조각난 **돌기둥**은 다시 맞춰졌다",
      narration: "높이가 8피트에 가까운 돌기둥은 조각난 채 발견됐지만 어렵지 않게 다시 맞춰졌다. 복구되지 않은 곳은 앞면의 다섯 단이다.",
      mentions: ["돌기둥", "다섯 단"],
    },
    {
      label: "짐작",
      title: "매끄럽게 다듬은 까닭은 짐작이다",
      subtitle: "편집자의 짐작",
      diagram: stone(1),
      takeaway: "**다섯 단**을 긁고 돌을 다시 다듬었다",
      narration: "글자가 닳은 것이 아니라 긁어내고 다시 다듬은 흔적이다. 편집자는 정복자가 이름 새기기를 하려던 것으로 짐작한다.",
      mentions: ["다섯 단", "이름 새기기"],
    },
    {
      label: "빈자리",
      title: "새 글은 끝내 새겨지지 않았다",
      subtitle: "지운 뒤",
      diagram: stone(2),
      takeaway: "**새 글**이 없어 누가 가져갔는지 단서가 없다",
      narration: "실제로는 새 글을 새기지 않았다. 그래서 지운 자리에서는 누가 돌을 가져갔는지 알 수 없다.",
      mentions: ["새 글"],
    },
    {
      label: "다른 자료",
      title: "이동 경위는 다른 자료가 말한다",
      subtitle: "돌 밖의 근거",
      diagram: stone(3),
      takeaway: "이동 경위는 **다른 자료**의 설명이다",
      narration: "루브르 박물관은 이 돌이 전리품으로 수사에 옮겨졌다고 설명한다. 지운 자리에 이름이 없다는 사실과 다른 자료의 설명은 따로 둔다.",
      mentions: ["다른 자료", "이동 경위"],
    },
  ],
};

/* what-was-lost */
const line = (step: number): ShortDiagram => ({
  nodes: [
    record("65조까지"),
    at(0, 1, "hole", "다섯 단", "빈자리", "warn"),
    at(0, 2, "next", "100조부터", "상인의 대리인", "store"),
    ...(step >= 1 ? [at(1, 1, "topic", "주제 셋", "주에 적힘")] : []),
    ...(step >= 2 ? [at(1, 2, "favor", "유리한 쪽", "알 수 없음", "muted")] : []),
  ],
  edges: [
    { from: "record", to: "hole", dashed: true },
    { from: "hole", to: "next", dashed: true },
    ...(step >= 1 ? [{ from: "hole", to: "topic", dir: "none" as const }] : []),
    ...(step >= 2 ? [{ from: "topic", to: "favor", dashed: true, dir: "none" as const }] : []),
  ],
  highlight: [step === 0 ? "hole" : step === 1 ? "topic" : "favor"],
});

export const GAP_LOST_SHORT: ShortExplainerSpec = {
  id: "hi-gap-lost",
  tag: "말할 수 있는 선",
  question: "빈자리를 어디까지 알까?",
  scenes: [
    {
      label: "앞과 뒤",
      title: "끊긴 앞뒤가 공백의 모양을 그린다",
      subtitle: "남은 조항",
      diagram: line(0),
      takeaway: "**65조까지**와 **100조부터** 사이가 비었다",
      narration: "65조까지는 정원사를 다루고 100조부터는 상인의 대리인을 다룬다. 그 사이의 다섯 단은 빈자리다.",
      mentions: ["65조까지", "100조부터", "다섯 단"],
    },
    {
      label: "주제",
      title: "편집자 주에 주제가 적혀 있다",
      subtitle: "받쳐지는 주장",
      diagram: line(1),
      takeaway: "**주제 셋**까지는 남은 자료가 받친다",
      narration: "정원사의 나머지 규정, 세든 집의 규정, 상인과 대리인의 관계가 주제 셋이다.",
      mentions: ["주제 셋"],
    },
    {
      label: "내용",
      title: "누구에게 유리했는지는 모른다",
      subtitle: "받쳐지지 않는 주장",
      diagram: line(2),
      takeaway: "**유리한 쪽**은 적지 않는다",
      narration: "세든 집의 규정이 있었다는 말과 집주인에게 유리했다는 말은 수준이 다르다. 유리한 쪽은 이 사료로 알 수 없다.",
      mentions: ["유리한 쪽"],
    },
  ],
};

/* handoff */
const names = (step: number): ShortDiagram => ({
  nodes: [
    record("돌의 글"),
    at(0, 1, "material", "남은 자료", "걸러짐과 지움"),
    ...(step >= 1 ? [at(1, 0, "reader", "읽는 쪽", "이름을 가져옴", "warn")] : []),
    ...(step >= 2 ? [at(1, 1, "ours", "법전", "우리가 부름"), at(1, 2, "own", "스스로의 이름", "따로 적힘", "store")] : []),
  ],
  edges: [
    { from: "record", to: "material", dashed: true },
    ...(step >= 1 ? [{ from: "reader", to: "record" }] : []),
    ...(step >= 2 ? [{ from: "reader", to: "ours" }, { from: "ours", to: "own", dashed: true, dir: "none" as const }] : []),
  ],
  highlight: step === 0 ? ["material"] : step === 1 ? ["reader"] : ["ours", "own"],
});

export const GAP_NEXT_SHORT: ShortExplainerSpec = {
  id: "hi-gap-next",
  tag: "다음 질문",
  question: "걸러짐은 어디서 올까?",
  scenes: [
    {
      label: "자료 쪽",
      title: "앞의 두 글은 자료 쪽을 봤다",
      subtitle: "남기까지",
      diagram: names(0),
      takeaway: "**남은 자료**는 걸러지고 지워진 뒤의 것이다",
      narration: "앞 글은 재료와 세월에 걸러진 자료를, 이 글은 사람이 지운 자리를 다뤘다. 둘 다 남은 자료 쪽의 이야기다.",
      mentions: ["남은 자료"],
    },
    {
      label: "읽는 쪽",
      title: "읽는 쪽이 들고 오는 것도 있다",
      subtitle: "또 다른 걸름",
      diagram: names(1),
      takeaway: "**읽는 쪽**도 무언가를 들고 온다",
      narration: "걸러짐이 자료 쪽에서만 들어오지는 않는다. 읽는 쪽이 가져오는 것도 있다.",
      mentions: ["읽는 쪽"],
    },
    {
      label: "이름",
      title: "우리는 이 글을 법전이라고 부른다",
      subtitle: "다음 글의 질문",
      diagram: names(2),
      takeaway: "**법전**과 **스스로의 이름**은 같을까?",
      narration: "우리가 붙인 법전이라는 이름과 돌에 새긴 글의 스스로의 이름이 다르다면, 그 이름은 무엇을 더하고 무엇을 가릴까?",
      mentions: ["법전", "스스로의 이름"],
    },
  ],
};
