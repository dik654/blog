import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import BlockValidationBranchViz from "./viz/BlockValidationBranchViz";

const DECISIONS = [
  {
    name: "Accept",
    example: "처음 받은 B352가 부모 블록, 서명, 제안자와 포크별 조건을 모두 통과했다.",
    effect: "같은 주제의 이웃에게 전파할 수 있다. 노드 안의 구독자는 형식에 맞춰 읽은 블록을 받는다.",
  },
  {
    name: "Reject",
    example: "정해진 형식으로 읽을 수 없거나 부모가 무효로 판명됐다. 서명이나 제안자 번호가 잘못된 경우도 해당한다.",
    effect: "전파를 멈춘다. 유효하지 않은 메시지에 매기는 벌점이나 애플리케이션 차원의 벌점이 따를 수 있다.",
  },
  {
    name: "Ignore",
    example: "이미 본 블록이거나 너무 일찍 도착했다. 노드가 초기 동기화 중이거나 부모를 아직 모를 때도 해당할 수 있다.",
    effect: "전파하지 않는다. 이 결과만으로 보낸 이웃에게 책임을 묻지 않는다.",
  },
] as const;

export default function MessageValidation({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="message-validation" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">B352가 검사를 통과하면 이웃과 구독자에게 어떤 일이 생길까?</h2>
      <BlockValidationBranchViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          B352를 전파하지 않았다는 기록만 남아 있다. P7이 잘못된 블록을 보낸 걸까?
          우리 노드가 이미 B352를 받았을 때도 전파를 멈춘다. 세 판정을 읽을 때는
          이웃에게 전달해도 되는지, 보낸 이웃에게 책임을 물을 근거가 있는지를 나눠 본다.
        </p>
      </div>

      <div className="not-prose my-6 grid gap-3 md:grid-cols-3">
        {DECISIONS.map((decision) => (
          <article key={decision.name} className="border border-border p-4">
            <p className="font-mono text-xs font-black text-primary">
              {decision.name}
            </p>
            <p className="mt-3 break-keep text-sm font-bold leading-6">
              {decision.example}
            </p>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">
              {decision.effect}
            </p>
          </article>
        ))}
      </div>

      <div className="not-prose my-5 flex flex-wrap items-center gap-2">
        <CodeViewButton
          onClick={() =>
            onCodeRef(
              "validate-block-pubsub",
              codeRefs["validate-block-pubsub"],
            )
          }
        />
        <CodeViewButton
          onClick={() =>
            onCodeRef("validation-wrapper", codeRefs["validation-wrapper"])
          }
        />
        <span className="text-xs text-muted-foreground">
          블록 검사와 제한 시간, 피어 점수 보고를 담당하는 코드
        </span>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Prysm v7.3.1이 B352를 확인하는 순서</h3>
        <ol>
          <li>
            우리 노드가 직접 발행한 메시지면 다시 검사하지 않고 Accept를 돌려준다.
            초기 동기화 중에 외부에서 온 블록은 Ignore로 처리한다.
          </li>
          <li>
            주제에 맞는 포크의 타입을 고르고 SSZ-Snappy로 받은 자료를 읽는다.
            복원할 수 없거나 블록 타입이 아니면 Reject다.
          </li>
          <li>
            같은 슬롯에 같은 제안자가 낸 블록을 이미 봤는지, 슬롯 시간이 맞는지 확인한다.
            블록을 식별하는 루트가 데이터베이스나 대기열에 있는지도 본다.
          </li>
          <li>
            최종 확정된 지점과 부모 블록의 상태를 확인한다.
            부모가 이미 무효로 판명됐다면 Reject, 이미 처리한 후보라면 Ignore다.
          </li>
          <li>
            부모 블록을 아직 모르면 제안자의 서명부터 확인한다. 서명 검사에
            성공해 B352를 대기열에 넣으면 부모 블록을 요청한다. 지금 내리는 판정은 Ignore다.
          </li>
          <li>
            부모가 있으면 포크 선택 규칙에 따라 앞선 블록과의 관계를 살핀다.
            블록 서명과 제안자 번호, 포크별 실행 조건과 데이터 조건도 확인한다.
          </li>
          <li>
            검사를 통과한 블록을 구독자가 읽을 형식으로 바꿔{" "}
            <code>msg.ValidatorData</code>에 넣고 Accept를 돌려준다.
            구독자는 이 값을 받아 다음 처리를 시작한다.
          </li>
        </ol>

        <h3>검사 시간이 지나면 왜 판정이 바뀔까?</h3>
        <p>
          우리 노드의 CPU가 바쁘거나 상태 조회가 늦어 제한 시간을 넘길 수 있다.
          Prysm에서 검사를 감싸는 함수는 검사 결과가 Reject라도 제한 시간 초과로{" "}
          <code>ctx.Err()</code>에 오류가 남아 있으면 Ignore로 바꾼다.
          우리 쪽의 지연만으로 P7이 잘못된 블록을 보냈다고 판단하지 않기 위해서다.
        </p>

        <h3>Accept 뒤에는 어디까지 처리됐을까?</h3>
        <p>
          B352가 Accept를 받으면 GossipSub는 같은 주제의 이웃에게 전파할 수 있다.
          노드 안에서는 구독자와 블록체인 서비스가 상태를 갱신하고 실행 결과가
          유효한지 확인하며 포크 선택 절차를 거친다. 전파 판정만으로는 B352가
          체인의 끝으로 선택됐는지, 최종 확정됐는지 알 수 없다.
        </p>
        <h3>같은 B352를 다시 받으면 어떻게 될까?</h3>
        <ol>
          <li>주제 이름의 가운데 부분이 같아도 포크가 다르면 무엇을 다시 골라야 할까? (답: 2절)</li>
          <li>압축한 데이터가 상한 이내라면 메모리를 할당하기 전에 무엇을 더 확인할까? (답: 3절)</li>
          <li>이미 처리한 B352를 P7에게서 다시 받으면 어떤 판정이 나오고, 그 이유는 무엇일까? (답: 4절)</li>
        </ol>
      </div>
    </section>
  );
}
