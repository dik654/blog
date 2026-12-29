import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import FaultyThresholdViz from "./viz/FaultyThresholdViz";
import QuorumRangeViz from "./viz/QuorumRangeViz";
export default function FaultyThreshold() {
  return (
      <section id="faulty-threshold" data-teach-level="5" className="space-y-5 [&_p]:leading-8"><h2 className="text-2xl font-bold">8. 두 묶음에 공통으로 속한 사람 중 적어도 한 명은 정직해야 한다</h2>
        <FaultyThresholdViz />

        <p>전체 n명 중 임의로 행동할 수 있는 사람은 최대 f명이고 한 번 판정을 내리려면 q명의 동의가 필요하다고 하자. q명씩 두 묶음을 합치면 2q에서 전체 인원 n을 뺀 만큼은 반드시 중복된다. 이 수가 f보다 커야 공통으로 속한 사람을 모두 거짓말하는 사람으로 채울 수 없다.</p>

        <ExplainedFormula question="두 결정의 서명자 중에 정직한 사람이 반드시 겹치려면 몇 명이 필요할까?" idea="두 집합을 합쳐도 전체 n명보다 많을 수 없으므로 교집합은 최소 2q−n명이다. 이 최솟값이 장애 허용 수 f보다 커야 한다." formula={String.raw`|Q_1\cap Q_2|\ge 2q-n>f`} mobileFormula={String.raw`|Q_1\cap Q_2|\ge 2q-n>f`} annotatedFormula={String.raw`|Q_1\cap Q_2|\ge\underbrace{2q-n}_{\text{최소 교집합 크기}}>\underbrace{f}_{\text{장애 허용 수}}`} operations={[{expression:String.raw`2q-n`,annotation:["두 묶음의 서명자 수를 더한 다음 전체 명단의 크기를 뺀다."]},{expression:String.raw`f`,annotation:["교집합에 속한 사람이 전부 장애를 일으킬 수 있는지 비교한다."]}]} terms={[{symbol:"n",name:"전체 참여자",description:"한 사람당 한 표를 갖는 고정 명단의 크기다."},{symbol:"f",name:"장애 허용 수",description:"임의로 행동할 수 있는 참여자의 최대 수다."},{symbol:"q",name:"필요 동의 수",description:"이번 판정에 필요한 서로 다른 유효 서명자의 수다."}]} assumptions={["같은 명단과 주문, 같은 단계에서 나온 서명을 비교한다.","정직한 사람은 서로 모순되는 서명을 금지한 규칙을 따르고 잠금도 어기지 않는다."]} interpretation="n=4, f=1, q=3이면 6−4=2>1이다. A·B·D와 B·C·D에 B와 D가 모두 들어 있다. q=2라면 최소 겹침이 0이어서 두 묶음에 정직한 사람이 공통으로 남는다고 보장할 수 없다." />
        <QuorumRangeViz />
        <p>합의를 진행하려면 f명이 모두 침묵해도 나머지 n−f명으로 필요한 q를 채워야 하므로 q≤n−f이다. 안전 조건 2q&gt;n+f와 함께 쓰면 2(n−f)&gt;n+f이고 따라서 n&gt;3f다. 가능한 가장 작은 정숫값은 n=3f+1, q=2f+1이다. f=1을 넣으면 처음 사례처럼 네 명 중 세 명이 필요하다.</p>
        <div id="paper-dls-bft"><CitationBlock source="Dwork–Lynch–Stockmeyer (1988), Table I, p.291" citeKey={2} href="https://groups.csail.mit.edu/tds/papers/Lynch/jacm88.pdf">
        <p>원문 표에서 인증된 비잔틴 장애와 부분 동기 통신을 가정한 경우에는 최소 참여자 수가 3t+1이다. 논문에서 장애 수를 가리키는 t에 사례의 1을 넣으면 4가 된다. 같은 표에서도 동기성 조건이 달라지면 결과가 바뀐다. 따라서 3f+1을 인증을 쓰는 모든 합의 모델에 적용할 수 없다.</p></CitationBlock></div>
        <p>참여자마다 지분이 다르면 사람 수 대신 표의 무게를 계산한다. 키가 100개여도 한 운영자가 표 무게의 40%를 통제한다면 키 개수가 분산돼 있다는 사실만으로 그 위험을 없앨 수 없다. 명단이 바뀌는 시점과 표의 무게를 계산할 기준 상태, 경계에서 반올림하는 방식도 모두 같은 규칙으로 정해야 한다.</p>
        <p>같은 단계에서 정직한 사람이 두 묶음에 모두 속해야 하는 이유를 계산했다. 진행 차수가 바뀌어도 어떻게 안전성을 이어 갈지는 원문과 실패 사례를 보며 확인해 보자.</p>
      </section>
  )
}
