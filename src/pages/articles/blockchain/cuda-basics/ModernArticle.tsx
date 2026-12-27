import ShortExplainer from "@/components/viz/ShortExplainer";
import { SUM, SEND, BYTES, OFFSET, ONCE, BLOCK, CODE, GROUP, TIME } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs, fileTrees } from "@/pages/articles/gpu/gpu-execution-sources/codeRefs";
import WarpSectorViz from "./viz/WarpSectorViz";
import TransferTimelineViz from "./viz/TransferTimelineViz";

/** teach-system S→B→0…7. Same 64-element trace; official source snapshots pinned. */
export default function Article() {
  const sidebar = useCodeSidebar();
  return <div className="space-y-16">
    <section id="overview" data-teach-level="S" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1 · 배열의 한 칸을 더하려면 무엇을 옮겨야 할까?</h2>
      <ShortExplainer spec={SUM} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">두 배열의 같은 자리에 있는 값을 더해 세 번째 배열에 적는다. 여러 칸을 동시에 계산하면 시간을 아낄 수 있다. 그런데 입력을 보내고 결과를 기다리는 시간이 더 길다면 작은 작업은 오히려 늦게 끝난다.</p>
        <p className="leading-8">길이가 같은 배열 두 개를 더하는 과정을 따라간다. 각 칸의 번호가 실제 주소로 어떻게 바뀌는지, 데이터를 어디에 두고 어떤 명령을 실행하는지 살핀다. 마지막에는 계산만 잰 시간과 결과를 받기까지 걸린 시간을 비교한다.</p>
      </div>
      <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">먼저 입력을 준비한 순간부터 답을 쓸 수 있을 때까지 어떤 일이 일어나는지 보자.</p>
    </section>
    <section id="black-box" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2 · 계산을 요청한 뒤 언제 결과를 읽을 수 있을까?</h2>
      <ShortExplainer spec={SEND} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">주 프로그램은 입력 배열 두 개와 결과를 담을 배열 하나를 준비한다. 계산 장치에 입력 두 개를 보내고 모든 칸에 같은 덧셈을 적용하도록 요청한다. 장치는 칸마다 답을 적고 계산이 끝났음을 알린다.</p>
        <p className="leading-8">요청을 제출한 시점에는 아직 답이 준비되지 않았을 수 있다. 프로그램이 계산 결과를 읽으려면 해당 계산과 필요한 복사가 끝났는지 확인해야 한다.</p>
      </div>
      <NumericPath title="한 번의 요청이 돌아오는 길" steps={[{"label": "입력 준비", "value": "두 배열"}, {"label": "계산 요청", "value": "각 칸 더하기"}, {"label": "완료 확인", "value": "결과 회수"}]} />
      <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">배열의 길이와 원소의 크기를 정하면 장치에 보낼 양과 돌려받을 양을 계산할 수 있다.</p>
    </section>
    <section id="case" data-calculation-explained data-teach-level="0" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3 · 64칸을 더할 때 512바이트를 읽고 256바이트를 쓴다</h2>
      <ShortExplainer spec={BYTES} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">배열 두 개에 각각 원소가 64개씩 있고 원소 하나가 4바이트라고 가정한다. 배열 하나는 64 × 4 = 256바이트다. 두 입력에서 512바이트를 읽고 64개 결과를 쓰는 데 256바이트가 든다. 한 칸마다 두 값을 읽고 하나를 써서 12바이트, 덧셈 64번에 유효 데이터는 64 × 12 = 768바이트다.</p>
        <p className="leading-8">작업 64개를 한 묶음으로 제출한다. 번호는 0에서 63까지다. 37번 작업은 두 입력의 37번 값을 읽고 결과의 37번 칸을 채운다. 동작을 추적하기 위한 작은 사례여서 이 크기로 장치의 성능 한계를 측정할 수는 없다.</p>
      </div>
      <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">64개 원소가 주고받는 768바이트 중에서 37번 작업이 읽고 쓰는 위치를 찾아보자.</p>
    </section>
    <section id="picture" data-teach-level="1" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4 · 37번 원소는 배열 시작점에서 148바이트 떨어져 있다</h2>
      <ShortExplainer spec={OFFSET} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">원소 하나가 4바이트이므로 배열이 시작하는 주소에 37 × 4 = 148바이트를 더하면 37번 원소를 찾을 수 있다. 바로 다음인 38번과 39번은 시작점에서 각각 152바이트와 156바이트 떨어져 있다. 번호가 이어지면 주소도 나란히 이어진다.</p>
        <p className="leading-8">계산 장치에서는 여러 작업이 같은 종류의 명령을 함께 실행한다. 읽으려는 위치는 달라도 명령은 같다. 이 주소들을 한꺼번에 모으면 가까운 데이터를 묶어 가져올 수 있다.</p>
      </div>
      <NumericPath title="37번 작업의 데이터 경로" steps={[{"label": "배열 번호", "value": "37"}, {"label": "원소 크기 곱하기", "value": "37 × 4 = 148 B"}, {"label": "결과 위치", "value": "C 시작점에서 148 B"}]} />
      <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            주소를 모아 읽으면 전송 요청이 줄어든다. 한 번 가져온 값을 다시 쓸 때는 그 값을 어디에 뒀는지도 중요하다.
          </p>
    </section>
    <section id="need" data-teach-level="2" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">5 · 한 번만 읽을 입력도 가까운 곳에 옮겨 두면 유리할까?</h2>
      <ShortExplainer spec={ONCE} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">계산에 바로 쓸 작은 값은 연산기 가까이에 둔다. 모든 값을 거기에 담을 수는 없으니 곧 다시 쓸 값과 큰 원본을 나눠 둔다. 가까운 곳에 필요한 값이 있다면 먼 곳에서 다시 가져올 때까지 기다리지 않아도 된다.</p>
        <p className="leading-8">여러 작업이 같은 값을 거듭 읽는다면 중간 공간에 한 번 받아서 함께 쓰는 편이 유리할 수 있다. 이번에는 각 입력을 딱 한 번 읽는다. 중간에 한 번 더 복사하고 다른 작업을 기다려도 줄어드는 읽기가 없어 오히려 시간이 더 들 수 있다.</p>
      </div>
      <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">각 입력을 한 번씩 읽는 이 예에서 누가 어느 값을 맡는지 실제 용어와 연결해 보자.</p>
    </section>
    <section id="names" data-teach-level="3" className="scroll-mt-20">
      <span id="memory-model" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">6 · 작업 64개가 명령을 실행할 때는 32개씩 묶인다</h2>
      <ShortExplainer spec={BLOCK} />
      <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
        <table data-role-name-table className="w-full table-fixed text-left text-sm leading-7">
          <caption className="sr-only">앞에서 본 역할에 이름 붙이기</caption>
          <thead className="hidden bg-neutral-50 sm:table-header-group dark:bg-neutral-900"><tr><th scope="col" className="w-[30%] p-3 align-top">앞에서 본 역할</th><th scope="col" className="p-3 align-top">이름과 이 사례에서의 뜻</th></tr></thead>
          <tbody>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">요청하는 쪽과 계산하는 쪽</th><td className="block break-words p-3 align-top sm:table-cell">주 프로그램이 실행되는 쪽을 호스트(host), 계산 장치를 디바이스(device), 장치에서 실행할 함수를 커널(kernel)이라고 한다. CUDA는 NVIDIA 장치에서 커널을 실행하는 프로그래밍 모델과 도구를 제공한다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">프로그램에서 나눈 작업</th><td className="block break-words p-3 align-top sm:table-cell">번호 하나를 맡은 논리적인 작업이 스레드(thread)다. 협력하는 스레드들을 블록(block)으로 묶는다. 한 번에 제출한 블록 전체가 그리드(grid)다. 이 예의 그리드에는 블록 하나가 있고 블록 안에는 스레드 64개가 있다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">같은 명령을 실행하는 묶음</th><td className="block break-words p-3 align-top sm:table-cell">NVIDIA의 워프(warp)는 스레드 32개로 이뤄진다. 스레드 64개인 블록 하나는 워프 두 개로 나뉜다. 워프 안에서 각 스레드의 위치를 나타내는 레인(lane) 번호는 0부터 31까지다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">작업을 배치하고 명령을 내보내는 곳</th><td className="block break-words p-3 align-top sm:table-cell">칩의 처리 구역인 SM은 워프를 배치하고 실행할 명령을 내보낸다. 스레드 하나가 물리적인 연산기 한 개에 계속 고정되는 것은 아니다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">계산 중인 작은 값을 두는 곳</th><td className="block break-words p-3 align-top sm:table-cell">각 스레드의 계산값을 레지스터(register)에 둔다. 블록의 스레드들이 명시적으로 함께 쓰는 공간은 공유 메모리(shared memory)다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">최근 데이터를 자동으로 보관하는 곳</th><td className="block break-words p-3 align-top sm:table-cell">캐시(cache)는 최근에 쓴 데이터를 자동으로 보관한다. 공유 메모리에 무엇을 넣고 언제 쓸지는 프로그램이 직접 관리한다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">큰 배열의 주소와 물리적 저장 위치</th><td className="block break-words p-3 align-top sm:table-cell">전역 메모리(global memory)는 프로그램이 보는 주소 공간이다. 실제 저장 장치로 고대역폭 메모리(HBM)를 쓰는 데이터센터 GPU도 있다. 모든 CUDA 장치가 HBM을 쓰는 것은 아니다.</td></tr>
          </tbody>
        </table>
      </div>
      <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            37번 스레드가 어느 워프에 속하는지 알면 같은 명령을 실행하는 이웃의 주소까지 따라갈 수 있다.
          </p>
    </section>
    <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
      <span id="execution-path" className="scroll-mt-20" />
      <span id="indexing" className="scroll-mt-20" />
      <span id="memory" className="scroll-mt-20" />
      <span id="paper-cuda-best-practices" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">7 · 37번 스레드가 두 값을 읽고 더해 결과를 쓰는 과정</h2>
      <WarpSectorViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">호스트가 두 입력 512바이트를 장치로 복사하고 스레드 64개짜리 블록 하나를 제출한다. 블록은 실행 자원에 여유가 있는 SM에 배치돼 32개씩 두 워프로 나뉜다. 37번은 두 번째 워프의 5번 레인이다. 두 번째 워프의 첫 번호 32에 5를 더한 37을 주소 계산에 쓴다.</p>
        <p className="leading-8">읽기 명령(load)을 실행하면 각 레인의 주소를 모아 메모리에 요청한다. 캐시에서 찾지 못한 값은 더 아래 계층에 요청한다. 값이 돌아오면 레지스터에 놓고 덧셈 명령으로 결과를 구한다. 쓰기 명령(store)이 출력 배열 C의 시작점에서 148바이트 떨어진 곳에 그 결과를 적는다. C++ 한 줄에 쓴 읽기와 계산, 저장이 기계어에서는 여러 명령으로 나뉜다.</p>
        <p className="leading-8">첫 워프가 입력 배열 하나에서 읽는 양은 32 × 4 = 128바이트다. 시작 주소가 128바이트 경계에 맞고 연산 능력(compute capability) 6.0 이상인 NVIDIA GPU의 32바이트 섹터 규칙을 적용한다고 하자. 이 요청은 섹터 4개에 걸친다. 두 워프가 두 입력에서 읽는 범위는 16개, 출력에 쓰는 범위는 8개다. 24개 섹터에 걸친 유효 데이터는 768바이트다. 이는 요청한 주소 범위를 센 값이다. 캐시 적중과 쓰기 정책에 따라 HBM에서 실제로 오간 양은 달라질 수 있다.</p>
        <p className="leading-8">컴파일러는 레지스터를 배정한다. 값이 너무 많으면 일부를 스레드 전용 주소 공간인 로컬 메모리(local memory)로 보낼 수 있다. 이를 스필(spill)이라 하며 캐시를 거쳐 장치 메모리까지 쓸 수 있다. 공유 메모리에 데이터를 옮겨도 레지스터 부족이 저절로 해결되지는 않는다.</p>
      </div>
      <TransferTimelineViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">계산이 끝나면 호스트가 출력 256바이트를 받는다. 입력 복사(H2D) 0.3 ms, 커널 0.1 ms, 결과 복사(D2H) 0.2 ms, 추가 완료 대기 0.1 ms가 걸린다고 가정한다. 구간이 겹치지 않으면 총 0.7 ms다. 같은 일을 CPU가 0.5 ms에 마쳤다면 커널이 0.1 ms여도 답을 받는 시점은 CPU 쪽이 더 이르다. 구간이 겹치면 시작부터 실제 완료까지의 시간을 잰다.</p>
      </div>
      <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">37번 작업의 위치를 구하는 식이 실제 CUDA 예제의 어느 줄에 있는지 살펴보자.</p>
    </section>
    <section id="source" data-teach-level="5" className="scroll-mt-20">
      <span id="paper-cuda-samples" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">8 · 공식 예제 vectorAdd의 49행은 어떻게 37을 계산할까?</h2>
      <ShortExplainer spec={CODE} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">NVIDIA cuda-samples v13.0의 커밋 3f1c509…에서 vectorAdd 함수는 blockDim.x × blockIdx.x + threadIdx.x로 원소 번호를 계산한다. 이 예에서는 64 × 0 + 37 = 37이다. 다음 if 문에서 37이 원소 수 64보다 작은지 확인한 뒤 두 값을 더한다.</p>
        <p className="leading-8">원본 예제의 배열 길이는 50,000이다. 블록당 스레드도 256개다. 여기서는 같은 함수의 동작을 살펴보려고 원소 64개와 스레드 64개를 가정했다. 코드 창에는 저작권과 사용 허가 문구를 포함한 원본 파일을 그대로 보관했다.</p>
        <p className="leading-8">호스트 코드는 메모리를 할당하고 입력을 복사한 뒤 커널을 실행한다. 원본 C++ 식에는 0.0f를 한 번 더 더하는 연산이 있다. 실제 기계 명령은 최적화에 따라 달라질 수 있다. 대상 GPU와 컴파일러 옵션을 고정한 뒤 <Link to="/cs/gpu/cuda-compilation-and-isa-analysis#isa-analysis">PTX와 SASS를 비교</Link>하면 생성된 명령을 확인할 수 있다.</p>
      </div>
      <CodeViewButton label="vectorAdd.cu · 47–54행" onClick={() => sidebar.open("cuda-kernel", codeRefs["cuda-kernel"])} /><CodeViewButton label="vectorAdd.cu · 실행 요청" onClick={() => sidebar.open("cuda-launch", codeRefs["cuda-launch"])} /><SourceApplication source="NVIDIA cuda-samples v13.0 ·3f1c509 ·49–52행" excerpt="int i = blockDim.x * blockIdx.x + threadIdx.x;" application="64 × 0 + 37 = 37이다. i가 64보다 작으므로 37번 스레드가 C[37]을 쓴다." /><CitationBlock source="NVIDIA cuda-samples v13.0 ·3f1c509 ·49–52행" citeKey={1} href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/0_Introduction/vectorAdd/vectorAdd.cu">NVIDIA cuda-samples v13.0 ·3f1c509 · 49–52행</CitationBlock>
      <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            이 번호 계산은 같은데 GPU 세대에 따라 달라지는 것은 무엇일까?
          </p>
    </section>
    <section id="comparison" data-teach-level="6" className="scroll-mt-20">
      <span id="paper-cuda-programming-guide" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">9 · 32개씩 묶는 규칙과 세대별 행렬 명령을 구분한다</h2>
      <ShortExplainer spec={GROUP} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">CUDA C++ Programming Guide 13.0.2의 SIMT 구조 설명에 따르면 한 워프는 스레드 32개로 이뤄진다. 이 예의 스레드 64개는 두 워프다. GPU가 Blackwell 계열이라도 독립적인 덧셈 64번이 자동으로 행렬 연산으로 바뀌지 않는다.</p>
        <p className="leading-8">Hopper의 TMA는 여러 차원에 걸친 큰 데이터 조각을 공유 메모리로 옮길 때 요청 수를 줄인다. WGMMA는 스레드 128개가 함께 실행하는 행렬 명령이다. 비동기 복사를 요청한 뒤에는 완료를 확인하는 장벽(barrier)을 거쳐 버퍼를 올바른 순서로 다시 써야 한다. <Link to="/cs/gpu/warp-specialization-and-async-pipelines#mbarrier-handshake">데이터를 만드는 쪽과 쓰는 쪽의 실행 순서</Link>에서 이 과정을 따라간다.</p>
        <p className="leading-8">Blackwell의 tcgen05 명령과 TMEM은 이를 지원하는 대상에서 행렬 연산 결과를 누적할 때 쓴다. TMEM은 칩 안의 전용 저장소이고 TMA는 복사를 맡는다. 데이터센터용 Blackwell의 연산 능력 10.x와 GeForce 계열의 12.x가 같은 명령을 지원한다고 가정할 수 없다. <Link to="/cs/ai/moe-decode-kernel-roofline#kernel">tcgen05와 TMEM의 동작</Link>과 PTX ISA 9.0의 명령별 대상 설명을 대조한다.</p>
        <p className="leading-8">수치 예제는 CUDA 13.0.2 문서를 기준으로 했다. AMD에서 64개씩 묶어 실행하는 경우와 HIP로 옮기는 방법은 <Link to="/cs/gpu/amd-gpu-execution-and-hip#mechanism">같은 64개 배열을 AMD에서 실행하기</Link>에서 살펴본다. 제품 공개와 출하, 컴파일러 지원 시점은 따로 확인한다.</p>
      </div>
      <SourceApplication source="CUDA C++ Programming Guide 13.0.2 ·SIMT architecture" excerpt="groups of 32 parallel threads called warps" application="스레드 64개를 32개씩 묶으면 두 워프다. 물리 연산기 64개가 한꺼번에 전용으로 배정된다는 뜻은 아니다." /><CitationBlock source="CUDA C++ Programming Guide 13.0.2 ·SIMT architecture" citeKey={2} href="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-c-programming-guide/index.html">CUDA C++ Programming Guide 13.0.2 ·SIMT architecture</CitationBlock><CitationBlock source="NVIDIA Blackwell Tuning Guide 13.0.2" citeKey={3} href="https://docs.nvidia.com/cuda/archive/13.0.2/blackwell-tuning-guide/index.html">데이터센터용 Blackwell에서 연산 능력에 따라 달라지는 자원과 지원 조건을 확인한다.</CitationBlock>
      <CitationBlock source="PTX ISA 9.0 · WGMMA·tcgen05" citeKey={4} href="https://docs.nvidia.com/cuda/archive/13.0.2/parallel-thread-execution/index.html">명령별 협력 범위와 지원 대상 설명(Target ISA Notes)을 대조한다.</CitationBlock>
      <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">워프 수를 세면 이 예의 실행 단위는 알 수 있다. 큰 작업의 속도까지 알려면 어떤 측정이 더 필요할까?</p>
    </section>
    <section id="limits" data-teach-level="7" className="scroll-mt-20">
      <span id="workload-fit" className="scroll-mt-20" />
      <span id="blockchain-gpu" className="scroll-mt-20" />
      <span id="release-gate" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">10 · 64개 덧셈으로는 큰 작업의 속도까지 알 수 없다</h2>
      <ShortExplainer spec={TIME} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">스레드 64개를 블록 하나에 담으면 GPU 전체를 채울 수 없다. 많은 SM에 일을 나눠 주려면 블록이 충분히 많아야 한다. 데이터가 적을수록 커널을 시작하고 자료를 복사하는 데 계산보다 더 오래 걸릴 수 있다. 입력이 이미 장치 안에 있고 다음 계산도 그 결과를 쓴다면 단계마다 호스트를 왕복하는 일을 줄일 수 있다.</p>
        <p className="leading-8">서로 독립인 해시 계산이나 여러 서명의 확인처럼 각 입력을 따로 처리할 수 있으면 작업에 번호를 매겨 나누기 쉽다. 앞의 결과가 다음 작업의 입력이라면 같은 식으로 나누기 어렵다. 작업 사이의 의존 관계와 데이터를 다시 쓰는 양을 먼저 본다. 스레드끼리 공유 메모리를 통해 값을 주고받을 때는 필요한 모든 스레드가 같은 규칙에 따라 동기화 장벽을 통과해야 한다.</p>
        <p className="leading-8">CPU에서 구한 값과 결과를 비교한다. 배열 길이가 63과 64, 65일 때 끝 경계도 확인한다. 이어서 같은 GPU와 드라이버, 도구 모음(Toolkit), 컴파일 옵션을 기록한다. 예비 실행을 마친 뒤 장치의 이벤트로 커널 시간을 재고 호스트가 완료를 확인하기까지 걸린 전체 시간도 따로 잰다. 원래의 검산 환경에는 CUDA 장치가 없어 실행 성능은 측정하지 못했다. 원소 64개의 주소와 바이트 계산만 검산했다.</p>
      </div>
      <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">입력 512바이트와 출력 256바이트를 주고받는 시간까지 포함해야 CPU와 GPU 중 어느 쪽이 답을 먼저 주는지 알 수 있다.</p>
    </section>
    <ReviewPrompts questions={["37번 스레드는 어느 워프의 몇 번 레인인가? (7절)", "커널이 0.1 ms이고 전체가 0.7 ms라면 CPU의 0.5 ms보다 빠른가? (7절)", "64개 덧셈에 TMA나 TMEM을 쓰면 항상 빨라질까? (9절과 10절)"]} />
    <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={{ cuda: { id: "cuda", label: "NVIDIA cuda-samples · v13.0", badgeClass: "bg-sky-50 border-sky-300 text-sky-800" }, hip: { id: "hip", label: "ROCm HIP-Examples · pinned source", badgeClass: "bg-amber-50 border-amber-300 text-amber-800" } }} />
  </div>;
}
