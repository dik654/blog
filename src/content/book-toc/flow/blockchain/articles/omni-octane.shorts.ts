// 장면 1 overview, 장면 2 proposal-build, 장면 3 validate-finalize, 장면 4 event-release
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["5권 앱과 합의", "2부 체인 비교", "5장 후속 처리"], origin: { x: 222, y: 25 } };
const node = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

function diagram(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    zoom, nodes, edges, highlight,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const call = node("call", 0, 0, "앱의 호출", "합의 엔진");
const app = node("app", 1, 0, "Octane 앱", "A100·H100", "accent");
const exec = (role: string) => node("exec", 1, 1, "실행 프로그램", role);
const payload = node("payload", 0, 1, "실행할 자료", "P101·id101", "accent");
const proposal = node("proposal", 0, 2, "제안 C101", "거래 한 개");
const block = node("block", 1, 2, "블록 B101", "순서 확정", "store");
const head = node("head", 1, 3, "head EP101", "FCU VALID", "store");
const events = node("events", 0, 3, "이벤트 5개", "4개 반영", "warn");

const base = [["call", "app"], ["app", "exec"]] as const;
const built = [...base, ["exec", "payload"], ["payload", "proposal"]] as const;
const decided = [...built, ["proposal", "block"], ["block", "head"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-omni-octane",
  tag: "실행으로 전달",
  question: "P101은 언제 확정될까?",
  scenes: [
    {
      label: "맡은 일",
      title: "합의와 실행 사이에 앱이 선다",
      subtitle: "높이 101, 실행 head H100",
      diagram: diagram([call, app, exec("head H100")], base, ["app"]),
      takeaway: "**Octane 앱**이 앱의 호출을 실행 프로그램으로 옮긴다.",
      narration: "합의 엔진에서 앱의 호출이 오면 Octane 앱은 A100과 H100을 기준으로 실행 프로그램과 이야기한다.",
      mentions: ["앱의 호출", "합의 엔진", "Octane 앱", "실행 프로그램", "A100", "H100"],
    },
    {
      label: "만들기",
      title: "P101을 만들어 제안에 담는다",
      subtitle: "id101은 build를 다시 찾는 표식",
      diagram: diagram([call, app, exec("head H100"), payload, proposal], built, ["payload", "proposal"]),
      takeaway: "**실행할 자료** P101이 거래 한 개로 제안 C101에 담긴다.",
      narration: "실행 프로그램이 id101로 실행할 자료 P101을 돌려주면 앱은 거래 한 개에 담아 제안 C101로 낸다.",
      mentions: ["실행 프로그램", "id101", "실행할 자료", "P101", "거래 한 개", "제안 C101"],
    },
    {
      label: "확정",
      title: "순서를 정한 뒤에 head를 옮긴다",
      subtitle: "Commit 다음에 FCU",
      diagram: diagram([call, app, exec("P101 판정"), payload, proposal, block, head], decided, ["block", "head"]),
      takeaway: "**블록 B101** 뒤에 FCU VALID가 와야 **head EP101**이 된다.",
      narration: "블록 B101은 순서 확정만 뜻한다. FCU VALID를 받아야 head EP101로 옮겨 간다.",
      mentions: ["블록 B101", "순서 확정", "FCU VALID", "head EP101"],
    },
    {
      label: "이벤트",
      title: "로그는 이벤트마다 따로 반영한다",
      subtitle: "가정: 5개 중 1개 실패",
      diagram: diagram([call, app, exec("P101 판정"), payload, proposal, block, head, events], [...decided, ["head", "events"]], ["events"]),
      takeaway: "**head EP101**이어도 이벤트 5개 중 4개 반영에 그칠 수 있다.",
      narration: "head EP101의 로그에서 이벤트 5개를 가져와 따로 실행한다. 하나가 실패하면 4개 반영만 남는다.",
      mentions: ["head EP101", "이벤트 5개", "4개 반영"],
    },
  ],
};
