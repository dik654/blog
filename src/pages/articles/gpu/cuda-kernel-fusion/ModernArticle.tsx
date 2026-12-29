import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHOICE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  FusionReleaseViz,
  FusionResourceViz,
  FusionShapeViz,
  FusionTrafficViz,
} from "./viz/FusionDecisionViz";
import FlashTileViz from "./viz/FlashTileViz";
import GraphVsFusionViz from "./viz/GraphVsFusionViz";
import LiveRangeViz from "./viz/LiveRangeViz";

const PRACTICES =
  "https://docs.nvidia.com/cuda/archive/13.4.2/cuda-c-best-practices-guide/index.html";
const FLASH_ATTENTION = "https://arxiv.org/abs/2205.14135";
const CUTLASS = "https://docs.nvidia.com/cutlass/4.8.1/overview.html";
const TRITON =
  "https://triton-lang.org/main/programming-guide/chapter-1/introduction.html";

export default function ModernCudaKernelFusionArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            중간 배열 두 개
          </p>
          <h2 className="break-keep text-3xl font-bold tracking-tight [text-wrap:balance]">
            커널 세 개를 하나로 합치면 중간값은 어디에 남을까
          </h2>
          <FusionTrafficViz />
        </header>
        <p data-teach-level="S" className="text-lg leading-8 text-foreground/90">
          크기가 <span className="whitespace-nowrap">32MiB인 FP16</span> 배열에 차례로 세 가지 계산을 한다. 각 값의 크기를 조정하고(scale), GELU를 적용한 뒤 정해진 범위로 제한한다(clamp). 셋을 따로 실행하면 계산이 끝날 때마다 GPU의 고대역폭 메모리(HBM)에 결과를 쓰고 다음 계산이 다시 읽는다.
        </p>
        <p data-teach-level="B">
          커널 하나가 32MiB를 읽고 같은 양을 쓴다. 세 번이면 요청한 양은 <strong>3 × (32 + 32) = 192MiB</strong>다. 세 계산을 한 커널에 넣고 같은 스레드가 중간값을 레지스터로 넘기면 처음 읽는 32MiB와 마지막에 쓰는 32MiB만 남는다. 이렇게 연산을 묶는 방법이 <strong>커널 융합</strong>이다.
        </p>
        <p data-teach-level="0">
          요청량은 64MiB로 줄었다. 그렇다면 128MiB를 아낀 만큼 빨라질까? 한꺼번에 더 많은 값을 들고 있으면 레지스터와 공유 메모리가 더 필요하다. 함께 실행할 수 있는 블록이 줄거나 레지스터 밖으로 값이 밀려날 수도 있다. 중간값을 넘겨서 얻는 이득이 추가 비용보다 큰 가장 작은 범위를 찾는다.
        </p>
        <TermBreakdown
          title="계산을 어디까지 묶고 얼마나 오래 실행할까"
          description="연산 몇 개를 연결할 때와 여러 단계를 통째로 묶을 때, 한 번 띄운 커널에 일을 계속 줄 때의 차이를 살핀다."
          items={[
            {
              term: "작은 커널 융합",
              description:
                "입력 모양과 스레드 배치가 비슷한 이웃 연산을 한 커널에 넣는다.",
              example:
                "편향을 더하고 GELU를 적용해 다른 값과 곱하면 중간 결과를 쓰고 읽는 양과 커널 호출 횟수를 줄일 수 있다.",
              boundary:
                "기준값과의 차이, 레지스터 수, 실제 전송량과 전체 실행 시간을 다시 잰다.",
            },
            {
              term: "메가커널",
              description:
                "성격이 다른 계산과 제어 단계의 실행 순서를 한 커널 안에서 정한다.",
              example:
                "행렬곱과 소프트맥스, 상위 K개 선택과 표본 추출을 한 커널에서 이어서 처리하는 구성을 생각할 수 있다.",
              boundary:
                "코드 길이만으로 구분할 수 없다. 각 단계에 필요한 값의 수명과 자원, 실행 구성을 한 커널 안에서 관리한다.",
            },
            {
              term: "지속 실행 커널",
              description:
                "커널을 오래 실행하면서 내부 작업자가 대기열에서 다음 일을 꺼낸다.",
              example:
                "호스트가 작은 커널을 수백 번 띄우던 일을 GPU에 남아 있는 작업자들이 차례로 꺼내 실행한다.",
              boundary:
                "메가커널에도 이 방식을 쓸 수 있다. 대기열에서 일을 꺼내는 규칙과 종료 조건은 별도로 정한다.",
            },
          ]}
        />
        <ContentBoundary article="cuda-kernel-fusion" />
      </section>

      <section id="small-fusion" data-teach-level="1" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            01 · 작은 융합
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            같은 원소를 이어서 계산할 때 무엇을 아낄까
          </h2>
          <FusionShapeViz />
        <p>
          편향을 더하고 활성화 함수를 적용한 뒤 잔차와 곱하는 계산은 같은 원소를 다룬다. 블록마다 맡을 범위와 데이터 배치도 비슷하다. 커널을 나누면 단계마다 출력 텐서를 썼다가 다시 읽지만 마무리 단계인 에필로그에 묶으면 중간값을 레지스터에 둔 채 계산을 이어 갈 수 있다.
        </p>
        <p>
          호출 횟수가 줄면 컴파일된 코드의 레지스터 수와 스필, 실제 DRAM 전송량을 확인한다. 스필은 레지스터에 다 담지 못한 값을 다른 메모리에 내보내는 일이다. 반올림 순서가 달라져도 정답이 허용 오차 안에 드는지 살핀다.
          </p><p>전체 추론이 100ms 걸릴 때 5µs를 아끼면 줄어든 비율은 0.005%다. 이 정도 차이라면 코드를 고치고 오류를 찾는 비용이 더 클 수도 있다.
        </p>
        <ExplainedFormula
          question="전체 실행 시간은 몇 퍼센트 줄었을까?"
          idea={
            <>
              줄인 시간과 원래 걸리던 시간을 같은 단위로 맞춘다. 두 값을 나눠 100을 곱하면 전체에서 줄어든 비율이 나온다.
            </>
          }
          mobileFormula={String.raw`G_{e2e}=100\frac{\Delta t}{T_{base}}`}
          formula={String.raw`G_{e2e}=100\,\Delta t/T_{base}`}
          annotatedFormula={String.raw`G_{e2e}=\underbrace{100}_{\text{백분율 변환}}\times\frac{\underbrace{\Delta t}_{\text{줄인 시간}}}{\underbrace{T_{base}}_{\text{기준 시간}}}`}
          operations={[
            {
              expression: String.raw`\Delta t/T_{base}`,
              annotation: ["절약한 시간을", "원래 걸리던 전체 시간으로 나눈다."],
            },
            {
              expression: String.raw`100(\Delta t/T_{base})`,
              annotation: ["두 시간의 비율에", "100을 곱해 백분율로 바꾼다."],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\Delta t`,
              name: "절약한 시간",
              description: "커널을 합친 뒤 전체 실행 시간에서 줄어든 양이다.",
            },
            {
              symbol: "T_{base}",
              name: "기준 시간",
              description: "같은 일을 원래 방식으로 처음부터 끝까지 처리한 시간이다.",
            },
            {
              symbol: "G_{e2e}",
              name: "절감률",
              description: "원래 걸리던 전체 시간에서 몇 퍼센트를 줄였는지 나타낸다.",
            },
          ]}
          assumptions={[
            "두 방식에 같은 일을 맡긴다. 정답 기준과 시간을 재는 구간도 맞춘다.",
            "Δt와 T_base의 시간 단위를 같게 맞춘다.",
          ]}
          interpretation="5µs는 0.005ms다. 100ms에서 이만큼 줄었다면 절감률은 0.005%다. 3~5µs짜리 커널도 수천 번 반복하면 전체에서 차지하는 비중이 커질 수 있다."
        />
        <div id="fusion-shapes" className="space-y-4">
          <h3 className="break-keep text-lg font-bold [text-wrap:balance]">
            같은 값을 넘기는지 독립적인 일을 묶는지 살핀다
          </h3>
          <p>
            앞 연산이 만든 값을 다음 연산이 받으면 중간 배열의 왕복을 줄일 수 있다. 행렬곱의 에필로그에 계산을 붙여도 출력의 왕복을 줄인다. 서로 독립인 일을 나란히 묶을 때는 호출 횟수와 연산 장치에 남는 자리가 얼마나 줄어드는지를 본다.
          </p>
          <TermBreakdown
            title="세 가지 융합에서 줄어드는 비용"
            description="연산 사이의 의존 관계를 확인하면 어떤 비용을 줄일지 알 수 있다."
            items={[
              {
                term: "수직 융합",
                description:
                  "앞에서 만든 값을 레지스터나 공유 메모리로 넘긴다. 크기가 B바이트로 같은 배열을 k개 연산에 이어 쓰면 중간 왕복 2(k−1)B바이트를 줄일 수 있다.",
                example:
                  "32MiB 배열을 세 번 처리할 때 따로 실행하면 192MiB를 요청한다. 한 커널로 묶으면 처음 읽고 마지막에 쓰는 64MiB가 남는다.",
                boundary:
                  "이웃한 원소의 값을 모으는 축약 연산이 끼면 공유 메모리와 동기화가 필요할 수 있다. 블록 사이에서 합친다면 그리드 동기화나 별도 커널도 검토한다.",
              },
              {
                term: "수평 융합",
                description:
                  "독립적인 연산을 한 그리드에 나란히 배치한다. 호출 횟수를 줄이고 작은 커널로는 다 쓰지 못한 SM을 활용한다.",
                example:
                  "작은 배치의 행렬곱 N개를 그룹 행렬곱 하나로 묶으면 각자 할 계산은 같아도 호출은 N번에서 한 번으로 줄어든다.",
                boundary:
                  "각 연산이 읽고 쓰는 양은 거의 그대로다. 호출 비용과 점유율이 달라지는지 확인한다.",
              },
              {
                term: "에필로그 융합",
                description:
                  "행렬곱의 주 반복문이 끝나고 누산값이 레지스터에 있을 때 편향과 활성화 함수를 적용한 뒤 한 번만 쓴다.",
                example:
                  "4,096 × 4,096 FP16 행렬에 편향을 더하고 GELU를 적용하는 커널을 따로 띄우면 32MiB씩 읽고 쓴다. 3.35TB/s라면 64MiB를 옮기는 데만 약 20µs다. 에필로그에 붙이면 추가 왕복 64MiB가 사라진다.",
                boundary:
                  "행마다 소프트맥스를 구할 때처럼 이웃 원소나 다른 행이 필요하면 각자 가진 누산값만으로는 계산을 끝낼 수 없다.",
              },
            ]}
          />
        </div>
      </section>

      <section id="megakernel" data-teach-level="2" className="space-y-6">
          <p className="text-sm font-semibold text-primary">02 · 메가커널</p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            레지스터가 더 필요하면 몇 블록까지 함께 일할 수 있을까
          </h2>
          <LiveRangeViz />
        <p>
          여러 단계를 합치면 A의 출력이 아직 필요한 동안 B와 C의 임시 값도 보관해야 한다. 스레드마다 레지스터를 더 쓰거나 블록마다 공유 메모리를 더 쓰면 함께 머무는 워프가 줄고 스필이 생길 수 있다. 명령이 차지하는 공간과 의존 관계, 분기와 동기화 비용도 커질 수 있다.
        </p>
        <p>
          행렬곱과 소프트맥스, 상위 K개 선택과 표본 추출에는 알맞은 블록 크기와 워프의 역할, 공유 메모리 배치가 서로 다를 수 있다. 하나로 묶으면 단계마다 따로 고르던 실행 조건을 포기해야 한다. 스필이 없어도 점유율이 낮아지고 바로 명령을 낼 수 있는 워프가 줄어 느려질 수 있다.
        </p>
        <p>
          SM 하나에 레지스터가 65,536개 있고 블록에 스레드가 256개라고 하자. 스레드당 32개를 쓰면 한 블록에 8,192개가 든다. SM에 <span className="whitespace-nowrap">65,536 ÷ 8,192 = 8</span>이므로 블록 8개를 올릴 수 있다.
          </p><p>스레드당 72개라면 블록 하나에 18,432개가 필요하다. 이때는 <span className="whitespace-nowrap">65,536 ÷ 18,432</span>의 몫인 3개가 상한이다. 여기까지는 레지스터만 셌다. 실제로는 자원을 배정하는 단위와 워프 수, 공유 메모리와 GPU 세대의 제한도 받는다.
        </p>
        <FusionResourceViz />
        <ExplainedFormula
          question="합친 뒤 줄어든 시간과 새로 드는 시간은 어떻게 비교할까?"
          idea={
            <>
              줄어든 호출 시간과 HBM을 오가던 시간을 더한다. 점유율이 낮아지고 스필과 분기, 일정 조정에 새로 드는 시간을 뺀다.
            </>
          }
          mobileFormula={String.raw`\begin{aligned}G_L&=(N_L-1)t_L\\C_R&=T_{occ}+T_{spill}\\&\quad+T_{div}+T_{sched}\\\Delta T&=G_L+T_{HBM,saved}\\&\quad-C_R\end{aligned}`}
          formula={String.raw`\begin{aligned}G_L&=(N_L-1)t_L\\C_R&=T_{occ}+T_{spill}+T_{div}+T_{sched}\\\Delta T&=G_L+T_{HBM,saved}-C_R\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}G_L&=\underbrace{(N_L-1)}_{\text{줄인 호출 수}}\underbrace{t_L}_{\text{한 번의 시간}}\\[3pt]C_R&=\underbrace{T_{occ}+T_{spill}}_{\text{점유율과 스필}}+\underbrace{T_{div}+T_{sched}}_{\text{분기와 배정}}\\[3pt]\Delta T&=\underbrace{G_L+T_{HBM,saved}}_{\text{줄인 시간}}-\underbrace{C_R}_{\text{새로 낸 비용}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`(N_L-1)t_L`,
              annotation: [
                "줄어든 호출 횟수에",
                "한 번 호출하는 비용을 곱한다.",
              ],
            },
            {
              expression: String.raw`T_{occ}+T_{spill}+T_{div}+T_{sched}`,
              annotation: [
                "커널을 합친 뒤 더 드는",
                "자원 사용 시간과 실행 제어 시간을 더한다.",
              ],
            },
            {
              expression: String.raw`G_L+T_{HBM,saved}-C_R`,
              annotation: [
                "호출과 HBM 전송에서 아낀 시간에서",
                "새로 든 비용을 뺀다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: "N_L",
              name: "기존 호출 수",
              description: "커널을 합치기 전의 연속 호출 횟수다.",
            },
            {
              symbol: "t_L",
              name: "호출 비용",
              description:
                "같은 작업에서 관찰한 커널 호출과 의존 관계 처리 비용이다.",
            },
            {
              symbol: "T_{HBM,saved}",
              name: "줄인 전송 시간",
              description: "중간값을 옮기지 않아 줄어든 시간이다.",
            },
            {
              symbol: "T_{occ}",
              name: "점유율 감소",
              description:
                "레지스터와 공유 메모리 사용량이 늘어 대기 시간을 다른 일로 메우지 못한 비용이다.",
            },
            {
              symbol: "T_{spill}",
              name: "스필 비용",
              description: "로컬 메모리에 읽고 쓰는 일과 그에 따른 캐시와 DRAM 전송에 드는 시간이다.",
            },
            {
              symbol: "T_{div}",
              name: "분기 비용",
              description: "같은 워프가 서로 다른 경로를 차례로 실행하는 비용이다.",
            },
            {
              symbol: "T_{sched}",
              name: "배정 비용",
              description: "단계별로 실행 방식과 자원을 따로 정할 수 없어 생기는 비용이다.",
            },
          ]}
          assumptions={[
            "이 식은 같은 작업에서 무엇을 측정할지 정리한다. 항목별 비용은 서로 겹칠 수 있어서 식만으로 실행 시간을 예측하기 어렵다.",
            "정답과 허용 오차, 어느 출력까지 포함할지를 똑같이 정한다.",
          ]}
          interpretation="ΔT가 양수로 보여도 프로파일러를 끄고 처음부터 끝까지 여러 번 재서 확인한다. 큰 계산이 전체 시간을 좌우하면 자원을 더 쓴 손해가 호출을 줄여 얻은 이득보다 클 수 있다."
        />
        <p>
          레지스터 수와 동시에 올릴 수 있는 블록 수, 스필의 관계는
          <a
            className="ml-1 text-primary hover:underline"
            href="/cs/gpu/cuda-register-pressure"
          >
            레지스터 부담
          </a>
          에서 다룬다. 여기서는 그 값에 따라 연산을 어디까지 묶을지 정한다.
        </p>
      </section>

      <section id="flash-attention" data-teach-level="3" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            03 · 타일의 크기
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            플래시어텐션은 큰 행렬을 통째로 저장하지 않고 계산한다
          </h2>
          <FlashTileViz />
        <p>
          어텐션을 단순하게 구현하면 QKᵀ를 구하고 소프트맥스를 적용한 뒤 확률 행렬 P에 V를 곱하는 사이에 큰 행렬을 HBM에 쓴다. 플래시어텐션은 Q와 K, V를 작은 타일로 나눠 칩 안의 메모리에 둔다. 타일을 읽을 때마다 소프트맥스에 필요한 값을 갱신하고 V를 곱해 더한다.
        </p>
        <p>
          이렇게 온라인 소프트맥스를 쓰면 원래 어텐션이 계산하는 값을 유지하면서 전체 행렬을 HBM에 썼다가 읽는 일을 피할 수 있다.
        </p>
        <p>
          어디까지 묶을지는 칩 안에 담을 수 있는 타일의 크기와 레지스터, 공유 메모리, 워프의 역할과 점유율에 달렸다. 대규모 언어 모델에서도 행렬곱과 에필로그, 정규화와 원소별 계산, 양자화와 역양자화 등 먼저 묶어 볼 만한 범위는 작다.
        </p>
        <div id="paper-flashattention-io-fusion">
          <CitationBlock
            type="paper"
            citeKey={1}
            source="FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness"
            href={FLASH_ATTENTION}
          >
            <p>
              어텐션 행렬 전체를 저장하면 HBM과 칩 내부 사이에 많은 값이 오간다.
            </p>
            <p>
              논문은 타일과 온라인 소프트맥스로 어텐션의 계산을 유지하면서 HBM 접근을 줄인다.
            </p>
            <p>
              논문의 메모리 계층 모형과 어텐션 정의, 실험한 GPU와 입력 크기를 전제로 한다.
            </p>
            <p>
              알고리즘과 실험에서 확인할 수 있는 범위는 어텐션 안에서 타일을 배정하는 방식과 입출력 복잡도다.
            </p>
            <p>
              모델 전체를 메가커널 하나로 묶어도 같은 효과가 날지는 따로 확인해야 한다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="kernel-stack" data-teach-level="4" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            04 · 구현 도구
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            어느 부분을 직접 정하고 어디까지 컴파일러에 맡길까
          </h2>
          <ShortExplainer spec={CHOICE} />
        <p>
          어디까지 묶을지 정했다면 이제 그 계산을 어떻게 표현할지 고른다. CUDA C++에서는 스레드가 맡을 일과 공유 메모리 사용법, 동기화 시점을 직접 정한다.
        </p>
        <p>
          CUTLASS는 행렬곱의 주 반복문과 에필로그를 재사용할 수 있는 부품으로 조립한다. 4.8.1판 문서는 CUDA C++와 파이썬에서 쓰는 CuTe DSL을 함께 설명한다. CuTe의 레이아웃과 텐서, 하드웨어 명령의 단위인 아톰으로 축의 크기와 간격, 스레드마다 담당할 값을 나타낸다.
          </p><p>트라이턴에서는 프로그램 하나가 값의 묶음을 맡도록 작성한다. 컴파일러가 묶음 사이에서 데이터가 흐르는 방식을 보고 실행 순서를 정하며 장치가 실행할 명령으로 바꾸는 일도 상당 부분 맡는다.
        </p>
        <TermBreakdown
          title="도구별로 직접 정할 부분"
          description="같은 알고리즘도 GPU와 입력 크기, 자료형이 달라지면 유리한 구현 방식이 달라질 수 있다."
          items={[
            {
              term: "CUTLASS 컬렉티브",
              description:
                "타일 크기와 복사 방법, 행렬 곱셈과 누산(MMA) 규칙에 맞춰 주 반복문과 에필로그를 조합한다.",
              example:
                "호퍼의 행렬곱 주 반복문에서 TMA로 입력을 미리 받고 에필로그에서 활성화 함수를 적용한다.",
              boundary:
                "주로 선형대수 연산을 조합한다. 임의의 제어 흐름을 자동으로 처리하지는 않는다.",
            },
            {
              term: "CuTe 레이아웃과 아톰",
              description:
                "논리 좌표를 메모리 위치와 그 값을 맡을 스레드에 연결한다.",
              example:
                "TiledCopy와 TiledMMA로 전역 메모리의 값을 공유 메모리로 옮기고 레지스터에 담거나 MMA로 계산할 순서를 정한다.",
              boundary:
                "위치와 실행을 직접 정할수록 값의 수명과 배리어 신호가 올바른지 더 세심히 확인해야 한다.",
            },
            {
              term: "트라이턴 프로그램",
              description:
                "프로그램 번호마다 맡을 다차원 블록과 마스크를 적용할 읽기와 쓰기, 값을 모으는 연산을 표현한다.",
              example:
                "정규화 커널에 다른 연산을 묶고 BLOCK_SIZE와 num_warps를 바꿔 가며 시간을 재서 구성을 고른다.",
              boundary:
                "파이썬 문법을 써도 다른 장치에서 실행되는지, 생성된 코드가 효율적인지는 직접 살핀다.",
            },
          ]}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <div id="paper-cutlass-stack">
            <CitationBlock
              type="code"
              citeKey={2}
              source="NVIDIA CUTLASS documentation · Overview"
              href={CUTLASS}
            >
              <p>
                CUTLASS가 행렬곱을 계층별로 구성하는 방식과 CuTe의 레이아웃, 텐서, 하드웨어 아톰의 역할을 설명한다.
              </p>
              <p>
                어느 컬렉티브와 타일이 가장 빠른지는 GPU와 입력 크기에 따라 달라진다.
              </p>
            </CitationBlock>
          </div>
          <div id="paper-triton-stack">
            <CitationBlock
              type="code"
              citeKey={3}
              source="Triton programming guide · Introduction"
              href={TRITON}
            >
              <p>
                CUDA에서 스레드별로 값을 다루는 방식과 트라이턴에서 프로그램별로 묶음을 다루는 방식을 비교한다. 컴파일러가 실행 순서를 정하는 과정도 설명한다.
              </p>
              <p>
                DSL을 쓴 코드가 직접 작성한 CUDA나 CUTLASS보다 빠른지, 다른 실행 환경에도 옮길 수 있는지는 각각 확인해야 한다.
              </p>
            </CitationBlock>
          </div>
        </div>
      </section>

      <section id="release-gate" data-teach-level="5" className="space-y-6">
          <p className="text-sm font-semibold text-primary">
            05 · 적용 전 확인
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            정답이 맞는 세 구현을 같은 조건에서 비교한다
          </h2>
          <FusionReleaseViz />
        <p>
          커널을 따로 실행한 경우와 일부만 합친 경우, 메가커널을 만든 경우를 비교한다. 먼저 같은 기준값에서 허용 오차를 지킨 후보만 남긴다. GPU와 컴파일러, 입력 크기를 고정하고 다음 값을 기록한다.
        </p>
        <ul className="space-y-3 pl-5 text-sm leading-7">
          <li>
            예열 뒤 <strong>전체 실행 시간</strong>의 중앙값과 95백분위(p95), 개별 커널의 실행 시간을 잰다.
          </li>
          <li>
            <strong>저장 공간</strong>은 스레드당 레지스터 수와 스필 바이트 수, 블록당 공유 메모리 크기로 비교한다.
          </li>
          <li>
            SM에 올라간 워프 중 <strong>바로 명령을 낼 수 있는 워프</strong>가 몇 개인지, 분기는 얼마나 갈리는지 확인한다.
          </li>
          <li>
            <strong>데이터 이동</strong>은 요청량과 실제 전송량을 구분하고 캐시와 DRAM에서 각각 어떤 변화가 있었는지 본다.
          </li>
        </ul>
        <p>
          입력 크기나 배치 크기, 시퀀스 길이에 따라 오히려 느려진 구간이 있으면 기존 구현으로 되돌리거나 더 적은 연산만 묶는다.
        </p>
        <p>
          커널을 계속 띄워 둔 채 일을 주는 방식은
          <a
            className="ml-1 text-primary hover:underline"
            href="/cs/gpu/cuda-persistent-kernels"
          >
            지속 실행 커널
          </a>
          에서 더 살펴본다.
        </p>
        <GraphVsFusionViz />
        <p>
          커널 융합은 중간값이 HBM을 오가는 양을 줄여 GPU 실행 시간을 아낄 수 있다. CUDA 그래프는 짧은 커널을 여럿 띄울 때 CPU가 매번 실행을 요청하는 비용을 줄인다.
        </p>
        <p>
          두 방법을 함께 쓸 수도 있다. 먼저 커널을 합치고 남은 작업을 그래프로 만들어 반복 실행하면 CPU가 제출하는 비용도 줄어든다. 그래프를 기록하고 실행할 형태로 준비한 뒤 재생하는 과정은{" "}
          <a
            className="text-primary hover:underline"
            href="/cs/ai/cuda-graph-capture"
          >
            CUDA 그래프
          </a>
          에서 다룬다.
        </p>
        <div id="paper-cuda-graphs-vs-fusion">
          <CitationBlock
            type="code"
            citeKey={4}
            source="NVIDIA CUDA Programming Guide · CUDA Graphs"
            href="https://docs.nvidia.com/cuda/cuda-programming-guide/04-special-topics/cuda-graphs.html"
          >
            <p>
              짧은 커널을 많이 실행하면 CPU가 실행 요청을 제출하는 시간이 전체에서 큰 비중을 차지할 수 있다.
            </p>
            <p>
              CUDA는 그래프를 정의하는 일과 실행하는 일을 나눈다. 그래프를 실행할 형태로 만들 때 한 번 준비해 두면 매번 적은 비용으로 다시 실행할 수 있다.
            </p>
            <p>
              이 예에서는 같은 작업을 반복하고 그래프에 기록한 부분의 연결 구조와 주소를 고정한다.
            </p>
            <p>
              문서는 CPU에 드는 호출 비용을 줄이는 방법과 같은 작업을 그래프로 반복하는 원리를 설명한다.
            </p>
            <p>
              그래프를 재생해도 커널 사이의 HBM 전송이나 GPU 실행 시간이 저절로 줄어들지는 않는다.
            </p>
          </CitationBlock>
        </div>
        <div id="paper-cuda-fusion-measurement">
          <CitationBlock
            type="code"
            citeKey={5}
            source="NVIDIA CUDA C++ Best Practices Guide 13.4"
            href={PRACTICES}
          >
            <p>
              최적화 후보를 고르려면 정답이 맞는지 확인한 뒤 실행 시간과 유효 대역폭을 반복해서 재야 한다.
            </p>
            <p>
              안내서는 평가, 병렬화, 최적화, 배포를 반복하는 APOD 절차와 유효 대역폭 계산, 기준값 비교를 다룬다.
            </p>
            <p>
              CUDA 13.4의 지표 정의를 따른다. 작업과 대상 장치, 정밀도는 고정한다.
            </p>
            <p>
              이 문서에서는 CUDA 코드를 최적화할 때 무엇을 어떻게 잴지 확인할 수 있다.
            </p>
            <p>
              특정 융합 방식이나 블록 구성으로 얼마나 빨라질지는 직접 측정해야 한다.
            </p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
