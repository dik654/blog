import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import VoteConflictViz from "./viz/VoteConflictViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VC_GATE } from "./viz/sectionHeads.shorts";

export default function SlashingProtection({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="slashing-protection" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">
        서명한 뒤 제출하기 전, local DB가 충돌을 막는다
      </h2>
      <ShortExplainer spec={VC_GATE} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          V37이 만든 σA가 곧장 beacon node로 가는 것은 아니다. Prysm은 σA를 넣은
          indexed attestation(누가 서명했는지 번호를 함께 적은 형식)을 만들고, RA와
          함께 <code>SlashableAttestationCheck</code>에 넘긴다.
        </p>
        <p>
          Complete BoltDB backend는 낮은 source·target 경계, 같은 target epoch의
          다른 signing root, 양방향 surround를 검사한다. 안전하면 source·target·RA를
          저장하며, 그 호출이 성공한 뒤에만 attestation을 제출한다.
        </p>
      </div>

      <VoteConflictViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          DB에 target epoch 3의 root RB가 있는데 새 vote도 target epoch 3이면서
          root가 RA라면 double vote다. Source와 target이 같아도 signing root가
          다르므로 local gate가 오류를 돌려주고 submit 함수까지 가지 않는다. 같은
          non-empty RA를 반복하는 것은 double vote로 보지 않는다.
        </p>
      </div>

      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton
          onClick={() =>
            onCodeRef("attestation-pipeline", codeRefs["attestation-pipeline"])
          }
        />
        <CodeViewButton
          onClick={() =>
            onCodeRef("slashable-attestation", codeRefs["slashable-attestation"])
          }
        />
        <span className="self-center text-xs text-muted-foreground">
          Sign → DB check·save → submit으로 이어지는 실제 순서
        </span>
      </div>

      <ExplainedFormula
        question="두 attestation 가운데 하나가 다른 하나를 surround하는지 어떻게 가릴까?"
        idea={<>Vote 하나를 source epoch에서 target epoch까지 가는 구간으로 본다. 한 구간의 양 끝이 모두 다른 구간 안쪽에 들어가면 바깥 vote가 안쪽 vote를 surround한다.</>}
        formula={String.raw`(s_1<s_2<t_2<t_1)\;\lor\;(s_2<s_1<t_1<t_2)`}
        annotatedFormula={String.raw`\underbrace{(s_1<s_2<t_2<t_1)}_{\text{vote 1이 vote 2를 감쌈}}\;\lor\;\underbrace{(s_2<s_1<t_1<t_2)}_{\text{vote 2가 vote 1을 감쌈}}`}
        operations={[
          {
            expression: String.raw`2<3<4<5`,
            annotation: [
              "기존 vote가 2→5이고 새 vote가 3→4라면 새 구간이 기존 구간 안에 들어간다.",
              "두 vote를 같은 key가 서명하면 기존 vote가 새 vote를 surround하는 셈이다.",
            ],
          },
          {
            expression: String.raw`2<3<5<6`,
            annotation: [
              "2→5와 3→6은 서로 엇갈릴 뿐 어느 한쪽이 다른 쪽을 완전히 감싸지 않는다.",
              "이 식으로는 surround가 아니지만, 같은 target의 다른 root인지는 따로 확인한다.",
            ],
          },
        ]}
        terms={[
          { symbol: "s_1,t_1", name: "첫 vote의 source·target", description: "첫 attestation data가 가리키는 두 checkpoint epoch다." },
          { symbol: "s_2,t_2", name: "두 번째 vote의 source·target", description: "견줄 attestation data의 두 checkpoint epoch다." },
          { symbol: "<", name: "strict ordering", description: "끝점이 같으면 surround로 치지 않는 엄격한 epoch 순서다." },
        ]}
        assumptions={[
          "같은 validator public key가 서명한 유효한 attestation data끼리 견준다.",
          "같은 target epoch의 다른 data에 서명하는 double vote는 이 식과 따로 검사한다.",
          "Local DB가 비었다고 과거 vote가 없다는 증거는 아니므로, 새 client를 시작할 때 history를 마음대로 버리지 않는다.",
        ]}
        interpretation="Surround는 구간이 그냥 겹치는 것이 아니라 한쪽이 다른 쪽을 끝점까지 엄격하게 품는 관계(strict containment)다. 그래서 double vote와 surround는 서로 다른 판정식으로 둘 다 확인해야 한다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>“서명 전 원자적 gate”라고 부르면 지금 코드를 잘못 읽는다</h3>
        <p>
          <code>SubmitAttestation</code>은 role과 public key로 만든 multilock(이름별
          자물쇠)을 process 안에서 잡는다. 그 lock 안에서 data를 받아 keymanager로
          서명한 뒤 DB check·save와 제출을 차례로 실행하므로, Prysm process 하나에서
          같은 role·key의 작업은 한 줄로 직렬화된다.
        </p>
        <p>
          하지만 signature는 DB를 부르기 전에 이미 생긴다. Complete BoltDB의{" "}
          <code>SlashableAttestationCheck</code>도 여러 번 읽은 뒤에 save를 부르는
          구조다. 이 경로를 다른 process의 DB나 remote signer까지 아우르는 분산
          transaction이라고 부를 수는 없다. 정확히 말하면{" "}
          <strong>
            “process 하나 안에서, 서명한 뒤 local history를 확인·저장하고 성공한
            signature만 제출한다”
          </strong>
          가 된다.
        </p>

        <div className="not-prose my-6 grid gap-3 sm:grid-cols-2">
          <article className="border border-border bg-background p-4">
            <p className="text-xs font-black text-primary">고정 판본 원문에서 확인한 것</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
              <li>같은 process 안의 role·key multilock</li>
              <li>Keymanager 서명 뒤 local DB check·save</li>
              <li>DB 성공 뒤 beacon node submit</li>
              <li>Complete DB의 double·surround 검사</li>
            </ul>
          </article>
          <article className="border border-amber-500/50 bg-amber-500/5 p-4">
            <p className="text-xs font-black text-amber-700 dark:text-amber-300">따로 운영 설계가 필요한 것</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
              <li>두 validator process 사이의 single writer</li>
              <li>Remote signer의 공용 slashing history</li>
              <li>성공한 뒤 난 timeout을 같은 root로 맞추기</li>
              <li>Key를 옮길 때 source와 destination이 겹치지 않게 하기</li>
            </ul>
          </article>
        </div>

        <h3>둘이 함께 켜지는 것보다 duty 하나를 놓치는 편이 낫다</h3>
        <p>
          Validator host A가 멈췄다고 보고 host B를 켰는데 A가 실제로는 계속 서명
          중이라면, 두 client가 서로 다른 local DB를 보면서 같은 key를 쓰게 될 수
          있다. Process 안의 lock은 이 상황을 알지 못한다.
        </p>
        <p>
          자동 failover(대기 장비로 넘기기)를 하려면 lease(임대 기간) 만료만 볼 것이
          아니라 이전 signer를 확실히 fence(서명하지 못하게 차단)해야 한다. 아니면
          두 client가 우회할 수 없는 remote signer 한 곳에서 slashing protection을
          집행해야 한다.
        </p>

        <h3>Key를 옮길 때는 EIP-3076 history도 함께</h3>
        <p>
          먼저 source client를 멈추고 key의 서명 권한(signing authority)을 닫는다.
          그 상태에서 EIP-3076 history를 export해 destination에 import한다.
        </p>
        <p>
          Sample proposal slot과 attestation의 source·target·root가 맞는지 검증한
          뒤에 새 client의 권한을 연다. JSON import 성공만 확인하고 source를 계속
          돌리면 두 곳이 같은 key를 동시에 쓸 수 있다.
        </p>

        <h3>배포 전 관문은 성능보다 signature 수를 먼저 본다</h3>
        <ul>
          <li>같은 slot의 서로 다른 proposal root를 동시에 요청한다.</li>
          <li>같은 target epoch의 RA·RB와 양방향 surround vote를 넣어 본다.</li>
          <li>Remote signer가 서명한 직후 response만 사라지는 timeout을 만든다.</li>
          <li>DB save 직전과 직후의 crash와 restart를 각각 재현한다.</li>
          <li>Source와 destination의 migration이 잠깐 겹치게 해 fencing을 확인한다.</li>
        </ul>
        <p>
          경우마다 submit 수만 보지 않고 signer가 실제로 만든 signature 수, 저장된
          history, restart 뒤의 판정을 함께 본다. 이 안전 동등성(safety parity)을
          통과한 다음에야 놓친 duty 비율(missed-duty)과 p95·p99 signer latency를
          비교한다.
        </p>

        <aside className="not-prose mt-5 border-l-2 border-primary bg-primary/5 p-4 text-sm leading-6">
          <strong>한 문장으로 다시 묶으면:</strong> Prysm validator client는 beacon
          node에서 받은 duty를 slot 마감 안의 signing request로 바꾸고, keymanager가
          만든 signature를 local history에 기록할 수 있을 때만 제출한다. 여러
          process와 remote signer까지 안전하게 만들려면 한 key의 서명 권한을 따로
          single writer 하나로 묶어야 한다.
        </aside>
      </div>
    </section>
  );
}
