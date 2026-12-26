import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** #handoff 절 머리 그림. mask와 함께 receipt에 적는 것과 그것을 읽는 consumer의 흐름이다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const MASK = N("mask", "mask", "K=4, N=10", C[0], R[0], "accent");
const WHAT = N("what", "대상·단위", "tensor, unit", C[0], R[1]);
const REC = N("rec", "receipt", "분모·세대", C[1], R[1], "store");
const FMT = N("fmt", "export 형식", "value·index", C[1], R[2]);
const USE = N("use", "consumer", "읽는 kernel", C[0], R[2]);
const E = [{ from: "mask", to: "what" }, { from: "what", to: "rec" }, { from: "rec", to: "fmt" }, { from: "fmt", to: "use" }] as const;

export const PRUNING_HANDOFF: ShortExplainerSpec = {
  id: "prune-handoff",
  tag: "4절 넘기기",
  question: "mask 다음은 누가 받나?",
  scenes: [
    {
      label: "대상",
      title: "어느 checkpoint의 무엇을 지웠는지 적는다",
      subtitle: "tensor와 제거 단위",
      diagram: { nodes: [MASK, WHAT], edges: E.slice(0, 1), pulses: [{ from: "mask", to: "what", kind: "payload" }], highlight: ["what"] },
      takeaway: "**mask**는 **대상·단위**와 함께 적어야 읽힌다",
      narration: "mask 숫자만으로는 부족하다. base checkpoint와 대상·단위를 함께 적어야 무엇을 지웠는지 알 수 있다.",
      mentions: ["mask", "대상·단위"],
    },
    {
      label: "영수증",
      title: "분모와 mask generation까지 남긴다",
      subtitle: "나중에 대조할 기록",
      diagram: { nodes: [MASK, WHAT, REC], edges: E.slice(0, 2), pulses: [{ from: "what", to: "rec", kind: "payload" }], highlight: ["rec"] },
      takeaway: "**receipt**에 분모와 세대가 빠지면 비율을 다시 못 센다",
      narration: "receipt에는 density 분모와 mask generation을 남긴다. 같은 60%라도 분모가 다르면 다른 뜻이다.",
      mentions: ["receipt"],
    },
    {
      label: "소비",
      title: "저장 형식과 받아 쓸 kernel을 정한다",
      subtitle: "여기서 이득이 결정된다",
      diagram: { nodes: [MASK, WHAT, REC, FMT, USE], edges: E, pulses: [{ from: "fmt", to: "use", kind: "request" }], highlight: ["fmt", "use"] },
      takeaway: "**consumer**가 없으면 60% sparse는 통계에 그칠 수 있다",
      narration: "export 형식과 그것을 읽을 consumer까지 적는다. 이 연결이 없으면 sparse 비율은 저장에도 실행에도 뜻이 없는 숫자가 될 수 있다.",
      mentions: ["export 형식", "consumer"],
    },
  ],
};
