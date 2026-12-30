import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import PruningPathLocator, { PruningMapReturn } from "../pruning/PruningPathLocator";
import { PruningRecoveryViz } from "../pruning/viz/ModernPruningViz";
import AmdahlBoundViz from "./viz/AmdahlBoundViz";
import MaskStateViz from "./viz/MaskStateViz";
import RollbackRevisionViz from "./viz/RollbackRevisionViz";
import { OWNER_FLOW, RELEASE_FLOW } from "./viz/section-flows.shorts";

export default function PruningRecoveryDeploymentArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Recovery: 지운 연결은 두고 남은 연결만 다시 맞춘다
        </h2>
        <PruningRecoveryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Pruning 뒤에 fine-tuning이나 distillation을 할 수 있지만, fixed-mask recovery라면 지운 위치가 parameter와 optimizer state에서 계속 0이어야 한다. 그다음에는 같은 generation의 실제 artifact와 quality, target kernel을 함께 검증한다.
          </p>
        </div>
        <p className="font-semibold">이어지는 절을 읽기 전에 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>지운 weight가 0이어도 optimizer state가 남아 있으면 다음 update에서 되살아날 수 있을까?</li>
          <li>Fixed-mask recovery라면 weight와 optimizer state에 같은 mask를 다시 곱해야 할까?</li>
          <li>60% sparse라는 통계만으로 50% 2:4보다 실제 latency가 짧다고 보장할 수 있을까?</li>
        </ol>
        <p>답은 <strong>예, 예, 아니요</strong>다. 지우기로 한 결정을 지키는 학습 불변식과, target runtime이 실제로 sparse 경로를 골랐다는 실행 기록을 함께 확인해야 한다.</p>
        <ContentBoundary article="pruning-recovery-deployment" />
        <TermBreakdown
          title="복구와 배포를 잇는 네 가지"
          items={[
            {
              term: "Fixed mask",
              description: "Recovery 동안 바꾸지 않는 제거 결정이다.",
              example: "M[i]=0인 위치는 step마다 다시 0으로 만든다.",
              boundary: "Dynamic sparse training은 계약이 다르다.",
            },
            {
              term: "Optimizer state",
              description:
                "Momentum이나 Adam moment처럼 다음 update를 좌우하는 상태다.",
              example: "Weight와 같은 mask로 지운 위치를 비운다.",
              boundary:
                "Gradient만 0으로 만들면 지난 state가 weight를 되살릴 수 있다.",
            },
            {
              term: "Runtime receipt",
              description:
                "Packing, eligible op, chosen tactic, fallback을 적은 기록이다.",
              example: "2:4에 적격인 20개 가운데 sparse tactic을 고른 것이 12개라고 남긴다.",
              boundary: "Sparsity 수치 하나로 대신할 수 없다.",
            },
            {
              term: "Release frontier",
              description:
                "Quality gate를 지키면서 byte·memory·latency를 개선한 후보들의 집합이다.",
              example:
                "p95 목표라면 60% irregular보다 50% 2:4가 유리할 수 있다.",
              boundary: "Workload가 다른 숫자는 곧바로 견주지 않는다.",
            },
          ]}
        />
        <PruningPathLocator current="recovery-deployment" />
      </section>
      <section id="state-ownership" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          mask는 하나, 상태마다 쓰는 주체는 따로
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={OWNER_FLOW} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            아래 표는 어떤 제품을 잰 결과가 아니라 배포 전에 확정해 둘 상태 소유권이다. 한 generation 안에서는 base checkpoint와 mask를 바꾸지 않고 recovery worker, build pipeline, 배포 시스템이 저마다 자기 상태만 갱신하며, 두 작업이 active artifact나 optimizer state를 동시에 고치게 두지 않는다.
          </p>
        </div>
        <div className="not-prose mt-6 overflow-x-auto border-y border-border">
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm leading-6">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-3 py-3 font-bold">상태</th>
                <th className="px-3 py-3 font-bold">기준 저장소</th>
                <th className="px-3 py-3 font-bold">쓰는 주체</th>
                <th className="px-3 py-3 font-bold">읽는 주체</th>
                <th className="px-3 py-3 font-bold">불일치하면</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-3 py-3 font-semibold">Base checkpoint</td>
                <td className="px-3 py-3">Model registry</td>
                <td className="px-3 py-3">학습·export pipeline</td>
                <td className="px-3 py-3">Pruning·recovery worker</td>
                <td className="px-3 py-3">Digest가 다르면 작업 중단</td>
              </tr>
              <tr>
                <td className="px-3 py-3 font-semibold">Mask generation</td>
                <td className="px-3 py-3">Pruning artifact</td>
                <td className="px-3 py-3">Pruning pipeline</td>
                <td className="px-3 py-3">Recovery·build pipeline</td>
                <td className="px-3 py-3">Mask가 없거나 shape가 다르면 build 거부</td>
              </tr>
              <tr>
                <td className="px-3 py-3 font-semibold">Optimizer state</td>
                <td className="px-3 py-3">Recovery checkpoint</td>
                <td className="px-3 py-3">Recovery worker</td>
                <td className="px-3 py-3">Resume worker</td>
                <td className="px-3 py-3">마지막 일관된 checkpoint에서 재개</td>
              </tr>
              <tr>
                <td className="px-3 py-3 font-semibold">Engine artifact</td>
                <td className="px-3 py-3">Artifact registry</td>
                <td className="px-3 py-3">Build pipeline</td>
                <td className="px-3 py-3">Serving runtime</td>
                <td className="px-3 py-3">Fallback이 발생하면 승격 보류</td>
              </tr>
              <tr>
                <td className="px-3 py-3 font-semibold">Active release</td>
                <td className="px-3 py-3">배포 revision</td>
                <td className="px-3 py-3">배포 시스템</td>
                <td className="px-3 py-3">Router·serving replica</td>
                <td className="px-3 py-3">직전 검증 revision 유지</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section id="mask-invariant" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Update 뒤에 weight와 state를 함께 mask한다
        </h2>
        <MaskStateViz />
        <ExplainedFormula
          question="Momentum이 지운 weight를 되살리지 못하게 하려면 순서가 어때야 할까?"
          idea={
            <p>
              평소대로 optimizer 후보를 계산한 다음, parameter와 optimizer state 둘 다에 fixed mask를 projection처럼 씌운다.
            </p>
          }
          formula={String.raw`\widetilde U_{t+1}=\operatorname{OptUpdate}(U_t,g_t),\quad \widetilde W_{t+1}=W_t-\eta\,\Delta(\widetilde U_{t+1}),\quad W_{t+1}=M\odot\widetilde W_{t+1},\quad U_{t+1}=M\odot\widetilde U_{t+1}`}
          annotatedFormula={String.raw`\begin{aligned}\widetilde U_{t+1}&=\underbrace{\operatorname{OptUpdate}(U_t,g_t)}_{\text{momentum·moment 후보 갱신}}\\\widetilde W_{t+1}&=\underbrace{W_t-\eta\,\Delta(\widetilde U_{t+1})}_{\text{state 후보로 만든 일반 optimizer 후보 weight}}\\W_{t+1}&=\underbrace{M\odot\widetilde W_{t+1}}_{\text{제거 위치를 다시 0으로 projection}}\\U_{t+1}&=\underbrace{M\odot\widetilde U_{t+1}}_{\text{state의 제거 위치도 0으로 봉인}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widetilde U_{t+1}=\underbrace{\operatorname{OptUpdate}(U_t,g_t)}_{\substack{\text{momentum·moment}\\[2pt]\text{후보 갱신}}}\\[9pt]\widetilde W_{t+1}=\underbrace{W_t-\eta\,\Delta(\widetilde U_{t+1})}_{\substack{\text{state 후보로 만든}\\[2pt]\text{일반 optimizer 후보 weight}}}\\[9pt]W_{t+1}=\underbrace{M\odot\widetilde W_{t+1}}_{\substack{\text{제거 위치를 다시}\\[2pt]\text{0으로 projection}}}\\[9pt]U_{t+1}=\underbrace{M\odot\widetilde U_{t+1}}_{\substack{\text{state의 제거 위치도}\\[2pt]\text{0으로 봉인}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`W_t-\eta\,\Delta(\widetilde U)`,
              annotation: [
                "state 후보로 만든 update 방향에 learning rate를 곱해",
                "일반 weight 후보 계산",
              ],
            },
            {
              expression: String.raw`M\odot\widetilde W`,
              annotation: [
                "후보 weight에 fixed mask를 곱해",
                "제거 연결 재생성 차단",
              ],
            },
            {
              expression: String.raw`M\odot\widetilde U`,
              annotation: [
                "optimizer state에도 같은 mask를 곱해",
                "다음 step의 관성 유입 차단",
              ],
            },
          ]}
          terms={[
            {
              symbol: "M",
              name: "Fixed mask",
              description: "Recovery 동안 그대로 두는 0/1 tensor다.",
            },
            {
              symbol: "U",
              name: "Optimizer state",
              description: "Momentum과 Adam moments다.",
            },
            {
              symbol: String.raw`\Delta`,
              name: "Update 방향",
              description: "State 후보로 만든 update 방향이다. Momentum SGD라면 후보 U 그대로다.",
            },
            {
              symbol: String.raw`\eta`,
              name: "Learning rate",
              description: "Weight update의 크기다.",
            },
          ]}
          assumptions={[
            "Fixed-mask recovery를 전제로 한 설명이다.",
            "Structured pruning에서는 새 shape에 맞춰 state를 다시 구성한다.",
            "Checkpoint export에서도 mask invariant를 test한다.",
          ]}
          interpretation="M[i]=0이면 update 전의 W·gradient·momentum 값이 무엇이든 다음 W[i]와 U[i]는 모두 0이다."
        />
      </section>
      <section id="runtime-receipt" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          적격 operator와 실제로 고른 sparse tactic은 따로 센다
        </h2>
        <AmdahlBoundViz />
        <ExplainedFormula
          question="일부 operator만 빨라지면 전체 latency의 상한은 어떻게 읽을까?"
          idea={
            <p>
              여기서는 Amdahl 경계를 쓴다. 전체 시간 가운데 sparse tactic이 적용되는 비율만 빨라지고 나머지는 그대로 남는다는 뜻이다.
            </p>
          }
          formula={String.raw`S_{end}\le[(1-f)+f/S_{sparse}]^{-1}`}
          annotatedFormula={String.raw`\begin{aligned}T_{fixed}&=\underbrace{1-f}_{\text{sparse tactic 밖의 변하지 않는 시간}}\\T_{sparse}'&=\underbrace{f/S_{sparse}}_{\text{적용 구간만 kernel speedup으로 단축}}\\S_{end}&=\underbrace{1/(T_{fixed}+T_{sparse}')}_{\text{두 실행 시간을 합친 전체 speedup}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}T_{fixed}=\underbrace{1-f}_{\substack{\text{sparse tactic 밖의}\\[2pt]\text{변하지 않는 시간}}}\\[9pt]T_{sparse}'=\underbrace{f/S_{sparse}}_{\substack{\text{적용 구간만}\\[2pt]\text{kernel speedup으로 단축}}}\\[9pt]S_{end}=\underbrace{1/(T_{fixed}+T_{sparse}')}_{\substack{\text{두 실행 시간을 합친}\\[2pt]\text{전체 speedup}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`1-f`,
              annotation: [
                "전체 비율에서 적용 구간을 빼",
                "변하지 않는 시간 계산",
              ],
            },
            {
              expression: String.raw`f/S_{sparse}`,
              annotation: [
                "적용 시간만 kernel speedup으로 나눠",
                "단축된 구간 계산",
              ],
            },
            {
              expression: String.raw`1/(T_{fixed}+T_{sparse}')`,
              annotation: [
                "전체 새 시간을 더한 뒤 역수로",
                "end-to-end speedup 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "f",
              name: "Sparse-tactic time fraction",
              description:
                "Dense baseline 시간 가운데 실제로 적용할 수 있는 비율이다.",
            },
            {
              symbol: String.raw`S_{sparse}`,
              name: "Kernel speedup",
              description: "적용된 operator 구간이 빨라지는 배수다.",
            },
            {
              symbol: String.raw`S_{end}`,
              name: "End-to-end speedup",
              description: "전체 workload가 낼 수 있는 상한이다.",
            },
          ]}
          assumptions={[
            "비율은 같은 workload의 dense baseline에서 잰 것을 쓴다.",
            "Build log에서 eligible과 chosen을 구분한다.",
            "Quality gate를 통과한 artifact끼리 비교한다.",
          ]}
          interpretation="f=.4라면 적용 구간이 2배 빨라져도 전체 상한은 1/(.6+.2)=1.25배다. 나머지 60%가 그대로 남기 때문이다."
        />
      </section>
      <section id="release" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          더 sparse한 후보 말고, 목표를 개선한 후보를 낸다
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={RELEASE_FLOW} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            base와 batch, sequence, concurrency를 똑같이 맞춘 다음 표 하나로 비교한다. 표의 축은 artifact byte, language·domain·long-context worst quality, peak memory, prefill/decode p50·p95, throughput, 그리고 fallback이며, 어느 축에서도 더 나쁘고 어떤 축에서도 낫지 않은 후보는 frontier에서 뺀다.
          </p>
        </div>
      </section>
      <section id="rollback" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          롤백은 검증된 artifact로 트래픽을 돌리는 일
        </h2>
        <RollbackRevisionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            새 artifact는 별도 revision으로 올린 다음 일부 요청만 보내 quality, 오류율, peak memory, 지연시간을 확인한다. 기준을 통과하기 전에는 active release가 바뀌지 않고, 승격한 뒤에 문제가 생기면 router가 참조하는 revision을 직전 artifact로 되돌리고 새 replica를 drain한다.
          </p>
          <p>
            이 절차가 지운 weight를 원래 값으로 되살려 주지는 않는다. 원본 checkpoint와 pruning artifact를 계속 보관해 같은 generation을 재현할 수 있게 하고, 다른 mask나 kernel을 시험할 때는 새 generation을 만든다. 대상 환경에서 아직 재 보지 않았다면 결론은 ‘배포 승인’이 아닌 ‘실험 대기’로 남긴다.
          </p>
        </div>
      </section>
      <PruningMapReturn current="recovery-deployment" />
    </div>
  );
}
