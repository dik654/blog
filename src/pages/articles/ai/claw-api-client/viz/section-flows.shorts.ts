import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #openai-compat, #prompt-cache의 절 머리 흐름. */
type Edge = { from: string; to: string };

/** 앞에서부터 count개 칸을 보이고 마지막 칸을 켠다. */
function upto(all: readonly ShortNode[], edges: readonly Edge[], count: number) {
  const nodes = all.slice(0, count).map((node, i): ShortNode => ({ ...node, tone: i === count - 1 ? "accent" : "base" }));
  const ids = new Set(nodes.map((node) => node.id));
  const shown = edges.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const last = shown[shown.length - 1];
  return { nodes, edges: shown, pulses: last ? [{ ...last, kind: "payload" as const }] : [], highlight: [nodes[count - 1].id] };
}

const COMPAT: readonly ShortNode[] = [
  { id: "name", label: "호환 표시", role: "URL이 비슷", x: C[0], y: R[0] },
  { id: "fix", label: "fixture", role: "같은 입력", x: C[1], y: R[0] },
  { id: "call", label: "tool 조립", role: "call ID별", x: C[1], y: R[1] },
  { id: "eof", label: "중간 EOF", role: "실패 확인", x: C[0], y: R[1] },
  { id: "cmp", label: "event 비교", role: "순서·usage", x: C[0], y: R[2] },
  { id: "matrix", label: "지원 표", role: "모델별로", x: C[1], y: R[2] },
];
const COMPAT_EDGES: readonly Edge[] = [
  { from: "name", to: "fix" },
  { from: "fix", to: "call" },
  { from: "call", to: "eof" },
  { from: "eof", to: "cmp" },
  { from: "cmp", to: "matrix" },
];

export const API_CONTRACT: ShortExplainerSpec = {
  id: "api-contract",
  tag: "호환 확인",
  question: "호환이면 다 같을까?",
  scenes: [
    {
      label: "입력",
      title: "이름 대신 같은 입력을 재생한다",
      subtitle: "URL 모양은 증거가 아니다",
      diagram: upto(COMPAT, COMPAT_EDGES, 3),
      takeaway: "**fixture**를 넣어 실제 동작을 본다",
      narration: "호환 표시만 보고 믿지 않고 같은 fixture를 넣어 tool 조립까지 본다.",
      mentions: ["호환 표시", "fixture", "tool 조립"],
    },
    {
      label: "어려운 것",
      title: "섞인 tool 호출과 중간 끊김을 넣는다",
      subtitle: "성공 예만으로는 부족하다",
      diagram: upto(COMPAT, COMPAT_EDGES, 4),
      takeaway: "**중간 EOF**는 성공으로 치지 않는다",
      narration: "tool 조립은 call ID별로 하고, 중간 EOF가 실패로 남는지 확인한다.",
      mentions: ["tool 조립", "중간 EOF", "call ID"],
    },
    {
      label: "판정",
      title: "event를 비교해 지원 표를 적는다",
      subtitle: "revision이 바뀌면 다시",
      diagram: upto(COMPAT, COMPAT_EDGES, 6),
      takeaway: "**지원 표**는 모델과 version별이다",
      narration: "event 비교에서 순서와 usage가 맞아야 지원 표에 통과로 적는다.",
      mentions: ["event 비교", "지원 표"],
    },
  ],
};

const CACHE: readonly ShortNode[] = [
  { id: "req", label: "요청", role: "앞+뒤", x: C[0], y: R[0] },
  { id: "prov", label: "provider", role: "앞 계산 재사용", x: C[1], y: R[0] },
  { id: "cost", label: "read·write", role: "usage로 확인", x: C[1], y: R[1] },
  { id: "local", label: "로컬 cache", role: "30초 응답", x: C[0], y: R[1] },
  { id: "replay", label: "tool 재실행", role: "따로 막기", x: C[0], y: R[2], w: 128 },
];
const CACHE_EDGES: readonly Edge[] = [
  { from: "req", to: "prov" },
  { from: "prov", to: "cost" },
  { from: "req", to: "local" },
  { from: "local", to: "replay" },
];

export const API_CACHE: ShortExplainerSpec = {
  id: "api-cache",
  tag: "cache 둘",
  question: "무엇을 다시 쓰나?",
  scenes: [
    {
      label: "계산",
      title: "provider는 같은 앞부분의 계산을 쓴다",
      subtitle: "뒤와 출력은 새로 계산",
      diagram: upto(CACHE, CACHE_EDGES, 3),
      takeaway: "**read·write** token을 usage로 확인한다",
      narration: "요청의 같은 앞부분은 provider가 계산을 다시 쓴다. 실제로 그랬는지는 read·write usage로 본다.",
      mentions: ["provider", "read·write", "usage"],
    },
    {
      label: "응답",
      title: "로컬 cache는 응답을 30초 다시 낸다",
      subtitle: "전체 요청이 같을 때",
      diagram: upto(CACHE, CACHE_EDGES, 4),
      takeaway: "**로컬 cache**는 응답 자체를 돌려준다",
      narration: "Pinned 구현의 로컬 cache는 요청 전체의 fingerprint가 같으면 저장한 응답을 30초 동안 돌려준다.",
      mentions: ["로컬 cache", "30초"],
    },
    {
      label: "위험",
      title: "다시 낸 응답이 tool을 또 부를 수 있다",
      subtitle: "권한과 receipt를 다시",
      diagram: upto(CACHE, CACHE_EDGES, 5),
      takeaway: "**tool 재실행**은 cache와 따로 막는다",
      narration: "저장한 응답에 tool 호출이 있으면 tool 재실행이 될 수 있다. 새 권한 검사와 receipt를 거쳐야 한다.",
      mentions: ["tool 재실행"],
    },
  ],
};
