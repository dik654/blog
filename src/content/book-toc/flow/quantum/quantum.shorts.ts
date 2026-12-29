import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "../isms-aml/trace.ts";

export const QUANTUM_OVERVIEW = {
  id: "quantum-book", tag: "양자 기초", question: "1이 나오면 오류일까?",
  scenes: trace("측정값", "화면에 1", {
    title: "화면의 1을 어떻게 읽을까?", subtitle: "측정한 두 사람이 같은 숫자를 봤다",
    compare: ["무슨 일을 했을까?", "첫 사람", "회로 관찰", "둘째 사람", "장치 점검"],
    takeaway: "같은 **측정값**을 보고도 두 사람은 서로 다른 질문을 한다.",
    narration: "한 사람은 큐비트를 준비한 뒤 어떤 값이 나올지 지켜본다. 다른 사람은 0이 나와야 하는 장치를 점검한다. 두 화면에 모두 1이 찍혔다.",
    mentions: ["측정값"],
  }, [
    {
      target: "circuits", node: ["회로", "큐비트 준비", "측정 결과"],
      title: "첫 사람은 매번 나온 숫자를 적는다", subtitle: "같은 준비를 네 번 되풀이한 예",
      compare: ["네 번 읽은 기록", "0이 나온 때", "세 번", "1이 나온 때", "한 번"],
      takeaway: "0과 1이 모두 가능한 회로의 **측정 결과**에 1이 한 번 섞였다.",
      narration: "매번 같은 방법으로 큐비트를 새로 준비하고 읽었다. 차례로 0, 1, 0, 0이 나왔다고 하자. 각 값이 몇 번 나왔는지 적는다.",
      mentions: ["측정 결과"],
    },
    {
      target: "devices", node: ["장치", "장치 기록", "오류율"],
      title: "둘째 사람은 점검표를 먼저 본다", subtitle: "0을 기대하는 점검을 가정한다",
      compare: ["이번 점검 한 건", "기대한 값", "0", "읽은 값", "1"],
      takeaway: "기대한 값과 다른 횟수와 전체 점검 횟수가 있어야 **오류율**을 읽을 수 있다.",
      narration: "점검표를 보니 이번에는 0이 나와야 했다. 실제로는 1을 읽었으므로 이 한 건은 오류로 센다. 같은 조건으로 점검한 기록을 더 모으면 오류율을 알 수 있다.",
      mentions: ["오류율"],
    },
  ]),
} satisfies ShortExplainerSpec;
