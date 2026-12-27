import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { expand, trace } from "./story.ts";

// 3권. 접합 양쪽에 전압을 걸 때와 절연층 너머로 전압을 걸 때를 구별한다.
export const EE_DEVICE_SHORT = {
  id: "ee-device",
  tag: "3권 소자",
  question: "실리콘에 전압을 거는 위치가 바뀌면 전류는 어떻게 달라질까?",
  scenes: trace([
    {
      target: null, node: ["두 영역", "전자와 정공", "p형과 n형"],
      title: "전하가 퍼지자 경계에 전기장이 생긴다",
      subtitle: "전자가 많은 쪽과 정공이 많은 쪽을 붙인다",
      compare: true,
      detail: ["왼쪽 p형", "정공이 많다", "오른쪽 n형", "전자가 많다"],
      calculation: "열평형에서는 단자 순전류가 0이다",
      takeaway: "경계에 **전기장**이 생겨도 열평형에서는 바깥으로 전류가 흐르지 않는다.",
      narration: "p형과 n형을 붙이면 전자와 정공이 각자 많은 쪽에서 적은 쪽으로 퍼진다. 경계에 남은 고정 전하가 전기장을 만든다. 열평형에서는 전기장으로 생긴 전류가 퍼짐으로 생긴 전류와 균형을 이룬다.",
      mentions: ["p형과 n형", "열평형"],
    },
    {
      target: "charge-control", node: ["전압과 전하", "장벽을 낮추면", "약 0.251 mA"],
      title: "p형 쪽 전압을 높이면 장벽이 낮아진다",
      subtitle: "300 K에서 역방향 전류의 기준값을 1 pA로 둔다",
      detail: ["p형 쪽 전압", "+0.5 V", "접합 전류", "약 0.251 mA"],
      calculation: "n형 쪽을 0 V로 잡는다",
      takeaway: "**접합 전류**는 전하가 넘어야 할 장벽의 높이에 따라 달라진다.",
      narration: "n형 쪽을 0 V로 잡고 p형 쪽 전압을 0.5 V까지 올린다. 전하가 장벽을 넘기 쉬워져 이 예의 접합 전류는 약 0.251 mA가 된다.",
      mentions: ["p형 쪽 전압", "접합 전류", "0.251 mA"],
    },
    {
      target: null, node: ["표면의 길", "통로 열기", "약 108만 개"], newExample: true,
      title: "절연층 너머에서도 전자를 모을 수 있다",
      subtitle: "p형 실리콘 위의 전극에 전압을 건다",
      detail: ["전극 전압", "1.0 V", "표면 전하", "약 −0.173 pC"],
      calculation: "문턱 0.5 V를 0.5 V 넘는다",
      takeaway: "표면에 모인 전자가 양쪽을 잇는 **통로**를 만들 수 있다.",
      narration: "다른 소자에서는 절연층 위 전극에 1.0 V를 건다. 문턱이 0.5 V이고 절연층의 용량이 약 0.345 pF라면 표면 전하는 약 −0.173 pC다. 전자 약 108만 개가 아래에 모여 통로를 만들 수 있다.",
      mentions: ["1.0 V", "표면 전하", "−0.173 pC"],
    },
  ], expand(["전자공학", "소자"], 3)),
} satisfies ShortExplainerSpec;

export const EE_CHARGE_CONTROL_SHORT = {
  id: "ee-charge",
  tag: "전압과 전하",
  question: "전하가 넘어가는 장벽과 전하가 모여 생긴 길은 어떻게 다를까?",
  scenes: trace([
    {
      target: null, node: ["전압", "방향과 크기", "0.5 V"],
      title: "접합 양쪽에 걸리는 전압의 방향을 정한다",
      subtitle: "n형을 기준으로 p형의 전압을 잰다",
      detail: ["p형이 높을 때", "+0.5 V", "p형이 낮을 때", "−0.5 V"],
      calculation: "같은 접합에서 극성만 뒤집는다",
      takeaway: "p형 쪽을 높이면 장벽이 **낮아지고** 반대로 걸면 높아진다.",
      narration: "같은 접합에 0.5 V를 건다. p형이 높을 때를 +0.5 V, p형이 낮을 때를 −0.5 V라고 쓴다. 부호가 바뀌면 전하가 넘어갈 장벽도 달라진다.",
      mentions: ["p형이 높을 때", "+0.5 V", "−0.5 V"],
    },
    {
      target: "junction-current", node: ["접합 전류", "양방향 비교", "역방향 약 −1 pA"],
      title: "부호를 바꾸면 전류의 크기도 크게 달라진다",
      subtitle: "역방향 기준값이 1 pA인 300 K 접합을 가정한다",
      detail: ["+0.5 V", "약 0.251 mA", "−0.5 V", "약 −1 pA"],
      calculation: "장벽이 높아지면 적게 흐른다",
      takeaway: "**접합 전류**가 한 방향으로 훨씬 잘 흘러 정류가 가능하다.",
      narration: "접합 전류가 +0.5 V에서는 약 0.251 mA이고 −0.5 V에서는 약 −1 pA다. 같은 크기의 전압으로 방향에 따라 크게 다른 전류를 얻는다.",
      mentions: ["접합 전류", "0.251 mA", "−1 pA"],
    },
    {
      target: "field-switch", node: ["전기장과 통로", "양끝 전압", "0.5 mA에 포화"], newExample: true,
      title: "표면에 길을 만든 뒤 그 양끝에 전압을 건다",
      subtitle: "전극 전압을 1.5 V로 둔다",
      detail: ["양끝 0.2 V", "0.18 mA", "양끝 1.0 V", "0.5 mA"],
      calculation: "문턱을 넘은 전압은 1.0 V다",
      takeaway: "전극으로 **통로**를 만들고 양끝의 전압으로 그 길에 전류를 흘린다.",
      narration: "이번에는 절연층 아래에 전자가 모여 통로를 만든다. 문턱을 1.0 V 넘긴 긴 소자의 예에서 양끝 전압을 0.2 V에서 1.0 V로 올리면 전류는 0.18 mA에서 0.5 mA로 늘어난다.",
      mentions: ["통로", "0.18 mA", "0.5 mA"],
    },
  ], expand(["3권 소자", "전압과 전하"], 1)),
} satisfies ShortExplainerSpec;

// 1장. 도핑 농도만으로 역방향 전류를 정할 수 없으므로 1 pA를 별도로 가정한다.
export const EE_JUNCTION_CURRENT_SHORT = {
  id: "ee-junction",
  tag: "접합 전류",
  question: "접합에 0.1 V를 더 걸면 전류가 왜 약 48배나 될까?",
  scenes: trace([
    {
      target: null, node: ["접합", "p형과 n형", "300 K"],
      title: "두 영역을 붙이고 외부 전압을 0 V로 둔다",
      subtitle: "양쪽의 도핑 농도를 각각 10¹⁶ cm⁻³로 놓는다",
      detail: ["외부 전압", "0 V", "단자 순전류", "0 A"],
      calculation: "확산과 전기장의 효과가 맞선다",
      takeaway: "열평형에서는 장벽이 있어도 **단자 순전류**는 0 A다.",
      narration: "300 K에서 p형과 n형을 붙이면 전자와 정공이 경계를 넘어 퍼진다. 남은 고정 전하의 전기장이 퍼짐에 맞선다. 외부 전압이 0 V인 열평형에서는 단자 순전류가 0 A다.",
      mentions: ["300 K", "단자 순전류", "0 A"],
    },
    {
      target: "devices/pn-junction-and-rectification", node: ["접합 전류", "순방향 비교", "약 48배"],
      title: "장벽을 낮추면 전류가 가파르게 늘어난다",
      subtitle: "역방향 전류의 기준값은 농도와 별도로 1 pA로 둔다",
      detail: ["+0.5 V", "약 0.251 mA", "+0.6 V", "약 12.03 mA"],
      position: ["0.5→0.6 V", "전류 약 48배"],
      calculation: "12.03 ÷ 0.251 ≈ 48",
      takeaway: "이상적인 접합에서 **0.1 V** 차이가 전류를 약 48배로 키운다.",
      narration: "역방향 기준값을 1 pA로 가정한다. p형 쪽 전압을 +0.5 V에서 +0.6 V로 올리면 접합 전류가 약 0.251 mA에서 12.03 mA로 커진다. 전류가 전압에 따라 지수적으로 늘어 이 작은 차이로도 약 48배가 된다.",
      mentions: ["접합 전류", "0.251 mA", "12.03 mA"],
    },
    {
      target: null, node: ["극성 반전", "장벽을 높이면", "약 −1 pA"],
      title: "방향을 뒤집으면 장벽이 더 높아진다",
      subtitle: "역방향 항복이 일어나기 전의 값이다",
      detail: ["순방향 0.5 V", "약 0.251 mA", "역방향 0.5 V", "약 −1 pA"],
      calculation: "부호와 크기를 함께 비교한다",
      takeaway: "한 방향 전류가 훨씬 크다는 성질을 **정류**에 쓴다.",
      narration: "같은 접합에서 p형 쪽을 0.5 V 낮추면 역방향으로는 약 −1 pA만 흐른다. 순방향 0.5 V에서 흐른 약 0.251 mA와 차이가 크다. 역방향 전압을 계속 높여 항복하면 이 근사는 맞지 않는다.",
      mentions: ["−1 pA", "0.251 mA"],
    },
  ], expand(["3권 소자", "전압과 전하", "접합 전류"], 1)),
} satisfies ShortExplainerSpec;

// 2장. 전극의 절연층 용량과 다음 회로의 출력 부하 용량은 서로 다른 값이다.
export const EE_FIELD_SWITCH_SHORT = {
  id: "ee-mos",
  tag: "전기장과 통로",
  question: "출력을 바꾸는 데 전력이 얼마나 들까?",
  scenes: trace([
    {
      target: null, node: ["절연층", "전극 아래", "두께 10 nm"],
      title: "전극과 실리콘 사이를 얇은 막으로 막는다",
      subtitle: "p형 실리콘 위에 산화실리콘을 놓는다",
      detail: ["전극 면적", "100 µm²", "절연층 용량", "약 0.345 pF"],
      calculation: "두께 10 nm로 가정한다",
      takeaway: "**절연층**을 통해 직류가 흐르지 않아도 전기장은 표면에 닿는다.",
      narration: "전극 면적을 100 µm², 절연층 두께를 10 nm로 놓는다. 두 면 사이에 전하를 모으는 능력인 절연층 용량은 약 0.345 pF다. 막을 가로질러 전자가 직접 갈 필요는 없다.",
      mentions: ["전극 면적", "절연층 용량", "0.345 pF"],
    },
    {
      target: "devices/mos-capacitor-and-inversion", node: ["표면 전하", "모인 전자", "약 −0.173 pC"],
      title: "문턱을 넘긴 전압으로 전자를 끌어모은다",
      subtitle: "전자 공급원과 바탕은 같은 전위다",
      detail: ["문턱을 넘은 몫", "0.5 V", "표면 전하", "약 −0.173 pC"],
      position: ["전극 1.0 V", "전자 108만 개"],
      calculation: "−0.345 pF × 0.5 V ≈ −0.173 pC",
      takeaway: "표면에 모인 **전자 약 108만 개**가 통로를 만들 수 있다.",
      narration: "전자 공급원과 바탕을 같은 전위에 놓고 충분히 기다린다. 전극 전압 1.0 V에서 문턱 전압 0.5 V를 뺀다. 그 차이에 0.345 pF를 곱하고 전자의 음전하를 반영하면 표면 전하는 약 −0.173 pC다. 전자로는 약 108만 개다.",
      mentions: ["0.5 V", "표면 전하", "−0.173 pC"],
    },
    {
      target: "devices/mosfet-regions-and-transfer", node: ["통로 전류", "출구 쪽 전하", "포화 0.5 mA"], newExample: true,
      title: "출구 쪽에서 전자가 모일 여유가 줄어든다",
      subtitle: "긴 소자에서 전극은 1.5 V, 문턱은 0.5 V로 둔다",
      detail: ["출구 0.2 V", "0.18 mA", "출구 1.5 V", "0.5 mA"],
      position: ["출구 1.5 V", "포화 0.5 mA"],
      calculation: "1.0 V부터 전류가 포화한다",
      takeaway: "이상적인 긴 소자에서 출구를 더 높여도 **통로 전류**는 0.5 mA에 머문다.",
      narration: "입구와 바탕은 0 V, 전류의 비례 계수는 1 mA/V²로 가정한다. 출구가 0.2 V에서 1.0 V로 오르면 통로 전류는 0.18 mA에서 0.5 mA로 늘어난다. 출구 쪽에서 문턱을 넘는 여유가 사라져 1.5 V에서도 0.5 mA다.",
      mentions: ["통로 전류", "0.18 mA", "0.5 mA"],
    },
    {
      target: "devices/switching-energy-and-leakage", node: ["전력 소모", "전환과 누설", "14.19 µW"], newExample: true,
      title: "출력을 바꾸는 전력에 누설 전력도 더한다",
      subtitle: "출력에 연결된 용량을 따로 10 pF로 둔다",
      detail: ["초당 10만 왕복", "10.89 µW", "누설까지 포함", "14.19 µW"],
      position: ["3.3 V, 10 pF", "총 14.19 µW"],
      calculation: "10.89 µW + 3.3 µW = 14.19 µW",
      takeaway: "출력이 멈춰도 누설 전류 1 µA가 흐르면 **3.3 µW**가 든다.",
      narration: "출력이 0 V에서 3.3 V까지 올랐다 돌아오면 전원이 108.9 pJ를 낸다. 초당 10만 왕복이면 10.89 µW다. 여기에 1 µA가 새어 나가는 데 드는 3.3 µW를 더하면 전력 소모는 14.19 µW다.",
      mentions: ["전력 소모", "10.89 µW", "3.3 µW", "14.19 µW"],
    },
  ], expand(["3권 소자", "전압과 전하", "전기장과 통로"], 2)),
} satisfies ShortExplainerSpec;
