import ExplainedFormula from "@/components/ui/explained-formula";
import { CompressionPipelineReturn } from "./CompressionPipelineLocator";
import BenchmarkViz from "./viz/BenchmarkViz";
import InteractionViz from "./viz/InteractionViz";
import ParetoViz from "./viz/ParetoViz";
export default function Benchmark() {
  return (
    <section id="benchmark" className="mb-16 scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">동일 조건 비교</h2>
      <div className="not-prose my-8">
        <BenchmarkViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          최종 승인 때는 baseline, 단일 stage, 결합 후보를 같은 workload에 올려 비교한다. 그래야 결합 효과와 Pareto frontier를 가려낼 수 있다.
        </p>
        <p>
          File size나 이론 FLOPs는 결과를 설명하는 변수일 뿐 serving 결과가 아니다. Hardware, engine, batch, length, concurrency, warmup을 맞춘 채 p50에 더해 p95/p99, throughput, peak memory, load·compile 시간까지 잰다.
        </p>
        <p>
          생성 모델이라면 prefill과 decode를 나누고, deterministic한 quality run과 대표 sampling run도 구분한다.
        </p>
      </div>
      <InteractionViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Baseline, A, B, A+B를 모두 남겨야 결합 이득이 단일 효과를 더한 것인지 알 수 있다. Quality guardrail을 통과한 후보만 resource frontier에 올리고, 더 느리고 더 크면서 품질까지 낮은 후보는 뺀다.
        </p>
      </div>
      <ExplainedFormula
        question="두 compression stage가 단일 효과의 합보다 더 혹은 덜 작동했는지는 어떻게 가려낼까?"
        idea={
          <>
            Baseline 대비 gain을 같은 방향으로 정의하고, 결합 gain에서 두 단일 gain을 뺀다. 0이면 additive, 양수면 synergy, 음수면 서로의 이득을 깎는 interaction이다.
          </>
        }
        formula={String.raw`\begin{aligned}
\Delta_A&=m_A-m_0,\\
\Delta_B&=m_B-m_0,\\
\Delta_{AB}&=m_{AB}-m_0,\\
I_{A,B}&=\Delta_{AB}-\Delta_A-\Delta_B.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\Delta_A&=\underbrace{m_A-m_0,}_{\text{A 단독 gain}}\\
\Delta_B&=\underbrace{m_B-m_0,}_{\text{B 단독 gain}}\\
\Delta_{AB}&=\underbrace{m_{AB}-m_0,}_{\text{결합 gain}}\\
I_{A,B}&=\underbrace{\Delta_{AB}-\Delta_A-\Delta_B.}_{\text{합보다 더·덜 얻은 몫}}
\end{aligned}`}
        operations={[
          { expression: String.raw`m_A-m_0,`, annotation: ["A stage만 적용한 artifact가 baseline보다","얼마나 나아졌는지다. throughput이 100→130이면 30"] },
          { expression: String.raw`m_B-m_0,`, annotation: ["B stage만 걸었을 때의 단독 gain이다.","100→120이면 20"] },
          { expression: String.raw`m_{AB}-m_0,`, annotation: ["두 stage와 recovery·calibration까지 적용한","결합 gain이다. 100→145면 45"] },
          { expression: String.raw`\Delta_{AB}-\Delta_A-\Delta_B.`, annotation: ["결합 gain에서 두 단독 gain을 뺀 interaction이다.","45−30−20=−5면 두 stage가 서로의 이득을","5만큼 깎았고, 0이면 additive, 양수면 synergy"] },
        ]}
        terms={[
          {
            symbol: "m_0",
            name: "baseline metric",
            description: "압축하기 전 artifact에서 쌍으로 잰 metric이다.",
          },
          {
            symbol: "m_A,m_B",
            name: "single-stage metrics",
            description: "stage를 하나씩만 건 artifact의 metric이다.",
          },
          {
            symbol: "m_AB",
            name: "combined metric",
            description:
              "두 stage에 필요한 recovery·calibration까지 마친 최종 metric이다.",
          },
          {
            symbol: "I_A,B",
            name: "interaction",
            description:
              "Higher-is-better로 방향을 통일한 metric에서 더하기로 설명되지 않는 효과다.",
          },
        ]}
        assumptions={[
          "모든 값은 같은 item·system 조건에서 재고 higher-is-better 방향으로 바꿔 둔다.",
          "Latency처럼 낮을수록 좋은 값은 -latency나 baseline에서 latency를 뺀 gain으로 방향부터 맞춘다.",
          "Speedup 비율을 그대로 더하지 말고 time, byte, quality point처럼 더하는 뜻이 있는 scale을 쓴다.",
        ]}
        interpretation="Throughput이 baseline 100, A 130, B 120, A+B 145라면 interaction은 145−130−120+100=−5다. 결합하면 빨라지기는 했어도 단일 gain을 더한 것보다 5만큼 덜 얻은 셈이다."
      />
      <ParetoViz />
      <ExplainedFormula
        question="Quality와 system cost가 여러 축일 때, 억지로 한 숫자에 합치지 않고 후보를 남기려면 어떻게 할까?"
        idea={
          <>
            어떤 후보가 모든 축에서 다른 후보보다 나쁘지 않고 적어도 한 축에서는 더 좋으면 그 후보를 지배한다고 한다. 지배당하지 않으면서 hard guardrail까지 통과한 후보만 frontier에 남는다.
          </>
        }
        formula={String.raw`\begin{aligned}
c_j&=f_j(a)-f_j(b),\\
a\succeq b&\iff c_j\le0\quad(\forall j),\\
a\succ b&\iff a\succeq b\ \land\ \min_j c_j<0,\\
\mathcal A&=\{a:F(a)=1\},\\
D(a)&=\mathbf1[\exists b\in\mathcal A:b\succ a],\\
\mathcal P&=\{a\in\mathcal A:D(a)=0\}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
c_j&=\underbrace{f_j(a)-f_j(b),}_{\text{축 j에서 a가 b보다 나쁜 정도}}\\
a\succeq b&\iff \underbrace{c_j\le0\quad(\forall j),}_{\text{모든 축에서 나쁘지 않음}}\\
a\succ b&\iff a\succeq b\ \land\ \underbrace{\min_j c_j<0,}_{\text{한 축은 확실히 좋음}}\\
\mathcal A&=\{a:F(a)=1\},\\
D(a)&=\underbrace{\mathbf1[\exists b\in\mathcal A:b\succ a],}_{\text{지배당하면 1}}\\
\mathcal P&=\{a\in\mathcal A:D(a)=0\}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}c_j=\underbrace{f_j(a)-f_j(b),}_{\text{축 j에서 a가 b보다 나쁜 정도}}\\[9pt]a\succeq b\iff \underbrace{c_j\le0\quad(\forall j),}_{\substack{\text{모든 축에서}\\[2pt]\text{나쁘지 않음}}}\\[9pt]a\succ b\iff a\succeq b\\[8pt]\land\ \underbrace{\min_j c_j<0,}_{\text{한 축은 확실히 좋음}}\\[9pt]\mathcal A=\{a:F(a)=1\},\\[9pt]D(a)\\[8pt]=\underbrace{\mathbf1[\exists b\in\mathcal A:b\succ a],}_{\text{지배당하면 1}}\\[9pt]\mathcal P=\{a\in\mathcal A:D(a)=0\}.\end{gathered}`}
        operations={[
          { expression: String.raw`f_j(a)-f_j(b),`, annotation: ["작을수록 좋게 맞춘 j번째 축에서 a가 b보다","얼마나 나쁜지다. quality loss .5 대 .7이면","c=−.2, 곧 a가 그 축에서 더 좋다"] },
          { expression: String.raw`c_j\le0\quad(\forall j),`, annotation: ["quality loss·p95·memory 모든 축에서","a가 b보다 나쁘지 않을 때만 a⪰b다."] },
          { expression: String.raw`\min_j c_j<0,`, annotation: ["거기에 적어도 한 축에서 확실히 좋으면","a가 b를 지배한다. A(.5, 8ms, 10GB)는","B(.7, 9ms, 12GB)를 세 축 모두에서 이긴다"] },
          { expression: String.raw`\mathbf1[\exists b\in\mathcal A:b\succ a],`, annotation: ["guardrail 통과 집합 안에 a를 지배하는 b가","하나라도 있으면 1이고 frontier에서 빠진다.","C(.3, 11ms, 8GB)는 A와 tradeoff여서 둘 다 남는다"] },
        ]}
        terms={[
          {
            symbol: "f_j",
            name: "cost-oriented metric",
            description:
              "Quality loss, memory, p95, energy처럼 작을수록 좋게 방향을 맞춘 j번째 축이다.",
          },
          {
            symbol: "a succeeds b",
            name: "Pareto dominance",
            description:
              "a가 모든 축에서 b보다 나쁘지 않고 적어도 한 축에서 더 좋다는 뜻이다.",
          },
          {
            symbol: "F",
            name: "hard feasibility",
            description:
              "필수 quality·safety·compatibility guardrail을 통과했는지다.",
          },
          {
            symbol: "P",
            name: "Pareto frontier",
            description: "통과 후보 가운데 다른 후보에게 지배당하지 않는 것들의 집합이다.",
          },
        ]}
        assumptions={[
          "Metric, slice, uncertainty, workload가 같아야 하며, 차이가 noise인지 가르는 tolerance를 둔다.",
          "운영에서 신경 쓰는 것을 축에 다 넣지 않으면, 숨은 비용 때문에 dominance를 잘못 판정한다.",
          "Frontier가 최종 하나를 알아서 골라 주지는 않는다. 마지막 결정은 traffic의 가치와 운영 복잡도로 내린다.",
        ]}
        interpretation="이 식은 앞의 hard gate를 거치고도 후보가 여럿 남는 경우를 위한 별도 예시다. A가 quality loss .5, p95 8ms, memory 10GB이고 B가 .7, 9ms, 12GB라면 A가 B를 지배한다. C가 .3, 11ms, 8GB라면 A와 C는 tradeoff 관계라 둘 다 남는다."
      />
      <div
        id="release"
        className="not-prose my-10 scroll-mt-20 border-y border-border py-5"
      >
        <p className="text-xs font-bold text-primary">승인과 rollback · 제안</p>
        <h3 className="mt-2 text-lg font-bold">pointer만 바꾸고 증거는 남긴다</h3>
        <div className="mt-4 grid gap-px border border-border bg-border md:grid-cols-4">
          {[
            ["1", "승인", "필수 gate와 canary를 통과한 digest를 고른다."],
            ["2", "전환", "Release pointer가 새 digest를 가리키게 한다."],
            ["3", "관측", "고객 지표와 runtime 오류를 이전 version과 비교한다."],
            ["4", "Rollback", "실패하면 pointer를 이전 digest로 되돌린다."],
          ].map(([number, title, detail]) => (
            <div key={number} className="bg-background px-4 py-4">
              <span className="font-mono text-[10px] font-black text-primary">
                {number.padStart(2, "0")}
              </span>
              <strong className="mt-2 block text-sm">{title}</strong>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">
                {detail}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">
          새 결과물이 실패하더라도 recipe, digest, benchmark 기록은 지우지 않는다. 그래야 다음 실험에서 실패 원인을 비교할 수 있다. 자동 전환을 실제로 어떻게 할지와 중단 기준은 대상 serving 환경에서 검증하기 전까지 정해지지 않은 상태다.
        </p>
      </div>
      <div
        id="reading-compiler-survey"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          보충 읽기 · Deep Learning Compiler survey
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          이 survey에서 가져오는 것은 framework graph가 multi-level IR과 frontend·backend 최적화를 거쳐 hardware code가 된다는 경계다. 따라서 parameter나 FLOPs가 바뀐 것만으로는 kernel 선택과 end-to-end 성능을 확정할 수 없다. 특정 최신 compiler의 성능표가 아니라 compiler architecture 분류 범위의 근거로만 쓴다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://arxiv.org/abs/2002.03794"
          target="_blank"
          rel="noreferrer"
        >
          Graph·IR·backend optimization taxonomy 보기
        </a>
      </div>
      <div
        id="standard-mlperf"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          공식 benchmark 참고 · MLPerf Inference
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          MLPerf Inference는 deployment scenario를 나누고, LoadGen이 query scheduling, latency 추적, accuracy 검증을 함께 맡는다. 여기서 말하는 내부 benchmark가 MLPerf submission이라는 뜻은 아니며, workload scenario와 accuracy·performance run을 나누는 재현 원칙만 참고한다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://docs.mlcommons.org/inference/index_gh/"
          target="_blank"
          rel="noreferrer"
        >
          Scenario·LoadGen·submission evidence 보기
        </a>
      </div>
      <CompressionPipelineReturn />
    </section>
  );
}
