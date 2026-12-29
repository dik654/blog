import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  CfdCaseViz,
  CfdGpuMappingViz,
  CfdVerificationViz,
  FiniteVolumePipelineViz,
} from "./viz/CfdPipelineViz";
import CflReachViz from "./viz/CflReachViz";
import ConvergenceOrderViz from "./viz/ConvergenceOrderViz";
import FaceGatherViz from "./viz/FaceGatherViz";
import HaloOverlapViz from "./viz/HaloOverlapViz";

const NASA_NAVIER_STOKES =
  "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/navier-strokes-equation/";
const OPENFOAM_GUIDES = "https://openfoam.org/guides/";
const NASA_LAVA = "https://www.nas.nasa.gov/LAVA/introduction/";
const NASA_VERIFICATION =
  "https://www.grc.nasa.gov/www/wind/valid/tutorial/verassess.html";

export default function ModernCfdFiniteVolumeGpuArticle() {
  return (
    <article className="space-y-14">
      <section id="conservation" data-teach-level="S" className="space-y-6">
        <span id="overview" className="block scroll-mt-20" aria-hidden="true" />
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            양끝이 막힌 관을 네 칸으로 나눈다
          </p>
          <h2 className="break-keep text-3xl font-bold tracking-tight [text-wrap:balance]">
            두 번째 칸에서 빠진 질량은 어디로 갈까
          </h2>
          <CfdCaseViz />
        </header>
        <p className="text-lg leading-8 text-foreground/90">
          길이 1cm, 단면적 1m²인 칸 네 개가 일렬로 이어진 관이 있다. 양끝은 닫혀 있다. 둘째 칸에서 셋째 칸으로 초당 5kg씩 10µs 동안 흘렀다면 둘째 칸이 잃은 질량과 셋째 칸이 얻은 질량은 같아야 한다.
        </p>
        <p data-teach-level="B">
          전산유체역학(CFD)에서는 이런 칸을 셀이라 부른다. 두 셀이 맞닿은 면을 지난 양을 한쪽에서 빼고 다른 쪽에 더하면 관 전체의 질량은 그대로다. 모든 면을 지난 양을 셀마다 모아 다음 상태를 구한다. 한 번에 파동이 너무 멀리 가지 않도록 시간 간격을 정하고 계산을 반복한다.
        </p>
        <p data-teach-level="0">
          옮겨 간 질량은 5kg/s에 10µs를 곱한 0.00005kg(5×10⁻⁵kg)이다. 셀의 부피 0.01m³로 나누면 둘째 칸의 밀도는 0.005kg/m³ 줄고 셋째 칸은 그만큼 늘어난다.
          </p>
          <p>
          유속이 30m/s이고 음속이 330m/s일 때 파동이 한 번에 셀 길이의 절반까지만 가게 하자. 목표 쿠랑수(CFL)를 0.5로 둔 셈이다. 시간 간격의 상한은 약 13.9µs다. 10µs씩 계산하면 유체가 흐르는 1ms를 따라가는 데 100번이 필요하다.
        </p>
        <p data-teach-level="1">
          질량과 함께 운동량, 에너지까지 보존하는 식을 세우면 보존형 나비에·스토크스 방정식이 된다. 셀마다 경계를 지나는 양으로 변화를 구하는 방법이 유한체적법이다.
          </p>
          <p>
          어떤 물리량이 단위 시간에 단위 면적을 통과하는 양을 플럭스라고 한다. 물리 플럭스 식이나 난류를 근사하는 모형을 바꾸면 풀려는 물리 문제가 달라질 수 있다. 같은 면의 값을 더 연속적으로 읽게 배열만 바꾼다면 기존 이산식을 유지하면서 실행 속도를 개선할 수 있다.
        </p>
        <ExplainedFormula
          question="한 영역에 든 양은 무엇 때문에 달라질까?"
          idea={
            <>
              고정한 영역에서 저장량의 시간 변화율에 경계를 통해 밖으로 나가는 순유량을 더하면 안에서 새로 생기는 양의 비율과 같다.
            </>
          }
          mobileFormula={"\\begin{aligned}&\\frac{d}{dt}\\int_{\\Omega}U\\,dV\\\\&+\\oint_{\\partial\\Omega}\\mathbf F(U,\\nabla U)\\cdot\\mathbf n\\,dA\\\\&=\\int_{\\Omega}S\\,dV\\end{aligned}"}
          formula={String.raw`\frac{d}{dt}\int_{\Omega}U\,dV+\oint_{\partial\Omega}\mathbf F(U,\nabla U)\cdot\mathbf n\,dA=\int_{\Omega}S\,dV`}
          annotatedFormula={String.raw`\underbrace{\frac{d}{dt}\int_{\Omega}U\,dV}_{\text{영역 안의 변화율}}+\underbrace{\oint_{\partial\Omega}\mathbf F\cdot\mathbf n\,dA}_{\text{경계의 순유량}}=\underbrace{\int_{\Omega}S\,dV}_{\text{영역 안의 생성률}}`}
          operations={[
            {
              expression: String.raw`\int_{\Omega}U\,dV`,
              annotation: ["고정한 영역에서", "질량, 운동량, 에너지를 각각 적분한다."],
            },
            {
              expression: String.raw`\oint_{\partial\Omega}\mathbf F\cdot\mathbf n\,dA`,
              annotation: ["모든 경계면에서", "바깥으로 나가는 양을 부호에 맞춰 더한다."],
            },
          ]}
          terms={[
            {
              symbol: "U",
              name: "보존 변수",
              description: "질량 밀도 ρ, 운동량 밀도 ρu, 총에너지 밀도 ρE를 한데 모은다.",
            },
            {
              symbol: "F",
              name: "물리 플럭스",
              description: "유동을 따라 옮겨 가는 양과 점성이나 확산으로 옮겨 가는 양을 포함한다.",
            },
            {
              symbol: "n",
              name: "바깥쪽 법선",
              description: "경계면에 수직이고 영역 바깥을 향하는 길이 1의 벡터다.",
            },
            {
              symbol: "S",
              name: "생성항",
              description: "체적력이나 반응처럼 영역 안에서 물리량을 바꾸는 효과를 나타낸다.",
            },
          ]}
          assumptions={[
            "유체를 연속체로 보는 모형과 계산할 영역의 경계를 정했다.",
            "보존 변수와 물질의 상태를 나타내는 관계식이 해당 유동 조건에 맞는다.",
          ]}
          interpretation="닫힌 영역에서 생성항과 바깥 경계를 지나는 순유량이 모두 0이면 전체 보존량은 그대로다. 이산식에서도 내부 면의 플럭스를 양쪽 셀에 같은 크기와 반대 부호로 써야 서로 지워진다."
        />
        <div id="paper-nasa-navier-stokes">
          <CitationBlock
            type="paper"
            citeKey={1}
            source="NASA Glenn · Navier–Stokes Equation"
            href={NASA_NAVIER_STOKES}
          >
            <p>
              <strong>NASA 글렌 연구센터</strong>는 나비에·스토크스 방정식이 질량과 운동량, 에너지의 보존식으로 구성되며 전산유체역학에서 이를 수치로 근사한다고 설명한다.
            </p>
            <p>
              <strong>적용 범위</strong>는 유동 조건에 따라 달라진다. 한 가지 난류 모형이나 이산화 방법, 계산 프로그램이 모든 조건에서 타당하다고 볼 수 없다.
            </p>
          </CitationBlock>
        </div>
        <ContentBoundary article="cfd-finite-volume-gpu" />
      </section>

      <section id="finite-volume" data-teach-level="2" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            01 · 유한체적법
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            같은 면을 지난 양을 한쪽에서 빼고 다른 쪽에 더한다
          </h2>
          <FiniteVolumePipelineViz />
        </header>
        <p>
          유한체적법은 각 셀에서 보존식을 적분한다. 가우스 정리를 쓰면 영역 안에서 발산을 적분한 값을 경계면마다 플럭스를 적분해 더한 값으로 바꿀 수 있다.
          </p>
          <p>
          둘째 칸에서 셋째 칸으로 향하는 방향을 정해 두자. 이 면의 기준 셀은 둘째 칸이고 이웃 셀은 셋째 칸이다. 면에서 근사한 플럭스를 둘째 칸에서 빼고 셋째 칸에 더한다. 셀별로 계산해도 내부에서 옮겨 간 양은 전체를 더할 때 서로 지워진다.
        </p>
        <ExplainedFormula
          question="셀 i의 다음 상태는 어떻게 구할까?"
          idea={
            <>
              각 면을 통과한 양과 셀 안에서 생긴 양을 시간 간격 Δt 동안의 변화량으로 바꿔 이전 상태에 더한다.
            </>
          }
          mobileFormula={"\\begin{aligned}U_i^{n+1}&=U_i^n\\\\&-\\frac{\\Delta t}{V_i}\\sum_{f\\in\\partial i}\\widehat F_f A_f\\\\&+\\Delta t\\,S_i\\end{aligned}"}
          formula={String.raw`U_i^{n+1}=U_i^n-\frac{\Delta t}{V_i}\sum_{f\in\partial i}\widehat F_f A_f+\Delta t\,S_i`}
          annotatedFormula={String.raw`U_i^{n+1}=\underbrace{U_i^n}_{\text{이전 상태}}-\underbrace{\frac{\Delta t}{V_i}\sum_f\widehat F_fA_f}_{\text{경계를 지나는 양}}+\underbrace{\Delta tS_i}_{\text{생성량}}`}
          operations={[
            {
              expression: String.raw`\sum_f\widehat F_fA_f`,
              annotation: ["셀의 각 면에서", "수치 플럭스에 면적을 곱하고 바깥 방향을 양으로 두어 합한다."],
            },
            {
              expression: String.raw`\frac{\Delta t}{V_i}\sum_f\widehat F_fA_f`,
              annotation: ["면별로 합한 값에", "시간 간격을 곱하고 셀 부피로 나눠 상태 변화량을 구한다."],
            },
          ]}
          terms={[
            {
              symbol: "V_i",
              name: "셀 부피",
              description: "셀 i가 차지하는 영역의 부피다.",
            },
            {
              symbol: "A_f",
              name: "면적",
              description: "면 f를 지나는 플럭스에 곱해 단위 시간당 통과량을 구한다.",
            },
            {
              symbol: String.raw`\widehat F_f`,
              name: "수치 플럭스",
              description: "면 양쪽의 상태를 각각 재구성해 계산한 플럭스 근삿값이다.",
            },
            {
              symbol: String.raw`\Delta t`,
              name: "시간 간격",
              description: "한 번 계산할 때 유체가 흐르는 시간이다.",
            },
          ]}
          assumptions={[
            "식은 명시적 오일러법의 예다. 실제 계산에는 여러 단계로 갱신하는 방법이나 암시적 방법을 쓸 수 있다.",
            "두 셀이 공유하는 면에서는 같은 수치 플럭스를 반대 방향으로 쓴다.",
          ]}
          interpretation="내부 면을 지난 양은 이웃 셀끼리 더하면 지워진다. 전체 변화에는 바깥 경계를 지난 양과 생성항만 남는다. 두 셀이 따로 계산해 값이 달라지면 보존량에 오차가 쌓일 수 있다."
        />
        <div id="paper-openfoam-fvm">
          <CitationBlock
            type="code"
            citeKey={2}
            source="OpenFOAM Foundation · Technical Guides"
            href={OPENFOAM_GUIDES}
          >
            <p>
              <strong>오픈폼 재단의 기술 안내서</strong>에서 유한체적법에 쓰는 방정식과 모형, 이산화 방법을 찾아볼 수 있다.
            </p>
            <p>
              <strong>fvSchemes 설정</strong>은 격자와 유동에 맞춰야 한다. 한 설정이 모든 조건에서 안정성과 정확성을 보장하지는 않는다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="time-step" data-teach-level="3" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 파동과 시간 간격</p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            10µs 동안 파동은 몇 칸을 갈까
          </h2>
          <CflReachViz />
        </header>
        <p>
          명시적 방법은 이미 아는 이웃값으로 다음 상태를 구한다. 한 번에 참조하는 이웃 범위보다 정보가 멀리 가면 계산이 실제 전파를 따라가지 못할 수 있다.
          </p>
          <p>
          이 예에서 가장 빠른 신호의 속도는 유속의 크기에 음속을 더한 360m/s다. 길이 0.01m인 셀의 절반을 이 속도로 나아가는 데 약 13.9µs가 걸린다. 목표 쿠랑수 0.5에 맞춰 10µs를 쓰면 신호는 3.6mm, 곧 셀 길이의 0.36배만큼 간다.
        </p>
        <ExplainedFormula
          question="모든 셀에 같은 시간 간격을 쓰려면 어떻게 정할까?"
          idea={
            <>
              한 단계에서 가장 빠른 신호가 가는 거리를 셀 길이로 나눈다. 목표 쿠랑수를 넘지 않는 시간 간격의 상한을 셀마다 구한 뒤 가장 작은 값을 쓴다.
            </>
          }
          mobileFormula={"\\begin{aligned}C_i&=\\frac{(|u_i|+c_i)\\Delta t}{\\Delta x_i}\\\\\\Delta t&\\le C_{target}\\min_i\\frac{\\Delta x_i}{|u_i|+c_i}\\end{aligned}"}
          formula={String.raw`C_i=\frac{(|u_i|+c_i)\Delta t}{\Delta x_i},\qquad \Delta t\le C_{target}\min_i\frac{\Delta x_i}{|u_i|+c_i}`}
          annotatedFormula={"\\begin{aligned}C_i&=\\underbrace{(|u_i|+c_i)}_{\\text{국소 최대 파동 속도}}\\,\\underbrace{\\frac{\\Delta t}{\\Delta x_i}}_{\\text{시간 간격과 셀 길이의 비}}\\\\[5pt]\\Delta t&\\le\\underbrace{C_{\\mathrm{target}}\\min_i\\frac{\\Delta x_i}{|u_i|+c_i}}_{\\text{전체 시간 간격의 상한}}\\end{aligned}"}
          operations={[
            {
              expression: String.raw`\frac{\Delta x_i}{|u_i|+c_i}`,
              annotation: ["셀 길이를", "그곳에서 가장 빠른 신호의 속도로 나눠 통과 시간을 구한다."],
            },
            {
              expression: String.raw`\min_i`,
              annotation: ["모든 셀을 비교해", "가장 짧은 통과 시간을 고른다."],
            },
          ]}
          terms={[
            {
              symbol: "u_i",
              name: "유속",
              description: "일차원으로 단순화한 셀 i의 유동 속도다.",
            },
            {
              symbol: "c_i",
              name: "음속",
              description: "압축성 유동에서 그 지점의 소리가 전파되는 속도다.",
            },
            {
              symbol: String.raw`\Delta x_i`,
              name: "셀 길이",
              description: "신호가 가는 방향으로 잰 유효 격자 길이다.",
            },
            {
              symbol: "C_{target}",
              name: "목표 쿠랑수",
              description: "계산법과 차원, 격자 조건에 맞춰 검증한 상한이다.",
            },
          ]}
          assumptions={[
            "일차원 압축성 유동을 명시적으로 계산하는 간단한 예다. 실제로는 고윳값의 최대 절댓값과 격자의 기하 구조가 더 복잡할 수 있다.",
            "목표값은 계산법과 경계 조건, 격자 품질에 따라 달라진다. 모든 계산에 0.5를 적용할 수는 없다.",
          ]}
          interpretation="셀이 작거나 파동이 빠르면 전체 시간 간격을 줄여야 할 수 있다. GPU 커널의 처리량을 두 배로 높여도 같은 유동 시간을 계산하는 단계 수는 CFL 조건 때문에 그대로일 수 있다."
        />
      </section>

      <section id="gpu-mapping" data-teach-level="4" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            03 · GPU에서 계산하기
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            연속해서 저장한 값을 왜 띄엄띄엄 읽을까
          </h2>
          <FaceGatherViz />
        </header>
        <p>
          일렬로 놓인 네 칸은 바로 옆 칸을 찾기 쉽다. 모양과 연결이 불규칙한 비정렬 격자에서는 면마다 기준 셀과 이웃 셀의 번호를 따라가야 두 상태를 읽을 수 있다.
          </p>
          <p>
          밀도와 운동량처럼 같은 종류의 값을 배열마다 연속해서 두는 방식을 SoA라 한다. 이때도 면의 순서와 이웃 번호가 흩어져 있으면 메모리 접근 횟수가 늘고 캐시에 있던 값을 다시 쓰기 어려워질 수 있다.
        </p>
        <CfdGpuMappingViz />
        <HaloOverlapViz />
        <p>
          플럭스와 잔차를 한 커널에서 구하면 면의 상태를 고대역폭 메모리(HBM)에 쓰고 다시 읽는 일을 줄일 수 있다. 대신 상태를 재구성할 때 쓰는 임시 값이 오래 남아 레지스터와 공유 메모리를 더 오래 차지할 수 있다. 이때{" "}
          <a className="mx-1 text-primary hover:underline" href="/cs/gpu/cuda-kernel-fusion">
            커널을 합칠 범위
          </a>와
          <a className="mx-1 text-primary hover:underline" href="/cs/gpu/cuda-register-pressure">
            레지스터가 모자랄 때의 비용
          </a>을 함께 따진다. GPU가 여러 개라면 내부 셀을 계산하는 동안 이웃 장치와 경곗값의 복사본을 교환할 수 있다. 분할 경계의 계산이나 모든 장치의 값을 합치는 연산에서는 통신이 전체 시간을 결정할 수 있다.
        </p>
        <div id="paper-nasa-lava">
          <CitationBlock
            type="code"
            citeKey={3}
            source="NASA Ames · LAVA CFD framework"
            href={NASA_LAVA}
          >
            <p>
              <strong>NASA 에임스 연구센터의 LAVA</strong>는 유한차분법과 유한체적법을 포함하는 유체 및 다중물리 계산 프로그램 모음이다. 전처리와 격자, 계산법의 범위를 확인할 수 있다.
            </p>
            <p>
              <strong>여기서 설명한 GPU 배치</strong>는 예시다. LAVA의 구체적인 구현이나 성능 시험 결과를 재현한 것은 아니다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="verification" data-teach-level="5" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            04 · 결과 검증
          </p>
          <h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">
            잔차가 줄어들면 정답에 가까워졌을까
          </h2>
          <CfdVerificationViz />
        </header>
        <p>
          <strong>코드 검증</strong>은 정한 이산식을 프로그램이 맞게 계산하는지 확인한다. <strong>수치해 검증</strong>은 격자와 시간 간격을 줄여 가며 이산화에 따른 불확실성을 따진다. <strong>모형의 타당성 확인</strong>은 독립적인 실험과 비교해 실제 현상을 얼마나 잘 설명하는지 묻는다. 잔차 감소만으로 세 질문에 모두 답할 수 없다.
        </p>
        <ConvergenceOrderViz />
        <ul data-teach-level="6" className="space-y-3 pl-5 text-sm leading-7">
          <li>
            <strong>보존량을 확인한다.</strong> 내부 면을 지난 양이 두 셀에 반대 부호로 기록됐는지 비트 단위로 비교하거나 허용 오차 안에서 확인한다.
          </li>
          <li>
            <strong>수렴 차수를 구한다.</strong> 해석해가 있거나 시험용 해를 미리 만든 문제에서 격자 간격을 h, h/2, h/4로 줄인다. 오차가 기대한 차수로 줄어드는지 본다.
          </li>
          <li>
            <strong>CPU와 GPU의 답을 대조한다.</strong> 같은 격자와 계산법을 쓰고 같은 반복 지점에서 보존량의 총합과 물리량별 노름을 비교한다. 값을 합치는 순서에 따라 생기는 허용 오차도 밝힌다.
          </li>
          <li>
            <strong>전체 계산 시간을 잰다.</strong> 초당 셀 갱신 수와 목표한 유동 시간까지 걸린 실제 시간, HBM 전송량, 경곗값 교환과 전체 집계 시간, 메모리 사용량을 기록한다.
          </li>
        </ul>
        <aside data-teach-level="7" className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">새 구현을 쓸 때는</strong> 방정식, 격자, 경계 조건, 정밀도와 계산을 멈출 허용 오차를 고정한다. 보존량과 알려진 해, 수렴 차수, 실험과의 일치부터 확인한다.
          <p className="mt-2">그런 다음 CPU와 GPU의 물리량이 일치하는지 보고 같은 잔차 기준까지 걸린 시간과 HBM 전송 및 통신 비용을 비교한다. 검사를 통과하지 못하면 이전 이산화 방법이나 커널 구성으로 되돌린다.</p>
        </aside>
        <div id="paper-nasa-verification">
          <CitationBlock
            type="paper"
            citeKey={4}
            source="NASA Glenn · Verification Assessment"
            href={NASA_VERIFICATION}
          >
            <p>
              <strong>NASA 글렌 연구센터의 검증 안내서</strong>는 질량 보존과 같은 일관성 검사, 코드의 구현 확인, 수치 오차의 평가를 구분한다.
            </p>
            <p>
              <strong>구현이 맞아도</strong> 난류 모형과 경계 조건이 실제 실험을 설명하는지는 따로 확인해야 한다.
            </p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
