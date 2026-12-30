// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 two-paths,
// 장면 7 energy-ledger, 장면 8 source-integral, 장면 9 activity, 장면 10 limits, 장면 11 handoff
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: devices/switching-energy-and-leakage.
 * 구체물: 3.3 V 출력 하나(10 pF 가정)가 한 번 올라갔다 내려오는 동안의 에너지.
 * 왼쪽 칸은 공급선→위쪽 길→출력→아래쪽 길, 오른쪽 칸은 그 장면에서 새로 읽는 값이다.
 */
function n(id: string, label: string, col: 0 | 1, row: 0 | 1 | 2 | 3, role?: string, tone?: ShortNode["tone"]): ShortNode {
  return { id, label, role, tone, x: C[col], y: R[row] };
}

const supply = n("supply", "공급선", 0, 0, "3.3 V");
const up = n("up", "위쪽 길", 0, 1, "채우기");
const out = n("out", "출력", 0, 2, "0↔3.3 V", "accent");
const down = n("down", "아래쪽 길", 0, 3, "비우기");
const pmos = n("up", "위쪽 길", 0, 1, "pMOS");
const nmos = n("down", "아래쪽 길", 0, 3, "nMOS");

const path = [
  { from: "supply", to: "up" },
  { from: "up", to: "out" },
  { from: "out", to: "down" },
] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-sw-head",
  tag: "전환과 누설",
  question: "출력 하나의 전력은?",
  scenes: [
    {
      label: "두 비용",
      title: "비용은 두 곳에서 생긴다",
      subtitle: "뒤집을 때와 가만히 있을 때",
      diagram: {
        nodes: [out, n("flip", "뒤집기", 1, 1, "충전 비용"), n("idle", "가만히", 1, 3, "누설 비용")],
        edges: [{ from: "out", to: "flip" }, { from: "out", to: "idle" }],
        highlight: ["flip", "idle"],
      },
      takeaway: "출력 하나에도 **뒤집기**와 **가만히** 두 비용이 있다",
      narration: "출력을 뒤집으면 충전 비용이 들고, 값이 그대로여도 작은 전류가 흘러 누설 비용이 남는다. 원인이 다르니 따로 센다.",
      mentions: ["출력", "충전 비용", "누설 비용"],
    },
    {
      label: "공급선",
      title: "비용은 공급선에서 읽는다",
      subtitle: "전압만 봐서는 알 수 없다",
      diagram: {
        nodes: [supply, out, n("flip", "뒤집기", 1, 1, "횟수"), n("charge", "옮긴 전하", 1, 0, "공급선")],
        edges: [{ from: "supply", to: "out" }, { from: "supply", to: "charge" }],
        highlight: ["supply", "charge"],
      },
      takeaway: "**옮긴 전하**와 뒤집은 **횟수**를 센다",
      narration: "출력 전압을 한 번 재는 것으로는 비용이 보이지 않는다. 공급선에서 옮긴 전하와 뒤집은 횟수를 함께 센다.",
      mentions: ["공급선", "옮긴 전하", "횟수"],
    },
    {
      label: "가정값",
      title: "10 pF를 초당 10만 번 왕복한다",
      subtitle: "모두 가정한 값이다",
      diagram: {
        nodes: [supply, out, n("load", "10 pF", 1, 2, "부하 용량", "store"), n("flip", "10만 번/s", 1, 1, "완전 왕복"), n("idle", "1 µA", 1, 3, "대기 전류")],
        edges: [{ from: "supply", to: "out" }, { from: "out", to: "load" }],
        highlight: ["load", "idle"],
      },
      takeaway: "합은 **14.19 µW**, 모두 가정에서 나온 값이다",
      narration: "3.3 V 출력에 10 pF가 달리고 초당 10만 번 왕복한다고 가정한다. 대기 전류 1 µA까지 더해 14.19 µW를 얻는 것이 목표다.",
      mentions: ["10 pF", "10만 번", "1 µA"],
    },
    {
      label: "두 길",
      title: "위로 채우고 아래로 비운다",
      subtitle: "안정 상태에서는 한쪽만 열린다",
      diagram: {
        nodes: [supply, up, out, down, n("load", "10 pF", 1, 2, "부하 용량", "store")],
        edges: [...path, { from: "out", to: "load" }],
        pulses: [{ from: "supply", to: "up", kind: "payload" }, { from: "out", to: "down", kind: "payload" }],
        highlight: ["up", "down"],
      },
      takeaway: "**위쪽 길**은 채우고 **아래쪽 길**은 비운다",
      narration: "위쪽 길이 열리면 공급선의 전하가 출력에 들어가고, 아래쪽 길이 열리면 저장된 전하가 0 V로 빠진다.",
      mentions: ["위쪽 길", "아래쪽 길", "공급선", "출력"],
    },
    {
      label: "저장과 공급",
      title: "남은 것과 낸 것은 다르다",
      subtitle: "출력 전압은 0에서 올라간다",
      diagram: {
        nodes: [supply, up, out, down, n("load", "저장분", 1, 2, "일부만", "store"), n("es", "공급분", 1, 0, "전부", "accent"), n("heat", "열", 1, 1, "나머지", "warn")],
        edges: [...path, { from: "out", to: "load" }, { from: "supply", to: "es" }, { from: "up", to: "heat" }],
        highlight: ["es", "heat"],
      },
      takeaway: "**공급분**이 전부 **저장분**이 되지는 않는다",
      narration: "공급선은 내내 3.3 V인데 출력은 0 V에서 올라간다. 그래서 공급분의 일부만 저장분이 되고 나머지는 열이 된다.",
      mentions: ["공급선", "공급분", "저장분", "열"],
    },
    {
      label: "인버터",
      title: "두 길에 이름을 붙인다",
      subtitle: "출력은 입력을 뒤집는다",
      diagram: {
        nodes: [supply, pmos, out, nmos, n("in", "입력", 1, 2, "낮음/높음"), n("es", "33 pC", 1, 0, "C×V", "accent")],
        edges: [...path, { from: "in", to: "up", dashed: true }, { from: "in", to: "down", dashed: true }, { from: "supply", to: "es" }],
        highlight: ["in", "es"],
      },
      takeaway: "위 pMOS·아래 nMOS가 **입력**을 뒤집는 인버터",
      narration: "입력이 낮으면 pMOS가 열려 33 pC를 채우고, 높으면 nMOS가 열려 비운다. 이 짝이 상보형 CMOS 인버터다.",
      mentions: ["입력", "pMOS", "nMOS", "33 pC"],
    },
    {
      label: "에너지",
      title: "108.9 pJ가 둘로 갈린다",
      subtitle: "충전과 방전 한 왕복",
      diagram: {
        nodes: [supply, pmos, out, nmos, n("es", "108.9 pJ", 1, 0, "공급", "accent"), n("heat", "54.45 pJ", 1, 1, "위쪽 열", "warn"), n("load", "54.45 pJ", 1, 3, "아래쪽 열", "warn")],
        edges: [...path, { from: "supply", to: "es" }, { from: "up", to: "heat" }, { from: "down", to: "load" }],
        highlight: ["heat", "load"],
      },
      takeaway: "한 왕복의 **108.9 pJ**는 결국 모두 열이 된다",
      narration: "충전 때 공급원이 108.9 pJ를 내고 위쪽 열 54.45 pJ가 빠진다. 저장한 절반은 방전 때 아래쪽 열이 된다.",
      mentions: ["108.9 pJ", "위쪽 열", "아래쪽 열"],
    },
    {
      label: "적분",
      title: "적분 두 개가 절반을 설명한다",
      subtitle: "MIT 강의안의 식",
      diagram: {
        nodes: [supply, pmos, out, nmos, n("es", "CV²", 1, 0, "공급 적분", "accent"), n("load", "½CV²", 1, 2, "저장 적분", "store")],
        edges: [...path, { from: "supply", to: "es" }, { from: "out", to: "load" }],
        highlight: ["es", "load"],
      },
      takeaway: "**공급 적분**은 CV², **저장 적분**은 그 절반",
      narration: "일정한 3.3 V로 적분하면 공급 적분은 CV²이고, 올라가는 출력 전압으로 적분하면 저장 적분은 ½CV²다.",
      mentions: ["공급 적분", "저장 적분", "CV²"],
    },
    {
      label: "횟수",
      title: "주기 에너지에 횟수를 곱한다",
      subtitle: "1 MHz 중 10%가 왕복",
      diagram: {
        nodes: [supply, pmos, out, nmos, n("es", "108.9 pJ", 1, 0, "주기당"), n("rate", "10만 번/s", 1, 1, "α = 0.1"), n("dyn", "10.89 µW", 1, 2, "전환 전력", "accent")],
        edges: [...path, { from: "es", to: "rate" }, { from: "rate", to: "dyn" }],
        marks: [{ x: 222, y: 236, text: "+대기 3.3 µW" }, { x: 222, y: 256, text: "= 14.19 µW", tone: "accent" }],
        highlight: ["rate", "dyn"],
      },
      takeaway: "전환 10.89에 대기 3.3을 더해 **14.19 µW**",
      narration: "주기당 108.9 pJ에 초당 10만 번을 곱하면 전환 전력 10.89 µW다. 여기에 대기 3.3 µW를 더하면 14.19 µW가 된다.",
      mentions: ["108.9 pJ", "10만 번", "전환 전력", "대기 3.3 µW", "14.19 µW"],
    },
    {
      label: "전압 낮춤",
      title: "전압만 낮췄다고 끝나지 않는다",
      subtitle: "속도와 누설도 바뀐다",
      diagram: {
        nodes: [n("supply", "공급선", 0, 0, "1.8 V", "accent"), pmos, { ...out, role: "0↔1.8 V" }, nmos, n("dyn", "3.24 µW", 1, 2, "전환 전력"), n("check", "속도·누설", 1, 3, "다시 확인", "warn")],
        edges: [...path, { from: "out", to: "dyn" }],
        highlight: ["supply", "check"],
      },
      takeaway: "**3.24 µW**는 전환 항만이다. 총 전력은 다시 잰다",
      narration: "다른 값을 고정하고 1.8 V로 낮추면 전환 전력은 3.24 µW다. 속도·누설은 함께 바뀌므로 다시 확인해야 한다.",
      mentions: ["1.8 V", "3.24 µW", "속도·누설"],
    },
    {
      label: "예측",
      title: "같은 장부로 결과를 예측한다",
      subtitle: "세 질문을 스스로 답해 본다",
      diagram: {
        nodes: [n("out", "출력", 0, 2, "0↔3.3 V", "accent"), n("dyn", "공급 2배?", 1, 1, "7·8절"), n("check", "멈추면?", 1, 2, "9절"), n("q3", "낮추면?", 1, 3, "10절")],
        edges: [{ from: "out", to: "dyn" }, { from: "out", to: "check" }, { from: "out", to: "q3" }],
        highlight: ["dyn", "check", "q3"],
      },
      takeaway: "**출력** 하나의 장부로 세 결과를 예측해 본다",
      narration: "저장은 절반인데 공급은 왜 두 배인지, 출력이 멈추면 얼마가 남는지, 전압을 낮추면 왜 바로 알 수 없는지를 되짚는다.",
      mentions: ["출력"],
    },
  ],
};
