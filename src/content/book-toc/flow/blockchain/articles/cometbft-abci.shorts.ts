// 장면 1 overview, 장면 2 abci-client, 장면 3 prepare-process, 장면 4 finalize-commit
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["5권 앱과 합의", "1부 블록 전달", "3장 반영 시점"], origin: { x: 222, y: 25 } };
const node = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

function diagram(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    zoom, nodes, edges, highlight,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const start = (saved: string) => [
  node("input", 0, 0, "제안할 자료", "거래 3건"),
  node("call", 1, 0, "앱 호출", "B41 처리", "accent"),
  node("answer", 1, 1, "앱의 응답", "거래 2건"),
  node("disk", 0, 1, "저장한 상태", saved, "store"),
];
const base = [["input", "call"], ["call", "answer"]] as const;
const links = [node("conn", 1, 2, "네 연결", "역할별 상태"), node("commit", 0, 2, "Commit", "높이 맞춤")];
const checks = [node("verdict", 0, 3, "판정", "ACCEPT"), node("cache", 1, 3, "후보 칸", "hash별")];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-cometbft-abci",
  tag: "앱 호출",
  question: "B41은 언제 저장될까?",
  scenes: [
    {
      label: "한 높이",
      title: "합의가 정해도 저장은 아직이다",
      subtitle: "세 거래에서 B41을 만든다",
      diagram: diagram(start("아직 h40"), base, ["disk"]),
      takeaway: "B41이 정해져도 **저장한 상태**는 아직 h40이다.",
      narration: "제안할 자료인 거래 3건으로 앱 호출을 하면 앱의 응답으로 거래 2건이 온다. 합의가 B41을 정해도 저장한 상태는 h40이다.",
      mentions: ["제안할 자료", "앱 호출", "앱의 응답", "저장한 상태", "h40"],
    },
    {
      label: "연결",
      title: "연결마다 다른 상태를 본다",
      subtitle: "consensus·mempool·query·snapshot",
      diagram: diagram([...start("아직 h40"), ...links], [...base, ["commit", "disk"], ["conn", "commit"]], ["conn", "commit"]),
      takeaway: "**네 연결**의 상태는 Commit에서 높이를 맞춘다.",
      narration: "네 연결은 같은 앱을 부르지만 보는 상태가 다르고 Commit에서 다시 맞춘다.",
      mentions: ["네 연결", "Commit"],
    },
    {
      label: "후보",
      title: "후보를 만들고 같은 답으로 판정한다",
      subtitle: "Prepare → Process",
      diagram: diagram([...start("아직 h40"), ...links, ...checks], [...base, ["commit", "disk"], ["conn", "commit"], ["cache", "verdict"]], ["verdict", "cache"]),
      takeaway: "**판정**은 같게, 실행 결과는 **후보 칸**에 따로 둔다.",
      narration: "각 검증자 앱의 판정은 같아야 한다. 미리 실행한 결과는 후보 칸에 둔다.",
      mentions: ["판정", "후보 칸"],
    },
    {
      label: "저장",
      title: "Finalize가 계산하고 Commit이 저장한다",
      subtitle: "S40 → S41, 그다음 디스크",
      diagram: diagram(
        [...start("h41 · A41"), ...links, ...checks].map((item) =>
          item.id === "call" ? { ...item, role: "Finalize" } : item.id === "answer" ? { ...item, role: "A41" } : item),
        [...base, ["commit", "disk"], ["conn", "commit"], ["cache", "verdict"]], ["answer", "disk"]),
      takeaway: "**Commit** 뒤에야 **저장한 상태**가 h41이 된다.",
      narration: "Finalize에 대한 앱의 응답에는 A41이 담긴다. Commit이 성공하면 저장한 상태가 h41이 된다.",
      mentions: ["Finalize", "앱의 응답", "A41", "Commit", "저장한 상태", "h41"],
    },
  ],
};
