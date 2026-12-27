import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./story.ts";

// 한 신호를 회로 밖과 실리콘 안에서 차례로 살핀다. 각 전압 예시는 해당 글에서 따로 가정한 값이다.
export const ELECTRONICS_BOOK_SHORT = {
  id: "ee-book",
  tag: "전자공학",
  question: "핀에 나타나는 전압과 프로그램이 읽는 숫자는 어떻게 이어질까?",
  scenes: trace([
    {
      target: null, node: ["핀의 신호", "전압", "10 ms 간격"],
      title: "센서 신호를 두 번 읽자 값이 다르다",
      subtitle: "처음에는 꼭대기에서 읽는다",
      detail: ["0 ms", "2.65 V", "10 ms 뒤", "1.341 V"],
      calculation: "가정한 파형에서 두 점을 읽는다",
      takeaway: "프로그램이 기록하는 값은 **언제 읽었는지**에 따라 달라진다.",
      narration: "센서 신호를 처음에 읽으면 2.65 V, 10 ms 뒤에 읽으면 약 1.341 V라고 가정한다. 두 숫자 사이에 핀의 신호가 어떻게 변했는지 알려면 먼저 회로에서 전압이 변하는 과정을 알아야 한다.",
      mentions: ["핀의 신호", "2.65 V", "10 ms"],
    },
    {
      target: "circuit", node: ["회로", "전압의 변화", "1 ms에 3.16 V"], newExample: true,
      title: "전압을 걸어도 출력이 곧바로 따라오지는 않는다",
      subtitle: "저항과 축전기로 지연을 계산한다",
      detail: ["입력", "5 V", "1 ms 뒤 출력", "약 3.16 V"],
      calculation: "1 kΩ × 1 µF = 1 ms",
      takeaway: "축전기에 **전하**가 쌓이면서 출력 전압이 올라간다.",
      narration: "별도의 회로에서 처음에 비어 있는 축전기를 저항을 거쳐 충전한다. 입력은 5 V로 고정해도 1 ms 뒤 출력은 약 3.16 V다. 이렇게 전압을 바꾼 전하가 어디서 오는지 살핀다.",
      mentions: ["회로", "5 V", "3.16 V"],
    },
    {
      target: "material", node: ["반도체", "전하의 수", "전자 약 10¹⁶개"], newExample: true,
      title: "실리콘 안에서 움직일 수 있는 전자를 센다",
      subtitle: "300 K에서 두 조각의 부피를 1 cm³로 맞춘다",
      detail: ["순수 실리콘", "약 10¹⁰개", "원자를 섞은 뒤", "약 10¹⁶개"],
      calculation: "전자를 내놓는 원자 10¹⁶개",
      takeaway: "원자를 섞으면 전자가 많은 **영역**을 만들 수 있다.",
      narration: "반도체 안에서 움직이는 전하를 센다. 순수 실리콘에 움직일 수 있는 전자가 약 10¹⁰개라고 둔다. 다른 원자 10¹⁶개가 거의 하나씩 전자를 내놓으면 그 수가 약 백만 배로 늘어난다.",
      mentions: ["반도체", "10¹⁰개", "10¹⁶개"],
    },
    {
      target: "device", node: ["소자", "통로를 조절", "통로에 전류"], newExample: true,
      title: "전극 아래에 전자를 모아 통로를 만든다",
      subtitle: "전극 전압과 통로 양끝의 전압을 나눈다",
      detail: ["전극 전압", "1.5 V", "문턱을 넘은 몫", "1.0 V"],
      calculation: "1.5 V − 0.5 V = 1.0 V",
      takeaway: "전극에 건 전압으로 통로를 열어 **전류**를 조절한다.",
      narration: "이번에는 소자의 표면에 전자를 모은다. 문턱 전압이 0.5 V이고 전극 전압이 1.5 V라면 문턱을 1.0 V 넘는다. 이렇게 만든 통로에 전류를 흘려 출력 쪽을 충전하면 핀의 전압이 바뀐다.",
      mentions: ["소자", "1.5 V", "1.0 V"],
    },
    {
      target: "firmware", node: ["임베디드", "프로그램의 값", "같은 표본"], newExample: true,
      title: "처음 두 숫자로 돌아가 원래 신호를 따져 본다",
      subtitle: "가장 높은 지점부터 10 ms씩 띄워 읽는다",
      compare: true,
      detail: ["30 Hz 신호", "1.341 V", "70 Hz 신호", "1.341 V"],
      calculation: "10 ms 뒤 두 신호의 전압",
      takeaway: "원래 신호가 달라도 **같은 표본**이 남을 수 있다.",
      narration: "처음의 신호로 돌아간다. 1.65 V를 중심으로 1 V씩 오르내리는 30 Hz와 70 Hz 코사인파를 가정한다. 둘 다 10 ms 뒤 약 1.341 V를 지나고 이후에도 같은 표본을 남긴다. 프로그램은 읽을 때와 간격까지 정해야 한다.",
      mentions: ["30 Hz", "70 Hz", "1.341 V", "같은 표본"],
    },
  ]),
} satisfies ShortExplainerSpec;
