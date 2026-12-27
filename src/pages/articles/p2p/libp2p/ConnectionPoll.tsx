import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import PingTimelineViz from "./viz/PingTimelineViz";

export default function ConnectionPoll() {
  return (
    <section id="connection-poll" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">응답까지 걸린 100ms를 여섯 단계로 나눠 본다</h2>
      <PingTimelineViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          실제로 추적할 때는 같은 식별자로 주소 후보와 연결 시도의 시작·종료 시각, 인증한 PeerId, 선택한 보안·다중화 프로토콜을 기록한다. 연결 ID와 하위 스트림의 프로토콜, 대기 시간과 종료 사유도 같은 식별자로 남긴다.
        </p>
        <p>
          그래야 상대를 찾지 못했을 때, TCP 연결에 실패했을 때, Noise로 확인한 신원이 달랐을 때, 양쪽이 지원하는 하위 스트림 프로토콜이 없을 때를 각각 구별할 수 있다.
        </p>
        <p>
          배포 전에는 정상 연결과 여러 주소 중 선택하지 않은 작업의 취소를 점검한다. 잘못된 PeerId와 서명 검증 실패, 미지원 프로토콜, 상대의 스트림 초기화, 대기열 포화, 유휴 시간 초과와 정상 종료도 확인한다.
        </p>
        <p>
          이벤트 루프를 오래 실행하는 동안에도 메모리가 한도 안에 있어야 한다. 각 실패가 담당 부품에 전달되고 쓸모없어진 연결과 작업, 타이머가 남지 않아야 한다.
        </p>
      </div>


      <CalculationWalkthrough
        title="핑 한 번에 걸린 시간"
        question="사용자가 기다린 100ms 가운데 TCP 연결과 핑 왕복에 걸린 시간은 각각 얼마일까?"
        scope="TCP 28ms, Noise 17ms, Yamux 4ms, Handler 대기 6ms, 하위 스트림 협상 3ms, 핑 왕복 42ms를 차례로 더한다. 계산을 설명하기 위해 정한 예시다. 실제 성능 측정값은 아니다."
        steps={[
          {
            label: "연결과 상대 인증까지",
            expression: "28ms TCP + 17ms Noise",
            result: "45ms",
            reason: "소켓이 연결된 시각과 예상했던 밥의 PeerId를 확인한 시각을 따로 기록한다.",
          },
          {
            label: "다중화 준비까지",
            expression: "45ms + 4ms Yamux",
            result: "49ms",
            reason: "여기까지 마치면 연결 42를 Swarm에 등록할 수 있다.",
          },
          {
            label: "Handler가 핑 스트림을 받기까지",
            expression: "49ms + 6ms queue + 3ms negotiation",
            result: "58ms",
            reason: "NotifyHandler가 대기열에 들어간 시각, Handler가 받은 시각, /ipfs/ping/1.0.0에 합의한 시각을 구분한다.",
          },
          {
            label: "밥이 보낸 퐁이 애플리케이션에 도착하기까지",
            expression: "58ms + 42ms Ping RTT",
            result: "총 100ms",
            reason: "상대와의 입출력이 끝나야 논스 7 요청의 완료 이벤트를 낼 수 있다.",
          },
        ]}
        conclusion="100ms는 여러 부품이 차례로 쓴 시간을 합한 값이다. 단계별 시각을 기록해야 연결과 인증, 대기열, 협상, 상대와의 입출력 중 어디서 시간이 늘었는지 알 수 있다."
        caveats={[
          "여러 주소로 동시에 연결해 보면 시간이 겹친다. 선택한 작업의 완료 시각과 나머지 작업의 취소 시각을 함께 남긴다.",
          "연결을 다시 쓰면 TCP, Noise, Yamux 단계가 빠지고 Handler 대기와 하위 스트림 협상, 핑만 남을 수 있다.",
          "단계별 분포와 전체 시간 분포에서 p95와 p99를 각각 계산한다. 단계별 백분위수를 더하면 전체 백분위수와 달라질 수 있다.",
        ]}
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>응답을 받았다고 기록하려면 무엇을 확인해야 할까?</h3>
        <ol>
          <li>전송 연결 성공과 상대 인증 성공 시각을 따로 남긴다.</li>
          <li>하위 스트림을 여는 요청과 합의한 프로토콜, 첫 바이트와 종료 시각을 연결한다.</li>
          <li>명령을 대기열에 넣은 뒤 상대의 처리가 끝났는지 애플리케이션의 응답을 받아 확인한다.</li>
          <li>실패를 가정한 시험 뒤 대기열과 작업, 소켓과 타이머 수가 평소 수준으로 돌아오는지 확인한다.</li>
        </ol>
      </div>
    </section>
  );
}
