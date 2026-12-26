import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: pipeline(3절). 표 세 장(ERP·구매 시스템·엑셀)이 정규화 → 차단 → 점수 → 사람 → 대응표 → 관문을 지나 객체가 되는 길.
 * 숫자는 ../../source-tables-to-objects-entity-resolution.tsx 머리 주석의 공유 숫자(설명용 가정).
 */
const SRC = (wide = false): ShortNode => ({ id: "src", label: "원천 표", role: "ERP·구매·엑셀", x: C[0], y: R[0], w: wide ? 284 : undefined, tone: "store" });
const NORM: ShortNode = { id: "norm", label: "정규화", role: "P-00417", x: C[1], y: R[0] };
const BLOCK: ShortNode = { id: "block", label: "차단", role: "후보만", x: C[1], y: R[1] };
const SCORE: ShortNode = { id: "score", label: "점수", role: "무게 합", x: C[0], y: R[1] };
const HUMAN: ShortNode = { id: "human", label: "사람", role: "애매한 쌍", x: C[0], y: R[2], tone: "warn" };
const XWALK: ShortNode = { id: "xwalk", label: "대응표", role: "결정 기록", x: C[1], y: R[2], tone: "store" };
const GATE: ShortNode = { id: "gate", label: "관문", role: "실패 격리", x: C[1], y: R[3] };
const OBJ: ShortNode = { id: "obj", label: "객체", role: "정본 키", x: C[0], y: R[3], tone: "accent" };

export const SOURCE_PIPELINE_SHORT: ShortExplainerSpec = {
  id: "source-to-object-pipeline",
  tag: "표에서 객체로 · 한 바퀴",
  question: "표 셋이 객체가 되는 길",
  scenes: [
    {
      label: "표 셋",
      title: "같은 부품이 표마다 다르게 적혀 있다",
      subtitle: "ERP는 P-00417, 구매는 417, 엑셀은 P-417",
      diagram: { nodes: [SRC(true)], marks: [{ x: 144, y: 110, text: "P-00417 · 417 · P-417", anchor: "middle" }], highlight: ["src"] },
      takeaway: "첫 일은 **품번 셋**이 같은지 따지는 것",
      narration: "원천 표 세 장(ERP, 구매 시스템, 엑셀)에는 같은 부품이 P-00417, 417, P-417로 적혀 있어서, 올리려면 이 셋이 같은 부품이라는 것부터 맞춰야 한다.",
      mentions: ["원천 표", "P-00417", "417", "P-417"],
    },
    {
      label: "정규화",
      title: "형식 규칙으로 대부분 풀린다",
      subtitle: "접두어를 붙이고 5자리로 채운다",
      diagram: { nodes: [SRC(), NORM], marks: [{ x: 144, y: 100, text: "417 → P-00417", anchor: "middle" }], edges: [{ from: "src", to: "norm", label: "규칙" }], pulses: [{ from: "src", to: "norm", kind: "payload" }], highlight: ["norm"] },
      takeaway: "세 표기가 **P-00417** 하나로 모인다",
      narration: "정규화는 접두어 P-를 붙이고 숫자를 다섯 자리로 채우는 규칙이라서, 거치고 나면 세 표기가 P-00417 하나로 모인다. 형식 차이는 이렇게 규칙으로 푸는 편이 낫다.",
      mentions: ["정규화", "P-00417", "규칙"],
    },
    {
      label: "차단",
      title: "모든 쌍을 비교하지 않고 후보만 남긴다",
      subtitle: "1,000건의 모든 쌍은 499,500개",
      diagram: { nodes: [SRC(), NORM, BLOCK], edges: [{ from: "src", to: "norm", dir: "none" }, { from: "norm", to: "block", label: "후보만", labelSide: "flip" }], pulses: [{ from: "norm", to: "block", kind: "payload" }], marks: [{ x: 144, y: 160, text: "49,500쌍만 비교", anchor: "middle" }], highlight: ["block"] },
      takeaway: "후보만 남기면 쌍이 **49,500**개가 된다",
      narration: "레코드 1,000건의 모든 쌍은 499,500개다. 차단으로 100건씩 열 칸을 나눠 같은 칸 안의 후보만 비교하면 49,500쌍이면 된다.",
      mentions: ["차단", "후보만", "49,500"],
    },
    {
      label: "점수",
      title: "필드마다 증거의 무게를 더한다",
      subtitle: "이름이 같으면 +9.64, 다르면 -4.31",
      diagram: { nodes: [SRC(), NORM, BLOCK, SCORE], edges: [{ from: "src", to: "norm", dir: "none" }, { from: "norm", to: "block", dir: "none" }, { from: "block", to: "score" }], pulses: [{ from: "block", to: "score", kind: "payload" }], marks: [{ x: 144, y: 160, text: "청솔정밀 0.9996", anchor: "middle" }], highlight: ["score"] },
      takeaway: "무게를 더하면 **0.9996** 같은 확률이 나온다",
      narration: "점수는 후보 쌍마다 필드별 증거를 무게 합으로 더해 같은 개체일 확률을 얻는 일이다. 청솔정밀은 11.38이 되어 0.9996이고, 해오름부품은 V-402가 0.9996, V-405가 0.97이다.",
      mentions: ["점수", "무게 합", "0.9996"],
    },
    {
      label: "사람",
      title: "애매한 쌍은 사람이 정하고 기록한다",
      subtitle: "결정한 사람과 날짜가 대응표에 남는다",
      diagram: { nodes: [SRC(), NORM, BLOCK, SCORE, HUMAN, XWALK], edges: [{ from: "src", to: "norm", dir: "none" }, { from: "norm", to: "block", dir: "none" }, { from: "block", to: "score", dir: "none" }, { from: "score", to: "human", label: "애매" }, { from: "human", to: "xwalk", label: "기록" }], pulses: [{ from: "human", to: "xwalk", kind: "payload" }], highlight: ["human", "xwalk"] },
      takeaway: "사람의 결정도 **대응표**에 한 줄로 남는다",
      narration: "해오름부품은 한 행에 후보 둘이 다 높아 애매하므로 사람이 정하는데, 그 결정을 대응표에 남겨 두어야 다시 돌려도 같은 결과가 나온다.",
      mentions: ["사람", "대응표", "애매"],
    },
    {
      label: "관문",
      title: "관문을 통과한 행만 객체가 된다",
      subtitle: "실패한 행은 예외 목록으로 간다",
      diagram: { nodes: [SRC(), NORM, BLOCK, SCORE, HUMAN, XWALK, GATE, OBJ], edges: [{ from: "src", to: "norm", dir: "none" }, { from: "norm", to: "block", dir: "none" }, { from: "block", to: "score", dir: "none" }, { from: "score", to: "human", dir: "none" }, { from: "human", to: "xwalk", dir: "none" }, { from: "xwalk", to: "gate" }, { from: "gate", to: "obj", label: "통과" }], pulses: [{ from: "gate", to: "obj", kind: "payload" }], highlight: ["gate", "obj"] },
      takeaway: "통과한 행만 **정본 키**의 객체가 된다",
      narration: "대응표를 거친 행이 관문에서 검사를 받고, 통과한 것만 정본 키를 가진 객체가 된다. 실패한 행은 조용히 빠지지 않고 격리된다.",
      mentions: ["관문", "객체", "정본 키", "통과"],
    },
  ],
};
