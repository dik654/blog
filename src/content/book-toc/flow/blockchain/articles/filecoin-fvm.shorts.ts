// 장면 1 overview, 장면 2 machine-context, 장면 3 actor-transaction, 장면 4 actor-bundle, 장면 5 machine-flush
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode, type ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: number, row: number, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

const msg = node("msg", 0, 0, "호출 메시지", "m₁ 요청", "accent");
const start = node("start", 1, 0, "시작 상태", "S₀와 문맥", "store");
const vm = node("vm", 0, 1, "앱의 실행", "FVM Machine");
const code = node("code", 1, 1, "actor 코드", "code CID");
const work = node("work", 0, 2, "작업 상태", "실패면 되돌림");
const rcpt = node("rcpt", 1, 2, "영수증 R₁", "message 결과", "store");
const root = node("root", 0, 3, "계산한 상태", "Sfinal", "store");

const links = [
  ["msg", "vm"], ["start", "vm"], ["code", "vm"], ["vm", "work"], ["vm", "rcpt"], ["work", "root"],
] as const;

function diagram(nodes: ShortNode[], highlight: string[], tones: Record<string, ShortTone> = {}): ShortDiagram {
  const shown = nodes.map(item => ({ ...item, tone: tones[item.id] ?? item.tone }));
  const ids = new Set(shown.map(item => item.id));
  const edges = links.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
  return {
    zoom: { path: ["6권 파일 보관", "3부 자료 이용", "7장 앱 실행"], origin: { x: 222, y: 25 } },
    nodes: shown, edges, highlight,
    pulses: edges.slice(-1).map(edge => ({ ...edge, kind: "request" as const })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc118",
  tag: "앱 실행",
  question: "요청은 어떻게 계산될까?",
  scenes: [
    {
      label: "요청", title: "message 한 건이 프로그램을 부른다", subtitle: "호출 메시지 → 앱의 실행",
      diagram: diagram([msg, vm], ["msg", "vm"]),
      takeaway: "FVM이 **호출 메시지**를 받아 실행한다.",
      narration: "호출 메시지 m₁이 FVM Machine에 들어온다. message마다 영수증이 나오고 state root는 마지막에 계산한다.",
      mentions: ["호출 메시지", "FVM Machine"],
    },
    {
      label: "문맥", title: "같은 message도 문맥이 다르면 달라진다", subtitle: "시작 상태와 실행 조건",
      diagram: diagram([msg, vm, start], ["start"]),
      takeaway: "**시작 상태**와 실행 조건을 함께 고정한다.",
      narration: "초기 state root S₀, epoch, network version 같은 값을 시작 상태와 문맥으로 고정해야 같은 실행을 다시 만들 수 있다.",
      mentions: ["시작 상태", "S₀"],
    },
    {
      label: "실패", title: "안쪽 호출의 변경만 되돌린다", subtitle: "작업 상태와 영수증",
      diagram: diagram([msg, vm, start, work, rcpt], ["work", "rcpt"]),
      takeaway: "실패해도 **영수증 R₁**과 gas 효과는 남는다.",
      narration: "A가 성공하지 못하면 작업 상태에 임시로 쌓은 변경을 되돌린다. sender sequence와 gas 정산은 남고, 영수증 R₁이 결과를 담는다.",
      mentions: ["작업 상태", "영수증 R₁"],
    },
    {
      label: "코드", title: "이름이 실제 코드로 이어지는 길", subtitle: "manifest → code CID",
      diagram: diagram([msg, vm, start, work, rcpt, code], ["code"]),
      takeaway: "**actor 코드**는 manifest의 code CID로 정한다.",
      narration: "built-in actor manifest가 actor 이름을 code CID에 잇는다. network upgrade로 bundle이 바뀌면 같은 이름의 actor 코드도 달라질 수 있다.",
      mentions: ["actor 코드", "code CID"],
    },
    {
      label: "마지막", title: "flush를 불러야 최종 root가 나온다", subtitle: "작업 상태 → 계산한 상태",
      diagram: diagram([msg, vm, start, work, rcpt, code, root], ["root"]),
      takeaway: "**계산한 상태**의 root는 flush 뒤에 생긴다.",
      narration: "모든 message를 적용한 뒤 호출자가 flush를 부르면 계산한 상태가 blockstore에 기록되고 Sfinal이 나온다.",
      mentions: ["계산한 상태", "Sfinal"],
    },
  ],
};
