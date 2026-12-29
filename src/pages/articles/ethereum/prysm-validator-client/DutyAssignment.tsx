import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import AttestationTimingViz from "./viz/AttestationTimingViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VC_DUTY } from "./viz/sectionHeads.shorts";

export default function DutyAssignment({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="duty-assignment" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">
        Slot 시계가 저장해 둔 duty를 마감 있는 작업으로 바꾼다
      </h2>
      <ShortExplainer spec={VC_DUTY} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Validator가 매 slot마다 proposer·attester·aggregator(표를 모으는 역할)를
          모두 맡는 것은 아니다. Beacon node에서 받은 epoch duty를 store에 넣어 두면{" "}
          <code>RolesAt</code>이 지금 slot과 일치하는 역할만 꺼낸다. V37의 attester
          slot이 100이라면 slot 99에는 attestation을 전혀 만들지 않고, slot 100에만{" "}
          <code>SubmitAttestation</code>을 실행한다.
        </p>
        <p>
          Prysm runner는 새 slot을 받으면 다음 slot의 시작 시각을 마감(deadline)으로
          둔 context를 만든다. Epoch의 첫 slot이라면 duty를 갱신하고, 저장된 역할을
          계산한 뒤 역할마다 goroutine(Go의 가벼운 실행 흐름)을 띄운다. 이 context가
          끝나면 오래된 network call도 취소될 수 있어서, slot 100의 작업이 slot
          101까지 끝없이 남지 않는다.
        </p>
      </div>

      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton
          onClick={() => onCodeRef("slot-runner", codeRefs["slot-runner"])}
        />
        <CodeViewButton
          onClick={() => onCodeRef("roles-at", codeRefs["roles-at"])}
        />
        <span className="self-center text-xs text-muted-foreground">
          Slot 마감과 저장된 duty에서 역할을 고르는 원문
        </span>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Slot이 시작해도 attester가 head를 바로 고정하지 않는 이유</h3>
      </div>

      <AttestationTimingViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Head를 너무 빨리 고르면 이번 slot의 정상 block이 도착하기 전에 이전
          head에 투표해 버릴 수 있고, block을 끝없이 기다리면 attestation을 전파할
          때를 놓친다. 그래서 규격은 “이번 slot의 유효한 block을 본 때”와
          “attestation due time” 가운데 먼저 온 시점에 진행하도록 정한다.
        </p>

        <ExplainedFormula
          question="Pre-Gloas mainnet 설정의 3333 BPS는 slot 시작 뒤 몇 초일까?"
          idea={<>Basis point(BPS)는 10,000분의 1이다. Prysm은 slot 길이를 millisecond로 바꾸고 3333을 곱한 다음 정수 나눗셈을 한다.</>}
          formula={String.raw`t_{due}=12{,}000\,\mathrm{ms}\times\frac{3333}{10{,}000}=3999\,\mathrm{ms}`}
          annotatedFormula={String.raw`t_{due}=\underbrace{12{,}000\,\mathrm{ms}}_{\text{slot 길이}}\times\frac{\underbrace{3333}_{\text{due BPS}}}{\underbrace{10{,}000}_{\text{1 slot}}}=\underbrace{3999\,\mathrm{ms}}_{\text{정수 ms 계산 결과}}`}
          operations={[
            {
              expression: String.raw`12{,}000\times3333=39{,}996{,}000`,
              annotation: [
                "12초는 12,000ms다.",
                "여기에 due 비율 3333을 곱한다.",
              ],
            },
            {
              expression: String.raw`39{,}996{,}000/10{,}000=3999`,
              annotation: [
                "Prysm 구현은 uint64 정수 나눗셈을 쓴다.",
                "그래서 실수로 계산한 3999.6ms가 아니라 3999ms라는 duration이 나온다.",
              ],
            },
          ]}
          terms={[
            { symbol: String.raw`12{,}000\,\mathrm{ms}`, name: "slot duration", description: "이 예제(fixture)에서 쓴 mainnet의 slot 길이다." },
            { symbol: "3333", name: "attestation due BPS", description: "Pre-Gloas mainnet 설정에서 slot 안의 due 비율이다." },
            { symbol: "10{,}000", name: "basis-point denominator", description: "Slot 하나 전체를 10,000 basis points로 본다." },
            { symbol: String.raw`3999\,\mathrm{ms}`, name: "due duration", description: "Prysm의 millisecond 정수 계산으로 나온, slot 시작 뒤 기다리는 상한이다." },
          ]}
          assumptions={[
            "Pre-Gloas mainnet의 12초 slot과 AttestationDueBPS=3333을 쓴다.",
            "Gloas에서는 이 고정 판본 설정의 due BPS가 2500으로 바뀌므로 3999ms를 그대로 쓰지 않는다.",
            "Slot 100의 유효한 block을 더 일찍 보면 3999ms를 채우지 않고 바로 진행할 수 있다.",
          ]}
          interpretation="‘언제나 3.999초를 쉰다’는 뜻이 아니다. 이번 slot의 유효한 block을 보는 일과 3999ms timer 가운데 먼저 일어난 쪽이 대기를 끝낸다."
        />

        <div className="not-prose my-5 flex flex-wrap gap-2">
          <CodeViewButton
            onClick={() =>
              onCodeRef("attestation-wait", codeRefs["attestation-wait"])
            }
          />
          <span className="self-center text-xs text-muted-foreground">
            Valid block과 due time 가운데 먼저 오는 쪽을 기다리는 원문
          </span>
        </div>

        <h3>놓친 이유를 가려 주는 duty receipt</h3>
        <p>
          관측할 때는 epoch와 dependent root(duty를 계산한 기준 block), validator
          index와 public key, role, slot, committee, duty revision을 남긴다.
        </p>
        <p>
          실행 쪽에는 slot tick 시각, 유효 block을 본 시각, attestation data 수신,
          signer 응답, DB 저장, submit 결과를 이어 붙인다. 그래야 duty가 애초에
          없었던 경우와 낡은 duty(stale duty), beacon node 지연, signer timeout, DB
          오류, submit 실패를 서로 다른 원인으로 셀 수 있다.
        </p>
        <aside className="not-prose mt-5 border-l-2 border-amber-500/60 bg-amber-500/5 p-4 text-sm leading-6">
          <strong>여기까지 정해진 것:</strong> V37이 slot 100에 실행할 attester
          역할과 그 작업의 시간 경계다. Head root, signing root, signature, DB가
          허용할지는 아직 정해지지 않았다.
        </aside>
      </div>
    </section>
  );
}
