// 장면 1 overview, 2 outside, 3 case, 4 picture, 5 why, 6 names, 7 wire, 8 delay, 9 source, 10 length, 11 materials, 12 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: semiconductors/interconnect-and-rc-delay. 질문 하나: 선이 길면 신호가 얼마나 늦어질까?
 * 구체물은 500 Ω 출력에서 20 fF 입력까지 이어지는 선 하나다. 윗줄의 출력·받는 입력은 모든 장면에 남고, 아래 상자가 절을 따라 바뀐다.
 * 숫자는 모두 본문의 가정 수치다.
 */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const AT = { a: { x: C[0], y: R[1] }, b: { x: C[1], y: R[1] }, c: { x: C[0], y: R[2] }, d: { x: C[1], y: R[2] } } as const;
type Slot = keyof typeof AT;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 윗줄(출력 → 받는 입력)은 고정. boxes의 순서대로 앞 상자에서 화살표를 잇는다. 첫 상자들은 윗줄에서 내려온다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  boxes: Partial<Record<Slot, Box>>,
  takeaway: string,
  narration: string,
  cFrom: readonly ("a" | "b")[] = ["a"],
) {
  const keys = Object.keys(boxes) as Slot[];
  const nodes: ShortNode[] = [
    { id: "out", label: "출력", role: "500 Ω", x: C[0], y: R[0], tone: "accent" },
    { id: "in", label: "받는 입력", role: "20 fF", x: C[1], y: R[0] },
    ...keys.map((k) => ({ id: k, label: boxes[k]![0], role: boxes[k]![1], ...AT[k], tone: boxes[k]![2] ?? "base" })),
  ];
  const parents: Record<Slot, readonly string[]> = { a: ["out"], b: ["in"], c: cFrom, d: ["b"] };
  const edges = [
    { from: "out", to: "in" },
    ...keys.flatMap((k) => parents[k].map((from) => ({ from, to: k }))),
  ];
  const text = norm(takeaway + narration);
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ from: "out", to: "in", kind: "payload" as const }], highlight: keys },
    takeaway,
    narration,
    mentions: nodes.map((n) => n.label).filter((l) => text.includes(norm(l))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-rc-head",
  tag: "배선 지연",
  question: "선이 길면 얼마나 늦어질까?",
  scenes: [
    scene("개요", "출력이 바뀌어도 받는 입력은 곧바로 바뀌지 않는다", "1절 · 선의 전하부터", { a: ["선의 전하", "채워야 한다"] },
      "**선의 전하**까지 채워야 입력이 바뀐다", "출력이 바뀌어도 받는 입력은 곧바로 같은 전압이 되지 않는다. 그 사이의 선의 전하를 함께 채워야 한다."),
    scene("바깥에서", "바뀐 전압이 선을 지나 끝 입력에 닿는다", "2절 · 밖에서 본 연결", { a: ["금속선", "저항과 용량"], b: ["끝 파형", "기준 전압"] },
      "**끝 파형**이 기준 전압에 닿는 때를 본다", "출력에서 나간 신호는 금속선에서 저항을 거치고 주변 용량을 충전한다. 끝 파형이 기준 전압에 도달하는 때를 본다."),
    scene("사례", "200 Ω·100 fF 선을 넣으면 시간 척도가 74 ps가 된다", "3절 · 가정 수치", { a: ["200 Ω 선", "100 fF"], b: ["74 ps", "선 없으면 10 ps"] },
      "선 없는 10 ps가 **74 ps**로 늘어난다", "500 Ω 출력과 20 fF 입력만이면 10 ps다. 200 Ω 선과 100 fF를 넣으면 74 ps가 된다(가정)."),
    scene("두 경로", "시작 쪽 용량은 선 저항을 거치지 않는다", "4절 · 용량의 위치", { a: ["시작 50 fF", "500 Ω만"], b: ["끝 70 fF", "700 Ω 뒤"] },
      "**끝 70 fF**만 선 저항 뒤에 있다", "선의 용량 절반인 시작 50 fF로 가는 전하는 500 Ω만 지난다. 끝 70 fF는 입력까지 합해 저항 두 개 뒤에 있다."),
    scene("몰아 세기", "전부 끝에 몰면 10 ps를 더 센다", "5절 · 잘못 센 경로", { a: ["시작 25 ps", "500 Ω×50 fF"], b: ["끝 49 ps", "700 Ω×70 fF"], c: ["84 ps", "700 Ω×120 fF", "warn"] },
      "몰아 센 **84 ps**는 두 길의 합보다 10 ps 크다", "용량마다 거치는 저항을 곱하면 시작 25 ps와 끝 49 ps다. 용량 120 fF를 전부 끝에 몰면 84 ps가 되어 더 크게 센다.", []),
    scene("이름", "선을 π 모형으로 줄인 첫 모멘트가 Elmore 값이다", "6절 · 이름", { a: ["π 모형", "용량 절반씩"], b: ["Elmore 값", "첫 모멘트"] },
      "**Elmore 값**은 도착 시각이 아니다", "선에 퍼진 저항과 용량을 π 모형으로 줄이고, 저항마다 뒤 용량을 곱해 더한 첫 모멘트를 Elmore 값이라고 쓴다."),
    scene("용량 나누기", "출력 저항은 전부를, 배선 저항은 끝 쪽만 채운다", "7절 · 절반씩 두기", { a: ["출력 저항", "100+20 fF"], b: ["배선 저항", "50+20 fF"] },
      "저항마다 **채우는 용량**이 다르다", "출력 저항은 배선 용량 전부와 입력을 충전한다. 배선 저항은 끝 쪽 절반과 입력만 충전한다."),
    scene("두 항", "60 ps와 14 ps를 더하면 74 ps다", "8절 · 합치기", { a: ["60 ps", "500 Ω×120 fF"], b: ["14 ps", "200 Ω×70 fF"], c: ["74 ps", "두 항의 합", "store"] },
      "**74 ps**는 두 항의 합이다", "출력 쪽 60 ps와 선 쪽 14 ps를 더해 74 ps를 얻는다. 배선 없는 값에서 64 ps가 늘었고 그중 50 ps는 출력 쪽 몫이다.", ["a", "b"]),
    scene("원문 식", "용량 위치로 세도 25와 49를 더해 74 ps다", "9절 · 원문의 π 식", { a: ["25 ps", "시작 쪽"], b: ["49 ps", "끝 쪽"], c: ["74 ps", "같은 합", "store"] },
      "세는 순서를 바꿔도 **74 ps**다", "MIT 강의안의 π 식에 같은 네 값을 넣으면 25 ps와 49 ps가 나오고 합은 74 ps다. 원문의 측정 결과는 아니다.", ["a", "b"]),
    scene("두 배", "길이가 두 배면 전체는 158 ps이고 네 배는 아니다", "10절 · 길이 두 배", { a: ["400 Ω 선", "200 fF"], b: ["158 ps", "약 2.14배"], c: ["선 자체 항", "10 → 40 ps"] },
      "네 배가 되는 것은 **선 자체 항**뿐이다", "길이를 두 배로 하면 400 Ω 선과 200 fF가 되어 전체는 158 ps다. 선 자체 항만 10에서 40 ps로 네 배다."),
    scene("재료", "금속은 저항을, 절연막은 용량을 바꾼다", "11절 · 가상 변경", { a: ["저항만 감소", "69.8 ps"], b: ["용량만 감소", "44 ps"], c: ["둘 다", "41.3 ps"] },
      "재료는 **식의 다른 자리**를 바꾼다", "저항만 감소시키면 69.8 ps, 용량만 감소시키면 44 ps이고 둘 다면 41.3 ps다. 모두 식을 갈라 보려는 가상 수치다."),
    scene("한계", "실제 도착 시각은 파형과 배치에서 다시 구한다", "12절 · 적용 한계", { a: ["50% 도달", "6.93 ps"], b: ["파형 해석", "배치 뒤 추출"] },
      "**50% 도달** 시각은 RC 곱과 다르다", "선을 뺀 회로에서도 RC는 10 ps인데 50% 도달은 6.93 ps다. 실제 값은 배치 뒤 추출한 망의 파형 해석으로 구한다."),
  ],
};
