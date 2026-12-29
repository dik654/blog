import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import AppHashOffsetViz from "./viz/AppHashOffsetViz";
import SideEffectReplayViz from "./viz/SideEffectReplayViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ABCI_FINALIZE } from "./viz/sectionHeads.shorts";

export default function FinalizeCommit({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="finalize-commit" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Finalize는 S41을 계산하고 Commit은 S41을 저장한다</h2>
      <ShortExplainer spec={ABCI_FINALIZE} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          합의가 결정한 B41을 넘겨받으면 application은 S40에서 transaction을 결정적으로 실행해 S41, transaction 결과, validator·consensus
          parameter 변경 사항, AppHash A41을 만든다.
        </p>
        <p>
          CometBFT는 이 응답을 먼저 저장하지만 application의 durable state는 아직 h40이다. FinalizeBlock까지는 state를 계산할 뿐이고,
          계산한 state를 디스크에 남기는 일은 Commit이 맡는다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton
          label="ApplyBlock · FinalizeBlock 호출"
          onClick={() => onCodeRef("apply-block", codeRefs["apply-block"])}
        />
      </div>
      <ExplainedFormula
        question="모든 정상 node가 같은 다음 state와 AppHash를 얻으려면 무엇을 지켜야 할까?"
        idea={<>결정된 block과 이전 committed state만 결정적 전이 함수에 넣고, 결과 state의 commitment를 계산한다. node마다 다른 입력과 바깥에 남는 효과는 함수 밖으로 뺀다.</>}
        formula={String.raw`\begin{aligned}S_h&=F(S_{h-1},B_h),\\ A_h&=C(S_h)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\underbrace{S_h}_{\text{높이 h 결과 state}}&=\underbrace{F(S_{h-1},B_h)}_{\text{결정 block을 결정적으로 실행}},\\ \underbrace{A_h}_{B_{h+1}\text{ header의 AppHash}}&=\underbrace{C(S_h)}_{\text{결과 state commitment}}\end{aligned}`}
        operations={[
          { expression: String.raw`F(S_{h-1},B_h)`, annotation: ["높이 h-1 committed state에","높이 h의 decided block만 실행","clock·randomness 같은 local 입력 금지"] },
          { expression: String.raw`C(S_h)`, annotation: ["높이 h 결과 state를 commitment로 요약","FinalizeBlock이 반환한 A_h가","높이 h+1 header의 AppHash가 됨"] },
        ]}
        terms={[
          { symbol: "S_{h-1}", name: "Previous state", description: "FinalizeBlock 전에 이미 commit해 디스크에 남긴 application state다." },
          { symbol: "B_h", name: "Decided block", description: "합의가 높이 h에서 결정한 block과 protocol context다." },
          { symbol: "F", name: "State transition", description: "Application의 결정적인 state 전이 함수다." },
          { symbol: "A_h", name: "AppHash", description: "높이 h의 결과 state를 식별하고 다음 block header에 연결되는 commitment다." },
        ]}
        assumptions={["모든 정상 node는 같은 순서의 입력과 같은 application version/configuration을 쓴다.", "Map 순회, 부동소수점 동작, clock, randomness, remote API처럼 결과를 갈라 놓는 입력은 없애거나 합의 입력에 넣는다.", "Commitment의 충돌 저항성을 가정하며, AppHash가 비어 있거나 application마다 다를 수 있다는 protocol의 범위를 따른다."]}
        interpretation="S_{h-1}와 B_h가 같은데 A_h가 다르면, 합의한 순서는 같아도 node마다 복제한 application state가 갈라진 것이다. AppHash가 일치한다고 해서 외부 알림이 정확히 한 번 실행됐다는 뜻은 아니다."
      />
      <AppHashOffsetViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>A41은 B41이 아니라 다음 block의 header에 들어간다</h3>
        <p>
          B41을 실행해 얻은 A41은 B42 header의 AppHash field에 들어간다. 그래서 장애 로그에는 결정된 block의 높이, FinalizeBlock 응답의
          A41, application의 committed height, 다음 header의 AppHash를 따로따로 남겨야 한다. AppHash를 B41 payload의 hash나 CometBFT
          database의 root로 읽으면, 한 높이 어긋난 상태를 정상으로 오해할 수 있다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton
          label="Commit과 State 저장 순서"
          onClick={() => onCodeRef("commit-order", codeRefs["commit-order"])}
        />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>어디까지 남았는지가 다시 시작할 지점을 정한다</h3>
        <p>
          CometBFT의 저장과 application의 저장은 하나의 atomic transaction(전부 되거나 전부 안 되는 묶음)이 아니다. 그래서 다시 켜지면
          application의 <code>Info</code>가 알려 주는 마지막 committed height를 block store, Finalize 응답, node State와 비교한다.
        </p>
        <p>
          Application이 CometBFT보다 높은 height를 보고하거나 저장 순서가 맞지 않으면, 계속 진행하지 않고 복구 조건(recovery invariant)
          위반으로 처리한다.
        </p>
      </div>
      <div className="not-prose my-6 overflow-x-auto border-y border-border" aria-label="Crash 지점별 남은 기록과 재시작 동작">
        <div className="min-w-[42rem]">
          <div className="grid grid-cols-[9rem_9rem_9rem_minmax(0,1fr)] bg-muted/50 text-[10px] font-black text-muted-foreground">
            <div className="p-3">BLOCK STORE</div>
            <div className="p-3">FINALIZE RESPONSE</div>
            <div className="p-3">APP DURABLE</div>
            <div className="p-3">재시작 동작</div>
          </div>
          {[
            ["h41", "없음", "h40", "FinalizeBlock부터 이후 단계를 다시 실행한다."],
            ["h41", "h41", "h40", "FinalizeBlock을 다시 실행해 저장된 response와 대조한 뒤 Commit한다."],
            ["h41", "h41", "h41", "저장 순서가 맞으므로 다음 height로 진행한다."],
          ].map((row) => (
            <div key={row.join("-")} className="grid grid-cols-[9rem_9rem_9rem_minmax(0,1fr)] border-t border-border text-xs leading-5">
              {row.map((cell, index) => <div key={`${index}-${cell}`} className={`p-3 ${index === 3 ? "font-bold" : "font-mono"}`}>{cell}</div>)}
            </div>
          ))}
        </div>
      </div>
      <SideEffectReplayViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>외부 side effect에는 처리 기록이 따로 필요하다</h3>
        <p>
          FinalizeBlock이나 Commit은 다시 실행될 수 있으므로, payment·webhook을 호출에 성공했는지만 보고 끝난 일로 치면 효과가 중복된다.
          결정적으로 만드는 state에는 무엇을 실행하려는지와 고유 key를 적고, 별도 worker가 외부에서 받은 처리 기록(receipt)을 대조해
          재시도하게 설계해야 한다. ABCI의 AppHash는 그 외부 시스템이 정확히 한 번(exactly once) 처리했다는 증거가 아니다.
        </p>
      </div>
      <div id="paper-cometbft-app-requirements-v040" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">공식 규격 읽기 · application requirements</p>
        <p className="mt-2 text-sm font-semibold">Requirements for the ABCI Application</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            규격이 application의 의무로 적은 항목은 proposal coherence(제안과 판정이 서로 맞음)·determinism·candidate state·connection
            ordering·crash recovery다. 올바르게 붙이는 조건은 설명해 주지만 특정 database의 atomicity나 외부 시스템의 side
            effect까지 저절로 보장해 주지는 않는다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/spec/abci/abci%2B%2B_app_requirements.md" target="_blank" rel="noreferrer">고정 commit의 application requirements 보기</a>
      </div>
    </section>
  );
}
