// 장면 1 overview, 장면 2 checktx, 장면 3 clist, 장면 4 recheck
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["5권 앱과 합의", "1부 블록 전달", "2장 제안 과정"], origin: { x: 222, y: 99 } };
const node = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

function diagram(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    zoom, nodes, edges, highlight,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const input = node("input", 0, 0, "접수한 거래", "T1·T2", "accent");
const pool = (role: string) => node("pool", 0, 1, "대기 목록", role, "store");
const candidate = (role: string) => node("candidate", 0, 2, "제안 후보", role);
const checks = [node("cache", 1, 0, "본 목록", "key 선점"), node("app", 1, 1, "앱 검사", "CheckTx")];
const limit = node("limit", 1, 2, "두 한도", "bytes·gas");
const after = [node("commit", 0, 3, "Commit", "X41 저장"), node("recheck", 1, 3, "재검사", "T2 제거")];
const checkLinks = [["input", "cache"], ["cache", "app"], ["app", "pool"], ["pool", "candidate"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-comet-mempool",
  tag: "접수와 대기",
  question: "승인하면 블록에 담길까?",
  scenes: [
    {
      label: "한 세대",
      title: "접수한 거래는 아직 후보가 아니다",
      subtitle: "접수한 거래 → 제안 후보",
      diagram: diagram([input, pool("900B"), candidate("아직 미정")], [["input", "pool"], ["pool", "candidate"]], ["input"]),
      takeaway: "**접수한 거래**가 곧 블록에 담긴 거래는 아니다.",
      narration: "접수한 거래 T1·T2는 대기 목록을 거쳐 제안 후보가 된다. 대기 목록에는 이미 900B가 있다.",
      mentions: ["접수한 거래", "대기 목록", "제안 후보", "900B"],
    },
    {
      label: "검사",
      title: "두 번 확인해도 한도는 넘을 수 있다",
      subtitle: "본 목록 → 앱 검사 → 대기 목록",
      diagram: diagram([input, ...checks, pool("1,060B"), candidate("아직 미정")], checkLinks, ["cache", "app", "pool"]),
      takeaway: "동시에 통과하면 **대기 목록**은 1,060B가 될 수 있다.",
      narration: "본 목록에 key를 올리고 앱 검사를 거친다. 두 응답이 겹치면 대기 목록이 1,000B 한도를 넘어 1,060B가 될 수 있다.",
      mentions: ["본 목록", "앱 검사", "대기 목록", "1,060B"],
    },
    {
      label: "읽기",
      title: "두 한도 안에서 앞부터 읽는다",
      subtitle: "bytes와 gas를 따로 더한다",
      diagram: diagram([input, ...checks, pool("1,060B"), candidate("T1 선택"), limit], [...checkLinks, ["limit", "candidate"]], ["candidate", "limit"]),
      takeaway: "**두 한도** 안에서 읽은 것이 **제안 후보**다.",
      narration: "두 한도를 따로 더하며 대기 목록 앞에서부터 읽는다. 예에서는 T1이 제안 후보로 뽑히고 T2는 남는다.",
      mentions: ["두 한도", "대기 목록", "제안 후보"],
    },
    {
      label: "재검사",
      title: "저장한 뒤 남은 거래를 다시 본다",
      subtitle: "Commit → Update → 재검사",
      diagram: diagram([input, ...checks, pool("T1·T2 빠짐"), candidate("T1 결정"), limit, ...after], [...checkLinks, ["limit", "candidate"], ["candidate", "commit"], ["commit", "recheck"]], ["commit", "recheck"]),
      takeaway: "**Commit** 뒤의 **재검사**를 마쳐야 새 접수가 시작된다.",
      narration: "Commit이 X41을 저장하면 T1은 대기 목록에서 지운다. 남은 T2는 재검사에서 invalid가 되어 빠진다.",
      mentions: ["Commit", "X41", "대기 목록", "재검사"],
    },
  ],
};
