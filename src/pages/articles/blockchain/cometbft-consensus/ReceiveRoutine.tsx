import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import InputLoopViz from "./viz/InputLoopViz";

export default function ReceiveRoutine({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="receive-routine" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Peer message·local vote·timeout이 지나는 loop 하나</h2>
      <InputLoopViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Round 0의 proposal timeout과 뒤늦게 온 block part를 서로 다른 goroutine이 받아 곧바로 RoundState를 바꾼다면, 누가 먼저
          처리되느냐에 따라 결과가 달라질 수 있다. 그래서 <code>receiveRoutine</code>은 peer queue, internal queue, timeout ticker에서
          입력을 하나씩 골라 <code>handleMsg</code>나 <code>handleTimeout</code>으로 넘긴다. 합의 상태를 고치는 길이 한곳에 모이는 셈이다.
        </p>
        <p>
          내 node가 만든 Proposal과 Vote는 처리하기 전에 WAL에 동기 기록한다. 재시작한 뒤 같은 key가 다른 내용에 서명하는 일을 막으려면
          서명하고 디스크에 남기는 순서까지 합의 안전성에 들어가기 때문이다. Peer message와 timeout도 WAL에 남지만 기록 방식과
          실패 처리는 message 종류마다 다르다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="receiveRoutine()" onClick={() => onCodeRef("receive-routine", codeRefs["receive-routine"])} />
        <CodeViewButton label="handleTimeout()" onClick={() => onCodeRef("handle-timeout", codeRefs["handle-timeout"])} />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Queue에 들어온 표가 곧바로 세어지지는 않는다</h3>
        <p>
          Vote가 도착해도 height·round·type·validator와 signature를 확인하고 해당 VoteSet에 실제로 들어가야 power가 늘어난다.
          Timeout이라면 예약할 때의 H/R/S를 처리하는 시점의 H/R/S와 다시 맞춰 보는 식이다. 이미 round 1로 간 node에 round 0의 늦은 timer가 오면
          <code>handleTimeout</code> 앞부분에서 버리므로 상태는 뒤로 가지 않는다.
        </p>
        <h3>관측할 때도 받은 것과 적용한 것을 나눈다</h3>
        <p>
          Trace 하나에 수신 시각, peer, message의 H/R/S, queue 대기시간, validation 결과, 적용 전후 RoundState, WAL 위치를 함께 엮어야
          한다. 그래야 “75 power가 네트워크에 보였다”와 “내 VoteSet에 75가 반영돼 transition이 실행됐다”를 가려낼 수 있다.
        </p>
      </div>
    </section>
  );
}
