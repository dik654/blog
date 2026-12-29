import DistributedSystemsPathLocator from "./DistributedSystemsPathLocator";
import { Link } from "react-router-dom";
import ContextViz from "./viz/ContextViz";
import ExecutionTraceViz from "./viz/ExecutionTraceViz";
import SystemModelViz from "./viz/SystemModelViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <header className="space-y-4">
        <p className="text-sm font-bold text-primary">01 · 실행</p>
        <h2 className="text-2xl font-bold">출금 요청 한 건이 세 컴퓨터에 다르게 보이는 이유</h2>
      </header>
      <ContextViz />

      <p className="max-w-3xl text-lg leading-8 text-foreground/90">
          같은 프로그램을 돌리는 컴퓨터에도 메시지는 서로 다른 시각과 순서로 도착할 수 있다. 한쪽에는 입금이 먼저 보이고 다른 쪽에는 출금이 먼저 보일 수 있다. 어떤 알고리즘을 썼는지 보기 전에 <strong>어떤 실행을 허용했고 무엇을 보장하려는지</strong>부터 살펴보자.
        </p>

      <DistributedSystemsPathLocator current="system-model" />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          잔액 10에서 3을 빼는 요청 하나만 따라가도 세 노드가 서로 다른 값을 보는 순간이 생긴다. 허용한 지연 때문에 잠시 달라진 것일까? 아니면 서로 충돌하는 결정을 내린 것일까?
        </p>
      </div>

      <ExecutionTraceViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>요청 하나를 따라가며 실행을 기록한다</h3>
        <p>
          각자 상태를 갖고 계산하는 주체를 프로세스(<strong>process</strong>), 그 사이를 오가는 값을 메시지(<strong>message</strong>)라고 한다. 한 번의 계산, 전송, 수신처럼 상태를 바꾸는 일을 사건(<strong>event</strong>)이라고 부른다. 초기 상태에서 시작해 실제로 사건이 일어난 순서를 기록하면 하나의 실행(<strong>execution</strong>)이 된다.
        </p>
        <p>
          이론에서 말하는 프로세스가 물리 서버나 컨테이너, 스레드와 반드시 일대일로 대응하지는 않는다. 각 프로세스가 어떤 상태에서 어떤 메시지를 보고 어떻게 바뀌었는지가 중요하다. A가 계산한 뒤 B에는 메시지가 도착하고 C에는 늦게 도착해 C의 대기 시간이 만료되는 과정이 한 번의 실행이다.
        </p>
      </div>

      <SystemModelViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>200ms를 기다리면 상대가 멈췄는지 알 수 있을까?</h3>
        <p>
          모든 메시지가 알려진 시간 안에 도착하는 <strong>동기 모델</strong>에서는 응답이 그 상한보다 늦어지면 고장을 의심할 수 있다. <strong>비동기 모델</strong>에는 전달 시간의 상한이 정해져 있지 않다. 200ms를 기다려도 상대가 멈췄는지 메시지가 늦는지 구별할 수 없다. <strong>부분 동기 모델</strong>에서는 상한이 언젠가 성립하지만 그 값이나 적용되기 시작하는 시각을 미리 모른다.
        </p>

        <h3>멈춘 경우와 서로 다른 값을 보낸 경우</h3>
        <p>
          프로세스가 아예 멈추는 고장을 <strong>Crash</strong>라고 한다. 전송이나 수신 중 일부가 빠지면 <strong>Omission</strong>이다. <strong>Byzantine fault</strong>는 상대마다 다른 값을 보내거나 잘못된 상태를 제안하는 등 임의의 행동까지 포함한다. 인증된 통신 경로로 발신자와 내용의 변조 여부를 확인해도 그 사람이 정직한 값을 보냈는지는 알 수 없다.
        </p>

        <h3>서로 다른 결정은 막았지만 새 결정이 나오지 않는다면</h3>
        <p>
          안전성(<strong>Safety</strong>)은 일어나서는 안 되는 일이 한 번도 생기지 않는 성질이다. 합의에서는 정직한 두 프로세스가 서로 다른 값을 최종 결정하지 않는다는 약속이 대표적이다. 진행성(<strong>Liveness</strong>)은 필요한 조건을 갖추면 원하는 일이 결국 일어나는 성질이다. 통신이 끊겨 결정을 멈춰도 충돌하는 결정이 없으면 안전성은 지킨 셈이다. 하지만 진행성은 잃을 수 있다.
        </p>
        <p>
          FLP와 CAP는 “분산 시스템은 어렵다”라는 말보다 구체적인 답을 준다. 시간과 고장, 통신 경로에 관해 무엇을 가정했을 때 어떤 약속을 함께 지킬 수 없는지 밝힌다. 명령을 같은 순서로 실행하는 방법은 <Link to="/cs/blockchain/smr-theory">상태 머신 복제</Link>에서 이어서 살핀다.
        </p>
      </div>
    </section>
  );
}
