import ShortExplainer from "@/components/viz/ShortExplainer";
import { PORT, BUILD, MESH, SOURCE } from "./gemmini-pe-mac-dataflow/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./gemmini-pe-mac-dataflow/codeRefs";
import { gemminiPeMacDataflowTree } from "./gemmini-pe-mac-dataflow/fileTree";
import GemminiPeMacDataflowViz from "./gemmini-pe-mac-dataflow/viz/GemminiPeMacDataflowViz";
import PropFlipTimelineViz from "./gemmini-pe-mac-dataflow/viz/PropFlipTimelineViz";
import ReuseAxisViz from "./gemmini-pe-mac-dataflow/viz/ReuseAxisViz";

/**
 * 제미니의 처리 요소 한 칸에서 두 데이터 흐름이 같은 곱셈 누산 회로를 쓴다.
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 * 실제 소스: UC Berkeley Gemmini commit 8c3f992 · src/main/scala/gemmini/PE.scala
 */
export default function GemminiPeMacDataflowArticle() {
  const sidebar = useCodeSidebar();

  return (
    <div id="overview" className="space-y-16">
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">중간 합 21에 3과 7의 곱을 더하면 42가 된다</h2>
        <GemminiPeMacDataflowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            제미니(Gemmini)의 계산 격자에서 한 칸을 처리 요소(PE)라고 부른다. 두 수를 곱해 이전 값에 더하는 곱셈 누산(MAC) 회로가 한 칸에 하나씩 있다. 여기에 어떤 값을 남겨 두느냐에 따라 두 가지 방식으로 쓸 수 있다.
          </p>
          <p>
            행렬곱의 한 칸은 <code>C₀₀ = D₀₀ + A₀₀B₀₀ + A₀₁B₁₀</code>이다. 이 식에 수를 넣으면 <code>11 + 2×5 + 3×7 = 42</code>다. 출력 고정 방식(OS)에서는 한 칸에 중간 합을 남겨 11에서 21로, 다시 42로 늘린다.
          </p>
          <p>
            가중치 고정 방식(WS)에서는 같은 칸에 가중치 5를 두고 다른 행의 입력과 중간 합을 받는다. <code>PE.scala</code>에서 같은 MacUnit에 두 방식을 어떻게 연결하는지 본다. 레지스터 c1과 c2의 선택 신호 <code>propagate</code>가 바뀔 때 <code>shift</code>를 적용하는 이유도 살펴본다.
          </p>
        </div>
        <ContentBoundary article="gemmini-pe-mac-dataflow" />
      </section>

      <section id="mac-unit" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">입력 11과 2, 5가 MacUnit에서 21이 되는 과정</h2>
        <ShortExplainer spec={PORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            첫 계산은 <code>11 + 2×5 = 21</code>이다. <code>in_c=11</code>은 지금까지 더한 값이다. <code>in_a=2</code>와 <code>in_b=5</code>는 곱할 두 수다. 소스의 <code>io.out_d := io.in_c.mac(io.in_a, io.in_b)</code> 한 줄이 세 입력으로 21을 만드는 회로를 나타낸다.
          </p>
          <p>
            이 줄은 조합 논리를 나타낸다. 모든 설정에서 한 클록에 끝난다고 단정할 수는 없다. 실제 신호가 도착할 시간과 파이프라인 레지스터를 확인하려면 타일(Tile)과 격자(Mesh)의 구성까지 봐야 한다.
          </p>
          <p>
            소스 주석에는 두 방식을 각각 기술하면 합성 도구가 MAC을 두 벌 만들 수 있다고 적혀 있다. 그래서 MacUnit 하나를 별도 모듈로 두고 공유한다. 두 방식은 <code>in_b</code>와 <code>in_c</code>에 어떤 신호를 연결하는지에서 갈린다.
          </p>
        </div>
        <div className="not-prose my-4 flex flex-wrap gap-3">
          <CodeViewButton
            label="MacUnit의 곱셈과 누산"
            onClick={() => sidebar.open("mac-unit", codeRefs["mac-unit"])}
          />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            가중치 고정 방식의 <code>mac_unit.io.in_c := b</code>를 보면 <code>b</code>가 누산 입력에 연결된다. 여기서 b는 위쪽 처리 요소가 보낸 중간 합이다.
          </p>
        </div>
      </section>

      <section id="dataflow" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">중간 합을 남길 때와 가중치 5를 남길 때</h2>
        <ReuseAxisViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            두 방식을 지원하는 구성에서는 <code>PEControl.dataflow</code> 한 비트가 배선을 고른다. 출력 고정 방식에서는 먼저 D가 c1이나 c2에 들어간다. A와 B의 값이 차례로 지나갈 때마다 같은 출력의 중간 합이 <code>11→21→42</code>로 바뀐다.
          </p>
          <p>
            가중치 고정 방식에서는 c1과 c2 중 선택한 가중치를 <code>mac_unit.io.in_b</code>에 연결한다. A는 <code>in_a</code>에, 위에서 받은 중간 합 b는 <code>mac_unit.io.in_c := b</code>로 누산 입력에 연결한다. 결과는 <code>out_b</code>를 통해 다음 칸으로 보내고 거기서 다른 가중치의 항을 더한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            가중치 B₀₀=5를 그대로 두면 0행에서 입력 2와 중간 합 11로 21을 얻고, 1행에서 입력 4와 중간 합 13으로 33을 얻는다. 가중치 하나를 여러 출력 행에 쓰는 셈이다. 출력 고정 방식은 한 출력에 들어가는 여러 항에 같은 누산 칸을 쓴다.
          </p>
        </div>
        <div className="not-prose my-4 flex flex-wrap gap-3">
          <CodeViewButton
            label="가중치 고정 방식의 배선"
            onClick={() => sidebar.open("weight-stationary", codeRefs["weight-stationary"])}
          />
          <CodeViewButton
            label="출력 고정 방식의 배선"
            onClick={() => sidebar.open("output-stationary", codeRefs["output-stationary"])}
          />
        </div>
        <TermBreakdown
          title="같은 회로에서 무엇을 재사용할까"
          items={[
            {
              term: "Weight-Stationary",
              description: "가중치를 한 칸에 남겨 두고 여러 출력 행에서 온 입력과 중간 합에 재사용한다.",
              example: "B₀₀=5를 고정하면 0행의 입력 2와 1행의 입력 4가 같은 5와 차례로 곱해진다.",
              boundary: "out_b는 다음 칸이 이어서 더할 중간 합일 수 있다.",
            },
            {
              term: "Output-Stationary",
              description: "한 출력의 중간 합을 칸에 남겨 두고 A와 B에서 받은 항의 곱을 계속 더한다.",
              example: "C₀₀는 D₀₀=11에 2×5를 더해 21, 다시 3×7을 더해 42가 된다.",
              boundary: "propagate의 선택이 바뀌기 전에도 다른 레지스터의 값이 out_c에 보일 수 있다.",
            },
          ]}
        />
        <ExplainedFormula
          question="가중치 하나를 여러 번 쓰면 MAC 한 번에 읽는 양은 얼마일까?"
          idea="가중치 하나를 M개 출력 행에서 재사용하면 처음 읽은 w바이트를 M번의 MAC에 나눠 셀 수 있다. 한 번에 w/M바이트다. 가중치를 읽은 양으로만 연산 수를 나누면 바이트당 2M/w회다."
          mobileFormula={"\\begin{aligned}T_{w/\\mathrm{MAC}}&=\\frac{w}{M}\\\\ R_w&=\\frac{2M}{w}\\end{aligned}"}
          formula={String.raw`T_{w/\mathrm{MAC}} = \frac{w}{M},\qquad R_w = \frac{2M}{w}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{T_{w/\mathrm{MAC}}}_{\text{MAC당 바이트}} = \frac{\underbrace{w}_{\text{가중치 하나의 크기}}}{\underbrace{M}_{\text{출력 행 수}}}\\[6pt]\underbrace{R_w}_{\text{가중치 읽기당 연산 수}} = \frac{\underbrace{2M}_{\text{MAC }M\text{회}}}{\underbrace{w}_{\text{처음 읽은 가중치}}}\end{gathered}`}
          operations={[
            { expression: "w/M", annotation: ["8비트 정수의 가중치 하나는 1바이트다.", "64개 출력 행에서 쓰면 MAC 한 번에 1/64바이트다."] },
            { expression: "2M/w", annotation: ["곱셈과 덧셈을 합쳐 연산 두 번으로 센다.", "M=64, w=1이면 가중치 1바이트당 128회다."] },
          ]}
          terms={[
            { symbol: "M", name: "출력 행 수", description: "같은 가중치 B[k,j]를 사용하는 서로 다른 출력 행의 수다." },
            { symbol: "w", name: "가중치의 크기", description: "원소 하나가 int8이면 1바이트, bf16이면 2바이트다." },
            { symbol: "R_w", name: "가중치 읽기당 연산 수", description: "입력과 중간 합, 장치 내부 메모리의 이동량을 제외하고 처음 가중치를 읽은 양으로만 나눈 비교값이다." },
          ]}
          assumptions={["가중치가 M개 출력 행을 거치는 동안 바뀌지 않는다.", "처음 읽은 가중치의 크기만 분모에 넣는다.", "MAC은 연산 두 번으로 센다. 정수 계산을 부동소수점 연산량과 같은 기준으로 비교할 때만 2 FLOP에 대응시킨다."]}
          interpretation="M=64이고 int8이면 MAC 한 번에 1/64바이트이고 가중치 1바이트당 연산은 128회다. 부동소수점으로 환산한 128 FLOP/B는 처리 요소 전체의 연산 집약도가 아니다. 입력과 중간 합의 이동, 내부 메모리 보충과 DMA 전송이 빠져 있다."
        />
      </section>

      <section id="double-buffer" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">출력할 때 c1과 c2는 어떤 일을 나눠 맡을까</h2>
        <PropFlipTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            출력 고정 방식에서 <code>prop=0</code>이면 c1에 계속 더하고 c2를 out_c에 연결한다. <code>prop=1</code>이면 c2에 더하고 c1을 out_c에 연결한다. 매 클록마다 바꿀 필요는 없다. 같은 출력을 계산하는 구간이 끝날 때 바꿀 수 있다.
          </p>
          <p>
            <code>last_s</code>에 직전 유효 사이클의 prop을 보관한다. 현재 값이 다르면 <code>flip</code>이 켜진다. 선택이 바뀐 첫 유효 사이클에 <code>shift_offset=shift</code>가 돼 out_c로 보낼 값을 오른쪽으로 이동한다. 같은 구간의 나머지 사이클에서는 이동량을 0으로 둔다.
          </p>
          <p>
            PE.scala의 이 배선으로는 이동량을 언제 선택하는지 알 수 있다. 반올림은 자료형의 연산 정의를 확인해야 한다. 같은 판의 <code>Arithmetic.scala</code>에서 부호 있는 정수의 오른쪽 이동은 버릴 비트와 남길 비트에 따라 1을 더할지 정한다.
          </p>
        </div>
        <div className="not-prose my-4 flex flex-wrap gap-3">
          <CodeViewButton
            label="레지스터를 바꾸는 시점"
            onClick={() => sidebar.open("double-buffer", codeRefs["double-buffer"])}
          />
        </div>
        <AlgorithmBlock
          title="prop이 바뀐 첫 유효 사이클 찾기"
          input={["레지스터를 고르는 propagate 신호(prop)", "현재 신호가 유효한지 나타내는 valid"]}
          steps={[
            { code: "last_s := RegEnable(prop, valid)", note: "valid가 켜져 있을 때만 prop을 저장한다." },
            { code: "flip := (last_s =/= prop)", note: "저장한 선택과 현재 선택이 다르면 두 레지스터가 계산과 출력의 역할을 바꾼다." },
            { code: "shift_offset := Mux(flip, shift, 0.U)", note: "선택이 바뀐 첫 유효 사이클에만 out_c의 오른쪽 이동량으로 shift를 쓴다. 나머지는 0이다." },
          ]}
          output="선택이 바뀐 경계에서 한 번만 오른쪽으로 이동한 out_c 값"
        />
      </section>

      <section id="build" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">소프트웨어와 시뮬레이터는 따로 준비한다</h2>
        <ShortExplainer spec={BUILD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            공식 안내서는 칩야드(Chipyard)를 설치한 뒤 제미니에서 실행할 프로그램을 빌드한다. 다음으로 클록 단위의 동작을 살필 수 있는 베릴레이터(Verilator) 시뮬레이터를 만든다. 처리 요소 한 칸만 시험하는 코드는 따로 작성할 수 있는 추가 실습이다.
          </p>
        </div>
        <AlgorithmBlock
          title="공식 안내서의 시험 프로그램과 시뮬레이터 준비 순서"
          input={["칩야드 의존성을 설치한 리눅스 환경", "제미니의 고정 판본과 호환되는 칩야드 소스"]}
          steps={[
            { code: "git clone https://github.com/ucb-bar/chipyard.git && cd chipyard && ./build-setup.sh && source env.sh", note: "칩야드와 도구 환경을 준비한다. 재현할 때는 사용한 커밋도 고정한다." },
            { code: "cd generators/gemmini && make -C software/libgemmini install", note: "제미니의 명령을 처리하는 스파이크(Spike) 확장 기능을 설치한다." },
            { code: "cd software/gemmini-rocc-tests && ./build.sh", note: "운영체제 없이 실행할 시험 파일과 리눅스 및 프록시 커널용 시험 파일을 build에 만든다." },
            { code: "cd ../../../../sims/verilator && make debug CONFIG=GemminiRocketConfig", note: "파형을 남길 수 있는 클록 단위 시뮬레이터와 베릴로그 코드를 생성한다." },
            { code: "make CONFIG=GemminiRocketConfig run-binary BINARY=../../generators/gemmini/software/gemmini-rocc-tests/build/bareMetalC/template-baremetal", note: "공식 시험 프로그램을 실행한다. 한 칸만 시험하려면 별도 실습을 추가한다." },
          ]}
          output="공식 시험 프로그램과 GemminiRocketConfig의 클록 단위 시뮬레이터"
        />
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">한 칸의 곱셈 누산이 어떻게 행렬곱으로 이어질까</h2>
        <ShortExplainer spec={MESH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            처리 요소를 격자로 연결한다. 입력은 왼쪽에서 오른쪽으로 전달하고, 가중치와 중간 합은 위에서 아래로 보낸다. <code>Mesh.scala</code>에는 한 칸에서 나온 값이 다른 칸에 전달돼 행렬곱을 이루는 배선이 나와 있다.
          </p>
          <p>
            앞에서 구한 <code>R_w=2M/w</code>는 가중치만 세는 비율이다. DDR이나 HBM에서 칩이 읽는 양을 구할 때는 입력과 중간 합의 이동, 칩 안의 임시 저장소인 스크래치패드(SRAM)의 보충까지 고려한다. 어느 쪽이 시간을 제한하는지는{" "}
            <Link to="/cs/gpu/gpu-memory-hierarchy-and-roofline#roofline-bound">
              GPU 루프라인과 전환점
            </Link>{" "}
            글에서 설명한 방법으로 살펴본다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 판의 기본 설정에서 격자는 몇 칸일까?"
          preview="8c3f992 판의 기본값은 16행 16열이다. 처리 요소가 모두 256개다."
        >
          <p>
            <code>Configs.scala</code>에서 defaultConfig는 meshRows=16, meshColumns=16, tileRows=tileColumns=1이다. 타일마다 한 칸이므로 모두 256칸이다. 기본값이 <code>Dataflow.BOTH</code>라 실행할 때 명령으로 출력 고정과 가중치 고정 중 하나를 고를 수 있다. 다른 설정으로 만든 가속기의 크기와 동작은 달라질 수 있다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="paper-gemmini" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">제미니 논문과 실제 배선은 각각 무엇을 보여 줄까</h2>
        <ShortExplainer spec={SOURCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            UC 버클리는 DAC 2021에서 오픈 소스 생성기 제미니를 소개했다. 칩야드에서 설정을 바꿔 가며 심층 신경망 가속기와 이를 구동할 소프트웨어, 메모리와 공유 자원을 갖춘 시스템 온 칩(SoC)을 함께 만들고 평가할 수 있다.
          </p>
        </div>
        <CitationBlock
          source="Genc, Kim, Amid 외 · Gemmini: Enabling Systematic Deep-Learning Architecture Evaluation via Full-Stack Integration (DAC 2021)"
          citeKey={1}
          href="https://arxiv.org/abs/1911.09925"
        >
          논문은 RISC-V의 로켓과 붐 코어에 RoCC로 연결하는 시스톨릭 배열 가속기를 여러 구성으로 만든다. 저자들은 여러 신경망 성능 시험에서 고성능 CPU보다 최대 약 1,000배 빠른 결과를 보고했다. 이 글은 그 성능을 따로 재현하지 않았다. 여기서 대조한 대상은 처리 요소 한 칸의 배선이다.
        </CitationBlock>
        <CitationBlock
          source="UC Berkeley Gemmini · PE.scala and README · commit 8c3f992"
          citeKey={2}
          href="https://github.com/ucb-bar/gemmini/blob/8c3f9923a44a2fe2c7930587be297d6d4f8c09ca/src/main/scala/gemmini/PE.scala"
        >
          8c3f992 판의 PE.scala에서 포트 배선과 c1, c2, prop, flip, shift의 역할을 확인했다. A와 B, D의 흐름과 설치 순서는 같은 판의 README를 따른다. 2026년 공개 이슈에서 여러 정밀도를 섞어 쓰는 출력 고정 방식의 동작을 논의했으므로, 이 수치 예는 기본 정수형 경로에 한정한다.
        </CitationBlock>
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ gemmini: gemminiPeMacDataflowTree }}
        projectMetas={{
          gemmini: {
            id: "gemmini",
            label: "UC Berkeley Gemmini · Chisel",
            badgeClass: "bg-violet-500/10 border-violet-500 text-violet-700",
          },
        }}
      />
    </div>
  );
}
