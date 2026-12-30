// 장면 1 overview, 장면 2 sampling-poll, 장면 3 confidence, 장면 4 limits
import { SHORT_COL, SHORT_ROW, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { fromParent } from "../follow.ts";

const zoom = fromParent(["1권 합의", "1부 거래 순서", "2장 기록 선택"], 2);

function poll(votes: string, pick: string, streak: string, result: string, total?: string): ShortDiagram {
  const cell = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base") =>
    ({ id, label, role, x: SHORT_COL[x], y: SHORT_ROW[y], tone });
  const nodes = [
    cell("votes", "이웃의 선택", votes, 0, 0, "accent"),
    cell("count", "다섯 자리", "답만 집계", 1, 0),
    cell("pick", "3표 이상", pick, 0, 1),
    cell("run", "4표 이상", streak, 1, 1),
    cell("streak", "연속 횟수", result, 1, 2, "store"),
    cell("choice", "이 노드", result === "3 / 3" ? "B로 결정" : "결정 전", 1, 3, "store"),
  ];
  const edges = [
    { from: "votes", to: "count" }, { from: "votes", to: "pick" }, { from: "count", to: "run" },
    { from: "run", to: "streak" }, { from: "streak", to: "choice" },
  ];
  if (total) {
    nodes.push(cell("total", "누적 횟수", total, 0, 2), cell("leader", "누적 선호", "B가 앞선다", 0, 3));
    edges.push({ from: "pick", to: "total" }, { from: "total", to: "leader" });
  }
  return { zoom, nodes, edges, highlight: [total ? "total" : "pick", "streak"],
    pulses: edges.map((edge, i) => ({ ...edge, delay: i * 0.15, kind: "request" as const })) };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-ava-poll",
  tag: "표본 응답",
  question: "B가 몇 번 앞서야 결정할까?",
  scenes: [
    {
      label: "첫 조사", title: "A가 네 표를 얻었다", subtitle: "다섯 명에게 묻는 예 (가정)",
      diagram: poll("A 4표, 무응답 1", "A를 선호", "A 한 번 성공", "1 / 3"),
      takeaway: "**이웃의 선택**을 보니 A가 네 표를 얻어 첫 성공을 기록했다",
      narration: "이웃의 선택을 확인하니 A가 네 표를 얻었고 한 명은 답이 늦었다. 노드는 A를 선호한다. 연속 횟수는 이제 한 번이다.",
      mentions: ["이웃의 선택", "연속 횟수"],
    },
    {
      label: "두 기준", title: "B 세 표가 바꾸는 것", subtitle: "A 한 표와 무응답 한 자리",
      diagram: poll("B 3, A 1, 무응답", "B로 변경", "한 표 부족", "0 / 3"),
      takeaway: "B가 세 표를 얻으면 선호는 바뀌고 **연속 횟수**는 0이 된다",
      narration: "다음에 물었더니 B에 세 표가 모였다. 선호가 B로 바뀌면서 A의 기록은 끊긴다. B도 네 표를 채우지 못해 연속 횟수는 0이다.",
      mentions: ["연속 횟수"],
    },
    {
      label: "기록", title: "B가 네 표를 얻어 앞선다", subtitle: "동률이던 누적 기록도 바뀐다",
      diagram: poll("B 4, A 1", "B를 선호", "B 한 번 성공", "1 / 3", "A 1회, B 2회"),
      takeaway: "B의 **누적 횟수**는 두 번이고 네 표를 연달아 얻은 횟수는 한 번이다",
      narration: "세 표 이상인 조사를 세면 직전까지 두 후보가 한 번씩이었다. B가 네 표를 받아 누적 횟수에서 앞선다. 네 표 이상을 세는 연속 횟수도 1이 된다.",
      mentions: ["누적 횟수", "연속 횟수"],
    },
    {
      label: "결정", title: "한 번 끊긴 뒤 세 번을 다시 센다", subtitle: "B 두 표 뒤 4표, 4표, 5표",
      diagram: poll("B 5표", "B를 선호", "B 세 번 연속", "3 / 3", "A 1회, B 5회"),
      takeaway: "다시 세 번 연속 성공하면 **이 노드**가 B로 결정한다",
      narration: "B 두 표에서 기록이 끊긴다. 이어 네 표, 네 표, 다섯 표를 얻자 이 노드가 B로 결정한다. 다른 노드가 무엇을 결정했는지는 이 기록만으로 알 수 없다.",
      mentions: ["이 노드"],
    },
  ],
};
