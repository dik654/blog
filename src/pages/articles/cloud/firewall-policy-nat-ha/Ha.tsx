import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FW_HA_SHORT } from "./viz/nat-ha.shorts";
import { FW_LIMITS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(ha, 전환 시간과 열린 연결, split brain) → 7(limits) → review(prediction-questions). 3.609초는 RFC 9568 계산식에 알림 1초·우선순위 100을 넣은 값. */
export default function Ha() {
  return (
    <>
      <section id="ha" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이중화: 넘겨받는 시간과 이미 열린 연결</h2>
        <ShortExplainer spec={FW_HA_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            방화벽은 모든 연결이 지나는 한 점이라 보통 두 대를 묶는다. 가장 흔한 모양은 한 대가 일하고(active) 한 대가 기다리는(standby) 구성이다. 이웃 장비에게는 두 대가 공유하는 주소 하나만 보이고, 그 주소를 지금 누가 갖고 있는지가 곧 누가 일하는지다.
          </p>
          <p className="leading-7">
            두 대는 하트비트라는 짧은 신호를 주고받아 서로 살아 있는지 확인한다. 기다리는 쪽은 신호를 한 번 놓쳤다고 곧바로 넘겨받지 않는다. 잠깐의 지연을 고장으로 오해하면 멀쩡한 장비를 밀어내게 되므로 몇 번을 연달아 놓칠 때까지 기다린다.
          </p>
        </div>
        <CitationBlock
          source="RFC 9568 · Virtual Router Redundancy Protocol (VRRP) Version 3, 6.1절"
          citeKey={1}
          type="spec"
          href="https://www.rfc-editor.org/rfc/rfc9568"
        >
          <code>Skew_Time = (((256 - Priority) * Active_Adver_Interval) / 256) / Active_Down_Interval = (3 * Active_Adver_Interval) + Skew_Time</code>
        </CitationBlock>
        <CalculationWalkthrough
          title="계산 장부 · 고장을 알아채는 시간"
          question="알림 간격이 1초이고 기다리는 쪽의 우선순위가 100이면 몇 초 뒤에 넘겨받을까?"
          scope="표준 프로토콜인 VRRP의 계산식을 예로 쓴다. 방화벽 장비의 자체 하트비트는 간격과 횟수가 다르지만 '간격 × 놓친 횟수'라는 뼈대는 같다."
          steps={[
            { label: "놓쳐도 기다리는 시간", expression: "3 × 1초", result: "3초", reason: "알림을 세 번 연달아 못 받을 때까지 기다린다." },
            { label: "우선순위에 따른 덧셈", expression: "(256 − 100) ÷ 256 × 1초", result: "약 0.609초", reason: "우선순위가 낮을수록 조금 더 기다려, 여러 대가 동시에 나서지 않게 한다." },
            { label: "넘겨받는 시점", expression: "3초 + 0.609초", result: "약 3.609초", reason: "이 시간이 지나도 알림이 없으면 기다리던 쪽이 나선다." },
          ]}
          conclusion="알림 1초, 우선순위 100이면 마지막 알림에서 약 3.6초 뒤에 넘겨받는다. 이웃이 새 위치를 배우는 시간은 여기에 더해진다."
          caveats={["간격을 줄이면 빨리 알아채지만, 순간적인 지연을 고장으로 오해해 불필요하게 전환할 위험이 커진다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            넘겨받는다는 것은 공유 주소를 자기 것으로 삼고 이웃에게 새 위치를 알리는 일이다. 스위치가 그 주소의 MAC이 어느 포트에 있는지를 다시 배우면 그때부터 트래픽이 새 장비로 흐른다. 여기까지가 새 연결이 다시 되는 데 걸리는 시간이다.
          </p>
          <p className="leading-7">
            이미 열려 있던 연결은 다른 문제다. 5절에서 본 세션 표는 죽은 장비 안에 있었다. 평소에 그 표를 기다리는 쪽으로 복사해 두었다면 연결이 그대로 이어지고, 아니라면 새 장비에게는 처음 보는 연결의 중간 패킷이라 버려진다. 6절의 비대칭 경로와 같은 원리다.
          </p>
          <p className="leading-7">
            그래서 이중화를 켰다는 말과 끊김이 없다는 말은 다르다. 세션 표와 주소 변환 항목이 복사되는지, 규칙과 설정도 같이 복사되는지, 원래 장비가 돌아왔을 때 자리를 되찾게 할지를 확인한다. 되찾게 하면 전환이 한 번 더 일어난다.
          </p>
          <p className="leading-7">
            전환 시험은 실제 고장의 모양대로 한다. 선을 뽑는 것, 전원을 끄는 것, 프로그램만 멈추는 것은 감지 경로가 달라 결과도 다르다. 시험할 때마다 새 연결이 다시 되기까지의 시간과 끊긴 연결 수를 재서 적어 둔다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">둘 다 일하겠다고 나설 때</h3>
          <p className="leading-7">
            하트비트 선만 끊기고 두 장비가 모두 살아 있으면, 각자 상대가 죽었다고 보고 둘 다 공유 주소를 차지한다. 이것을 split brain이라고 부른다. 같은 주소가 두 곳에서 답하므로 스위치와 이웃의 주소 표가 계속 뒤바뀌고 연결이 무작위로 끊긴다.
          </p>
          <p className="leading-7">
            막는 방법은 판단 근거를 하나에 걸지 않는 것이다. 하트비트 선을 서로 다른 경로로 둘 이상 두고, 게이트웨이처럼 양쪽이 모두 볼 수 있는 제3의 주소에 닿는지를 함께 본다. 닿지 않는 쪽은 스스로 물러나게 한다.
          </p>
          <p className="leading-7">
            장비 교체와 장애 대응 전체의 절차는{" "}
            <Link to="/cs/gpu/dc-incident-response#overview">데이터센터 장애 대응</Link> 글에 있다. 구조 설명은 여기서 끝나는데, 지금까지의 설명 가운데 장비에 따라 달라지는 지점은 어디일까?
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 장비마다 다른 것, 여기서 다루지 않은 것</h2>
        <ShortExplainer spec={FW_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지금까지는 Linux의 netfilter와 conntrack을 관찰 가능한 예로 썼다. 원리는 다른 방화벽에도 통하지만 숫자와 순서는 그대로 옮기면 안 된다. 특히 규칙을 맞춰 보는 방식, 변환과 정책의 순서, 이중화에서 복사하는 범위가 장비마다 다르다.
          </p>
          <p className="leading-7">
            규칙은 대개 처음 맞은 줄을 쓰지만 가장 구체적인 줄을 고르는 장비도 있다. 정책에 변환 전 주소를 적는지 변환 뒤 주소를 적는지도 갈린다. 따라서 새 장비를 맡으면 "패킷 하나가 어떤 순서로 처리되는가"를 설명서에서 먼저 찾는다.
          </p>
        </div>
        <ProgressiveDetail
          title="Linux는 중간부터 본 TCP 연결을 버릴까?"
          preview="기본 설정에서는 SYN을 보지 못한 연결의 중간 패킷도 새 줄로 받아들인다. 6절과 9절의 증상이 Linux에서 다르게 보이는 이유다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              Linux conntrack에는 <code>nf_conntrack_tcp_loose</code>라는 설정이 있고 기본값이 켜짐이다. 켜져 있으면 이미 맺어진 연결의 중간 패킷을 보고 줄을 새로 만든다. 그래서 Linux 방화벽에서는 전환 뒤에도 일부 TCP 연결이 이어지는 것처럼 보인다.
            </p>
            <p className="leading-7">
              하지만 규칙이 "새 연결"과 "기억된 연결"을 엄격히 가르거나 주소 변환이 끼어 있으면 사정이 달라진다. 변환 항목이 없는 장비는 응답의 주소를 되돌릴 수 없기 때문이다. 상용 방화벽은 대체로 SYN 없는 연결을 버리는 쪽이 기본이라, 이 설정을 일반 규칙으로 읽으면 안 된다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="iptables와 nftables, 그리고 시간 값"
          preview="두 도구는 같은 커널 훅 위에서 돈다. 유휴 시간의 기본값은 커널 판과 장비에 따라 다르다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              이 글의 예는 nftables 문법으로 썼다. 오래된 서버의 iptables 규칙도 같은 netfilter 훅과 같은 conntrack 표를 쓰므로 원리는 같고 문법만 다르다. 한 서버에 두 도구의 규칙이 섞여 있으면 둘 다 적용되니 양쪽을 함께 본다.
            </p>
            <p className="leading-7">
              5절의 432,000초, 30초, 120초는 현재 커널 문서의 기본값이다. 예전 커널과 다른 장비의 값은 다르며, 운영 중인 서버에서는 <code>sysctl net.netfilter</code>로 실제 값을 읽는다. 7절의 포트 범위도 장비 설정에 따라 좁아질 수 있다.
            </p>
          </div>
        </ProgressiveDetail>
        <div className={PROSE}>
          <p className="leading-7">
            다루지 않은 것도 있다. HTTP 내용을 읽어 공격을 거르는 장비, 클라우드 사업자의 규칙 서비스 각각의 사용법, IPv6에서 변환 없이 정책만으로 경계를 세우는 구성은 범위 밖이다. 주소 하나 뒤에 서버 여러 대를 두는 장비는{" "}
            <Link to="/cs/cloud/l4-l7-load-balancing#overview">부하 분산 글</Link>이 이어서 다룬다.
          </p>
          <p className="leading-7">
            여기서 멈춰도 처음 장면은 풀 수 있다. 마지막 절의 질문으로 조건을 하나씩 바꿔 보면 어느 칸이 어떤 증상을 만드는지 스스로 확인할 수 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 규칙표에서 3번 줄 위에 "any에서 203.0.113.10으로 가는 모든 포트 거부"를 새로 넣었다. 443 접속은 어떻게 되고, 3번 줄의 맞은 횟수는 어떻게 변할까? (답: 3절)
          </p>
          <p className="leading-7">
            변환 규칙은 그대로 두고 허용 줄의 포트를 8443에서 443으로 잘못 고쳤다. Linux 방화벽이라면 8절의 다섯 칸 가운데 어디에서 막히고, 변환 규칙이 멀쩡한데도 왜 그럴까? (답: 7절, 8절)
          </p>
          <p className="leading-7">
            세션 표를 복사하지 않는 이중화 구성에서 일하던 장비의 전원이 꺼졌다. 알림 1초, 우선순위 100이라면 새 연결은 대략 언제부터 다시 되고, 내려받던 큰 파일은 어떻게 될까? (답: 9절)
          </p>
        </div>
      </section>
    </>
  );
}
