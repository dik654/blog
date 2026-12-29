import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import SafetyLivenessViz from "./viz/SafetyLivenessViz";
import VoteCountViz from "./viz/VoteCountViz";
export default function SafetyLiveness(){return <div className="space-y-12 [&_section]:space-y-5 [&_p]:leading-8">

      <section id="timing-source" data-teach-level="6"><h2 className="text-2xl font-bold">9. 통신이 끊겨도 안전 조건은 그대로다</h2>
        <VoteCountViz />

        <p>A·B와 C·D 사이에서 메시지가 오래 오가지 못했다고 하자. A·B만으로는 세 표를 모을 수 없다. 새 주문을 확정하지 못한 일과 한 주문을 서로 다른 상태로 동시에 확정한 일은 다르다. 첫 문제를 피하려고 두 표만으로 확정하도록 바꾸면 3절의 반례가 다시 생긴다.</p>
        <CitationBlock source="Dwork–Lynch–Stockmeyer (1988), §1.2, p.290" citeKey={2} href="https://groups.csail.mit.edu/tds/papers/Lynch/jacm88.pdf">
        <p>원문의 안전 조건은 “no two correct processors should ever reach disagreement”이다. 같은 쪽에서 메시지 지연에 관한 조건이 결국 회복되면 결정을 마쳐야 한다는 요구와 이 조건을 구별한다.</p></CitationBlock>
        <p>주문 7에서 A가 X를 확정했다면 통신이 아무리 늦어져도 C가 Y를 확정하는 일은 금지된다. 반면 네트워크가 계속 끊겨 A·B·C가 세 표를 모으지 못한다면 진행을 보장할 시간 조건이 아직 성립하지 않은 셈이다. 검증자가 통신이 안정된 시점을 임의로 선언하고 다른 사람의 과거 서명을 무시할 수는 없다.</p>
        <AlgorithmBlock title="한 단계의 동의 묶음 검사 (의사코드)" input={["명단 {A,B,C,D}, 필요한 수 q=3 (가정)","기대한 문맥 = (프로토콜, 주문7, 진행차수, 단계, 후보X)","도착한 서명 메시지 목록"]} steps={[{code:"seen ← 빈 집합"},{code:"각 메시지 m의 정확한 바이트 인코딩과 서명을 검사한다"},{code:"발신자가 명단에 없거나 m의 문맥이 기대한 문맥과 다르면 거절한다"},{code:"seen에 이미 있는 발신자는 표 수에 다시 더하지 않는다"},{code:"검증한 발신자를 seen에 추가한다"},{code:"|seen| ≥ 3이면 해당 단계의 동의 근거를 반환한다"}]} output="검증을 마친 서명자의 집합이다. 이 집합만 보고 어느 단계에서나 최종 결정을 내릴 수 있는 것은 아니다." />

        <p>A·B·D의 표가 들어오면 집합의 크기는 3이다. A의 표만 세 번 받았다면 크기는 1이다. D가 X와 Y에 모두 서명하면 위반 증거를 보존한다. 그렇다고 처음부터 D가 명단에 없었던 것처럼 지우고 장애 허용 수를 임의로 다시 계산하지는 않는다.</p>
        <p>이 단계에서는 동의 묶음이 유효한지 확인했다. 그 묶음을 근거로 잠금을 바꾸거나 값을 확정해도 되는지는 각 프로토콜에서 정한 상태 전이 규칙을 따른다.</p>
      </section>

      <section id="safety-liveness" data-teach-level="7"><h2 className="text-2xl font-bold">10. 새 대표는 이전 대표에게서 무엇을 이어받을까?</h2>
        <SafetyLivenessViz />

        <p>대표 D가 침묵하면 A·B·C는 대기 시간이 지났다는 메시지를 모아 다음 차수로 넘어갈 수 있다. 이전에 모은 동의의 근거와 각자의 잠금도 함께 보낸다. 새 대표가 이 정보를 무시하고 아무 후보나 다시 제안한다면 똑같이 세 표를 요구해도 과거 결정과 충돌할 수 있다.</p>

        <p>잠금이 한 값을 영원히 고수한다는 뜻은 아니다. 다른 후보를 받아들이려면 더 높은 차수에서 어떤 증거가 필요한지 프로토콜마다 정한다. 잠금을 너무 쉽게 풀면 안전성이 깨진다. 잠금을 전혀 풀지 않으면 진행을 회복하지 못할 수 있다. 안전성과 진행성을 모두 증명하려면 이 전환 규칙까지 검토해야 한다.</p>
        <div id="paper-byzantine-generals"><CitationBlock source="The Byzantine Generals Problem, §2·§4" citeKey={1} href="https://www.microsoft.com/en-us/research/wp-content/uploads/2016/12/The-Byzantine-Generals-Problem.pdf">
        <p>원 논문은 말로 전하는 메시지와 위조할 수 없는 서명을 구별한다. 서명과 동기 시간에 관한 가정이 바뀌면 견딜 수 있는 장애의 수도 달라진다. 여기서 부분 동기와 고정 명단을 가정해 구한 3f+1을 서명 기반 합의 전체의 보편적인 하한으로 볼 수는 없다.</p></CitationBlock></div>
        <div id="paper-pbft">
        <p><Link to="/cs/blockchain/pbft-deep">PBFT의 실제 단계와 대표 교체</Link>에서는 제안과 준비, 확정 메시지가 각각 어떤 증거를 남기는지 구체적으로 다룬다. <a href="https://pmg.csail.mit.edu/papers/osdi99.pdf" className="underline">Practical Byzantine Fault Tolerance 원문</a>은 알고리즘과 당시 구현 실험의 출처다. 원문 확인 당시 해당 서버에 다시 접속했을 때 문서가 열리지 않아 이 글의 새 직접 인용은 앞의 DLS와 Byzantine Generals 자료에서 확인했다.</p></div>
        <div id="paper-hotstuff">
        <p><Link to="/cs/blockchain/hotstuff-deep">HotStuff의 연속된 동의 근거</Link>는 단계를 다르게 구성해 같은 안전성 문제를 푼다. <a href="https://arxiv.org/abs/1803.05069" className="underline">HotStuff 논문</a>이 통신량과 반응성에 관해 내놓은 주장은 논문의 모델과 단계 규칙 안에서 읽어야 한다. 서명이 세 개라는 이유만으로 PBFT와 확정 시점이 같다고 볼 수 없다.</p></div>
        <p>구현을 검사할 때는 D의 모순된 제안과 표 누락, 늦게 도착한 근거, 통신 분리, 동시에 끝난 대기 시간, 재시작 뒤에 온 오래된 메시지를 시험한다. 주문 7에서 모순된 두 확정이 없었는지 먼저 확인한다. 진행 시간은 통신이 회복된 뒤부터 따로 재고 어떤 장애를 넣었는지도 남긴다. 여기서는 검사 방법을 다뤘으며 실제 장애 주입 실험이 성공했다고 보고하지는 않는다.</p>
        <ul className="list-disc space-y-3 pl-6"><li>네 명 중 한 명이 악의적일 때 두 표만 요구하면 X와 Y가 모두 조건을 통과할 수 있을까? (답: 3절)</li><li>세 표씩 모은 두 집합에는 적어도 몇 명이 겹치며 그중에 정직한 사람이 반드시 있는 이유는 무엇일까? (답: 8절)</li><li>대표의 응답이 늦었다는 이유로 이전 잠금을 전부 지워도 될까? (답: 10절)</li></ul>
      </section></div>}
