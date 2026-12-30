// 장면 1 overview, 장면 2 capability, 장면 3 result-contract, 장면 4 effects, 장면 5 execution-loop
/**
 * 글 머리 큰 그림: ai/code-mode-runtime-contracts(3권 7장의 더 읽기 글). 장 흐름(chapter-many-tools)의 "많은 도구" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있고, 이 글에서는 issue 다섯 건에 label을 붙이는 요청이다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "많은 도구", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const NODES: readonly ShortNode[] = [
  { id: "req", label: "요청 하나", role: "이슈 5건", x: C[0], y: R[0] },
  { id: "main", label: "많은 도구", role: "7장의 본 흐름", x: C[1], y: R[0] },
  { id: "br", label: "프로그램", role: "반복문 실행", x: C[1], y: R[1] },
  { id: "cap", label: "허용한 도구", role: "읽기와 쓰기", x: C[0], y: R[1] },
  { id: "result", label: "결과 한도", role: "50행·32 KiB", x: C[0], y: R[2] },
  { id: "effect", label: "재시도 후보", role: "#104·#105", x: C[1], y: R[2] },
  { id: "loop", label: "실행 한도", role: "5초·재시도", x: C[0], y: R[3] },
];
const EDGES = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "cap" },
  { from: "cap", to: "result" },
  { from: "result", to: "effect" },
  { from: "result", to: "loop" },
] as const;

function upto(count: number) {
  const nodes = NODES.slice(0, count).map((node, i): ShortNode => ({ ...node, tone: i === count - 1 ? "accent" : "base" }));
  const ids = new Set(nodes.map((node) => node.id));
  const edges = EDGES.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" as const }], zoom: ZOOM, highlight: [nodes[count - 1].id] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cm-contract",
  tag: "7장 갈라짐 · 실행 계약",
  question: "프로그램에 이슈 처리를 어디까지 맡길까?",
  scenes: [
    {
      label: "반복문",
      title: "같은 코드를 돌려도 결과는 달라질 수 있다",
      subtitle: "00절 · 실행 환경의 역할",
      diagram: upto(3),
      takeaway: "**프로그램**이 같은 순서로 요청해도 응답은 달라질 수 있다",
      narration: "‘많은 도구’에서 이슈에 라벨을 붙이는 요청 하나로 넘어간다. 실행 환경은 모델이 짠 프로그램의 반복문을 돌린다. 이슈 API의 응답 내용과 시각은 매번 다를 수 있다.",
      mentions: ["요청 하나", "많은 도구", "프로그램", "반복문"],
    },
    {
      label: "권한",
      title: "타입이 맞아도 권한은 따로 확인한다",
      subtitle: "01절 · 입력 형식과 권한",
      diagram: upto(4),
      takeaway: "프로그램은 이번 요청에 **허용한 도구**만 쓸 수 있다",
      narration: "읽기와 쓰기에 허용한 도구는 각각 repo.read와 issue.write다. 컴파일을 마쳐도 셸을 실행하거나 임의의 주소에 접속할 권한은 생기지 않는다.",
      mentions: ["허용한 도구", "읽기와 쓰기"],
    },
    {
      label: "결과",
      title: "모델에 보낼 항목과 크기를 제한한다",
      subtitle: "02절 · 결과 공개 기준",
      diagram: upto(5),
      takeaway: "**결과 한도**를 지키려면 행 수와 바이트 수를 모두 확인한다",
      narration: "모델에 보낼 표의 한도는 50행·32 KiB다. 행 수가 적어도 한 행의 값이 크면 표 전체가 용량 한도를 넘을 수 있다.",
      mentions: ["결과 한도", "50행·32 KiB"],
    },
    {
      label: "재시도",
      title: "#103의 응답이 늦으면 처리 기록부터 본다",
      subtitle: "03절 · 외부 서비스에 남은 변경",
      diagram: upto(6),
      takeaway: "지금 **재시도 후보**로 남는 건 #104·#105뿐이다",
      narration: "#101과 #102에는 라벨이 붙었다. #103은 응답이 늦어 결과를 모른다. 아직 시작하지 않은 #104·#105만 재시도 후보에 남긴다. #103은 처리 기록부터 확인한다.",
      mentions: ["재시도 후보", "#104·#105"],
      textOnly: ["#101", "#102", "#103"],
    },
    {
      label: "한도",
      title: "오류를 보고 코드를 고칠 때도 한도를 둔다",
      subtitle: "04절 · 실행 시간과 재시도 횟수",
      diagram: upto(7),
      takeaway: "**실행 한도**를 정할 때 시간과 재시도 횟수를 구분한다",
      narration: "샌드박스는 목록에 있는 API만 허용한다. 한 번에 실행하는 시간은 최대 5초다. 오류가 나면 모델이 코드를 고치고 정해 둔 횟수까지만 다시 시도한다.",
      mentions: ["실행 한도"],
    },
  ],
};
