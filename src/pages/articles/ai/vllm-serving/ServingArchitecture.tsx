import ExplainedFormula from "@/components/ui/explained-formula";
import EngineBoundaryViz from "./viz/EngineBoundaryViz";
import ParallelLayoutViz from "./viz/ParallelLayoutViz";
import LatencyTimelineViz from "./viz/LatencyTimelineViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DEPLOY_SHORT, LIMITS_SHORT } from "./viz/sections.shorts";
const LATENCY_TERMS = [
  {
    symbol: "t_{queue}",
    name: "Queue time",
    description:
      "요청이 engine에 들어온 뒤 처음 scheduling될 때까지 기다린 시간이다.",
  },
  {
    symbol: "t_{prefill}",
    name: "Prefill time",
    description:
      "Prompt token을 처리해 첫 output token을 낼 준비를 마치기까지의 시간이다.",
  },
  {
    symbol: "TTFT",
    name: "Time to first token",
    description:
      "Client가 요청을 보낸 뒤 첫 output token을 받을 때까지의 시간이다.",
  },
  {
    symbol: "ITL_j",
    name: "Inter-token latency",
    description: "j번째 output token과 다음 output token 사이의 시간이다.",
  },
  {
    symbol: "N_{out}",
    name: "Output token 수",
    description: "요청이 끝날 때까지 실제로 생성해 stream한 token 수다.",
  },
  {
    symbol: "t_{front}",
    name: "입출력 전달 시간",
    description:
      "이 예에서 대기·초기 계산과 겹치지 않게 따로 센 접수·전달 시간이다.",
  },
  {
    symbol: "T_{E2E}",
    name: "마지막 token 수신까지의 시간",
    description: "같은 client 시계로 첫 요청부터 마지막 출력까지 잰다.",
  },
  {
    symbol: "TPOT",
    name: "첫 출력 이후 평균 간격",
    description: "출력이 둘 이상일 때 그 사이 간격의 평균이다.",
  },
] as const;

const PARALLEL_TERMS = [
  {
    symbol: "G",
    name: "총 worker GPU 수",
    description:
      "같은 deployment의 regular model-worker layout에 참여하는 GPU 수다.",
  },
  {
    symbol: "D_P",
    name: "Data-parallel replica 수",
    description:
      "독립 request batch와 KV pool을 가진 model replica의 개수다.",
  },
  {
    symbol: "T_P",
    name: "Tensor-parallel size",
    description: "각 layer의 weight와 계산을 함께 나누는 GPU 수다.",
  },
  {
    symbol: "P_P",
    name: "Pipeline-parallel size",
    description: "연속 layer 묶음을 서로 다른 stage에 배치한 개수다.",
  },
] as const;

const GOODPUT_TERMS = [
  {
    symbol: "y_r",
    name: "요청 r의 output token",
    description: "측정 구간에 완료된 요청 r이 생성한 token 수다.",
  },
  {
    symbol: String.raw`\mathbf{1}[SLO_r]`,
    name: "SLO 통과 indicator",
    description:
      "요청 r이 정해 둔 TTFT·ITL·E2E·오류율 기준을 모두 통과하면 1이다.",
  },
  {
    symbol: String.raw`\Delta t`,
    name: "측정 시간",
    description:
      "Warm-up과 종료 drain 규칙을 고정한 workload replay 구간이다.",
  },
] as const;

export default function ServingArchitecture() {
  return (
    <div className="space-y-16">
      <section
        id="latency-accounting"
        data-teach-level="5"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          9. A의 첫 출력 45ms와 전체 65ms 나눠 읽기
        </h2>
        <LatencyTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            A가 대기한 시간이 10ms, 입력을 처리한 시간이 30ms, 접수·전달에 든 나머지 시간이 5ms라고 하자. 서로 겹치지 않게 센 값이어서 첫 출력까지는 합쳐 45ms다. 앞에서 본 네 번의 계산 횟수만으로 이 시간을 어림한 것은 아니다. (가정)
          </p>
          <p>
            A의 출력은 3개다. 첫 출력 뒤의 두 간격이 8ms와 12ms라면 마지막 출력은 65ms에 도착하는데, 평균 간격은 10ms여도 두 번째 간격은 평균보다 길다. 첫 출력과 그 뒤의 진행을 따로 보는 까닭이 여기에 있다. (가정)
          </p>
          <p>
            흔히 묶음이 작은 decode에서는 매번 가중치와 KV를 읽는 비용이 두드러질 수 있고, 긴 prefill은 큰 행렬 계산을 만들 수 있다. 그래도 실제 병목은 모델·묶음 크기·장비·연산 구현을 놓고 확인해야지, 단계 이름만 보고 못 박지 않는다.
          </p>
        </div>
        <ExplainedFormula
          question="사용자가 느낀 지연이 queue·prefill·decode 가운데 어디에서 생겼는지 어떻게 나눌까?"
          idea={
            <>
              첫 token까지의 시간과 그 뒤 token 사이의 시간을 나눠 본다. TTFT가
              나빠졌다면 queue나 prefill부터 살피고, 첫 token은 빠른데 답 전체가
              느리다면 decode iteration의 ITL 분포를 확인하면 된다.
            </>
          }
          formula={String.raw`\begin{aligned}
TTFT &\approx t_{queue}+t_{prefill}+t_{front} \\
T_{E2E} &= TTFT+\sum_{j=1}^{N_{out}-1}ITL_j \\
TPOT &= \frac{T_{E2E}-TTFT}{(N_{out}-1)}
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
TTFT &\approx \underbrace{t_{queue}+t_{prefill}+t_{front}}_{\text{첫 token 전에 쓴 세 구간}} \\
T_{E2E} &= TTFT+\underbrace{\sum_{j=1}^{N_{out}-1}ITL_j}_{\text{decode 간격의 합}} \\
TPOT &= \underbrace{\frac{T_{E2E}-TTFT}{(N_{out}-1)}}_{\text{token당 평균 decode 간격}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}TTFT\\[8pt]\approx \underbrace{t_{queue}+t_{prefill}+t_{front}}_{\substack{\text{첫 token 전에}\\[2pt]\text{쓴 세 구간}}}\\[10pt]T_{E2E} = TTFT+\underbrace{\sum_{j=1}^{N_{out}-1}ITL_j}_{\substack{\text{decode 간격의}\\[2pt]\text{합}}}\\[10pt]TPOT = \underbrace{\frac{T_{E2E}-TTFT}{(N_{out}-1)}}_{\substack{\text{token당 평균}\\[2pt]\text{decode 간격}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`t_{queue}+t_{prefill}+t_{front}`,
              annotation: [
                "첫 token 전까지의 scheduler 대기와 prompt",
                "prefill, frontend 왕복을 더한 값이다.",
                "사례 A: 10+30+5=45ms. 나빠지면 queue·prefill부터",
              ],
            },
            {
              expression: String.raw`TTFT+\sum_{j=1}^{N_{out}-1}ITL_j`,
              annotation: [
                "첫 token 시각에 그 뒤 token 사이 간격 ITL을",
                "N_out−1개 더하면 답 전체 시간이 된다.",
                "사례 A: 45+8+12=65ms",
              ],
            },
            {
              expression: String.raw`\frac{T_{E2E}-TTFT}{(N_{out}-1)}`,
              annotation: [
                "E2E에서 TTFT를 뺀 decode 구간을 간격 수로",
                "나눈 평균 ITL이다. (65−45)/(3−1)=10ms인데",
                "실제 8ms와 12ms의 spike 차이는 가려진다",
              ],
            },
          ]}
          terms={LATENCY_TERMS}
          assumptions={[
            "Client·gateway·frontend 시간을 t_front에 넣을지 별도 span으로 잴지 먼저 정한다.",
            "Streaming response에 token timestamp가 있고 tokenizer·stop 처리 기준이 같아야 한다.",
            "TPOT는 N_out > 1일 때의 평균 간격이라서, 출력이 하나면 간격 평균은 정의되지 않는다. 또 p95 ITL spike나 burst 전송을 숨길 수 있으니 ITL histogram도 함께 본다.",
          ]}
          interpretation="사례 A는 TTFT=10+30+5=45ms, E2E=45+8+12=65ms, TPOT=(65−45)/(3−1)=10ms다. 평균 10ms만 적으면 실제 8ms와 12ms의 차이가 보이지 않는다. (가정)"
          title="온라인 generation latency의 분해"
        />
      </section>
      <section
        id="serving-architecture"
        data-teach-level="5"
        className="scroll-mt-20"
      >
        <span id="v1-boundary" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          10. GPU 배치와 조건을 지킨 처리량은 따로 센다
        </h2>
        <ShortExplainer spec={DEPLOY_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            요청 주소는 하나여도 뒤에는 frontend·engine core·executor·worker가 있다. 연결이 느린지, 대기열이 긴지, 작업자 사이 통신이나 실제 계산이 느린지는 관측 위치를 나눠야 알 수 있다. 그러려면 요청 식별자와 token 수, KV를 가진 쪽, 결과가 오가는 메시지를 같은 실행 기록으로 이어 두어야 한다.
          </p>
          <p>
            복제본 2개를 두고 각각 한 모델을 GPU 4개로 나누며 층 묶음은 1개라면 전체 GPU는 2×4×1=8개다. A·B·C를 서로 다른 복제본으로 보내면 대기열과 KV 저장 공간까지 달라지니, GPU를 늘린다는 말만으로는 이 배치를 설명할 수 없다. (가정)
          </p>
        </div>
        <EngineBoundaryViz />
        <div id="parallel-layout" className="scroll-mt-20">
          <ParallelLayoutViz />
          <ExplainedFormula
            question="Regular deployment에서 data·tensor·pipeline parallelism은 GPU 수와 어떻게 이어질까?"
            idea={
              <>
                replica 하나의 model을 TP×PP개 GPU에 올리고 그 replica를 DP개
                복제한다고 보면, 총 GPU 수는 세 축의 곱이다. 어느 축을 늘렸느냐에
                따라 request routing·collective traffic·pipeline bubble·KV
                locality가 다르게 움직인다.
              </>
            }
            formula={String.raw`G=D_P\times T_P\times P_P`}
            annotatedFormula={String.raw`G=\underbrace{D_P}_{\text{독립 replica 수}}\times\underbrace{T_P\times P_P}_{\text{replica 하나가 차지한 GPU}}`} mobileFormula={String.raw`G=\underbrace{D_P}_{\substack{\text{독립}\\[2pt]\text{replica 수}}}\times\underbrace{T_P\times P_P}_{\substack{\text{replica 하나가}\\[2pt]\text{차지한 GPU}}}`}
            operations={[
              {
                expression: String.raw`T_P\times P_P`,
                annotation: [
                  "model 하나를 layer 안에서 TP개로 쪼개고",
                  "layer 구간을 PP개로 나눠 놓은 replica 한 벌의",
                  "GPU 수다. TP=4, PP=1이면 4 GPU",
                ],
              },
              {
                expression: String.raw`D_P\times T_P\times P_P`,
                annotation: [
                  "그 replica를 DP개 복제하면 총 GPU 수가 나온다.",
                  "DP=2, TP=4, PP=1이면 8 GPU. TP를 늘리면",
                  "collective가, DP를 늘리면 queue·KV pool이 는다",
                ],
              },
            ]}
            terms={PARALLEL_TERMS}
            assumptions={[
              "모든 replica가 같은 TP·PP 크기를 쓰는 regular homogeneous layout이다.",
              "Expert parallel·context parallel·standby rank·disaggregated prefill 같은 추가 축은 표시하지 않았다.",
              "GPU 수가 식에 맞아도 model memory에 들어가는지, interconnect latency가 충분한지는 보장되지 않는다.",
            ]}
            interpretation="예를 들어 DP=2, TP=4, PP=1이면 4-GPU model replica 두 개로 총 8 GPU다. TP를 늘리면 request 하나가 layer를 지날 때마다 거치는 collective가 늘고, DP를 늘리면 독립 queue·KV pool이 늘어 routing이 중요해진다."
            title="Regular model-worker topology"
          />
        </div>
        <div id="serving-goodput" className="scroll-mt-20">
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              측정 구간 1초 동안 A·B·C가 출력 3·2·1 token을 끝냈고 B만 미리 정한 지연 조건을 어겼다고 하자. 총 6 token/s 가운데 조건을 지킨 양은 A와 C를 합친 4 token/s다. 여기서 정의하는 goodput은 token 단위이고, 요청 수를 분자에 두는 지표와는 구분한다. (가정)
            </p>
          </div>
          <ExplainedFormula
            question="처리량이 높아도 latency 기준을 어긴 결과는 어떻게 뺄까?"
            idea={
              <>
                측정 구간의 output token을 전부 더하지 않고, 미리 정한 SLO를
                통과한 요청의 token에만 1을 곱한다. SLO에는 workload에 맞는
                TTFT·ITL·E2E와 오류 조건을 함께 고정해 둔다.
              </>
            }
            formula={String.raw`\mathrm{Goodput}_{SLO}
=\frac{\sum_r y_r\,\mathbf{1}[SLO_r]}{\Delta t}`}
            annotatedFormula={String.raw`\mathrm{Goodput}_{SLO}
=\frac{\sum_r \underbrace{y_r}_{\text{요청 r의 token}}\,\underbrace{\mathbf{1}[SLO_r]}_{\text{SLO 통과면 1}}}{\underbrace{\Delta t}_{\text{측정 구간}}}`} mobileFormula={String.raw`\begin{gathered}\mathrm{Goodput}_{SLO}\\[8pt]=\frac{\sum_r \underbrace{y_r}_{\substack{\text{요청 r의}\\[2pt]\text{token}}}\,\underbrace{\mathbf{1}[SLO_r]}_{\substack{\text{SLO}\\[2pt]\text{통과면 1}}}}{\underbrace{\Delta t}_{\text{측정 구간}}}\end{gathered}`}
            operations={[
              {
                expression: String.raw`\sum_r y_r\,\mathbf{1}[SLO_r]`,
                annotation: [
                  "요청마다 output token 수에 SLO 통과 여부",
                  "(TTFT·ITL·E2E·오류 조건) 0/1을 곱해 더한다.",
                  "A·B·C가 3·2·1 token이고 B가 어기면 3+0+1=4",
                ],
              },
              {
                expression: String.raw`\frac{\sum_r y_r\,\mathbf{1}[SLO_r]}{\Delta t}`,
                annotation: [
                  "통과한 token만 측정 구간 길이로 나눈다.",
                  "1초 구간이면 goodput 4 token/s, raw",
                  "throughput 6 token/s와 따로 본다",
                ],
              },
            ]}
            terms={GOODPUT_TERMS}
            assumptions={[
              "SLO threshold와 workload distribution은 tuning 전에 고정한다.",
              "완료·취소·timeout·오류 요청을 넣는 규칙과 output-token counting 기준을 명시한다.",
              "Quality regression·비용·energy·운영 안정성은 goodput 밖에 따로 두는 guardrail이다.",
            ]}
            interpretation="1초 동안 A·B·C가 각각 3·2·1 token을 만들었는데 B만 미리 정한 지연 조건을 어겼다면, raw throughput은 6 token/s이고 여기서 정의한 token goodput은 (3+1)/1=4 token/s다. 요청/s 단위 지표와는 섞지 않는다. (가정)"
            title="SLO를 만족한 serving goodput"
          />
        </div>
      </section>
      <section
        id="serving-limits"
        data-teach-level="7"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          11. 배치가 가능해도 지연까지 좋다는 보장은 없다
        </h2>
        <ShortExplainer spec={LIMITS_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Token budget을 늘리면 긴 prefill이 더 많이 들어와 전체 처리량은 높아져도, 이미 답을 받고 있는 요청의 ITL은 나빠질 수 있다. 반대로 조각을 작게 잡으면 준비와 반복 비용이 늘 수 있다. 그러니 실제 입력·출력 길이와 도착 간격을 고정해 놓고, 첫 토큰까지 걸린 시간(TTFT)과 토큰 사이 간격(ITL)의 분포를 비교해 봐야 한다.
          </p>
          <p>
            KV가 모자라면 preemption과 재계산이 일어나 처리량이 떨어질 수 있다. 입력 재사용이나 후보 검증, 다른 종류의 기억을 쓰는 모델을 켜면 사례의 수량 계산부터 달라진다. 그래서 버전과 설정, 중단·시간 초과를 어떻게 셌는지를 함께 적어 둔다.
          </p>
          <p>
            지연 기준은 조정에 들어가기 전에 정한다. 요청별 임계값과 전체 집단의 p95 목표는 서로 다른 정의이므로, 여기의 goodput 식에 어떤 조건을 요청별로 적용했는지 밝혀야 한다. 품질·비용·전력·복구 가능성까지 이 처리량 식이 대신 판정해 주지는 않는다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            실행 선택은 <a href="/cs/ai/vllm-scheduler">Scheduler</a>, KV 할당은{" "}
            <a href="/cs/ai/vllm-paged-attention">PagedAttention</a>, 후보
            검증은 <a href="/cs/ai/vllm-spec-decode">Speculative Decoding</a>
            에서 이어서 다룬다.{" "}
            <a href="https://docs.vllm.ai/en/stable/usage/v1_guide/">
              vLLM V1 공식 가이드
            </a>
            의 최신 기능 범위는 배포 버전과 맞춰 확인한다.
          </p>
        </div>
      </section>
      <section
        id="prediction-questions"
        data-teach-level="review"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          12. 상한과 관측값을 바꾸면 무엇이 달라질까
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            두 번째 실행에서 A가 2 token을 쓰고 전체 예산이 4라면 B에 남은 예산은 얼마일까? 이 숫자만으로 B가 실행된다고 확정해도 될까? (답: 7절)
          </p>
          <p>
            A의 출력이 3개이고 TTFT=45ms, 뒤 간격이 8ms·12ms라면 전체 시간과 평균 간격은 각각 얼마일까? (답: 9절)
          </p>
          <p>
            메모리가 모자랄 때 항상 마지막 요청을 뺀다는 설명은, 고정한 원문의 어떤 경우와 어긋날까? (답: 8절)
          </p>
        </div>
      </section>
    </div>
  );
}
