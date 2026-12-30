import ExplainedFormula from "@/components/ui/explained-formula";
import BudgetViz from "./viz/BudgetViz";
import WeightShrinkViz from "./viz/WeightShrinkViz";
export default function Budget() {
  return (
    <section id="budget" className="mb-16 scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">메모리 예산</h2>
      <div className="not-prose my-8">
        <BudgetViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          Weight 파일이 작아져도 요청별 state가 그대로라면 동시 실행 수는 기대만큼 늘지 않는다. 그래서 고정 resident와 요청마다 늘어나는 memory를 먼저 갈라야 한다.
        </p>
        <p>
          Device memory에는 packed weights 말고도 scale metadata, runtime workspace, allocator headroom, activation, KV cache가 함께 들어간다. Weight quantization은 고정 resident를 줄이지만, 요청별 KV가 그대로라면 긴 context에서 얻는 concurrency 이득은 제한된다.
        </p>
        <p>
          Baseline 기록에는 hardware·driver·engine, model/tokenizer revision, batch와 입출력 길이 분포, 요청 도착 pattern, decode policy를 넣는다. Peak 한 점만 보지 말고, OOM 없이 버티는 지속 부하와 fragmentation도 확인한다.
        </p>
      </div>
      <WeightShrinkViz />
      <ExplainedFormula
        question="Device memory에 동시에 붙들 수 있는 요청 수는 1차로 어떻게 계산할까?"
        idea={
          <>
            전체 memory에서 model과 workspace처럼 요청 수와 무관한 고정 resident를 먼저 빼고, 남은 memory를 요청 하나의 KV·activation·scheduler state로 나눈다.
          </>
        }
        formula={String.raw`\begin{aligned}
M_{\mathrm{base}}&=M_{\mathrm{weights}}+M_{\mathrm{workspace}},\\
M_{\mathrm{fixed}}&=M_{\mathrm{base}}+M_{\mathrm{headroom}},\\
M_{\mathrm{free}}&=M_{\mathrm{device}}-M_{\mathrm{fixed}},\\
M_{\mathrm{req}}&=M_{\mathrm{request}}(L_{\mathrm{in}},L_{\mathrm{out}}),\\
c_{\max}&=\left\lfloor M_{\mathrm{free}}/M_{\mathrm{req}}\right\rfloor.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
M_{\mathrm{base}}&=\underbrace{M_{\mathrm{weights}}+M_{\mathrm{workspace}},}_{\text{요청 수와 무관한 resident}}\\
M_{\mathrm{fixed}}&=\underbrace{M_{\mathrm{base}}+M_{\mathrm{headroom}},}_{\text{여유분까지 더한 고정분}}\\
M_{\mathrm{free}}&=\underbrace{M_{\mathrm{device}}-M_{\mathrm{fixed}},}_{\text{요청 state에 남는 memory}}\\
M_{\mathrm{req}}&=M_{\mathrm{request}}(L_{\mathrm{in}},L_{\mathrm{out}}),\\
c_{\max}&=\underbrace{\left\lfloor M_{\mathrm{free}}/M_{\mathrm{req}}\right\rfloor.}_{\text{동시 요청 상한}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}M_{\mathrm{base}}\\[8pt]=\underbrace{M_{\mathrm{weights}}+M_{\mathrm{workspace}},}_{\substack{\text{요청 수와 무관한}\\[2pt]\text{resident}}}\\[9pt]M_{\mathrm{fixed}}\\[8pt]=\underbrace{M_{\mathrm{base}}+M_{\mathrm{headroom}},}_{\text{여유분까지 더한 고정분}}\\[9pt]M_{\mathrm{free}}=\underbrace{M_{\mathrm{device}}-M_{\mathrm{fixed}},}_{\substack{\text{요청 state에}\\[2pt]\text{남는 memory}}}\\[9pt]M_{\mathrm{req}}=M_{\mathrm{request}}(L_{\mathrm{in}},L_{\mathrm{out}}),\\[9pt]c_{\max}=\underbrace{\left\lfloor M_{\mathrm{free}}/M_{\mathrm{req}}\right\rfloor.}_{\text{동시 요청 상한}}\end{gathered}`}
        operations={[
          { expression: String.raw`M_{\mathrm{weights}}+M_{\mathrm{workspace}},`, annotation: ["packed weight 12GB와 kernel·graph capture용","workspace 2GB처럼 요청 수가 늘어도","변하지 않는 resident부터 더한다."] },
          { expression: String.raw`M_{\mathrm{base}}+M_{\mathrm{headroom}},`, annotation: ["allocator fragmentation과 workload 변동을","버틸 headroom 2GB까지 얹으면 고정분은 16GB다."] },
          { expression: String.raw`M_{\mathrm{device}}-M_{\mathrm{fixed}},`, annotation: ["device 24GB에서 고정분 16GB를 빼면","KV·activation·scheduler state에 쓸 8GB가 남는다."] },
          { expression: String.raw`\left\lfloor M_{\mathrm{free}}/M_{\mathrm{req}}\right\rfloor.`, annotation: ["남은 8GB를 요청당 1GB로 나눠 내림하면","OOM 상한 견적은 8이다. weight를 6GB로","줄이면 14이지만 p95 충족은 별도 load test"] },
        ]}
        terms={[
          {
            symbol: "M_device",
            name: "usable device memory",
            description:
              "다른 process와 reserved 영역을 빼고 engine이 실제로 쓸 수 있는 memory다.",
          },
          {
            symbol: "M_weights",
            name: "model resident",
            description:
              "Packed weights, scale, metadata, 그리고 계속 올려 두는 model buffer다.",
          },
          {
            symbol: "M_workspace",
            name: "runtime workspace",
            description:
              "Kernel, graph capture, temporary operator가 요구하는 memory다.",
          },
          {
            symbol: "M_headroom",
            name: "safety reserve",
            description:
              "Allocator fragmentation과 workload 변동에 대비해 남겨 두는 여유다.",
          },
          {
            symbol: "M_request",
            name: "per-request state",
            description:
              "입력·출력 길이에 따라 커지는 KV cache, activation, scheduler state다.",
          },
          {
            symbol: "c_max",
            name: "capacity estimate",
            description:
              "이 가정 안에서 동시에 올려 둘 수 있는 요청 수의 1차 상한이다.",
          },
        ]}
        assumptions={[
          "요청별 state의 length profile이 같다고 보고, shared prefix·paged KV·eviction 효과는 단순화한다.",
          "Peak workspace가 요청 수와 무관하다는 근사이며, engine schedule이 바뀌면 항을 다시 잰다.",
          "계산값은 OOM 기준의 상한 견적일 뿐 latency SLA를 지키는 concurrency가 아니므로 load test가 따로 필요하다.",
        ]}
        interpretation="24GB 가운데 weights 12GB, workspace 2GB, headroom 2GB가 고정이고 요청당 1GB라면 memory 상한은 floor(8/1)=8이다. Weight를 6GB로 줄이면 상한은 14가 되지만, 그 수를 p95가 버티는지는 별개의 문제다."
      />
    </section>
  );
}
