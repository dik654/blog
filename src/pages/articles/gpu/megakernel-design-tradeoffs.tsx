import ShortExplainer from "@/components/viz/ShortExplainer";
import { GAIN, PROOF } from "./megakernel-design-tradeoffs/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import CutPointViz from "./megakernel-design-tradeoffs/viz/CutPointViz";
import ICacheViz from "./megakernel-design-tradeoffs/viz/ICacheViz";
import MegakernelDesignTradeoffsViz from "./megakernel-design-tradeoffs/viz/MegakernelDesignTradeoffsViz";
import RegisterBudgetViz from "./megakernel-design-tradeoffs/viz/RegisterBudgetViz";
import SmemPageViz from "./megakernel-design-tradeoffs/viz/SmemPageViz";
import SyncLayersViz from "./megakernel-design-tradeoffs/viz/SyncLayersViz";
import TaskLoopViz from "./megakernel-design-tradeoffs/viz/TaskLoopViz";

const MPK = "https://arxiv.org/abs/2512.22219";
const HAZY = "https://hazyresearch.stanford.edu/blog/2025-05-27-no-bubbles";
const FA3 = "https://arxiv.org/abs/2407.08608";
const GUIDE = "https://docs.nvidia.com/cuda/archive/13.4.2/cuda-programming-guide/04-special-topics/cooperative-groups.html";
const VOLTA = "https://arxiv.org/abs/1804.06826";
const ADA_MK = "https://arxiv.org/abs/2605.11581";
const CUT_MK = "https://arxiv.org/abs/2610.35336";

/**
 * 메가커널에서 작업을 배치하고 연산 간 의존 관계를 지키며 자원을 나눠 쓰는 방법을 다룬다.
  * 상주 블록의 종료는 /gpu/cuda-persistent-kernels, 비용 비교는 /gpu/cuda-kernel-fusion,
  * 그래프 기록과 재생은 /ai/cuda-graph-capture에서 다룬다.
 */
export default function MegakernelDesignTradeoffsArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">짧은 커널을 백 번 부르면 얼마나 기다릴까</h2>
        <MegakernelDesignTradeoffsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>
              GPU가 토큰 하나를 만들 때 커널을 약 100번 부른다면, 한 번에 2.1µs만 기다려도 합계는 약 210µs다. 이 시간을 얼마나 줄일 수 있을까?
            </strong>
          </p>
          <p>
            한 번에 문장 하나를 처리하는 배치 크기 1의 디코딩을 보자. 다음 토큰을 고르려면 층마다 커널을 여러 번 실행한다. 한 커널의 계산은 수 µs에서 수십 µs면 끝난다. 커널을 호출하고 마지막 블록을 기다리는 데도 그만한 시간이 들 수 있다.
          </p>
          <p>
            헤이지 리서치는 Llama-1B의 순전파 한 번에 커널이 약 100개 필요하다고 보고했다. 연구진이 H100에서 간단한 커널로 잰 호출 비용은 스트림에서 약 2.1µs, CUDA 그래프에서 약 1.3µs였다. 순전파를 1ms 안팎으로 잡으면 호출 비용만 대략 10~20%에 해당한다.
            </p>
            <p>
            여러 연산을 한 상주 커널의 작업으로 묶은 것이 메가커널이다. 호출은 줄지만 완료 신호를 기다리는 시간이 늘고 여러 작업이 레지스터와 공유 메모리, 명령어 캐시를 나눠 쓴다. 이 부담이 더 크면 오히려 느려진다.
          </p>
          <p>
            마지막 블록을 기다리는 시간도 따로 든다. 블록을 연산 장치(SM)에 한 차례씩 올리다가 마지막 차례에 블록이 모자라면 일부 SM은 쉰다. 같은 스트림에서 순서대로 실행할 때는 앞 커널이 끝나야 다음 커널이 시작한다. 이렇게 끝에 생기는 빈 시간을{" "}
            <Link to="/cs/gpu/cutlass-collectives-and-tile-schedulers#tile-scheduler">마지막 차례에 남는 자리</Link>로 따져 볼 수 있다.
          </p>
          <p>
            배치가 커져 커널마다 수 ms씩 계산하면 호출과 대기의 비중이 작아진다. 배치 크기 1에서는 다르다. MPK 논문이 분석한 Qwen3-8B는 토큰당 연산자가 293개다. 하나씩 커널로 실행하면 293번을 호출한다. 헤이지 리서치의 Llama-1B 실험에서 기존 시스템의 H100 메모리 대역폭 사용률은 50% 이하였다.
          </p>
          <p>
            어디까지 합쳐야 할까? 먼저 대기열에 서로 다른 연산의 작업을 넣어 빈 SM을 채운다. 이어서 각 작업이 어느 결과를 기다려야 하는지 정하고, 자원을 함께 쓸 때 드는 비용을 구한다. 이 비용과 줄어드는 대기를 비교해 그래프를 쓸지, 커널을 하나로 합칠지, 몇 개로 나눌지 결정한다.
          </p>
        </div>
        <ContentBoundary article="megakernel-design-tradeoffs" />
      </section>

      <section id="global-scheduling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">빈 SM에 다음 연산의 작업을 넣는다</h2>
        <ShortExplainer spec={GAIN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            연산마다 커널을 하나씩 순서대로 실행하면 GPU는 지금 실행 중인 연산의 블록만 배치할 수 있다. 메가커널에서는 GPU 안의 스케줄러가 순전파 전체에서 준비된 작업을 골라 SM에 보낸다. 이를 전역 스케줄링이라 한다.
          </p>
          <p>
            행렬 곱셈(GEMM)을 SM 132개에 고르게 나누는 타일 크기를 찾았다고 하자. 그 크기가 같은 SM에서 결과를 이어받을 어텐션에도 알맞을까? 연산 하나만 최적화하면 이런 조합은 놓친다. 순전파 전체를 보면 행렬 곱셈이 끝나 가는 동안 준비된 어텐션 작업을 빈자리에 넣는 배치도 시험할 수 있다.
          </p>
          <p>
            MPK는 연산자를 SM에서 실행할 작업으로 나누고, 어떤 결과가 어느 작업에 필요한지 그래프로 잇는다. Qwen3-8B의 연산자 293개를 작업 13,867개로 나누면 연산자당 약 47개다. 논문의 세 모델에서는 평균이 32~47개였다.
            </p>
            <p>
            H100에서는 SM 132개 중 128개가 작업을 실행하고 4개가 스케줄러 워프 16개를 맡는다. 실행을 맡은 SM은 자기 대기열에서 작업을 꺼낸다. 모두가 한 대기열의 잠금을 놓고 겨룰 필요가 없다.
          </p>
          <p>
            커널을 합쳐 아낀 호출과 마지막 대기 시간에서 GPU 안의 동기화와 자원 공유에 든 시간을 뺀다. MPK 저자들은 A100에서 Qwen3-8B의 토큰당 지연 시간이 14.5ms에서 12.5ms로 줄었다고 보고했다. 모델과 장치에 따라 vLLM과 SGLang 대비 1.0~1.7배의 속도를 기록했다.
          </p>
        </div>
        <ExplainedFormula
          question="커널을 합치면 시간이 얼마나 줄어들까?"
          idea="두 방식이 같은 양을 계산한다고 가정한다. 경계를 없애 아낀 시간에서 완료 신호를 기다리거나 자원을 나눠 쓰느라 더 든 시간을 뺀다."
          mobileFormula={"\\begin{aligned}\\Delta T &= \\sum_{k=1}^{N_K}\\big(t_{\\rm launch,k}\\\\ &\\quad +t_{\\rm tail,k}\\big) \\\\&\\quad -\\sum_{j=1}^{N_S}t_{\\rm sync,j}\\\\&\\quad -t_{\\rm res}\\end{aligned}"}
          formula={String.raw`\Delta T = \sum_{k=1}^{N_K}\left(t_{\mathrm{launch},k} + t_{\mathrm{tail},k}\right) - \sum_{j=1}^{N_S} t_{\mathrm{sync},j} - t_{\mathrm{res}}`}
          annotatedFormula={"\\begin{aligned}\\Delta T&=\\underbrace{\\sum_{k=1}^{N_K}\\left(t_{\\mathrm{launch},k}+t_{\\mathrm{tail},k}\\right)}_{\\text{경계 }N_K\\text{곳에서 줄인 호출과 대기 시간}}\\\\[5pt]&\\quad-\\underbrace{\\sum_{j=1}^{N_S}t_{\\mathrm{sync},j}}_{\\text{완료 대기 } N_S \\text{회}}-\\underbrace{t_{\\mathrm{res}}}_{\\text{자원을 함께 쓴 손실}}\\end{aligned}"}
          operations={[
            { expression: String.raw`\sum_{k=1}^{N_K}\left(t_{\mathrm{launch},k} + t_{\mathrm{tail},k}\right)`, annotation: ["없어진 경계마다 호출 비용과 마지막 블록을 기다린 시간을 더한다.","경계를 줄여 아낀 시간이다."] },
            { expression: String.raw`\sum_{j=1}^{N_S} t_{\mathrm{sync},j}`, annotation: ["작업마다 카운터가 목표에 도달할 때까지 기다린다.","모든 대기 시간을 더해 뺀다."] },
            { expression: String.raw`t_{\mathrm{res}}`, annotation: ["레지스터와 공유 메모리, 명령어 캐시를 함께 쓴다.","이 때문에 늦어진 시간을 묶어 뺀다."] },
          ]}
          terms={[
            { symbol: String.raw`N_K`, name: "사라진 커널 경계 수", description: "한 줄로 실행하던 커널을 하나로 합치면 커널 수에서 1을 뺀 값이다. 약 100개면 약 99곳, 293개면 292곳이다." },
            { symbol: String.raw`t_{\mathrm{launch},k}`, name: "커널 k의 호출 비용", description: "CPU가 실행을 요청한 뒤 GPU가 첫 블록을 올리기까지 걸리는 시간이다. H100 예에서 스트림은 약 2.1µs, 그래프는 약 1.3µs였다." },
            { symbol: String.raw`t_{\mathrm{tail},k}`, name: "커널 k의 마지막 대기", description: "마지막 차례에 일부 SM만 일하고 다음 커널이 시작되기까지 비는 시간이다." },
            { symbol: String.raw`t_{\mathrm{sync},j}`, name: "의존 관계 j의 대기 시간", description: "작업이 SM을 차지한 채 이벤트 카운터를 계속 확인하며 기다리는 시간이다. 이 대기를 모두 N_S회 센다." },
            { symbol: String.raw`t_{\mathrm{res}}`, name: "자원 공유 손실", description: "가장 큰 배정량에 맞추느라 점유율이 낮아지거나 레지스터가 모자라 다른 메모리를 쓰거나 명령어가 캐시에서 밀려나 늘어난 시간을 더한다." },
          ]}
          assumptions={[
            "두 방식에서 작업 하나의 계산 시간은 같다고 가정한다. 서로 다른 연산의 일부를 겹쳐 실행하면 더 아낄 수도 있다.",
            "자원을 함께 쓸 때 잃는 시간은 직접 잰다. 남은 워프로 대기를 충분히 가릴 수 있으면 점유율이 떨어져도 시간은 늘지 않을 수 있다.",
            "GPU가 준비된 뒤에도 CPU가 다음 호출을 내지 못하면 그 대기도 호출 비용에 들어가므로 절감 폭이 커진다.",
          ]}
          interpretation="호출이 약 100번이면 2.1µs씩 약 210µs다. 마지막 한 번을 남겨도 99번을 줄여 약 208µs를 아낀다는 계산이다. 순전파가 약 1ms라면 20% 안팎이다. 여기에 마지막 블록을 기다리던 시간까지 더한 값이 새 대기와 자원 손실보다 커야 ΔT가 양수다. 큰 배치에서 커널 하나가 수백 µs씩 걸리면 부호가 바뀔 수 있다."
        />
      </section>

      <section id="task-loop" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">다음 작업은 어떤 완료 신호를 기다릴까</h2>
        <SyncLayersViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 스트림에서 앞 커널의 모든 블록이 끝나고 그 결과가 보일 때 다음 커널이 시작한다. 이것이{" "}
            <Link to="/cs/gpu/cuda-sync-streams#streams">스트림의 실행 순서</Link>가 보장하는 커널 간 동기화다. 경계를 없애면 누가 어떤 결과를 기다려야 하는지 직접 정해야 한다.
          </p>
          <p>
            헤이지 리서치는 전역 메모리에 완료 횟수를 세는 카운터 배열을 둔다. 먼저 실행한 명령이 카운터를 올리면 다음 명령은 필요한 값에 도달했는지 확인한다. MPK는 이런 신호를 이벤트로 표현한다. 각 작업은 이벤트 하나를 기다리고 하나를 알리도록 구성한다.
          </p>
          <p>
            커널 안에서 동기화하면 카운터를 올리는 원자 연산과 메모리 접근 순서를 지키는 데 비용이 든다. 기다리며 값을 계속 읽는 동안에는 계산에 쓸 명령 발행 기회도 줄어든다. 일부만 준비돼도 시작할 수 있게 작업을 나누는 설계도 필요하다.
          </p>
          <p>
            대신 연산을 겹칠 수 있다. 헤이지 리서치의 예에서는 중간 상태를 네 덩어리로 나누고 각각에 카운터를 둔다. 차원을 줄이는 행렬 곱셈은 자기 입력 덩어리가 완성되는 즉시 시작한다. 앞 연산의 마지막 블록까지 기다릴 시간이 그만큼 줄어든다.
          </p>
        </div>


        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            한 블록 안에서는 워프 그룹마다 맡은 일이 다르다. 플래시어텐션 3에서는 한 그룹이 TMA로 데이터를 나르고 소비자 두 그룹이 행렬 곱셈과 소프트맥스를 번갈아 실행한다. 이름을 지정한 배리어로 차례를 정하는{" "}
            <Link to="/cs/gpu/gpu-arch-hopper#tma">호퍼의 생산자와 소비자 방식</Link>이다.
          </p>
          <p>
            격자 전체를 한 지점에서 기다리게 하는 grid.sync()도 있다. 협력 실행을 요청하고 모든 블록이 동시에 상주할 수 있게 격자 크기를 제한해야 한다.{" "}
            <Link to="/cs/gpu/cuda-persistent-kernels#worker-residency">상주 커널에서 블록 수를 정하는 기준</Link>과 이어진다. 연산마다 모두를 기다리게 하면 앞서 없앤 경계가 되살아난다. 메가커널에서 작업별 카운터를 쓰는 이유다.
          </p>
        </div>
        <TaskLoopViz />

        <AlgorithmBlock
          title="작업을 맡은 SM은 대기열을 어떻게 비울까?"
          input={[
            "queue[w]는 SM w가 맡은 대기열이다. 스케줄러가 뒤따를 작업을 채운다.",
            "task: {op, tile, wait_event, trigger_event, smem_pages}",
            "counter[e]는 이벤트 e의 완료 횟수다. target[e]가 되면 다음 작업을 시작할 수 있다.",
          ]}
          steps={[
            { code: "task = dequeue(queue[w])  // 비어 있으면 종료 표시를 확인하며 대기", note: "SM마다 자기 대기열을 써서 꺼낼 때 다른 SM과 잠금을 놓고 다투지 않는다." },
            { code: "while load_acquire(counter[task.wait_event]) < target[task.wait_event]: spin", note: "카운터가 목표에 이를 때까지 확인한다. 명령 발행 기회를 쓰는 이 대기가 식의 t_sync다." },
            { code: "pages = acquire_smem(task.smem_pages)  // 공유 메모리 페이지를 빌림", note: "커널이 실행되는 동안 공유 메모리를 페이지로 나눠 여러 작업이 번갈아 쓴다." },
            { code: "switch (task.op): GEMM_tile | ATTN_tile | NORM | ALLREDUCE ...", note: "고른 연산에 따라 자주 쓰는 명령어가 달라진다. 새 코드를 캐시에 채워야 할 수 있다." },
            { code: "__syncthreads(); release_smem(pages)", note: "블록의 모든 스레드가 타일을 전역 메모리에 쓰는 단계를 마친 뒤 공유 메모리를 돌려준다." },
            { code: "atomic_add_release(counter[task.trigger_event], 1)", note: "완료 횟수를 올려 결과를 공개한다. 스케줄러가 신호를 확인하고 준비된 후속 작업을 대기열에 넣는다." },
          ]}
          repeatUntil="종료 표시가 켜지고 내 대기열도 빌 때까지 반복한다."
          output="전역 메모리에 작업별 결과 타일이 남고 카운터에는 완료 횟수가 쌓인다. 마지막 작업이 보내는 신호로 순전파가 끝났음을 안다."
        />
      </section>

      <section id="resource-sharing" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">가장 큰 작업이 레지스터 수를 정한다</h2>
        <RegisterBudgetViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            커널을 실행할 때 스레드당 레지스터 수와 블록당 공유 메모리 크기가 정해진다. 메가커널은 순전파 내내 이 자원을 붙들고 있다. 서로 다른 작업을 한데 넣으면 가장 무거운 작업이 요구하는 만큼 가벼운 작업에도 자리를 잡아 둬야 할 수 있다.
          </p>
        </div>


        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            작업별로 분기하고 레지스터에서 값을 보관하는 시간이 서로 겹치지 않는 경우를 보자. MPK에서는 작업 종류별 요구량 중 가장 큰 값으로 스레드당 레지스터 수를 고정한다. 행렬 곱셈이 128개, 어텐션이 96개, 정규화가 40개를 쓰면 정규화를 할 때도 128개를 배정받는다.
          </p>
          <p>
            SM에 레지스터가 65,536개 있고 워프당 스레드는 32개라고 하자. 스레드당 128개면 워프당 4,096개라서 16개 워프가 들어간다. 40개면 워프당 1,280개라서 51개까지 들어간다. 레지스터 수만 따진 상한이다. 정규화 중에 메모리 대기를 가릴 워프가 그만큼 줄 수 있다.
          </p>
          <p>
            한 작업 안에 여러 단계를 이어 붙일 때는 앞 결과가 다음 단계에서도 레지스터에 남을 수 있다. 필요한 값이 모두 겹치면 96개와 64개를 더해 160개다. 셋째 단계에 128개가 더 필요하면 288개다. 스레드당 한도 255개를 넘으면 일부 값을{" "}
            <Link to="/cs/gpu/cuda-register-pressure#spill-path">레지스터 밖에 저장</Link>해야 할 수 있다.
          </p>
        </div>

        <SmemPageViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            공유 메모리는 페이지 단위로 빌렸다가 돌려줄 수 있다. H100에서 헤이지 리서치는 약 213kB를 16KiB씩 13개로, MPK는 32KB씩 7개로 나눴다. 한 작업이 페이지를 비우면 다음 작업은 그곳에 가중치를 미리 불러올 수 있다.
          </p>
          <p>
            공유 메모리는 빈 페이지의 주소를 알려 주면 다른 작업이 쓸 수 있다. 레지스터는 컴파일할 때 명령어에 배정 정보가 들어가며 워프를 올릴 때 자리를 잡는다. 호퍼의 setmaxnreg처럼 한 블록의 워프 그룹 사이에서 배정량을 조절하는 예외도 있다.
          </p>
        </div>
      </section>

      <section id="code-footprint" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">작업이 바뀌면 명령어도 다시 읽어야 할까</h2>
        <ICacheViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            SM은 명령어를 캐시에서 읽는다. 메가커널이 행렬 곱셈에서 어텐션으로 넘어가면 실행하는 코드도 달라진다. 자주 쓰는 명령어가 캐시에 다 들어가지 않으면 밀려난 명령어를 다시 읽어야 한다.
          </p>
          <p>
            볼타 V100을 실험한 연구진은 스케줄러당 L0 명령어 캐시가 약 12KiB, SM당 L1 명령어 캐시가 128KiB라고 보고했다. 기계어(SASS) 명령 하나가 16바이트이므로 각각 약 768개와 8,192개가 들어간다. 호퍼의 같은 값은 공개 자료에서 확인하지 못해 여기서는 볼타만 예로 든다.
          </p>
        </div>


        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            행렬 곱셈의 반복문을 풀어 명령어가 수천 개가 되면 L0를 넘는다. 이런 연산이 열 개면 L1도 넘을 수 있다. 자주 도는 부분이 L0에 들어가면 반복할 때 다시 읽을 일이 줄어든다. L1에서 채우는 데 수십 클록, L2에서는 수백 클록이 든다고 가정하면 같은 SM에 비슷한 작업을 연달아 맡길 이유가 생긴다.
          </p>
          <p>
            작업 종류를 고르는 분기, 페이지를 빌리는 분기, 카운터를 기다리는 반복문도 실행 경로에 붙는다. 워프 안에서 모두 같은 쪽으로 분기해도 컴파일러가 분기 너머로 명령을 옮기기 어려울 수 있다. 개별 커널에서 가능했던 명령 재배치에 제약이 생긴다.
          </p>
          <p>
            헤이지 리서치는 코드 크기를 줄이기 위해 SM마다 명령 목록을 주고 공통 CUDA 템플릿이 해석하게 했다. 커널에는 각 명령 종류를 처리하는 코드만 남긴다. 파이썬으로 배치를 미리 계산하고 순전파를 수백 번 반복할 때 다시 쓴다.
          </p>
        </div>
        <TermBreakdown
          title="세 가지 자원과 명령을 내릴 기회"
          description="여러 연산이 같은 커널에서 자원을 나눠 쓰면 어떤 작업이 어디서 기다릴지 달라진다."
          items={[
            { term: "레지스터", description: "작업별로 분기하는 예에서는 가장 큰 요구량으로 스레드당 배정량을 고정한다.", example: "행렬 곱셈 128개, 정규화 40개를 쓰면 두 작업 모두 128개를 잡는다. 정규화 때 들어갈 워프 수의 상한이 51개에서 16개로 준다.", boundary: "여러 단계에서 필요한 값이 동시에 남아 있으면 합이 스레드당 255개를 넘을 수 있다." },
            { term: "공유 메모리", description: "페이지로 나눠 쓰고 일이 끝날 때 돌려준다.", example: "H100에서 헤이지 리서치는 약 213kB를 16KiB씩 13개로, MPK는 32KB씩 7개로 나눴다.", boundary: "빈 페이지가 없으면 누군가 돌려줄 때까지 기다려야 한다. 이 대기도 동기화 비용에 들어간다." },
            { term: "명령어 캐시", description: "작업이 달라지면 자주 실행하는 코드도 바뀐다.", example: "볼타의 L0 약 12KiB에는 명령어 768개가 들어간다. 반복을 풀면 행렬 곱셈 하나로도 넘을 수 있다.", boundary: "서로 다른 작업을 자주 번갈아 실행하면 다시 읽을 일이 늘어난다. 같은 종류를 한 SM에 모으면 줄일 수 있다." },
            { term: "명령 발행 기회", description: "카운터를 확인하고 작업에 따라 분기하는 명령도 계산과 같은 스케줄러를 쓴다.", example: "카운터를 반복해서 읽는 데 쓴 발행 기회만큼 계산 명령을 덜 보낼 수 있다.", boundary: "MPK는 스케줄러를 별도 SM에 둬서 작업 배정 부담을 덜지만 그만큼 계산에 쓸 SM이 4개 준다." },
          ]}
        />
      </section>

      <section id="graph-vs-megakernel" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">어느 경계를 남기는 편이 빠를까</h2>
        <CutPointViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <Link to="/cs/ai/cuda-graph-capture#mechanics">CUDA 그래프</Link>로 여러 호출을 한 번 기록해 재생하면 CPU가 매번 커널별로 함수를 부를 필요가 없다. 하지만 앞 커널이 끝나야 다음 커널을 시작하는 의존 관계와 마지막 블록을 기다리는 시간은 남는다. 헤이지 리서치가 잰 호출 비용은 약 2.1µs에서 1.3µs로 줄었다.
          </p>
          <p>
            순전파 전체를 메가커널로 합치면 호출은 한 번이고 마지막 블록을 기다리는 경계도 끝에 한 번 남는다. 중간에는 카운터가 가리키는 작업부터 겹쳐 실행할 수 있다. 그 대신 GPU 안의 스케줄러와 카운터 대기, 자원 공유, 늘어난 코드의 비용이 든다.
          </p>
          <p>
            첫 기준은 한 커널이 하는 일의 크기다. 수백 µs 이상 걸리면 그래프로 호출 비용만 줄여도 충분할 수 있다. 배치 크기 1의 디코딩처럼 수 µs씩 걸린다면 합치는 방법을 시험할 만하다. 어디까지 합칠지는 비용을 더 따져 봐야 한다.
          </p>
          <p>
            둘째 기준은 합친 뒤 새로 드는 비용이다. 입력을 한꺼번에 읽는 프리필과 토큰을 차례로 만드는 디코딩은 병목이 다를 수 있다. 연산마다 레지스터나 공유 메모리 요구량도 다르다. 에이다 MK 연구진은 프리필은 기존 고처리량 경로에 두고 디코딩에 메가커널을 썼다.
            </p>
            <p>
            2026년 10월 논문 ‘One Megakernel is Not Enough’의 저자들은 모델과 배치 크기를 조합해 13가지를 시험했다. 가장 빠른 구성은 메가커널을 2~4개로 나누거나 기존 그래프를 그대로 쓰는 방식이었다. 한 개로 모두 합친 구성이 가장 빠른 조합은 없었다.
          </p>
        </div>


        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <ol>
            <li>연산별 커널이 충분히 길고 CPU 호출만 줄이면 될 때는 그래프로 재생한다.</li>
            <li>비슷한 짧은 작업이 많고 배정과 대기, 자원 공유에 드는 시간보다 경계를 없애 아끼는 시간이 더 길면 하나로 합친다.</li>
            <li>프리필과 디코딩이나 연산 묶음마다 필요한 자원이 크게 다르면 경계를 남겨 나누거나 두 방식을 함께 쓴다.</li>
          </ol>
          <p>
            경계 한 곳을 남길 때마다 호출과 마지막 블록 대기가 얼마나 늘어날지 센다. 그보다 동기화, 레지스터, 공유 메모리, 코드에서 줄어드는 손실이 크면 나누는 편이 낫다. 앞의 성능 수치는 모두 각 연구진의 보고다. 이 글에서 독립적으로 재현하지 않았다.
          </p>
          <p>
            메가커널도 그래프의 한 노드가 될 수 있다. MPK는 여러 GPU의 결과를 합쳐 나누는 올리듀스도 작업에 넣어 계산과 통신을 겹친다. 그래프에서 독립된 노드는 겹칠 수 있지만 완료를 기다리도록 연결한 커널 안쪽의 준비된 일부만 먼저 넘길 수는 없다. 하나로 합친 커널은 연산마다 달랐던 실행 설정을 그대로 유지하기 어렵다.
          </p>
          <p>
            <Link to="/cs/gpu/cuda-kernel-fusion#megakernel">커널 융합의 손익 계산</Link>에서는 여기서 살펴본 자원 비용과 호출 절감량을 함께 따져 본다. CPU가 호출을 제때 내지 못하는 현상은 호출 비용과 CPU·GPU 동기화를 다룬 글에서 이어진다.
          </p>
        </div>
        <ProgressiveDetail
          title="상주 커널과 메가커널은 어떻게 다를까?"
          preview="상주 커널에서는 블록이 자리를 지키며 대기열에서 여러 작업을 가져간다. 메가커널은 순전파의 여러 연산을 하나로 묶는다. 메가커널은 대개 상주 방식으로 실행하지만 상주 커널에는 연산이 하나뿐일 수도 있다."
        >
          <p>
            CUTLASS의 상주 행렬 곱셈에서는 SM 수에 맞춰 격자를 정하고 각 블록이 여러 타일을 처리한다. 연산은 한 종류라 레지스터와 공유 메모리를 행렬 곱셈에 맞출 수 있다. 반복할 때 대기열을 관리하고 종료하는 방법은{" "}
            <Link to="/cs/gpu/cuda-persistent-kernels#queue-progress">상주 커널 글</Link>에서 다룬다.
          </p>
          <p>
            MPK와 헤이지 리서치는 상주하는 블록에 행렬 곱셈, 어텐션, 정규화 같은 작업을 섞어 맡긴다. MPK에는 통신도 들어간다. 한 가지 연산을 반복할 때와 달리 여러 종류의 작업에 맞춰 레지스터 상한과 공유 메모리 페이지를 정하고 코드가 바뀔 때의 캐시 손실과 완료 신호 대기를 따져야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">어느 장치에서 누가 잰 값일까</h2>
        <ShortExplainer spec={PROOF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            MPK 저자들은 Qwen3-8B의 연산자 293개를 작업 13,867개로 나눴다. H100에서 실행용 SM 128개와 스케줄러 워프 16개를 뒀고, 작업별로 가장 큰 레지스터 요구량과 32KB 페이지를 썼다. 토큰당 14.5ms에서 12.5ms로 줄었다는 수치는 A100 결과다. 이 글에서 따로 재현하지 않았다.
          </p>
          <p>
            헤이지 리서치는 Llama-1B의 커널 약 100개, 호출당 2.1µs와 1.3µs, 약 213kB를 16KiB씩 13개로 나눈 사례를 보고했다. 카운터 배열과 명령 해석기를 쓴 메가커널의 H100 메모리 대역폭 사용률은 78%였고 기존 시스템은 50% 이하였다.
          </p>
          <p>
            L0 명령어 캐시 약 12KiB와 L1 128KiB는 볼타 V100에서 잰 값이다. 호퍼에 그대로 대입할 수 없다. 워프별 역할 분담과 이름을 붙인 배리어는 플래시어텐션 3 논문에, grid.sync()에 필요한 동시 상주 조건은 CUDA 프로그래밍 안내서에 나온다.
          </p>
          <p>
            프리필과 디코딩을 나눈 사례는 에이다 MK, 여러 곳에서 나눈 사례는 ‘One Megakernel is Not Enough’에서 가져왔다. 두 연구진이 2026년에 발표한 결과는 모델과 GPU, 평가 조건이 달라 수치를 직접 비교하지 않았다.
          </p>
          <p>
            레지스터 수 128개, 96개, 40개와 96+64+128의 예, 그림에 쓴 시간축은 계산을 보여 주기 위한 가정이다. 실제 레지스터 수는 ptxas의 -v 출력으로, 점유율은 엔사이트 컴퓨트로 확인한다.
          </p>
        </div>
        <div id="paper-mpk-megakernel-compiler" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Cheng, Zhang, Zhou et al. · MPK: A Compiler and Runtime for Mega-Kernelizing Tensor Programs (arXiv 2512.22219, 2025)"
            citeKey={1}
            href={MPK}
            type="paper"
          >
            텐서 프로그램을 SM 단위의 작업 그래프로 바꾼다. 상주 커널 안에서 작업자별 대기열과 이벤트를 써서 배정을 분산한다. 작업별 레지스터 요구량의 최댓값을 쓰고 공유 메모리는 페이지로 나눈다. Qwen3-8B의 연산자 293개와 지연 시간, 여러 조건에서 1.0~1.7배의 속도를 냈다는 수치는 저자들이 보고했다.
          </CitationBlock>
        </div>
        <div id="paper-hazy-no-bubbles" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Hazy Research · Look Ma, No Bubbles! Designing a Low-Latency Megakernel for Llama-1B (2025)"
            citeKey={2}
            href={HAZY}
          >
            연구진은 배치 크기 1에서 Llama-1B의 커널 약 100개를 하나로 합쳤다. 호출당 2.1µs와 그래프의 1.3µs를 직접 쟀다. 명령 해석기와 카운터 배열, 16KiB 페이지 13개를 썼다. H100에서 순전파가 1ms 미만이었고 대역폭 사용률은 78%였다고 보고했다.
          </CitationBlock>
        </div>
        <div id="paper-flashattention-3" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Shah, Bhattacharya, Dao et al. · FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision (2024)"
            citeKey={3}
            href={FA3}
            type="paper"
          >
            생산자와 소비자 워프 그룹의 역할을 구분하고 setmaxnreg로 두 그룹 사이의 레지스터 배정량을 바꾼다. 이름을 붙인 배리어로 두 소비자 그룹의 행렬 곱셈과 소프트맥스를 번갈아 실행한다. H100의 FP16 연산 이용률 75%는 저자들이 보고한 값이다.
          </CitationBlock>
        </div>
        <div id="paper-cuda-cooperative-groups" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · CUDA Programming Guide 13.4.2 · Cooperative Groups, Grid Synchronization"
            citeKey={4}
            href={GUIDE}
            type="code"
          >
            격자 전체를 동기화하려면 모든 블록이 함께 상주할 수 있어야 한다. cudaLaunchCooperativeKernel을 쓰고 cudaOccupancyMaxActiveBlocksPerMultiprocessor로 블록 수를 정한다. 같은 스트림에 잇달아 넣은 커널의 실행 순서와 앞선 쓰기가 보이는 조건도 확인할 수 있다.
          </CitationBlock>
        </div>
        <div id="paper-dissecting-volta" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Jia, Maggioni, Staiger, Scarpazza · Dissecting the NVIDIA Volta GPU Architecture via Microbenchmarking (2018)"
            citeKey={5}
            href={VOLTA}
            type="paper"
          >
            연구진은 FFMA 명령을 점점 더 많이 실행해 보며 캐시를 조사했다. 볼타에서는 스케줄러당 L0 명령어 캐시가 약 12KiB, SM당 L1이 128KiB였다. L2는 6,144KiB다. 이후 세대의 값은 여기서 확인하지 못했다.
          </CitationBlock>
        </div>
        <div id="paper-ada-mk" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Dong, Hu, Yu et al. · Ada-MK: Adaptive MegaKernel Optimization via Automated DAG-based Search for LLM Inference (2026)"
            citeKey={6}
            href={ADA_MK}
            type="paper"
          >
            실행 중의 분기 결정을 컴파일 단계로 옮겨 의존 관계를 나타낸 그래프를 미리 탐색한다. 텐서RT-LLM의 고처리량 프리필 경로와 저지연 디코딩 메가커널을 결합했다. L20에서의 성능은 저자들이 보고했고 이 글에서 재현하지 않았다.
          </CitationBlock>
        </div>
        <div id="paper-one-megakernel-not-enough" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Chatterjee, Joseph, Chauhan · One Megakernel is Not Enough: Predicting Where to Cut for Streaming Inference (2026)"
            citeKey={7}
            href={CUT_MK}
            type="paper"
          >
            기존 그래프의 실행 기록과 개별 커널의 성능 측정으로 나눌 자리를 고른다. 모델과 배치 크기를 조합한 13가지 실험에서는 메가커널 2~4개 또는 기존 실행 방식이 가장 빨랐다고 저자들이 보고했다. 다른 조건에서도 같은 결과가 나온다고 단정할 수 없다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          <Link to="/cs/gpu/cuda-persistent-kernels#queue-progress">상주 커널의 대기열과 종료 조건</Link>과{" "}
          <Link to="/cs/gpu/cuda-kernel-fusion#release-gate">커널 융합의 손익 계산</Link>에서 두 판단을 따로 살펴볼 수 있다.
        </p>
      </section>
    </div>
  );
}
