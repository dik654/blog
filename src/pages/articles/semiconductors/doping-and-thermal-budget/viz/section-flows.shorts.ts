import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. 「넣은 원자」를 따라가며 절 하나의 흐름을 먼저 보인다. D·시간은 글의 가정 값이다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const scene = (s: ShortScene): ShortScene => s;

/** 본문 대응: #overview */
const OV = [N("atom", "넣은 원자", "표면 근처", C[0], R[0], "accent"), N("stop", "공급 멈춤", "새로 안 넣음", C[1], R[0]), N("heat", "뒤의 가열", "1시간·30분", C[1], R[1], "accent"), N("end", "마지막 위치", "깊이·양", C[0], R[1], "store")];
const OV_E = [{ from: "atom", to: "stop" }, { from: "stop", to: "heat" }, { from: "heat", to: "end" }];
export const OVERVIEW_FLOW: ShortExplainerSpec = {
  id: "el-dope-over",
  tag: "가열의 뒤",
  question: "넣고 나면 끝일까?",
  scenes: [
    scene({
      label: "멈춤",
      title: "공급은 멈췄다",
      subtitle: "총량은 더 늘지 않는다",
      diagram: { nodes: OV.slice(0, 3), edges: OV_E.slice(0, 2), highlight: ["atom"] },
      takeaway: "**넣은 원자**는 표면 근처에 있다",
      narration: "실리콘에 원자를 넣은 뒤 공급 멈춤 상태가 된다. 넣은 원자는 처음에 표면 근처에 모여 있다.",
      mentions: ["넣은 원자", "공급 멈춤"],
    }),
    scene({
      label: "가열",
      title: "그래도 가열하면 퍼진다",
      subtitle: "한 시간 뒤 삼십 분",
      diagram: { nodes: OV.slice(0, 3), edges: OV_E.slice(0, 2), pulses: [{ from: "stop", to: "heat", kind: "request" }], highlight: ["heat"] },
      takeaway: "**뒤의 가열**이 원자를 더 깊이 보낸다",
      narration: "같은 실리콘을 한 시간 가열한 뒤 다시 삼십 분 가열한다. 뒤의 가열마다 원자는 더 깊은 쪽으로 퍼진다.",
      mentions: ["뒤의 가열"],
    }),
    scene({
      label: "결과",
      title: "마지막 위치를 확인한다",
      subtitle: "접합 깊이와는 다르다",
      diagram: { nodes: OV, edges: OV_E, pulses: [{ from: "heat", to: "end", kind: "payload" }], highlight: ["end"] },
      takeaway: "**마지막 위치**는 열처리 끝까지 따라가야 안다",
      narration: "처음 창의 위치를 정확히 정했더라도 마지막 위치, 곧 어느 깊이에 얼마가 남는지는 열처리 끝까지 따라가야 안다.",
      mentions: ["마지막 위치"],
    }),
  ],
};

/** 본문 대응: #case */
const CS = [N("a", "첫 가열", "D=10⁻¹⁴", C[0], R[0], "accent"), N("at", "시간", "3600초", C[1], R[0]), N("b", "둘째 가열", "D=4×10⁻¹⁴", C[0], R[1], "accent"), N("bt", "둘째 시간", "1800초", C[1], R[1]), N("w1", "120 nm", "첫 가열 뒤", C[0], R[2], "store"), N("w2", "약 208 nm", "두 번 뒤", C[1], R[2], "store")];
export const CASE_FLOW: ShortExplainerSpec = {
  id: "el-dope-case",
  tag: "가정한 두 조건",
  question: "폭은 얼마가 될까?",
  scenes: [
    scene({
      label: "첫째",
      title: "첫 조건은 3600초",
      subtitle: "D는 cm²/s 단위(가정)",
      diagram: { nodes: CS.slice(0, 3), edges: [{ from: "a", to: "at", dir: "none" }], highlight: ["a"] },
      takeaway: "**첫 가열**은 D=10⁻¹⁴ cm²/s로 3600초다",
      narration: "(가정) 첫 가열에서는 원자가 퍼지기 쉬운 정도를 10⁻¹⁴ cm²/s로 두고 3600초 동안 가열한다.",
      mentions: ["첫 가열", "3600초"],
    }),
    scene({
      label: "둘째",
      title: "둘째 조건은 네 배, 절반 시간",
      subtitle: "측정값이 아니다",
      diagram: { nodes: CS.slice(0, 4), edges: [{ from: "a", to: "at", dir: "none" }, { from: "b", to: "bt", dir: "none" }, { from: "a", to: "b" }], highlight: ["b", "bt"] },
      takeaway: "**둘째 가열**은 D가 네 배이고 1800초다",
      narration: "(가정) 둘째 가열은 D가 4×10⁻¹⁴ cm²/s이고 1800초다. 특정 원자와 온도의 측정값을 가져온 조합은 아니다.",
      mentions: ["둘째 가열", "1800초"],
    }),
    scene({
      label: "결과",
      title: "폭은 120 nm에서 약 208 nm로",
      subtitle: "둘째가 더 크게 기여",
      diagram: { nodes: CS, edges: [{ from: "a", to: "at", dir: "none" }, { from: "b", to: "bt", dir: "none" }, { from: "a", to: "b" }, { from: "b", to: "w1" }, { from: "w1", to: "w2" }], pulses: [{ from: "w1", to: "w2", kind: "payload" }], highlight: ["w1", "w2"] },
      takeaway: "**120 nm**였던 폭이 **약 208 nm**가 된다",
      narration: "첫 가열 뒤의 폭 척도는 120 nm이고 두 번을 마친 뒤는 약 208 nm다. 시간이 절반인 둘째 쪽이 전체 변화에 더 크게 기여한다.",
      mentions: ["120 nm", "약 208 nm"],
    }),
  ],
};

/** 본문 대응: #names */
const NM = [N("q", "도즈 Q", "개수/cm²", C[0], R[0], "accent"), N("c", "농도", "개수/cm³", C[1], R[0]), N("d", "확산계수 D", "cm²/s", C[0], R[1], "accent"), N("b", "열 예산 B", "D×시간 합", C[1], R[1], "store")];
export const NAMES_FLOW: ShortExplainerSpec = {
  id: "el-dope-name",
  tag: "세 가지 이름",
  question: "무엇을 세는가?",
  scenes: [
    scene({
      label: "총량",
      title: "면적 아래의 총량과 깊이의 농도",
      subtitle: "단위가 다르다",
      diagram: { nodes: NM.slice(0, 3), edges: [{ from: "q", to: "c", dir: "none", dashed: true }], highlight: ["q", "c"] },
      takeaway: "**도즈 Q**와 **농도**는 다른 양이다",
      narration: "단위 면적 아래의 원자 총량이 도즈 Q이고, 어느 깊이의 단위 부피당 원자 수가 농도다. Q가 같아도 깊이별 농도는 바뀔 수 있다.",
      mentions: ["도즈 Q", "농도"],
    }),
    scene({
      label: "D",
      title: "퍼지기 쉬운 정도",
      subtitle: "초당 면적",
      diagram: { nodes: NM.slice(0, 3), edges: [{ from: "q", to: "c", dir: "none", dashed: true }, { from: "q", to: "d" }], highlight: ["d"] },
      takeaway: "**확산계수 D**의 단위는 cm²/s다",
      narration: "원자가 퍼지기 쉬운 정도는 확산계수 D로 나타낸다. 단위는 cm²/s다.",
      mentions: ["확산계수 D"],
    }),
    scene({
      label: "B",
      title: "곱을 더한 값",
      subtitle: "에너지가 아니다",
      diagram: { nodes: NM, edges: [{ from: "q", to: "c", dir: "none", dashed: true }, { from: "q", to: "d" }, { from: "d", to: "b" }], pulses: [{ from: "d", to: "b", kind: "payload" }], highlight: ["b"] },
      takeaway: "**열 예산 B**는 cm²이며 줄이나 초가 아니다",
      narration: "이 글의 단순 모형에서는 조건마다 D×시간을 만들어 더한 값을 열 예산 B라고 쓴다. 단위는 cm²다.",
      mentions: ["열 예산 B"],
    }),
  ],
};

/** 본문 대응: #profile */
const PF = [N("top", "표면 농도", "C(0)", C[0], R[0], "accent"), N("a", "깊이 a", "약 36.8%", C[1], R[0]), N("a2", "깊이 2a", "약 1.8%", C[1], R[1]), N("bg", "배경 농도", "n형 웨이퍼", C[0], R[2]), N("j", "접합 깊이", "만나는 곳", C[1], R[2], "warn")];
const PF_E = [{ from: "top", to: "a" }, { from: "a", to: "a2" }, { from: "bg", to: "j" }];
export const PROFILE_FLOW: ShortExplainerSpec = {
  id: "el-dope-prof",
  tag: "가우스 분포",
  question: "120 nm는 어디인가?",
  scenes: [
    scene({
      label: "a",
      title: "표면의 36.8%가 되는 깊이",
      subtitle: "a=2√(Dt)",
      diagram: { nodes: PF.slice(0, 3), edges: PF_E.slice(0, 2), pulses: [{ from: "top", to: "a", kind: "payload" }], highlight: ["a"] },
      takeaway: "**깊이 a**에서 농도는 표면의 약 36.8%다",
      narration: "일정한 D로 퍼지면 종 모양의 가우스 분포가 된다. 깊이 a에서는 표면 농도의 약 36.8%만 남는다.",
      mentions: ["깊이 a", "표면 농도"],
    }),
    scene({
      label: "2a",
      title: "두 배 깊이에서는 약 1.8%",
      subtitle: "꼬리는 빠르게 줄어든다",
      diagram: { nodes: PF.slice(0, 3), edges: PF_E.slice(0, 2), pulses: [{ from: "a", to: "a2", kind: "payload" }], highlight: ["a2"] },
      takeaway: "**깊이 2a**에서는 약 1.8%까지 내려간다",
      narration: "비율은 exp[−(z/a)²]이라서 깊이 2a에서는 표면 농도의 약 1.8%까지 내려간다.",
      mentions: ["깊이 2a", "표면 농도"],
    }),
    scene({
      label: "접합",
      title: "접합은 배경 농도와 만나는 자리",
      subtitle: "a로는 알 수 없다",
      diagram: { nodes: PF, edges: PF_E, highlight: ["j", "bg"] },
      takeaway: "**접합 깊이**는 **배경 농도**를 맞춰야 구한다",
      narration: "접합 깊이를 찾으려면 불순물의 전체 분포와 원래 n형 웨이퍼의 배경 농도를 맞춰야 한다. 120 nm 척도를 접합으로 읽지 않는다.",
      mentions: ["접합 깊이", "배경 농도"],
    }),
  ],
};

/** 본문 대응: #first */
const FS = [N("d", "D₁", "10⁻¹⁴ cm²/s", C[0], R[0], "accent"), N("t", "t₁", "3600 s", C[1], R[0]), N("p", "곱", "3.6×10⁻¹¹ cm²", C[0], R[1], "store"), N("r", "제곱근×2", "1.2×10⁻⁵ cm", C[1], R[1]), N("a", "120 nm", "첫 폭 척도", C[1], R[2], "accent")];
const FS_E = [{ from: "d", to: "t", dir: "none" as const }, { from: "d", to: "p" }, { from: "p", to: "r" }, { from: "r", to: "a" }];
export const FIRST_FLOW: ShortExplainerSpec = {
  id: "el-dope-first",
  tag: "첫 가열 계산",
  question: "120 nm는 어떻게?",
  scenes: [
    scene({
      label: "곱",
      title: "D와 시간을 곱한다",
      subtitle: "s가 약분된다",
      diagram: { nodes: FS.slice(0, 3), edges: FS_E.slice(0, 2), pulses: [{ from: "d", to: "p", kind: "payload" }], highlight: ["p"] },
      takeaway: "D₁·t₁의 **곱**은 길이의 제곱이다",
      narration: "10⁻¹⁴ cm²/s인 D₁에 3600 s인 t₁을 곱하면 곱은 3.6×10⁻¹¹ cm²다.",
      mentions: ["곱", "D₁", "t₁"],
    }),
    scene({
      label: "길이",
      title: "제곱근을 취하고 2를 곱한다",
      subtitle: "cm에서 nm로",
      diagram: { nodes: FS, edges: FS_E, pulses: [{ from: "p", to: "r", kind: "payload" }], highlight: ["r", "a"] },
      takeaway: "**제곱근×2**와 단위 환산을 나눠 **120 nm**를 얻는다",
      narration: "제곱근×2를 적용하면 1.2×10⁻⁵ cm이고, 1 cm=10⁷ nm로 바꾸면 120 nm다.",
      mentions: ["제곱근×2", "120 nm"],
    }),
    scene({
      label: "네 배",
      title: "시간을 네 배로 하면 폭은 두 배",
      subtitle: "14400초라면 240 nm",
      diagram: { nodes: [FS[0], N("t", "t₁", "14400 s", C[1], R[0], "warn"), N("p", "곱", "네 배", C[0], R[1], "store"), FS[3], N("a", "240 nm", "120 nm의 두 배", C[1], R[2], "accent")], edges: FS_E, highlight: ["t", "a"] },
      takeaway: "**240 nm**는 √4=2배이지 네 배가 아니다",
      narration: "같은 D에서 시간만 14400 s로 바꾸면 곱은 네 배지만 폭 척도는 120 nm에서 240 nm로 두 배가 된다.",
      mentions: ["곱", "240 nm"],
    }),
  ],
};

/** 본문 대응: #source */
const CK = [N("sum", "곱의 합 B", "1.08×10⁻¹⁰", C[0], R[0], "accent"), N("w", "폭 척도", "207.85 nm", C[1], R[0]), N("s", "표면", "0.577", C[0], R[1], "store"), N("z1", "240 nm 첫", "0.018", C[1], R[1]), N("z2", "240 nm 뒤", "0.152", C[1], R[2], "accent"), N("q", "총량 Q", "넓이 같음", C[0], R[2], "store")];
export const CHECK_FLOW: ShortExplainerSpec = {
  id: "el-dope-check",
  tag: "값 검산",
  question: "총량은 그대로인가?",
  scenes: [
    scene({
      label: "폭",
      title: "B에서 폭 척도를 낸다",
      subtitle: "a=2√B",
      diagram: { nodes: CK.slice(0, 3), edges: [{ from: "sum", to: "w" }, { from: "sum", to: "s" }], pulses: [{ from: "sum", to: "w", kind: "payload" }], highlight: ["w"] },
      takeaway: "**곱의 합 B**에서 **폭 척도** 207.85 nm가 나온다",
      narration: "첫 3.6×10⁻¹¹과 다음 7.2×10⁻¹¹ cm²를 더한 곱의 합 B는 1.08×10⁻¹⁰ cm²이고 폭 척도는 2√B다.",
      mentions: ["곱의 합 B", "폭 척도"],
    }),
    scene({
      label: "표면",
      title: "표면은 1/√3로 낮아진다",
      subtitle: "첫 표면을 1로 둔다",
      diagram: { nodes: [...CK.slice(0, 3), CK[5]], edges: [{ from: "sum", to: "w" }, { from: "sum", to: "s" }, { from: "s", to: "q", dir: "none", dashed: true }], highlight: ["s", "q"] },
      takeaway: "**표면**은 0.577이 되어도 **총량 Q**는 같다",
      narration: "원자 손실이 없으면 곡선 아래 넓이인 총량 Q는 그대로다. 그 대신 표면 농도는 1/√3≈0.577로 낮아진다.",
      mentions: ["총량 Q", "표면"],
    }),
    scene({
      label: "240",
      title: "240 nm에서는 오히려 커진다",
      subtitle: "같은 기준으로 나눈다",
      diagram: { nodes: CK, edges: [{ from: "sum", to: "w" }, { from: "sum", to: "s" }, { from: "s", to: "q", dir: "none", dashed: true }, { from: "z1", to: "z2" }], pulses: [{ from: "z1", to: "z2", kind: "payload" }], highlight: ["z1", "z2"] },
      takeaway: "**240 nm 첫** 값 0.018이 **240 nm 뒤** 0.152가 된다",
      narration: "240 nm 첫 값은 exp(−4)≈0.018이고 240 nm 뒤 값은 (1/√3)×exp(−4/3)≈0.152다. 둘 다 첫 표면 농도로 나눈 값이라 바로 견줄 수 있다.",
      mentions: ["240 nm 첫", "240 nm 뒤"],
    }),
  ],
};

/** 본문 대응: #supply */
const SP = [N("stop", "공급 멈춤", "총량 고정", C[0], R[0], "accent"), N("low", "표면 0.577배", "낮아짐", C[1], R[0]), N("go", "공급 계속", "표면 고정", C[0], R[1], "accent"), N("up", "총량 Q", "늘 수 있음", C[1], R[1], "warn"), N("fn", "erfc 해", "다른 식", C[1], R[2], "store")];
const SP_E = [{ from: "stop", to: "low" }, { from: "go", to: "up" }, { from: "up", to: "fn" }];
export const SUPPLY_FLOW: ShortExplainerSpec = {
  id: "el-dope-supply",
  tag: "경계 조건",
  question: "공급을 안 멈추면?",
  scenes: [
    scene({
      label: "멈춤",
      title: "앞 사례는 총량이 고정이다",
      subtitle: "표면은 낮아진다",
      diagram: { nodes: SP.slice(0, 3), edges: SP_E.slice(0, 1), pulses: [{ from: "stop", to: "low", kind: "payload" }], highlight: ["low"] },
      takeaway: "**공급 멈춤**이면 표면이 약 0.577배가 된다",
      narration: "앞 사례는 공급 멈춤 조건이라 총량이 일정하고 표면 0.577배로 낮아졌다.",
      mentions: ["공급 멈춤", "표면 0.577배"],
    }),
    scene({
      label: "계속",
      title: "계속 넣으면 총량이 늘 수 있다",
      subtitle: "표면 농도 Cₛ 고정",
      diagram: { nodes: SP.slice(0, 4), edges: SP_E.slice(0, 2), highlight: ["go", "up"] },
      takeaway: "**공급 계속**이면 **총량 Q**가 일정하지 않다",
      narration: "외부 원자를 계속 넣어 표면 농도 Cₛ를 유지하는 공급 계속 조건에서는 안의 총량 Q가 증가할 수 있다.",
      mentions: ["공급 계속", "총량 Q"],
    }),
    scene({
      label: "erfc",
      title: "곡선도 다른 식이 된다",
      subtitle: "강의안 슬라이드 13",
      diagram: { nodes: SP, edges: SP_E, pulses: [{ from: "up", to: "fn", kind: "request" }], highlight: ["fn"] },
      takeaway: "이때는 가우스가 아니라 **erfc 해**를 쓴다",
      narration: "이 조건의 곡선은 C(z,t)=Cₛ erfc[z/(2√Dt)]다. erfc 해라는 이름보다 원자가 계속 들어온다는 조건이 중요하다.",
      mentions: ["erfc 해"],
    }),
  ],
};

/** 본문 대응: #limits */
const LM = [N("d", "실제 D", "조건마다 다름", C[0], R[0], "warn"), N("w0", "주입 직후", "폭 0 아님", C[1], R[0]), N("p", "208 nm", "가정한 모형", C[0], R[1], "accent"), N("m", "측정", "저항·누설", C[1], R[1], "store"), N("wire", "다음 배선", "신호 지연", C[1], R[2])];
export const LIMIT_FLOW: ShortExplainerSpec = {
  id: "el-dope-limit",
  tag: "모형의 끝",
  question: "어디까지 믿을까?",
  scenes: [
    scene({
      label: "D",
      title: "D는 조건에 따라 바뀐다",
      subtitle: "처음 폭도 0이 아니다",
      diagram: { nodes: LM.slice(0, 3), highlight: ["d"] },
      takeaway: "**실제 D**와 **주입 직후** 폭이 가정과 다를 수 있다",
      narration: "실제 D는 온도, 도펀트 종류, 농도, 산화와 결함에 좌우된다. 이온 주입 직후의 분포 폭도 처음부터 0은 아니다.",
      mentions: ["실제 D", "주입 직후"],
    }),
    scene({
      label: "재계산",
      title: "D를 모르면 208 nm도 없다",
      subtitle: "온도만으로는 부족",
      diagram: { nodes: LM.slice(0, 3), edges: [{ from: "d", to: "p" }], highlight: ["p"] },
      takeaway: "**208 nm**는 D를 알아야 다시 계산할 수 있다",
      narration: "온도 둘만 듣고 D를 모르면 이 글의 208 nm를 다시 계산할 수 없다.",
      mentions: ["208 nm"],
    }),
    scene({
      label: "측정",
      title: "제조에서는 다시 잰다",
      subtitle: "접합·시트 저항·누설",
      diagram: { nodes: LM.slice(0, 4), edges: [{ from: "d", to: "p" }, { from: "p", to: "m" }], pulses: [{ from: "p", to: "m", kind: "request" }], highlight: ["m"] },
      takeaway: "접합 깊이와 저항·누설은 **측정**으로 확인한다",
      narration: "원하는 접합 깊이뿐 아니라 시트 저항과 누설도 측정한다.",
      mentions: ["측정"],
    }),
    scene({
      label: "다음",
      title: "다음은 배선이 늦추는 신호",
      subtitle: "저항과 주변 용량",
      diagram: { nodes: LM, edges: [{ from: "d", to: "p" }, { from: "p", to: "m" }, { from: "m", to: "wire" }], pulses: [{ from: "m", to: "wire", kind: "payload" }], highlight: ["wire"] },
      takeaway: "**다음 배선** 글은 신호가 늦어지는 이유를 본다",
      narration: "이렇게 만든 소자 사이를 금속으로 이으면 배선 저항과 주변 용량이 신호를 늦춘다. 다음 배선 글에서 살펴본다.",
      mentions: ["다음 배선"],
    }),
  ],
};
