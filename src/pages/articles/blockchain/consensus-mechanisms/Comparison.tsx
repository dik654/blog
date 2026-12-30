import { CitationBlock } from "@/components/ui/citation-block";
import ConsensusOverviewViz from "./viz/ConsensusOverviewViz";

export default function Comparison() {
  return (
    <section id="comparison" data-teach-level="7" className="space-y-6 [&_p]:leading-8">
      <h2 className="text-2xl font-bold">10. 에너지와 속도만으로 PoW와 PoS를 비교할 수 있을까?</h2>
      <ConsensusOverviewViz />
      <p>
        10·20·30·40은 계산 자원일 때와 묶인 자원일 때 각각 다른 공격 비용을 뜻합니다.
        계산 자원에는 장비와 에너지 가격, 전파 지연이 영향을 준다.
        지분을 맡기는 방식에서는 지분이 한쪽에 얼마나 몰렸고 키를 어떻게 보관하는지 살핀다. 여럿이 쓰는 클라이언트에 생긴 오류도 영향을 준다.
        같은 숫자 비율이라고 장애나 공격의 결과가 같지는 않습니다.
      </p>
      <p>
        PoW에서 X 뒤에 증거가 더 쌓이는 경우에는 가정한 공격자가 이를 따라잡을 위험을 봅니다.
        PoS에서 충분한 표를 모아 확정한 두 기록이 충돌한다면 어떤 서명이 두 기록을 확정하는 데 쓰였는지 살핀다. 그 위반에 책임을 물을 수 있는지도 확인한다.
        현재 따르는 블록(head)이 잠시 바뀌는 일과 이미 확정한 기록이 서로 충돌하는 일을 구분해야 안전성을 제대로 평가할 수 있다.
      </p>
      <dl className="space-y-5">
        <div>
          <dt className="font-semibold">내용 검사</dt>
          <dd className="mt-2 leading-7">어느 방식에서든 각자 100−10=90을 확인한다. 자원이 많은 사람이 제안했어도 잔액 120은 이 검사를 통과하지 못한다.</dd>
        </div>
        <div>
          <dt className="font-semibold">현재 선택</dt>
          <dd className="mt-2 leading-7">유효한 가지 중 어느 쪽을 따를지 정할 때 PoW는 누적 작업량을 비교하고 PoS는 각 프로토콜의 지분 투표 규칙을 적용한다.</dd>
        </div>
        <div>
          <dt className="font-semibold">확정 근거</dt>
          <dd className="mt-2 leading-7">PoW에서는 작업이 더 쌓이면 앞선 기록이 바뀔 위험이 낮아진다. 앞의 PoS 예에서는 체크포인트 사이에 충분한 표가 모였는지와 확정 조건을 확인한다.</dd>
        </div>
      </dl>
      <p>
        처리량은 명령 실행 비용과 게시할 데이터의 양에 따라 달라진다. 블록 크기와 장비, 네트워크도 영향을 준다.
        서로 다른 체인의 초당 거래 수만으로 PoW와 PoS의 성능을 단정하기 어렵다.
        앞에서 구한 0.16초도 작은 계산 모형에서 나온 평균이다.
      </p>
      <h3 className="text-xl font-semibold">같은 송금과 같은 장애를 두고 비교한다</h3>
      <p>
        두 프로토콜을 비교하려면 거래 종류와 수, 참여자 배치, 프로그램 버전과 설정을 맞춘다.
        네트워크가 나뉘거나 X와 Y가 늦게 도착할 때를 살핀다. 서로 모순된 투표가 들어온 경우와 D가 멈췄다가 다시 참여한 경우도 구분한다.
        서로 다른 기록을 확정했는지, head가 몇 블록이나 되돌아갔는지 기록한다. 통신이 정상으로 돌아온 뒤에는 복구에 걸린 시간도 잰다.
        여기서는 이런 장애 실험을 직접 실행하거나 그 결과를 측정하지 않았다.
      </p>
      <p>
        공유한 키를 훔친 공격자, 한 회사에 집중된 자원, 같은 소프트웨어 버그를 가진 참여자가 많다는 상황도 포함해야 합니다.
        이름이 여럿이어도 실제로는 한 사람이 모두 관리할 수 있다.
        소프트웨어를 교체한 뒤에도 같은 유효성 기준과 확정 조건을 지키는지 먼저 확인하고 비용과 속도를 비교한다.
      </p>
      <div id="paper-eip-3675">
        <CitationBlock source="EIP-3675 · Upgrade consensus to Proof-of-Stake" citeKey={4} href="https://eips.ethereum.org/EIPS/eip-3675">
          <p>
            이 규격은 이더리움(Ethereum) 실행 계층을 비콘 체인(Beacon Chain)의 합의와 연결하는 전환 절차를 정한다.
            마지막 작업 증명 블록 이후부터 어떤 유효성 기준과 가지 선택 규칙을 적용하는지 설명한다.
            같은 환경에서 두 방식의 성능을 측정한 결과는 담고 있지 않다.
          </p>
        </CitationBlock>
      </div>
      <ul className="list-disc space-y-3 pl-6">
        <li>A가 이름을 100개로 늘리면 계산 몫 10%도 커질까? (답: 8절)</li>
        <li>전체 지분 100 중 유효한 대상 투표 지분이 60이면 2/3 판정을 통과할까? 70이면 곧바로 모든 블록이 확정될까? (답: 9절)</li>
        <li>D의 작업량이나 지분이 커지면 잔액 100을 120으로 바꾼 후보도 유효해질까? (답: 10절)</li>
      </ul>
    </section>
  );
}
