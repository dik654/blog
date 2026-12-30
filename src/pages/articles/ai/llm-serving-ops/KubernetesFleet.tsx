import ShortExplainer from "@/components/viz/ShortExplainer";
import { FLEET_FLOW_SHORT } from "./viz/fleet.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import FleetCapacityViz from "./viz/FleetCapacityViz";
import LittleAreaViz from "./viz/LittleAreaViz";

const placement = [
  ["Hardware", "GPU model · memory · MIG profile"],
  ["Topology", "NVLink · RDMA · NUMA locality"],
  ["Software", "driver · CUDA/runtime support matrix"],
  ["Artifacts", "local weight cache · registry/network path"],
] as const;

export default function KubernetesFleet() {
  return (
    <section id="k8s-gpu-fleet" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        요청을 받을 준비가 된 모델의 처리 용량을 센다
      </h2>

      <ShortExplainer spec={FLEET_FLOW_SHORT} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Kubernetes가 GPU request를 보고 Pod를 배치했다고 그 순간부터 token이 나오지는 않는다. 빈 GPU가 없으면 Pod는 Pending에 머문다.</p>
        <p className="leading-8">
          새 node를 만든다면 machine provisioning 뒤에 driver·container toolkit·device plugin과 label이 갖춰져야 하고, 그러고도 image와 weight를 받아 distributed worker를 띄운 다음 warm-up을 통과해야 비로소 capacity가 된다.
        </p>
        <p className="leading-8">
          NVIDIA GPU Operator는 driver, Container Toolkit, Kubernetes device plugin, GPU Feature Discovery(GFD), DCGM monitoring 같은 준비 계층을 Operator로 관리한다. 설치했다고 모든 node의 version과 기능이 같아지지는 않으므로 지원 matrix와 node label을 deployment 계약에 넣고, upgrade 중에 섞여 있는 상태도 지켜봐야 한다.
        </p>
      </div>

      <FleetCapacityViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>모델을 배치할 때 GPU 개수 외에 무엇을 지정해야 할까?</h3>
        <p className="leading-8">
          <code>nvidia.com/gpu: 1</code>은 개수만 말할 뿐 model에 필요한 memory, compute capability, MIG profile, multi-GPU topology를 보장하지 않는다.</p>
        <p className="leading-8">
          그래서 label·node affinity·topology constraint로 실행 조건을 적고, taint와 toleration으로 일반 workload가 비싼 GPU node를 차지하지 못하게 막는다. 조건이 늘수록 schedulable pool은 좁아지므로 조건별 여유 capacity도 따로 재야 한다.
        </p>
      </div>

      <div className="not-prose my-8 grid gap-4 sm:grid-cols-2">
        {placement.map(([title, body]) => (
          <div key={title} className="min-w-0 border-t border-border/80 pt-4">
            <p className="text-sm font-bold text-foreground">{title}</p>
            <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">
              {body}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>평균 사용률로 알 수 없는 대기열의 상태</h3>
        <p className="leading-8">
          LLM request는 prompt와 output 길이가 제각각이라 service time의 분산이 크다. GPU utilization이 높지 않아도 긴 prefill이 decode를 늦추거나 KV budget 때문에 새 sequence가 waiting에 남을 수 있고, 거꾸로 utilization이 높아도 TTFT와 TPOT 서비스 목표(SLO)를 지키고 있다면 당장 scale할 까닭은 없다.</p>
        <p className="leading-8">
          Queue length와 queue time을 사용자 SLI와 나란히 보는 이유다.
        </p>
      </div>

      <ExplainedFormula
        question="안에 머무는 평균 요청 수는 arrival, 체류 시간과 어떻게 이어지는가?"
        idea={
          <>
            안정된 관측 구간에서는 요청률에 요청 하나가 queue와 실행에 머문 평균 시간을 곱한 값이 시스템 안의 평균 요청 수다. token work에 같은 관계를 쓰려면 prompt와 output을 단순한 token 하나로 섞지 말고 phase별로 정의해야 한다.
          </>
        }
        formula={String.raw`L=\lambda W`}
        annotatedFormula={String.raw`\underbrace{L}_{\text{안에 머무는 평균 요청 수}}=\underbrace{\lambda}_{\text{초당 20건 도착}}\times\underbrace{W}_{\text{평균 3초 체류}}=60`} mobileFormula={String.raw`\begin{gathered}\underbrace{L}_{\text{안에 머무는 평균 요청 수}}\\[8pt]=\underbrace{\lambda}_{\substack{\text{초당 20건}\\[2pt]\text{도착}}}\times\underbrace{W}_{\substack{\text{평균 3초}\\[2pt]\text{체류}}}=60\end{gathered}`}
        operations={[
          { expression: String.raw`\lambda W`, annotation: ["초당 20건이 들어오고 한 건이 평균 3초 머물면", "어느 순간이든 평균 60건이 queue나 실행 중에 있다"] },
          { expression: String.raw`W`, annotation: ["체류 시간이 6초로 두 배가 되면 도착률이 같아도", "안에 머무는 요청은 120건으로 두 배가 된다"] },
        ]}
        terms={[
          {
            symbol: "L",
            name: "평균 in-flight 요청",
            description:
              "Waiting과 running을 합쳐 시스템 경계 안에 있는 평균 요청 수다.",
          },
          {
            symbol: "\\lambda",
            name: "arrival rate",
            description: "같은 단위 시간에 경계로 들어오는 요청률이다. 예시에서는 초당 20건이다.",
          },
          {
            symbol: "W",
            name: "평균 체류 시간",
            description:
              "요청 하나가 들어와 완료·실패·취소될 때까지 머문 평균 시간이다.",
          },
        ]}
        assumptions={[
          "관측 window에서 arrival와 departure가 장기적으로 균형인 stable system을 가정한다.",
          "평균끼리의 관계라서 p99 queue나 긴 prompt가 만드는 tail까지 보장하지는 않는다.",
        ]}
        interpretation="초당 20건이 3초씩 머물면 평균 60건이 안에 있다. 체류 시간이 두 배면 도착률이 같아도 in-flight는 120건이다. Admission limit과 concurrency는 이 평균에서 출발해 정하되 length bucket별 tail을 함께 본다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="paper-little-law" className="scroll-mt-20">
          리틀의 법칙은 안정된 긴 구간에서 세 평균을 잇는다
        </h3>
      </div>

      <LittleAreaViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          <a href="https://pubsonline.informs.org/doi/10.1287/opre.9.3.383">
            A Proof for the Queuing Formula: L = λW
          </a>
          는 평균 in-system 수, effective arrival rate, 평균 체류 시간이 <code>L=λW</code>를 만족하는 조건을 증명했다. 직관은 단순하다. 관측 구간에서 요청마다 머문 시간을 모두 더한 “request-time 면적”은 시간별 in-flight 수를 더해도, 완료 요청 수에 평균 체류 시간을 곱해도 같은 양이다.
        </p>
        <p className="leading-8">
          특정 queue discipline이나 service-time 분포를 요구하지 않는 것이 장점이지만, 평균들이 유한하고 장기적으로 안정된 경계여야 한다. 장애로 queue가 계속 불어 arrival와 departure의 균형이 깨진 구간이나, window 끝의 미완료 요청을 마음대로 뺀 데이터에는 그대로 쓰면 안 된다. Little's law만으로 p99 queue time이나 필요한 replica 수가 나오지도 않는다.
        </p>

        <h3>증설에 걸리는 시간이 목표 응답 시간보다 길면 미리 용량을 확보해야 한다</h3>
        <p className="leading-8">
          GPU node 확보부터 model readiness까지 10분이 걸리는데 traffic spike가 1분 만에 SLO를 소진한다면, HPA threshold를 아무리 정교하게 맞춰도 새 capacity는 늦게 온다. 최소 warm replica, 예약 node, weight cache, 예측형 provisioning 가운데 필요한 장치를 두고, scale path의 단계별 시간을 histogram으로 남겨 어느 구간이 줄었는지 확인한다.
        </p>
      </div>
    </section>
  );
}
