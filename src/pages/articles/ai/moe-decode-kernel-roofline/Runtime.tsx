import ExplainedFormula from "@/components/ui/explained-formula";
import AmdahlSplitViz from "./viz/AmdahlSplitViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RUNTIME_HEAD_SHORT } from "./viz/sections.shorts";

const patches = [
  ["CUDA Graph", "반복 decode 경로의 CPU launch overhead를 줄인다"],
  ["CPU↔GPU sync 제거", "draft·verify 단계의 host round trip을 줄인다"],
  [
    "MoE AllReduce fusion",
    "expert output 뒤 collective 주변 launch와 memory traffic을 합친다",
  ],
  ["Sampling fusion", "logits 후처리·선택의 작은 kernel chain을 줄인다"],
  [
    "LM head precision",
    "LM head bandwidth와 acceptance 품질의 균형을 별도로 측정한다",
  ],
  ["Custom kernel injection", "shape별 kernel을 runtime dispatch에 연결한다"],
] as const;

export default function Runtime() {
  return (
    <section id="runtime" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        커널이 빨라지면 실행 환경이 다음 병목이 된다
      </h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div className="not-prose mb-8">
          <ShortExplainer spec={RUNTIME_HEAD_SHORT} />
        </div>
        <p className="leading-7">
          한 forward가 작은 kernel 수백 개로 갈라지면 각 kernel은 peak bandwidth에 닿기도 전에 끝나고, activation은 kernel 경계마다 HBM을 왕복한다. 게다가 MTP로 draft depth가 늘면 GPU 계산 말고도 scheduler와 CPU synchronization 비용이 더 자주 드러난다. GEMM µs를 더하는 것만으로는 end-to-end 결과를 내다볼 수 없는 이유다.
        </p>
        <div className="not-prose my-6">
          <AmdahlSplitViz />
        </div>
        <ExplainedFormula
          question="kernel 하나를 크게 가속했는데 전체 forward는 왜 조금만 빨라질까?"
          idea={
            <p>
              가속의 혜택은 전체 시간에서 그 kernel이 차지하던 비율만큼만 돌아온다. 나머지 launch·collective·sampling·동기화 시간은 그대로 남아서, 개선하고 나면 그 구간이 새 병목으로 드러난다.
            </p>
          }
          formula={String.raw`S_{\mathrm{total}}=\frac{1}{(1-f)+\frac{f}{S_{\mathrm{local}}}}`}
          annotatedFormula={String.raw`S_{\mathrm{total}}=\frac{1}{\underbrace{(1-f)}_{\text{가속 못 받는 비율}}+\underbrace{\frac{f}{S_{\mathrm{local}}}}_{\text{가속된 kernel 몫}}}`}
          mobileFormula={String.raw`\begin{gathered}S_{\mathrm{total}}=\frac{1}{\underbrace{(1-f)}_{\substack{\text{가속 못 받는}\\[2pt]\text{비율}}}+\underbrace{\frac{f}{S_{\mathrm{local}}}}_{\substack{\text{가속된}\\[2pt]\text{kernel 몫}}}}\end{gathered}`}
          operations={[
            { expression: String.raw`(1-f)`, annotation: ["launch·collective·sampling 등","그대로 남는 시간 비율, f=0.4면 0.6"] },
            { expression: String.raw`\frac{f}{S_{\mathrm{local}}}`, annotation: ["kernel 비율 f가 S배 줄어든 시간","4배 빠르면 0.4 / 4 = 0.1"] },
            { expression: String.raw`\frac{1}{(1-f)+\frac{f}{S_{\mathrm{local}}}}`, annotation: ["원래 시간 1을 새 시간으로 나눈 전체 speedup","1 / (0.6 + 0.1) ≈ 1.43배"] },
          ]}
          terms={[
            { symbol: "f", name: "개선 대상 비율", description: "기존 전체 시간 중 개선할 구간이 차지하는 0에서 1 사이의 비율이다." },
            { symbol: "S_{\\mathrm{local}}", name: "local speedup", description: "개선 대상 구간만 몇 배 빨라졌는지를 나타낸다." },
            { symbol: "S_{\\mathrm{total}}", name: "전체 speedup", description: "전체 요청 또는 forward가 최대로 빨라지는 배수다." },
          ]}
          assumptions={[
            "비교 전후 workload와 측정 경계가 같다.",
            "개선하지 않은 구간의 시간이 우선 그대로라고 가정한다.",
            "병렬 overlap과 개선으로 생기는 추가 비용은 따로 profile로 확인한다.",
          ]}
          interpretation="기존 시간의 40%인 kernel을 4배 빠르게 해도 전체 speedup은 1/(0.6+0.4/4)≈1.43배다. 그러니 kernel을 최적화한 뒤에는 반드시 전체 trace를 다시 재야 한다."
        />
        <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {patches.map(([name, purpose]) => (
            <div key={name} className="rounded-xl border bg-card p-4">
              <strong className="text-sm">{name}</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                {purpose}
              </p>
            </div>
          ))}
        </div>
        <p className="leading-7">
          위 항목들은 SGLang 같은 serving runtime에서 흔히 손보는 지점이다.
          patch 수는 성능 지표가 아니므로 upstream commit, feature flag, 개별
          on/off ablation을 기록해 두어야 한다. runtime release가 바뀌면 이미
          upstream에 들어간 변경과 아직 필요한 변경을 다시 분리한다.
        </p>
      </div>
    </section>
  );
}
