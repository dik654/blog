import ExplainedFormula from "@/components/ui/explained-formula";
import MtpCycleViz from "./viz/MtpCycleViz";

export default function Mtp() {
  return (
    <section id="mtp" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        MTP는 한 번의 순전파로 여러 토큰을 검증해 비용을 나눈다
      </h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div className="not-prose my-6">
          <MtpCycleViz />
        </div>
        <p className="leading-7">
          일반 decode는 main model forward마다 다음 token 하나를 확정한다. MTP 기반 speculative decoding에서는 model-native draft path가 future token 후보를 만들고 main model이 여러 위치를 한 번에 검증한다.</p>
        <p className="leading-7">앞에서부터 일치한 token을 받아들이고, 처음 어긋난 자리에는 검증 forward가 낸 main model의 token을
          받는다(모두 일치하면 다음 자리 token 하나를 더 받는다). 그래서 한 verification
          iteration에서 하나보다 많은 token을 확정한다. GLM-5.2 공식 config에는 next-token-prediction layer가 1개이며, 별도 독립 draft
          model이 반드시 있다는 뜻은 아니다.
        </p>
        <div className="not-prose my-6 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <p className="text-xs text-muted-foreground">일반 decode</p>
            <p className="mt-3 text-sm font-semibold">
              main weight stream 1회 → token 1개
            </p>
          </div>
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
            <p className="text-xs text-muted-foreground">MTP verify</p>
            <p className="mt-3 text-sm font-semibold">
              main weight stream 1회 → accepted token 여러 개
            </p>
          </div>
        </div>
        <p className="leading-7">
          token당 effective weight traffic은 직관적으로 “iteration의 main-model traffic ÷ acceptance length”만큼 줄어든다. 하지만 draft·verification·KV·sampling 비용이 0이 아니므로, 정확한 속도 향상은 acceptance length와 iteration latency를 함께 재야 알 수 있다.</p>
        <p className="leading-7">batch에서는 여러 request가 weight를 공유하는데, MTP는 한 request의 future position들이 그 효과를 일부 낸다고 비유할 수 있다. 그래도 scheduling과 attention shape가 다르니 진짜 batch와 같다고 말할 수는 없다.
        </p>
        <ExplainedFormula
          question="acceptance length가 늘면 왜 tok/s가 오르고, 그 값만으로는 왜 speedup을 확정할 수 없을까?"
          idea={
            <p>
              한 verification cycle이 끝날 때 실제로 확정한 token 수를 그 cycle의
              전체 시간으로 나눈다. 후보를 많이 내도 검증 시간이 크게 늘거나 앞쪽에서 어긋나면 처리량은 기대만큼 오르지 않는다.
            </p>
          }
          formula={String.raw`\mathrm{throughput}=\frac{\mathbb{E}[L_{\mathrm{commit}}]}{T_{\mathrm{draft}}+T_{\mathrm{verify}}+T_{\mathrm{sample}}}`}
          annotatedFormula={String.raw`\mathrm{throughput}=\frac{\underbrace{\mathbb{E}[L_{\mathrm{commit}}]}_{\text{cycle당 확정 token}}}{\underbrace{T_{\mathrm{draft}}+T_{\mathrm{verify}}+T_{\mathrm{sample}}}_{\text{cycle 전체 시간}}}`}
          mobileFormula={String.raw`\begin{gathered}\mathrm{throughput}\\[8pt]=\frac{\underbrace{\mathbb{E}[L_{\mathrm{commit}}]}_{\text{cycle당 확정 token}}}{\underbrace{T_{\mathrm{draft}}+T_{\mathrm{verify}}+T_{\mathrm{sample}}}_{\text{cycle 전체 시간}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\mathbb{E}[L_{\mathrm{commit}}]`, annotation: ["verification cycle 하나가 실제로","확정한 token 수의 평균(acceptance)"] },
            { expression: String.raw`T_{\mathrm{draft}}+T_{\mathrm{verify}}+T_{\mathrm{sample}}`, annotation: ["후보 생성·main 검증·sampling 후처리를","모두 더한 cycle 시간","acceptance 2배여도 이게 2배 넘게 늘면 손해"] },
          ]}
          terms={[
            { symbol: "L_{\\mathrm{commit}}", name: "committed length", description: "한 cycle에서 앞에서부터 실제 sequence에 확정한 token 수다." },
            { symbol: "T_{\\mathrm{draft}}", name: "draft 시간", description: "Future-token candidate를 만드는 데 걸린 cycle당 시간이다." },
            { symbol: "T_{\\mathrm{verify}}", name: "verify 시간", description: "Main model이 후보 위치를 검증하는 데 걸린 cycle당 시간이다." },
            { symbol: "T_{\\mathrm{sample}}", name: "runtime 후처리 시간", description: "Acceptance·sampling·state commit에 걸린 cycle당 시간이다." },
          ]}
          assumptions={[
            "같은 prompt/output 분포와 decoding quality 설정을 비교한다.",
            "Warm-up 이후 cycle 전체 시간을 재며 CPU sync와 collective도 넣는다.",
            "평균 acceptance뿐 아니라 분포와 짧은 output에서의 tail 효과도 확인한다.",
          ]}
          interpretation="acceptance가 2배여도 cycle 시간이 2배보다 더 늘면 tok/s는 떨어진다. 반대로 확정 token 여러 개가 main weight read를 나눠 쓰고 추가 비용이 작으면 처리량이 오른다."
        />
        <ExplainedFormula
          question="main-model weight를 한 번 읽어 여러 token이 나눠 쓴다는 말을 byte로는 어떻게 적을까?"
          idea={
            <p>
              cycle마다 main weight를 한 번 읽는다고 단순하게 놓으면, 그 traffic을 확정 token 수로 나눈 값이 token당 부담이다. 감을 잡기 위한 근사라서 KV·activation·draft traffic은 따로 남는다.
            </p>
          }
          formula={String.raw`Q_{\mathrm{weight/token}}\approx\frac{Q_{\mathrm{main/cycle}}}{\mathbb{E}[L_{\mathrm{commit}}]}`}
          annotatedFormula={String.raw`\underbrace{Q_{\mathrm{weight/token}}}_{\text{token당 weight byte}}\approx\frac{\underbrace{Q_{\mathrm{main/cycle}}}_{\text{cycle당 main weight read}}}{\underbrace{\mathbb{E}[L_{\mathrm{commit}}]}_{\text{cycle당 확정 token}}}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{Q_{\mathrm{weight/token}}}_{\text{token당 weight byte}}\\[8pt]\approx\frac{\underbrace{Q_{\mathrm{main/cycle}}}_{\text{cycle당 main weight read}}}{\underbrace{\mathbb{E}[L_{\mathrm{commit}}]}_{\text{cycle당 확정 token}}}\end{gathered}`}
          operations={[
            { expression: String.raw`Q_{\mathrm{main/cycle}}`, annotation: ["cycle마다 main weight를 한 번 읽는","traffic, 예: 6.65GB"] },
            { expression: String.raw`\mathbb{E}[L_{\mathrm{commit}}]`, annotation: ["그 한 번의 read를 확정 token이 나눠 가짐","평균 3.5개면 약 1.9GB/token","KV·draft traffic은 따로 남음"] },
          ]}
          terms={[
            { symbol: "Q_{\\mathrm{main/cycle}}", name: "cycle당 main traffic", description: "한 verification cycle의 main-model weight traffic이며 단위는 byte/cycle이다." },
            { symbol: "Q_{\\mathrm{weight/token}}", name: "token당 main weight 항", description: "확정 token 하나에 배분한 main weight traffic이며 단위는 byte/token이다." },
            { symbol: "\\mathbb{E}[L_{\\mathrm{commit}}]", name: "평균 committed length", description: "Cycle마다 확정한 token 수의 workload 평균이다." },
          ]}
          assumptions={[
            "Main-model traffic이 cycle마다 비슷하다는 1차 근사다.",
            "Draft·KV cache·attention·sampling traffic은 분자에 넣지 않는다.",
            "Acceptance가 바뀌면 같은 설정으로 다시 계산한다.",
          ]}
          interpretation="예를 들어 main traffic이 6.65GB/cycle이고 평균 3.5 token을 확정하면 main weight 항은 약 1.9GB/token이다. 전체 memory traffic이 그 값이라는 뜻은 아니다."
        />

        <h3 className="mt-6 mb-3 text-xl font-semibold">
          수치 오차 때문에 처리량이 오히려 줄어들 수 있다
        </h3>
        <p className="leading-7">
          activation quantization 경로를 바꾸면 수치 오차가 달라지고, 그 탓에 acceptance length가 줄 수 있다. kernel이 빨라져도 iteration당 확정 token이 더 크게 줄면 end-to-end tok/s는 도리어 낮아진다. 그래서 quantization 오차는
          perplexity만이 아니라 logits agreement와 acceptance distribution으로도
          검증한다.
        </p>
        <div className="not-prose my-5 rounded-xl border-l-4 border-amber-400 bg-amber-500/5 p-4 text-sm">
          bytes/token을 줄이는 양자화 × weight stream당 token 수를 늘리는 MTP.
          두 효과는 곱해질 수 있지만, acceptance가 유지된다는 조건이 붙는다.
        </div>
      </div>
    </section>
  );
}
