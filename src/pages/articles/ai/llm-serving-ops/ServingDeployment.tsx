import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import DeploymentLifecycleViz from "./viz/DeploymentLifecycleViz";
import ProbeContractViz from "./viz/ProbeContractViz";

export default function ServingDeployment() {
  return (
    <section id="serving-deployment" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        새 모델로 요청을 안전하게 넘겨야 배포가 끝난다
      </h2>

      <DeploymentLifecycleViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          LLM Pod는 container가 떠도 weight를 읽어 GPU memory를 잡고, tensor-parallel worker를 잇고, kernel을 warm-up할 시간이 더 필요하다. process가 살아 있다는 것만 보고 traffic을 보내면 첫 요청이 초기화 비용을 떠안고, rollout 중인 replica들이 줄줄이 timeout을 낼 수 있다.
        </p>
        <p className="leading-8">
          배포 단위에는 model 이름만 적지 않는다. Weight digest, tokenizer와 chat template, quantization, runtime image, parallelism, generation default까지 한 묶음으로 versioning하는데, 하나만 달라져도 output format·quality·memory capacity가 바뀔 수 있어서다.
        </p>
      </div>


      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>시작과 준비, 생존 여부는 서로 다른 검사로 확인한다</h3>
        <p className="leading-8">
          Kubernetes는 startup probe가 성공하기 전까지 readiness와 liveness probe를 돌리지 않는다.</p>
        <p className="leading-8">
          Readiness가 실패하면 Pod를 Service의 EndpointSlice에서 빼되 process는 살려 두고, liveness 실패가 임계치를 넘으면 container를 재시작한다. “요청이 밀렸다”를 liveness 조건으로 쓰면 바쁜 replica를 재시작해 남은 replica의 부하까지 키우는 cascading failure로 번질 수 있다.
        </p>
      </div>

      <ProbeContractViz />

      <ExplainedFormula
        question="Weight loading이 긴 Pod에 startup probe는 초기화 시간을 얼마까지 허용하는가?"
        idea={
          <>
            첫 검사 전에 기다린 뒤 일정한 주기로 검사하다가 연속 실패가 임계치에 닿으면 container를 재시작한다. timeout과 실행 시점 때문에 실제 경계는 조금 달라질 수 있어, 이 식은 설정 budget을 읽는 근사치다.
          </>
        }
        formula={String.raw`\begin{aligned}
T_{\mathrm{start}}&\approx T_{\mathrm{delay}}\\
&\quad+N_{\mathrm{fail}}T_{\mathrm{period}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}T_{\mathrm{start}}&\approx \underbrace{T_{\mathrm{delay}}}_{\text{첫 probe 전 대기}}\\&\quad+\underbrace{N_{\mathrm{fail}}T_{\mathrm{period}}}_{\text{재시작 전 허용 실패 시간}}\end{aligned}`}
        operations={[
          { expression: String.raw`T_{\mathrm{delay}}`, annotation: ["container 시작 뒤 첫 startup probe까지", "기다리는 initialDelaySeconds다"] },
          { expression: String.raw`N_{\mathrm{fail}}T_{\mathrm{period}}`, annotation: ["failureThreshold번 연속 실패할 때까지", "periodSeconds 간격으로 기다린다", "합이 weight loading이 쓸 수 있는 budget"] },
        ]}
        terms={[
          {
            symbol: "T_{\\mathrm{delay}}",
            name: "initial delay",
            description:
              "Container 시작 뒤 첫 startup probe까지 기다리는 시간이다.",
          },
          {
            symbol: "N_{\\mathrm{fail}}",
            name: "failureThreshold",
            description: "재시작하기 전까지 허용하는 연속 실패 횟수다.",
          },
          {
            symbol: "T_{\\mathrm{period}}",
            name: "periodSeconds",
            description: "Probe를 되풀이하는 기본 간격이다.",
          },
        ]}
        assumptions={[
          "Kubernetes 문서가 제시하는 initialDelaySeconds + failureThreshold × periodSeconds 기준을 설정 검토용으로 단순화했다.",
          "Probe timeout과 실행 지연까지 넣은 정확한 재시작 시각은 cluster에서 잰다.",
        ]}
        interpretation="startup budget은 평균 load time이 아니라 정상적인 cold-start tail까지 담게 잡는다. 초기화가 실제로 진행 중인지 가릴 신호는 따로 있어야 한다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>준비 상태 검사는 첫 요청을 받을 때와 과부하가 생기거나 요청을 비울 때도 쓴다</h3>
        <p className="leading-8">
          Readiness endpoint가 확인할 것은 HTTP process의 응답이 아니라 model·tokenizer·worker가 같은 version으로 준비돼 새 요청을 받을 수 있는지다.</p>
        <p className="leading-8">
          종료할 때는 새 admission부터 막고, EndpointSlice와 load balancer에 전파될 시간을 둔 뒤 진행 중인 stream에 grace period를 준다. 강제 종료까지 남은 시간보다 stream 수명이 길 수 있다면 application-level cancellation과 resume 정책도 필요하다.
        </p>

        <h3>소규모 배포에서는 오류율과 모델 행동, 처리 용량을 함께 본다</h3>
        <p className="leading-8">
          새 artifact의 smoke test는 schema, tool call, 대표 context, stop condition을 검사한다. Canary traffic에서는 같은 workload bucket의 TTFT·TPOT·error·output format·quality proxy와 tokens/GPU-second를 이전 version과 견준다. 성공률만 보면 tokenizer 변경이나 KV capacity 감소처럼 늦게 드러나는 회귀를 놓칠 수 있다.
        </p>

        <h3>
          HPA는 지표를 주기적으로 읽어 복제본 수를 조정한다
        </h3>
        <p className="leading-8">
          Kubernetes HPA는 기본적으로 일정 주기마다 metric을 읽어 현재 replica 수에 비율을 곱한다. <code>autoscaling/v2</code>는 custom metric을 쓸 수 있어 CPU 대신 waiting requests나 queue time을 걸 수 있는데, 그 metric은 replica가 늘면 줄어드는 성질이어야 한다.</p>
        <p className="leading-8">
          새 Pod가 아직 Ready가 아니거나 metric이 비어 있으면 controller는 보수적으로 계산하고, metric이 여럿이면 가장 큰 replica 제안을 택한다.
        </p>
      </div>

      <ExplainedFormula
        question="HPA는 현재 metric과 목표값에서 다음 replica 수를 어떻게 제안하는가?"
        idea={
          <>
            현재값이 목표의 두 배면 replica도 대략 두 배, 절반이면 절반을 제안한다. 실제 controller는 여기에 tolerance, missing metric, Ready 상태, scale behavior를 더 따진다.
          </>
        }
        formula={String.raw`R_{\mathrm{desired}}=\left\lceil R_{\mathrm{current}}\frac{m_{\mathrm{current}}}{m_{\mathrm{target}}}\right\rceil`}
        annotatedFormula={String.raw`R_{\mathrm{desired}}=\left\lceil \underbrace{R_{\mathrm{current}}}_{\text{현재 Pod 수}}\underbrace{\frac{m_{\mathrm{current}}}{m_{\mathrm{target}}}}_{\text{목표 대비 부하 배율}}\right\rceil`} mobileFormula={String.raw`\begin{gathered}R_{\mathrm{desired}}\\[8pt]=\left\lceil \underbrace{R_{\mathrm{current}}}_{\substack{\text{현재}\\[2pt]\text{Pod 수}}}\;\underbrace{\frac{m_{\mathrm{current}}}{m_{\mathrm{target}}}}_{\substack{\text{목표 대비}\\[2pt]\text{부하 배율}}}\right\rceil\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{m_{\mathrm{current}}}{m_{\mathrm{target}}}`, annotation: ["queue 같은 metric이 목표의 몇 배인지", "두 배면 2, 절반이면 0.5다"] },
          { expression: String.raw`\left\lceil R_{\mathrm{current}}\frac{m_{\mathrm{current}}}{m_{\mathrm{target}}}\right\rceil`, annotation: ["현재 replica에 배율을 곱해 올림하면", "제안 replica가 되고, 이후 tolerance와", "min/max policy로 제한한다"] },
        ]}
        terms={[
          {
            symbol: "R_{\\mathrm{current}}",
            name: "현재 replica",
            description: "HPA가 제어하는 workload의 지금 Pod 수다.",
          },
          {
            symbol: "m_{\\mathrm{current}}",
            name: "현재 metric",
            description:
              "대상 Pod 평균 또는 object/external metric의 지금 관측값이다.",
          },
          {
            symbol: "m_{\\mathrm{target}}",
            name: "목표 metric",
            description:
              "Replica 하나가 유지하려는 queue·utilization 같은 목표값이다.",
          },
          {
            symbol: "R_{\\mathrm{desired}}",
            name: "제안 replica",
            description:
              "비율을 곱해 올림한 값으로, 아직 policy·min/max 제한을 받기 전의 후보다.",
          },
        ]}
        assumptions={[
          "Metric은 replica를 늘리면 줄고 수요가 늘면 커지는 방향이어야 한다.",
          "실제 Kubernetes는 tolerance, missing metric, unready Pod, 여러 metric, stabilization policy까지 반영한다.",
        ]}
        interpretation="HPA 수식이 내놓는 것은 Pod 수뿐이다. Pending→node provision→model load→Ready 경로는 따로 걸리는 지연이라, min replica와 node autoscaling을 함께 설계해야 실제 capacity가 제때 늘어난다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Scale-down에는 stabilization window와 drain을 두어 traffic이 잠깐 줄 때 replica가 흔들리지 않게 한다. Runtime의 memory·scheduling 한계는
          <Link to="/cs/ai/vllm-paged-attention"> PagedAttention·KV cache</Link>와
          <Link to="/cs/ai/llm-serving-capacity">
            {" "}
            hybrid attention serving
          </Link>
          에서 계산하고, 여기서는 그 결과인 ready capacity와 queue를 제어 신호로
          쓴다.
        </p>
      </div>
    </section>
  );
}
