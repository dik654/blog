import TotalOrderViz from "./viz/TotalOrderViz";
import ArrivalOrderViz from "./viz/ArrivalOrderViz";

export default function TotalOrder() {
  return (
    <section id="total-order" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">명령이 도착한 차례와 실행을 위해 넘기는 차례</h2>
      <TotalOrderViz />
      <ArrivalOrderViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          한 복제본의 수신 버퍼에는 A와 B가 차례로 오고 다른 복제본에는 B가 먼저 올 수 있다. 전체 순서 방송(total-order broadcast)에서는 도착한 대로 명령을 적용하지 않고 프로토콜의 증거에 따라 전달 순서를 정한다. 정상 프로세스 하나가 A 다음 B를 전달했다면 둘 다 전달한 다른 정상 프로세스에서도 A가 B보다 먼저다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>어떤 순서를 어디까지 보장할까?</h3>
        <p>
          일치(agreement)와 전체 순서(total order)는 복제본마다 기록의 앞부분을 같게 맞춘다. 무결성(integrity)은 중복 전달과 없던 메시지의 전달을 막는다. 유효성(validity)은 시간과 고장에 관한 조건을 갖추면 정상 발신자가 보낸 메시지가 결국 전달된다는 진행성이다. “모든 message를
          즉시 전 세계에 전달”하겠다는 서비스 수준 협약(SLA)은 아니다.
        </p>
        <p>
          적절한 모델에서는 원자적 방송과 합의를 서로 환원할 수 있다. 그래도 구현할 때는 묶음 처리와 리더 선출, 참여자 재구성, 저장소 내구성을 다뤄야 한다. 로그 번호는 결정을 내린 순서를 표시하며 실제 시계가 가리키는 시각과 다르다.
        </p>
      </div>
    </section>
  );
}
