import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * semiconductors/doping-and-thermal-budget 글 머리 큰 그림. 반도체 2장 「웨이퍼에서 칩까지」의 「가열과 확산」 칸을 확대한다.
 * 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names,
 * 장면 7 profile, 장면 8 first, 장면 9 budget, 장면 10 source, 장면 11 supply, 장면 12 limits.
 * 구체물은 「넣은 원자」 하나다. D·시간·배경 농도는 글의 가정 값이다.
 */
const ZOOM = { path: ["반도체", "웨이퍼에서 칩까지", "가열과 확산"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });

const ATOM = (role: string, tone: Tone = "muted") => N("atom", "넣은 원자", role, C[0], R[0], tone);
const HEAT = (role: string, tone: Tone = "muted") => N("heat", "가열", role, C[1], R[0], tone);
const PROF = (role: string, tone: Tone = "muted") => N("prof", "깊이 분포", role, C[1], R[1], tone);
const WIDTH = (role: string, tone: Tone = "muted") => N("width", "폭 척도 a", role, C[0], R[1], tone);
const PROD = (role: string, tone: Tone = "muted") => N("prod", "D×t 곱", role, C[0], R[2], tone);
const JUNC = (role: string, tone: Tone = "muted") => N("junc", "접합 깊이", role, C[1], R[2], tone);
const SUPPLY = (role: string, tone: Tone = "muted") => N("supply", "공급 계속", role, C[0], R[3], tone);
const CHECK = (role: string, tone: Tone = "muted") => N("check", "측정할 것", role, C[1], R[3], tone);

const BASE = [{ from: "atom", to: "heat" }, { from: "heat", to: "prof" }];
const WIDE = [...BASE, { from: "prof", to: "width" }];
const SUMS = [...WIDE, { from: "width", to: "prod", dir: "none" as const }];
const JOIN = [...SUMS, { from: "prof", to: "junc", dashed: true }];
const MEAS = [...JOIN, { from: "junc", to: "check", dashed: true, dir: "none" as const }];

const scene = (s: ShortScene): ShortScene => s;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-dope",
  tag: "반도체 가열과 확산",
  question: "가열 뒤 원자는 어디에?",
  scenes: [
    scene({
      label: "가열",
      title: "공급을 멈춰도 원자는 계속 퍼진다",
      subtitle: "뒤의 가열까지 따라간다",
      diagram: { nodes: [ATOM("표면에 모임", "accent"), HEAT("뒤에 또 한 번"), PROF("표면에서 안쪽")], edges: BASE, pulses: [{ from: "atom", to: "heat", kind: "payload" }], zoom: ZOOM, highlight: ["atom"] },
      takeaway: "**넣은 원자**는 뒤의 **가열**에서도 깊이 퍼진다",
      narration: "실리콘에 넣은 원자는 공급을 멈춘 뒤에도 가열하면 더 깊은 쪽으로 퍼진다. 그래서 마지막 위치는 뒤의 열처리까지 따라가야 알 수 있다.",
      mentions: ["넣은 원자", "가열"],
    }),
    scene({
      label: "비교",
      title: "총량은 두고 깊이별 양만 견준다",
      subtitle: "빠져나가지 않는다고 가정",
      diagram: { nodes: [ATOM("총량 고정", "accent"), HEAT("온도·시간"), PROF("표면에서 안쪽", "accent")], edges: BASE, pulses: [{ from: "heat", to: "prof", kind: "request" }], zoom: ZOOM, highlight: ["prof"] },
      takeaway: "바뀌는 것은 **깊이 분포**이고 총량은 그대로다",
      narration: "원자가 밖으로 빠지지 않고 옆으로는 균일하다고 가정한다. 처음의 좁은 분포를 점으로 두고, 가열 뒤 깊이 분포가 어떻게 바뀌는지만 본다.",
      mentions: ["깊이 분포"],
    }),
    scene({
      label: "숫자",
      title: "한 시간 뒤 120 nm, 삼십 분 더 하면 208 nm",
      subtitle: "D와 시간은 모두 가정",
      diagram: { nodes: [ATOM("총량 고정"), HEAT("3600초→1800초", "accent"), PROF("더 넓어짐"), WIDTH("120→208 nm", "accent")], edges: WIDE, pulses: [{ from: "prof", to: "width", kind: "payload" }], zoom: ZOOM, highlight: ["width"] },
      takeaway: "**폭 척도 a**는 120 nm에서 약 208 nm로 넓어진다",
      narration: "(가정) D를 10⁻¹⁴ cm²/s로 3600초 가열하면 폭 척도 a는 120 nm다. 이어서 D가 네 배인 조건으로 1800초 가열하면 약 208 nm가 된다.",
      mentions: ["폭 척도 a"],
    }),
    scene({
      label: "표면",
      title: "표면은 옅어지고 깊은 곳은 진해진다",
      subtitle: "원자가 사라진 것이 아니다",
      diagram: { nodes: [ATOM("같은 수"), HEAT("두 번 가열"), PROF("표면↓ 안쪽↑", "accent"), WIDTH("120→208 nm")], edges: WIDE, pulses: [{ from: "heat", to: "prof", kind: "payload" }], zoom: ZOOM, highlight: ["prof"] },
      takeaway: "**깊이 분포**를 넓게 펼치면 표면 꼭대기가 낮아진다",
      narration: "곡선 아래 넓이가 총량이라서 같은 양을 더 깊게 나누면 표면 높이는 내려간다. 반면 처음에 거의 닿지 못한 깊이의 농도는 깊이 분포가 벌어지며 올라간다.",
      mentions: ["깊이 분포"],
    }),
    scene({
      label: "곱",
      title: "시간이 아니라 D×t를 더한다",
      subtitle: "단위가 cm²라 더할 수 있다",
      diagram: { nodes: [ATOM("같은 수"), HEAT("D가 다름", "accent"), PROF("표면↓ 안쪽↑"), WIDTH("제곱근×2"), PROD("3.6+7.2", "accent")], edges: SUMS, pulses: [{ from: "width", to: "prod", kind: "request" }], zoom: ZOOM, highlight: ["prod"] },
      takeaway: "**D×t 곱**을 합친 뒤에 제곱근을 취한다",
      narration: "3600초와 1800초를 합친 5400초만으로는 답이 없다. 상태마다 D×t 곱을 만들어 더하고 그다음에 제곱근을 취한다. 길이 120과 170을 바로 더하면 틀린다.",
      mentions: ["D×t 곱"],
    }),
    scene({
      label: "이름",
      title: "총량 Q, 확산계수 D, 열 예산 B",
      subtitle: "단위로 구별한다",
      diagram: { nodes: [ATOM("도즈 Q", "accent"), HEAT("확산계수 D", "accent"), PROF("농도 cm⁻³"), WIDTH("길이 nm"), PROD("열 예산 B", "accent")], edges: SUMS, zoom: ZOOM, highlight: ["atom", "prod"] },
      takeaway: "**열 예산 B**는 에너지가 아니라 D×t의 합이다",
      narration: "단위 면적 아래의 총량은 도즈 Q, 퍼지기 쉬운 정도는 확산계수 D다. 이 모형에서 D×시간의 합을 열 예산 B라고 쓰며 단위는 cm²다.",
      mentions: ["도즈 Q", "확산계수 D", "열 예산 B"],
    }),
    scene({
      label: "곡선",
      title: "120 nm는 1/e 깊이이지 접합이 아니다",
      subtitle: "z=a에서 36.8%",
      diagram: { nodes: [ATOM("도즈 Q"), HEAT("확산계수 D"), PROF("종 모양"), WIDTH("표면의 1/e", "accent"), PROD("열 예산 B"), JUNC("따로 풀기", "warn")], edges: JOIN, zoom: ZOOM, highlight: ["width", "junc"] },
      takeaway: "**폭 척도 a**와 **접합 깊이**는 다른 자리다",
      narration: "가우스 분포에서 폭 척도 a는 농도가 표면의 약 36.8%가 되는 깊이다. 접합 깊이는 원래 웨이퍼의 n형 배경 농도와 만나는 곳이라 따로 풀어야 한다.",
      mentions: ["폭 척도 a", "접합 깊이"],
    }),
    scene({
      label: "120",
      title: "첫 곱 3.6×10⁻¹¹ cm²에서 120 nm",
      subtitle: "3600초를 곱한다",
      diagram: { nodes: [ATOM("도즈 Q"), HEAT("3600초"), PROF("종 모양"), WIDTH("120 nm", "accent"), PROD("3.6×10⁻¹¹", "accent"), JUNC("아직 모름")], edges: JOIN, pulses: [{ from: "width", to: "prod", kind: "payload" }], zoom: ZOOM, highlight: ["prod", "width"] },
      takeaway: "**D×t 곱**의 제곱근에 2를 곱해 120 nm를 얻는다",
      narration: "10⁻¹⁴ cm²/s에 3600초를 곱하면 D×t 곱은 3.6×10⁻¹¹ cm²다. 제곱근에 2를 곱해 1.2×10⁻⁵ cm, 곧 120 nm가 된다. 시간을 네 배로 하면 폭은 두 배다.",
      mentions: ["D×t 곱", "120 nm"],
    }),
    scene({
      label: "208",
      title: "둘째 곱 7.2를 더하면 약 208 nm",
      subtitle: "절반 시간이 두 배 기여",
      diagram: { nodes: [ATOM("도즈 Q"), HEAT("D 네 배", "accent"), PROF("240nm도 상승"), WIDTH("약 208 nm", "accent"), PROD("1.08×10⁻¹⁰"), JUNC("아직 모름")], edges: JOIN, pulses: [{ from: "heat", to: "prof", kind: "request" }], zoom: ZOOM, highlight: ["heat", "width"] },
      takeaway: "짧아도 D가 크면 **깊이 분포**를 더 크게 바꾼다",
      narration: "둘째 곱 7.2×10⁻¹¹ cm²는 첫 곱의 두 배다. 합 1.08×10⁻¹⁰ cm²에서 약 208 nm가 나오고, 240 nm 깊이의 농도는 약 0.018에서 0.152로 커져 깊이 분포가 길어진다.",
      mentions: ["깊이 분포", "208 nm"],
    }),
    scene({
      label: "검산",
      title: "총량은 같고 두 깊이의 값도 맞춰 본다",
      subtitle: "배경 농도는 추가 가정",
      diagram: { nodes: [ATOM("넓이 = Q", "accent"), HEAT("강의의 D×t 합"), PROF("표면 0.577", "accent"), WIDTH("약 208 nm"), PROD("B=1.08×10⁻¹⁰"), JUNC("258→419 nm", "accent")], edges: JOIN, zoom: ZOOM, highlight: ["prof", "junc"] },
      takeaway: "배경을 가정하면 **접합 깊이**는 258→419 nm다",
      narration: "표면 농도는 1/√3, 곧 약 0.577로 내려가고 곡선 아래 넓이는 같다. 배경이 첫 표면의 100분의 1이라고 가정하면 접합 깊이는 약 258 nm에서 419 nm로 간다.",
      mentions: ["접합 깊이"],
    }),
    scene({
      label: "공급",
      title: "계속 공급하면 총량이 늘어난다",
      subtitle: "표면 농도를 고정한 문제",
      diagram: { nodes: [ATOM("Q가 증가", "warn"), HEAT("시간·온도"), PROF("erfc 곡선"), WIDTH("약 208 nm"), PROD("B=1.08×10⁻¹⁰"), JUNC("258→419 nm"), SUPPLY("표면 고정", "accent")], edges: JOIN, zoom: ZOOM, highlight: ["supply", "atom"] },
      takeaway: "**공급 계속**이면 고정 도즈 식을 쓸 수 없다",
      narration: "공급 계속 조건에서는 표면 농도가 유지되고 안의 총량 Q가 늘 수 있다. 그래서 곡선은 erfc 꼴이 된다. 열처리 기록에는 공급을 멈췄는지도 남긴다.",
      mentions: ["공급 계속", "erfc"],
    }),
    scene({
      label: "한계",
      title: "폭 하나로 전기적 결과까지 알 수 없다",
      subtitle: "제조에서는 다시 잰다",
      diagram: { nodes: [ATOM("Q가 증가"), HEAT("D는 조건 따라"), PROF("결함·산화"), WIDTH("가정의 값"), PROD("D 모르면 불가"), JUNC("따로 확인"), SUPPLY("표면 고정"), CHECK("저항·누설", "accent")], edges: MEAS, pulses: [{ from: "junc", to: "check", kind: "request" }], zoom: ZOOM, highlight: ["check"] },
      takeaway: "**접합 깊이**에 더해 시트 저항과 누설도 **측정할 것**",
      narration: "실제 D는 온도, 종류, 농도, 산화, 결함에 따라 다르고 주입 직후 폭도 0이 아니다. 접합 깊이와 함께 시트 저항과 누설을 측정할 것으로 남긴다.",
      mentions: ["접합 깊이", "측정할 것"],
    }),
  ],
};
