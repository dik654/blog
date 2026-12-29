import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONFLICT, EVIDENCE, CONTEXT, TIMEOUT, NAMES } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import QuorumOverlapViz from "./viz/QuorumOverlapViz";
export default function Overview(){return <div className="space-y-12 [&_section]:space-y-5 [&_p]:leading-8 [&_h2]:text-2xl [&_h2]:font-bold">

      <section id="overview" data-teach-level="S">
        <h2>1. 한 주문을 두고 승인과 취소가 함께 확정되면 어떻게 될까?</h2>
        <ShortExplainer spec={CONFLICT} />
        <p>여러 컴퓨터가 같은 주문 목록을 관리한다. 한 컴퓨터가 멈출 수도 있고 어떤 상대에게는 ‘승인’이라고 답하고 다른 상대에게는 ‘취소’라고 답할 수도 있다. 정직한 컴퓨터들이 각자 받은 말을 믿고 서로 다른 결과를 확정한다면 같은 서비스를 복제한 의미가 사라진다.</p>
        <p>모든 메시지가 참인지 알아내지 못해도 일부 참여자가 거짓말할 때 서로 모순되는 두 결정을 막아야 한다. 통신이 다시 안정되면 새 결정도 내려야 한다. 무조건 기다리기만 해서는 두 조건을 만족할 수 없다.</p>
        <p>참여자 명단을 미리 정하고 모두 한 표씩 갖는다고 하자. 누가 어떤 증거를 모으는지 살핀 뒤 네 명 중 한 명이 거짓말하는 경우를 따라가 보자.</p>
      </section>

      <section id="black-box" data-teach-level="B">
        <h2>2. 제안에 동의한 사람을 어떻게 셀까?</h2>
        <ShortExplainer spec={EVIDENCE} />
        <ol className="list-decimal space-y-3 pl-6"><li>대표가 순서와 후보를 제안하면 무엇을 결정할지 알 수 있다.</li><li>발신자와 대상이 함께 담긴 메시지를 보면 누가 무엇에 동의했는지 알 수 있다.</li><li>같은 후보에 동의한 사람이 충분한지 확인하려면 서로 다른 참여자의 표를 모은다.</li><li>대표가 바뀌면 이전에 모은 동의의 근거를 새 대표에게 넘긴다.</li></ol>
        <p>서명을 모아도 악의를 품은 사람이 보낸 말을 전부 가려낼 수는 없다. 대신 두 후보가 모두 확정되려면 정직한 사람까지 앞뒤가 맞지 않는 말에 동의해야 할 만큼 두 집단을 겹치게 할 수 있다. 작은 집합으로 계산해 보자.</p>
      </section>

      <section id="case" data-teach-level="0">
        <h2>3. 네 명 중 한 명이 양쪽에 모두 동의한다</h2>
        <QuorumOverlapViz />
        <p>A·B·C·D가 각자 한 표를 갖고 주문 7을 처리한다. 후보 X는 주문 승인이고 Y는 같은 주문의 취소다(가정). A·B·C는 규칙을 지킨다. D만 임의로 행동할 수 있어 양쪽 모두에 동의할 수 있다.</p>
        <p>두 표면 확정한다고 하자. X에는 A와 D, Y에는 B와 D가 동의할 수 있다. 겹치는 사람은 D뿐이다. 정직한 사람은 아무도 말을 바꾸지 않았는데 두 후보 모두 조건을 통과한다.</p>
        <p>세 표를 요구하면 어떻게 될까? X의 A·B·D와 Y의 B·C·D에는 B와 D가 겹친다. 양쪽이 모두 세 표를 얻으려면 B까지 같은 주문과 단계에서 두 후보에 동의해야 한다. B가 이를 금지한 규칙을 지키면 두 묶음을 동시에 만들 수 없다.</p>
        <p>세 명의 동의가 필요하다면 표를 세기 전에 무엇부터 확인해야 할까?</p>
      </section>

      <section id="parts" data-teach-level="1">
        <h2>4. 누가 어느 주문의 어떤 단계에 서명했을까?</h2>
        <ShortExplainer spec={CONTEXT} />
        <p>‘B의 서명이 존재한다’는 사실만으로는 부족하다. B가 주문 7에서 어느 후보에 어떤 단계에서 동의했는지 확인한다. 다른 주문이나 예전 대표가 진행하던 단계의 서명을 지금 X의 표로 옮겨 쓸 수 없어야 한다.</p>
        <p>A의 서명을 세 번 받아도 한 사람의 동의만 얻은 셈이다. 표를 셀 때는 참여자 명단과 중복 여부를 확인한다. 대표가 바뀌면 이미 모은 안전한 제안의 근거와 각자 지켜야 하는 약속을 새 대표에게 전한다.</p>
        <p>이 정보가 빠지면 두 집합이 얼마나 겹치는지 계산해도 실제 메시지로 안전성을 설명하기 어렵다. 필요한 장치가 하나씩 빠질 때 어떤 문제가 생길까?</p>
      </section>

      <section id="why-parts" data-teach-level="2">
        <h2>5. 기다리는 시간이 끝났다면 바로 새 결정을 내려도 될까?</h2>
        <ShortExplainer spec={TIMEOUT} />
        <p>D가 말을 바꾸는 대신 침묵할 수도 있다. 네 명 전원의 동의가 필요하다면 A·B·C는 영원히 기다린다. 세 명이 동의하면 진행할 수 있도록 정하면 정직한 세 명의 통신이 회복된 뒤 필요한 표를 모을 여지가 있다.</p>
        <p>그렇다고 일정 시간 기다린 뒤 이전의 약속을 지우면 위험하다. A는 이미 X에 관해 충분한 근거를 갖고 있는데 뒤늦게 도착한 B가 새 대표의 Y에 동의할 수도 있기 때문이다. 대기 시간이 끝나면 대표 교체를 검토한다. 새 후보가 안전한지는 넘겨받은 증거를 따로 살펴 판단한다.</p>
        <p>통신이 늦어 메시지를 받지 못한 일을 발신자에게 악의가 있었다는 증거로 볼 수는 없다. 지연과 거짓말을 구분하는 모델은 <Link to="/cs/blockchain/distributed-systems">분산 시스템 기초</Link>에서 다룬다. 이제 네 사람이 맡은 역할에 이름을 붙여 보자.</p>
      </section>

      <section id="names" data-teach-level="3">
        <h2>6. 비잔틴 장애를 어디까지 허용할까?</h2>
        <ShortExplainer spec={NAMES} />
        <dl className="space-y-4"><div><dt className="font-semibold">같은 상태를 복사해 처리하는 참여자 → replica</dt><dd>사례의 A·B·C·D가 복제본이다. 명단과 표의 무게를 고정했다.</dd></div><div><dt className="font-semibold">침묵·거짓말·상대별 다른 응답 → Byzantine fault</dt><dd>프로그램이 멈추는 중단 고장(crash fault)보다 더 넓은 행동을 포함한다. 이런 장애를 견디는 합의를 BFT라고 부른다.</dd></div><div><dt className="font-semibold">같은 문맥에서 모순된 메시지 전송 → equivocation</dt><dd>D가 주문 7의 X와 Y에 모두 서명할 때가 여기에 해당한다.</dd></div><div><dt className="font-semibold">결정에 필요한 동의 집합 → quorum</dt><dd>이 사례에서 정족수를 채우려면 서로 다른 세 사람의 유효한 표가 필요하다. 이 표를 모아 판정의 근거로 삼는 묶음이 인증서(certificate)다.</dd></div><div><dt className="font-semibold">서로 모순된 확정이 없도록 지키는 성질 → safety</dt><dd>올바른 참여자들의 결정이 일치해야 하고 허용된 후보만 결정해야 한다. 같은 합의에서 서로 모순되는 결정을 내려서도 안 된다.</dd></div><div><dt className="font-semibold">조건이 회복되면 결국 결정하는 성질 → liveness</dt><dd>통신과 정직한 참여자에 관한 조건을 갖추면 정지 상태에서 벗어나야 한다.</dd></div><div><dt className="font-semibold">동의한 근거를 기억하는 규칙과 대표 교체 → lock과 view change</dt><dd>잠그고 푸는 조건은 프로토콜마다 다르다. 대표를 바꾼다고 과거에 모은 근거가 없어지지는 않는다.</dd></div></dl><ContentBoundary article="bft-theory"/>
        <p>D가 보낸 메시지 두 개를 따라가 보자. 서명을 확인하면 D가 정직하다는 사실까지 알 수 있을까?</p>
      </section>
</div>}
