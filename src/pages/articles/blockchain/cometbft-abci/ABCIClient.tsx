import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ABCI_CONNECTIONS } from "./viz/sectionHeads.shorts";

export default function ABCIClient({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="abci-client" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">네 연결은 같은 application을 보지만 맡은 상태가 다르다</h2>
      <ShortExplainer spec={ABCI_CONNECTIONS} />
      <div className="not-prose mb-6 grid gap-px bg-border p-px sm:grid-cols-4" aria-label="ABCI의 네 논리 연결과 담당 상태">
        {[
          ["CONSENSUS", "후보·결정 실행·Commit", "ExecuteTxState"],
          ["MEMPOOL", "CheckTx·recheck", "CheckTxState"],
          ["QUERY", "Info·Query", "committed view"],
          ["SNAPSHOT", "state sync", "snapshot working state"],
        ].map(([name, methods, state]) => (
          <div key={name} className="min-w-0 bg-background p-4">
            <span className="text-[9px] font-black text-primary">{name}</span>
            <strong className="mt-2 block break-keep text-sm leading-6">{methods}</strong>
            <span className="mt-2 block text-xs leading-5 text-muted-foreground">{state}</span>
          </div>
        ))}
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          ABCI는 합의 엔진이 application을 부르는 interface다. <code>AppConns</code>는 consensus·mempool·query·snapshot 네 용도에
          ABCI client를 하나씩 따로 만들고, application은 연결마다 작업용 state를 따로 두었다가 Commit 때 committed state(확정해 저장한
          state)에 맞춰 동기화할 수 있다.
        </p>
        <p>
          여기서 mempool은 아직 block에 들지 않은 transaction이 기다리는 곳이고, snapshot은 state를
          통째로 떠 둔 사본이다.
        </p>
        <p>
          이렇게 나누면 책임은 갈리지만 곧바로 병렬 실행이 되는 것은 아니다. 공식 규격상 연결들은 논리적으로 동시에 움직일 수 있어도,
          기본 in-process client(같은 process 안에서 부르는 client)와 기본 Go socket server는 global mutex(전체에 하나뿐인 잠금)로
          ABCI call을 한 번에 하나씩 처리한다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton
          label="AppConns · 4개 연결"
          onClick={() => onCodeRef("app-conns", codeRefs["app-conns"])}
        />
        <CodeViewButton
          label="Application 인터페이스"
          onClick={() =>
            onCodeRef("application-interface", codeRefs["application-interface"])
          }
        />
        <CodeViewButton
          label="localClient"
          onClick={() => onCodeRef("local-client", codeRefs["local-client"])}
        />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Transport를 고르는 일과 state를 누가 바꾸는지는 다른 문제</h3>
        <p>
          같은 process의 local client는 함수 호출로 요청을 넘기고, 밖에서 도는 application은 socket이나 gRPC transport(전송 방식)를
          쓸 수 있다. 원격 transport에는 직렬화, 연결 단절, deadline(응답 시한)이 더해지지만 local이라고 해서 호출의 의미가 단순해지는
          것은 아니다.
        </p>
        <p>
          어느 방식을 쓰든 Prepare·Process가 만드는 candidate는 FinalizeBlock의 ExecuteTxState와 분리해야 하고, durable state는
          Commit만 갱신해야 한다.
        </p>
        <h3>Commit에서 네 연결의 state가 다시 맞춰진다</h3>
        <p>
          CometBFT는 Commit을 부르기 전에 mempool을 잠그고, mempool 연결에 쌓인 요청을 flush(남김없이 내보냄)한다. Commit이 application
          state를 h41로 저장하고 나면, 남은 transaction을 새 state로 recheck(다시 검사)한다.
        </p>
        <p>
          Query는 committed height(저장을 마친 높이)를 읽고, snapshot 복원은 믿을 수 있는 AppHash와 복원한 state를 대조한다. 그래서 연결이
          몇 개인지보다 각 연결이 보는 state가 어느 경계(barrier)에서 같은 높이로 맞춰지는지가 중요하다.
        </p>
        <h3>Timeout이 났다고 method가 실행되지 않은 것은 아니다</h3>
        <p>
          원격 호출의 응답을 못 받았어도 server는 이미 method를 실행했을 수 있다. 그러니 height, block hash, method를 함께 로그에 남기고,
          다시 실행되는(replay) FinalizeBlock과 Commit을 안전하게 처리해야 한다. 후보를 다루는 경로에서 payment·webhook 같은 외부 side
          effect를 실행하면, 어느 proposal이 결정될지 모르는 상태라서 효과가 중복될 수 있다.
        </p>
      </div>
    </section>
  );
}
