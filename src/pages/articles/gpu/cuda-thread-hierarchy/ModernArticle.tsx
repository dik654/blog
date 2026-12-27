import ShortExplainer from "@/components/viz/ShortExplainer";
import { SPLIT, SUBMIT, WIDTH, COUNT, EXAMPLE, VERIFY } from "./viz/sectionHeads.shorts";
import type { CodeRef } from "@/components/code/types";
import ThreadAssignmentViz from "./viz/ThreadAssignmentViz";
import BlockOrderViz from "./viz/BlockOrderViz";
import ExecutionMapViz from "./viz/ExecutionMapViz";
import PartialWarpViz from "./viz/PartialWarpViz";
import AsyncErrorViz from "./viz/AsyncErrorViz";
import RowMajorViz from "./viz/RowMajorViz";
import BlockShapeViz from "./viz/BlockShapeViz";
import LaneMaskViz from "./viz/LaneMaskViz";
import SmLimitViz from "./viz/SmLimitViz";
import ClusterPlacementViz from "./viz/ClusterPlacementViz";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import CodePanel from "@/components/ui/code-panel";
import ExplainedFormula from "@/components/ui/explained-formula";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs as baseCodeRefs, fileTrees } from "@/pages/articles/gpu/gpu-execution-sources/codeRefs";
const layoutCode = "// N개의 원소, block당 B threads\nint B = 256;\nint G = (N + B - 1) / B;\nkernel<<<G, B>>>(data, N);\n\n// kernel 안에서 현재 위치와 launch shape를 읽는다.\nthreadIdx.x;  // block 안 thread 좌표\nblockIdx.x;   // grid 안 block 좌표\nblockDim.x;   // block의 x 크기\ngridDim.x;    // grid의 x 크기\n\n// device마다 resource limit이 다르므로 query한다.\ncudaDeviceProp prop{};\ncudaGetDeviceProperties(&prop, 0);\nprintf(\"maxThreadsPerBlock=%d\\n\", prop.maxThreadsPerBlock);";
const vecAddCode = "__global__ void vecAdd(const float* a, const float* b,\n                       float* c, size_t n) {\n  size_t i = static_cast<size_t>(blockIdx.x) * blockDim.x + threadIdx.x;\n  if (i < n) c[i] = a[i] + b[i];\n}\n\nint block = 256;\nint grid = static_cast<int>((n + block - 1) / block);\nvecAdd<<<grid, block>>>(d_a, d_b, d_c, n);\n\n// Launch error와 비동기 실행 error를 분리해 확인한다.\ncudaError_t launchStatus = cudaGetLastError();\ncudaError_t executionStatus = cudaDeviceSynchronize();";
const imageCode = "__global__ void brighten(float* image, int width, int height) {\n  int col = blockIdx.x * blockDim.x + threadIdx.x;\n  int row = blockIdx.y * blockDim.y + threadIdx.y;\n  if (row < height && col < width) {\n    size_t offset = static_cast<size_t>(row) * width + col;\n    image[offset] = fminf(image[offset] + 0.1f, 1.0f);\n  }\n}\n\ndim3 block(32, 8); // 256 threads; x축 인접 lane이 인접 pixel을 읽는다.\ndim3 grid((width + block.x - 1) / block.x,\n          (height + block.y - 1) / block.y);\nbrighten<<<grid, block>>>(d_image, width, height);";


const codeRefs: Record<string, CodeRef> = {
  ...baseCodeRefs,
  "cuda-kernel": { ...baseCodeRefs["cuda-kernel"], desc: "NVIDIA cuda-samples v13.0 · 3f1c50965017932fc81e6d94a3fc9e04c105b312. 원본의 기본 길이는 50,000이다. 여기서는 같은 함수에 길이 10과 블록 크기 4를 넣는다.", annotations: [{lines:[49,49] as [number,number],color:"sky",note:"앞선 두 블록이 맡은 8칸에 내부 번호 1을 더해 4 × 2 + 1 = 9를 얻는다."},{lines:[51,52] as [number,number],color:"emerald",note:"9 < 10이므로 A[9]의 9와 B[9]의 90을 더해 C[9]에 99를 쓴다. 내부 번호 2는 i가 10이라 범위를 벗어난다."}] },
  "cuda-launch": { ...baseCodeRefs["cuda-launch"], desc: "원본은 길이가 50,000이고 블록당 스레드가 256개다. 블록 수를 올림해 제출한다. 본문에서는 계산을 위해 길이 10과 블록 크기 4를 가정한다." }
};

export default function Article(){const sidebar=useCodeSidebar();return <div className="space-y-16">
    <section id="overview" data-teach-level="S" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1. 열 칸을 더하는데 왜 자리를 열두 개 만들까?</h2>
      <ShortExplainer spec={SPLIT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">배열의 같은 위치에 있는 두 값을 더한다고 하자. 여러 작업으로 나누려면 각 작업이 읽고 쓸 위치를 정해야 한다. 한 칸을 두 번 쓰거나 마지막 칸을 빠뜨려서는 안 된다.</p>
        <p className="leading-8">
            열 칸을 네 자리씩 나누면 마지막 묶음에서 두 자리가 남는다. 데이터가 없는 자리를 가려내고 장치가 이 작업들을 실제로 어느 연산기에 배치하는지 살펴본다.
          </p>
      </div>

    </section>
    <section id="outside" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2. 주 프로그램이 일을 맡기면 장치가 답을 기록한다</h2>
      <ShortExplainer spec={SUBMIT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">주 프로그램은 입력 배열 두 개와 결과를 담을 공간을 준비한다. 장치에 할 일과 묶음 수, 묶음마다 만들 자리 수를 보낸다. 장치는 각 자리가 가리키는 입력을 읽고 답을 쓴다.</p>
        <p className="leading-8">
            일을 맡긴 뒤에도 계산은 계속될 수 있다. 결과를 쓰려면 작업이 끝났는지 확인해야 한다. 우선 자리 번호로 배열의 위치를 올바르게 찾는지 보자.
          </p>
      </div>
<NumericPath title="요청 하나의 경계" steps={[{label:"준비",value:"입력 두 배열"},{label:"제출",value:"묶음과 자리 수"},{label:"완료 확인",value:"결과 배열"}]} />
    </section>
    <section id="case" data-teach-level="0" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 네 자리씩 세 묶음을 만들면 두 자리가 남는다</h2>
      <ShortExplainer spec={WIDTH} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
            두 배열에 값이 열 개씩 있다고 하자. 번호는 0부터 9까지고 원소 하나의 크기는 4바이트다. 첫 입력의 9번 값이 9이고 둘째 입력의 9번 값이 90이라면 결과 배열의 9번에는 99가 들어가야 한다.
          </p>
        <p className="leading-8">네 자리짜리 두 묶음으로는 여덟 칸만 맡길 수 있다. 마지막 두 칸까지 맡기려면 세 묶음이 필요하다. 열두 자리 중 끝의 두 자리에는 읽을 데이터가 없다.</p>
      </div>

    </section>
    <section id="picture" data-teach-level="1" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4. 묶음 2의 자리 1은 어떻게 9번을 찾을까?</h2>
      <ThreadAssignmentViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">묶음 번호는 0부터 시작한다. 묶음 0이 맡을 번호는 0~3이고 묶음 1은 4~7이다. 묶음 2는 8~11을 맡을 후보가 된다. 묶음 안의 자리 번호는 다시 0부터 센다.</p>
        <p className="leading-8">묶음 2에서 자리 1을 찾으려면 앞선 두 묶음의 길이 2 × 4에 1을 더한다. 이 자리가 9번이다. 10번과 11번은 배열 길이 이상이라 읽거나 쓰지 않는다.</p>
      </div><NumericPath title="같은 9번을 찾는 길" steps={[{label:"앞선 묶음",value:"2 × 4 = 8칸"},{label:"묶음 안 위치",value:"8 + 1 = 9번"},{label:"두 입력 더하기",value:"9 + 90 = 99"}]} />
    </section>
    <section id="why" data-teach-level="2" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">5. 장치는 자원이 빌 때마다 묶음을 배치한다</h2>
      <BlockOrderViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
            모든 일을 한 묶음에 담으면 함께 쓸 공간이 많이 필요하고 서로 기다려야 하는 작업의 범위도 커진다. 여러 묶음으로 나누면 장치는 자원이 빌 때마다 다음 묶음을 실행할 수 있다.
          </p>
        <p className="leading-8">어떤 묶음이 먼저 실행될지는 정해 두지 않는다. 각자 다른 칸에 답을 쓰는 이번 덧셈에서는 다른 묶음이 끝날 때까지 기다릴 일이 없다. 같은 묶음 안에서 값을 주고받는다면 따로 동기화해야 한다.</p>
      </div>

    </section>
    <section id="names" data-teach-level="3" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">6. 스레드와 블록, 그리드는 작업을 어떻게 나눌까?</h2>
      <ExecutionMapViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
      </div>
<div className="my-6 overflow-x-auto rounded-xl border"><table className="w-full table-fixed text-left text-sm leading-7"><caption className="sr-only">작업표와 실행 장치의 역할</caption><thead className="hidden sm:table-header-group"><tr><th className="w-[30%] p-3">앞에서 본 역할</th><th className="p-3">이름과 사례</th></tr></thead><tbody><tr className="block border-t sm:table-row"><th scope="row" className="block px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">배열 위치를 맡는 자리</th><td className="block break-words p-3 align-top sm:table-cell">논리적인 작업 하나를 스레드(thread)라 부른다. 스레드 12개를 만들어도 실제로 배열에 접근하는 것은 10개다.</td></tr><tr className="block border-t sm:table-row"><th scope="row" className="block px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">
            함께 배치되어 협력하는 묶음
          </th><td className="block break-words p-3 align-top sm:table-cell">스레드 블록(thread block)을 줄여 블록이라고 한다. 같은 블록의 스레드는 공유 메모리(shared memory)를 함께 쓰고 블록 장벽(block barrier)에서 서로 기다릴 수 있다.</td></tr><tr className="block border-t sm:table-row"><th scope="row" className="block px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">한 번 제출한 작업표 전체</th><td className="block break-words p-3 align-top sm:table-cell">한 번에 제출하는 블록 전체가 그리드(grid)다. 이 예의 그리드는 스레드 4개씩 블록 3개로 이뤄진다. 장치에서 실행할 함수가 커널(kernel)이다.</td></tr><tr className="block border-t sm:table-row"><th scope="row" className="block px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">명령을 함께 진행하는 실행 묶음</th><td className="block break-words p-3 align-top sm:table-cell">NVIDIA GPU는 한 블록 안에서 스레드를 32개씩 워프(warp)로 묶는다. 워프 안의 자리를 레인(lane)이라 한다. 하나의 명령을 여러 스레드에 적용하는 방식을 SIMT라고 부른다.</td></tr><tr className="block border-t sm:table-row"><th scope="row" className="block px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">묶음을 실제로 실행하는 처리 구역</th><td className="block break-words p-3 align-top sm:table-cell">스케줄러는 블록을 실행할 자원이 남은 처리 구역(SM)에 블록을 배치한다. 스레드 하나가 물리 연산기 하나에 계속 고정되지는 않는다.</td></tr><tr className="block border-t sm:table-row"><th scope="row" className="block px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">좌표와 크기를 읽는 이름</th><td className="block break-words p-3 align-top sm:table-cell">threadIdx는 블록 안의 스레드 좌표, blockIdx는 그리드 안의 블록 좌표다. blockDim은 블록 크기, gridDim은 그리드 크기다. 뒤에 x나 y, z를 붙여 축을 고른다.</td></tr><tr className="block border-t sm:table-row"><th scope="row" className="block px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">계산 중인 값과 자원 점유</th><td className="block break-words p-3 align-top sm:table-cell">계산 중인 값을 레지스터에 둔다. 값이 많으면 컴파일러가 일부를 로컬 메모리로 보낼 수 있다. SM에 머무는 상주 블록(resident block)은 레지스터와 공유 메모리, 스레드 수 등의 한도를 함께 만족해야 한다.</td></tr></tbody></table></div>
    </section>
    <section id="trace" data-teach-level="4" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">7. 블록 2의 스레드 1은 99를 쓰고 2와 3은 건너뛴다</h2>
      <PartialWarpViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">주 프로그램이 스레드 4개씩 블록 3개를 제출한다. 블록 2가 어느 SM에 배치되든 blockIdx.x는 2이고 blockDim.x는 4다. 스레드 1은 2 × 4 + 1 = 9를 계산한다.</p>
        <p className="leading-8">번호 9는 배열 길이 10보다 작다. 두 입력의 시작점에서 각각 9 × 4 = 36바이트 떨어진 값을 읽는다. 9와 90을 더해 99를 결과 배열 9번에 쓴다. 내부 번호 2와 3은 각각 10과 11을 얻으므로 배열에 접근하지 않는다.</p>
        </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">워프는 한 블록 안에서만 구성한다. 스레드 4개짜리 블록 3개에는 자리가 일부만 찬 워프가 하나씩 생긴다. 스레드가 모두 12개여도 워프는 3개다. 블록 크기 4는 번호를 쉽게 따라가려고 택한 값이다. 이 설정에서 속도가 잘 나온다고 기대할 근거는 없다.</p>
      </div>

    </section>
    <section id="builtin-vars" data-teach-level="5" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">8. 필요한 블록 수를 올림하고 내장 변수로 크기를 읽는다</h2>
      <ShortExplainer spec={COUNT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">한 번의 실행 요청에서 blockDim이 나타내는 블록 크기는 모든 블록에 같다. 길이 10인 예에서 gridDim.x는 3이고 blockDim.x는 4다. 이 두 값으로 물리 코어를 몇 개 쓸지 지정할 수는 없다.</p>
        <p className="leading-8">다음 식으로 마지막 원소까지 맡길 블록 수를 구한다. 가장 빠른 블록 크기는 따로 측정해야 한다. 예제 코드에는 내장 변수와 장치의 자원 한도를 조회하는 API를 모았다. 입력 선언과 메모리 할당은 생략했다.</p>
      </div>
<ExplainedFormula question="마지막 원소까지 맡기려면 블록이 몇 개 필요할까?" idea="N을 B로 나눈 몫만 쓰면 남는 원소를 빠뜨린다. 나머지가 있을 때만 블록을 하나 더 둔다." formula={String.raw`G=\left\lceil\frac{N}{B}\right\rceil=\left\lfloor\frac{N+B-1}{B}\right\rfloor`} mobileFormula={String.raw`\begin{aligned}G&=\lceil N/B\rceil\\&=\left\lfloor\frac{N+B-1}{B}\right\rfloor\end{aligned}`} annotatedFormula={String.raw`G=\underbrace{\left\lceil N/B\right\rceil}_{\text{남는 원소가 있으면 한 묶음 추가}}`} operations={[{expression:String.raw`\lceil N/B\rceil`,annotation:["가득 찬 블록의 수에 남은 원소를 맡을 블록 수를 더한다.","10을 4로 나누면 몫이 2이고 나머지도 2다. 블록은 3개가 필요하다."]}]} terms={[{symbol:"N",name:"원소 수",description:"실제 입력 배열의 길이다."},{symbol:"B",name:"블록 크기",description:"1차원 블록 하나에 속한 스레드 수다."},{symbol:"G",name:"블록 수",description:"한 그리드 안에 만들 블록 수다."}]} assumptions={["N과 B가 양의 정수이고 B가 장치의 블록당 스레드 한도 이하여야 한다.","N + B − 1이 정수형 범위를 넘지 않아야 한다. 넘을 수 있다면 몫과 나머지로 올림을 계산한다.","N이 0이면 실행을 요청하지 않는 등 따로 처리한다."]} interpretation="10개를 4개씩 나누면 블록 3개에 스레드 12개다. 1,000개를 256개씩 나누면 블록 4개에 스레드 1,024개다. 마지막 24개는 경계 검사에서 빠진다." /><CodePanel title="CUDA 예제 · 실행 요청과 장치 한도 조회" code={layoutCode} />
    </section>
    <section id="source-1d" data-teach-level="5" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">9. 공식 vectorAdd 예제에서 9번과 10번은 어디서 갈릴까?</h2>
      <ShortExplainer spec={EXAMPLE} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">NVIDIA cuda-samples v13.0의 커밋 3f1c509…에 있는 vectorAdd.cu 49행은 blockDim.x × blockIdx.x + threadIdx.x로 번호 i를 구한다. 4 × 2 + 1 = 9다. 51행의 i &lt; numElements에 대입하면 9 &lt; 10이므로 52행에서 답을 쓴다.</p>
        <p className="leading-8">같은 코드에서 내부 번호를 2로 바꾸면 i는 10이다. 10 &lt; 10은 거짓이므로 배열을 읽거나 쓰지 않는다. 9번에서는 원본에 들어 있는 0.0f까지 더해도 이 예의 두 정숫값은 9 + 90 + 0.0f = 99가 된다.</p>
        <p className="leading-8">원본은 원소 50,000개와 블록당 스레드 256개를 쓴다. 여기서는 같은 함수에 길이 10, 스레드 4개와 값 9와 90을 넣어 봤다. 원본 파일과 라이선스는 그대로다. 옆의 코드 창을 펼치면 호스트의 복사와 실행 요청, 결과 확인도 볼 수 있다.</p>
      </div>
<CodeViewButton label="vectorAdd.cu · 47–54행" onClick={()=>sidebar.open("cuda-kernel",codeRefs["cuda-kernel"])} /><CodeViewButton label="호스트 원본 · 블록당 스레드 256개" onClick={()=>sidebar.open("cuda-launch",codeRefs["cuda-launch"])} /><SourceApplication source="NVIDIA cuda-samples v13.0 · 3f1c509 · 49–52행" excerpt="int i = blockDim.x * blockIdx.x + threadIdx.x;" application="4 × 2 + 1 = 9이고 9 < 10이므로 C[9]에 99를 쓴다. 같은 블록에서 내부 번호 2는 i가 10이라 접근하지 않는다." /><CitationBlock source="NVIDIA vectorAdd · 고정 원문" citeKey={1} href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/0_Introduction/vectorAdd/vectorAdd.cu">원소 번호를 구하는 식과 경계 검사, 원본의 실행 설정을 대조한다.</CitationBlock>
    </section>
    <section id="indexing-1d" data-teach-level="6" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">10. 배열이 커지면 정수형 범위와 오류가 드러난 시점을 확인한다</h2>
      <AsyncErrorViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">블록 번호가 3이고 크기가 128이면 내부 번호 17은 401번을 맡는다. 블록 번호 2, 크기 256, 내부 번호 5라면 517번을 얻는다. 배열 길이가 515이면 그 위치에 접근해서는 안 된다.</p>
        <p className="leading-8">원본 예제의 입력은 int로 충분히 담을 수 있다. 더 큰 입력을 위한 아래 예제에서는 곱하기 전에 size_t처럼 충분히 넓은 정수형으로 바꾼다. 곱셈에서 이미 범위를 넘었다면 그 뒤에 형을 바꿔도 원래 값을 되찾을 수 없다.</p>
        </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">실행 요청 직후에 cudaGetLastError로 잘못된 실행 설정 등의 오류를 확인한다. 비동기 계산 중의 접근 오류는 cudaDeviceSynchronize처럼 완료를 기다리는 지점에서도 확인해야 한다. 앞선 호출의 비동기 오류가 다음 API에서 보일 수 있어 호출 순서와 반환값을 함께 기록한다.</p>
      </div>
<ExplainedFormula question="블록이 다르고 내부 번호가 같으면 어떻게 구분할까?" idea="앞선 블록들이 맡은 길이를 건너뛰고 현재 블록 안의 위치를 더한다." formula={String.raw`i=\mathrm{blockIdx}.x\times\mathrm{blockDim}.x+\mathrm{threadIdx}.x`} mobileFormula={String.raw`i=bB+t`} annotatedFormula={String.raw`i=\underbrace{bB}_{\text{앞선 묶음의 길이}}+\underbrace{t}_{\text{묶음 안 위치}}`} operations={[{expression:"bB",annotation:["현재 블록 앞에 블록이 b개 있다. 블록마다 B개씩 자리를 맡는다."]},{expression:"+t",annotation:["현재 블록의 시작점에서 t칸 더 간다."]}]} terms={[{symbol:"b",name:"blockIdx.x",description:"현재 블록 번호다."},{symbol:"B",name:"blockDim.x",description:"블록마다 둔 스레드 수다."},{symbol:"t",name:"threadIdx.x",description:"블록 안의 스레드 번호다."}]} assumptions={["작업을 한 줄로 나눈 경우다.","곱셈과 덧셈 결과를 담을 수 있는 정수형이 필요하다.","계산한 번호 i가 배열 길이보다 작은지 따로 확인한다."]} interpretation="주어진 예에서는 2 × 4 + 1 = 9다. 큰 예에서는 3 × 128 + 17 = 401이다. 2 × 256 + 5 = 517은 길이 515인 배열의 범위를 벗어난다." /><CodePanel title="CUDA 예제 · 넓은 정수형과 오류 확인 시점 두 곳" code={vecAddCode} />
    </section>
    <section id="indexing-2d" data-teach-level="6" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">11. 행과 열을 따로 검사하고 한 줄의 주소로 바꾼다</h2>
      <RowMajorViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">여러 행을 이어 놓아도 앞선 구역의 길이를 건너뛰는 원리는 같다. 너비가 5이고 높이가 3이라면 2행 3열은 13번이다. 행과 열 모두 0부터 센다. 먼저 행 번호가 3보다 작은지, 열 번호가 5보다 작은지 확인한다.</p>
        <p className="leading-8">13번 원소의 크기가 4바이트라면 시작점에서 52바이트 떨어져 있다. cudaMallocPitch로 할당해서 행마다 여백이 있다면 너비에 원소 크기를 곱하는 대신 함수가 돌려준 실제 행 간격을 사용한다.</p>
        <p className="leading-8">밝기를 바꾸는 예제에서 1,920 × 1,080의 입력을 32 × 8 블록으로 나누면 그리드는 60 × 135다. 두 축 모두 남는 스레드가 없다. 크기가 딱 맞지 않는 입력도 받으려면 축마다 블록 수를 올림하고 두 좌표의 범위를 모두 확인한다.</p>
        </div>
      <BlockShapeViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">16 × 16과 32 × 8은 모두 스레드 256개지만 한 워프가 지나는 행은 달라질 수 있다. 한 행의 이웃 값을 읽을 때와 주변 경계까지 복사할 때 유리한 모양도 다를 수 있다. 직사각형과 블록 크기의 배수가 아닌 입력에서 정답을 먼저 확인하고 실제 요청량과 시간을 비교한다.</p>
      </div>
<ExplainedFormula question="행과 열을 한 줄의 원소 번호로 어떻게 바꿀까?" idea="각 축에서 블록의 시작점에 내부 좌표를 더한다. 다음으로 앞선 행의 원소 수에 현재 열 번호를 더한다." formula={String.raw`\begin{aligned}\mathrm{col}&=b_x B_x+t_x,\\\mathrm{row}&=b_y B_y+t_y,\\\mathrm{offset}&=\mathrm{row}\times W+\mathrm{col}.\end{aligned}`} mobileFormula={String.raw`\begin{aligned}\mathrm{col}&=b_xB_x+t_x\\\mathrm{row}&=b_yB_y+t_y\\\mathrm{offset}&=\mathrm{row}\,W+\mathrm{col}\end{aligned}`} annotatedFormula={String.raw`\begin{aligned}\mathrm{col}&=\underbrace{b_x B_x+t_x}_{\text{가로 시작점 + 가로 이동}},\\\mathrm{row}&=\underbrace{b_y B_y+t_y}_{\text{세로 시작점 + 세로 이동}},\\\mathrm{offset}&=\underbrace{\mathrm{row}\times W}_{\text{앞선 행의 원소 수}}+\mathrm{col}.\end{aligned}`} operations={[{expression:"b_xB_x+t_x",annotation:["블록의 가로 시작점에 블록 안의 가로 좌표를 더한다."]},{expression:"b_yB_y+t_y",annotation:["블록의 세로 시작점에 블록 안의 세로 좌표를 더한다."]},{expression:String.raw`\mathrm{row}\times W+\mathrm{col}`,annotation:["앞선 행마다 W개씩 건너뛰고 현재 열 번호만큼 이동한다."]}]} terms={[{symbol:"b_x,b_y",name:"블록 좌표",description:"그리드 안에서 가로와 세로 위치를 나타낸다."},{symbol:"B_x,B_y",name:"블록 크기",description:"블록 안에서 각 축에 놓인 스레드 수다."},{symbol:"t_x,t_y",name:"스레드 좌표",description:"블록 안에서의 위치다."},{symbol:"W",name:"행 너비",description:"한 행에 연속해서 저장한 원소 수다."}]} assumptions={["크기가 같은 원소를 행 우선 순서로 연속해서 저장한 배열이다.","row < H와 col < W를 각각 확인한 뒤 접근한다.","행 사이에 빈 바이트가 있다면 row × pitch + col × 원소 크기로 바이트 위치를 구한다."]} interpretation="너비 5와 높이 3에서 2행 3열은 2 × 5 + 3 = 13번이다. 너비 자리에 높이를 잘못 넣으면 2 × 3 + 3 = 9가 나온다." /><CodePanel title="CUDA 예제 · 행과 열의 경계를 검사하고 밝기 바꾸기" code={imageCode} />
    </section>
    <section id="warp-runtime" data-teach-level="6" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">12. 같은 워프 안에서 조건이 갈리면 결과와 속도는 어떻게 될까?</h2>
      <LaneMaskViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">같은 명령을 실행해도 레인마다 자기 값과 주소가 있다. 짝수 번호만 덧셈을 한다면 홀수 레인은 그 명령에 참여하지 않는다. 갈라진 경로를 나눠 실행하느라 시간이 더 들 수 있지만 각자의 조건을 따르면 결과는 맞을 수 있다.</p>
        <p className="leading-8">스레드 64개짜리 블록은 워프 두 개로 나뉜다. 스레드 37은 두 번째 워프의 5번 레인이다. 이 번호는 블록 안에서 한 줄로 세어 구한다. 서로 다른 블록의 스레드를 전체 배열 번호순으로 모아 워프를 만들지 않는다.</p>
        <p className="leading-8">같은 워프에서도 스레드가 독립적으로 진행할 수 있는 세대가 있다. 항상 같은 시점에 같은 작업을 한다고 가정해 동기화를 생략하면 안 된다. 참여 범위에 맞춰 동기화한다. 블록 전체가 함께 쓰는 값은 필요한 스레드가 모두 쓰기를 마치고 장벽을 통과한 뒤에 읽는다.</p>
      </div>

    </section>
    <section id="placement" data-teach-level="6" className="scroll-mt-20">
      <span id="paper-cuda-thread-model" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">13. 한 SM에 블록을 몇 개까지 올릴 수 있을까?</h2>
      <SmLimitViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">스레드 256개짜리 블록이 장치 한도 안에 있어도 레지스터나 공유 메모리를 많이 쓰면 같은 SM에 머물 수 있는 블록 수가 줄어든다. 블록이 아주 작으면 SM의 블록 수 한도에 먼저 닿을 수 있다.</p>
        <p className="leading-8">SM에 머무는 워프 수를 최대 상주 워프 수로 나눈 비율이 점유율(occupancy)이다. 이 비율이 높아도 모두 다음 명령의 입력을 기다린다면 명령을 내보낼 수 없다. 분석 도구의 eligible warps에서 다음 명령을 실행할 준비가 된 워프를 확인한다.</p>
        <p className="leading-8">장치가 허용하는 블록 크기 128과 256, 512를 비교한다고 하자. 같은 입력과 정답 기준을 쓰고 GPU와 컴파일러, 컴파일 옵션을 고정한다.</p>
        <p className="leading-8">먼저 레지스터 수와 공유 메모리 사용량을 확인한다. 이어 실제 점유율과 실행 가능한 워프 수, 메모리 처리량과 커널 시간을 기록한다. 프로그램에서 전송하고 완료를 기다리는 시간까지 더한 전체 시간도 비교한다.</p>
        </div>
      <ClusterPlacementViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">연산 능력(compute capability) 9.0부터는 스레드 블록 클러스터라는 선택적인 단위도 쓸 수 있다. 같은 클러스터의 블록은 여러 SM을 묶은 한 처리 구역인 GPC(GPU Processing Cluster)에 함께 배치된다. 한 GPC 안의 서로 다른 SM에 놓일 수도 있다. gridDim은 여전히 블록 수를 나타낸다.</p>
        <p className="leading-8">더 큰 크기를 따로 허용하지 않고 요청할 수 있는 이식 가능한 클러스터 크기는 최대 8블록이다. 작은 장치나 일부 분할 설정에서는 이보다 적을 수 있어 장치와 커널에 맞는 크기를 조회한다. 클러스터의 분산 공유 메모리를 쓴다면 다른 블록의 공유 공간이 유효한 동안 올바른 순서로 접근하도록 클러스터를 동기화해야 한다. 모든 CUDA GPU가 이 기능을 지원하지는 않는다.</p>
      </div>
<CitationBlock source="CUDA C++ Programming Guide 13.0.2 · Thread Hierarchy·SIMT·Thread Block Clusters" citeKey={2} href="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-c-programming-guide/index.html">블록의 독립적인 배치와 워프 구성, 클러스터의 지원 조건과 크기, 공유 메모리 사용 조건을 확인한다.</CitationBlock>
    </section>
    <section id="limits" data-teach-level="7" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">14. 각 칸에 답이 맞게 들어갔는지 확인한 뒤 속도를 잰다</h2>
      <ShortExplainer spec={VERIFY} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">열 칸 예에서는 남은 두 스레드가 배열에 접근하지 않는지, 9번에 99가 쓰였는지 확인한다. 이 결과만으로 스레드 4개짜리 블록이 장치를 효율적으로 채운다고 판단할 수는 없다.</p>
        <p className="leading-8">실제 커널은 입력 길이가 0과 1일 때, 블록 크기 바로 전후일 때, 직사각형이나 각 축이 블록 크기의 배수가 아닐 때도 확인한다. 주소를 계산하는 정수형의 범위와 행 간격, 스레드 사이의 의존 관계도 살핀다. 예비 실행 뒤 같은 조건에서 반복해서 재고 작업이 끝난 시점까지의 시간을 쓴다.</p>
        <p className="leading-8">원래 검산에서는 CUDA 장치의 실행 시간을 재지 않았다. 고정된 원문에 예시 값을 넣어 원소 번호와 범위 검사에 쓴 정수 계산을 확인했다. 값을 함께 쓰는 과정은 <Link to="/cs/gpu/cuda-shared-memory">공유 메모리</Link>에서, 요청 순서와 완료 시점은 <Link to="/cs/gpu/cuda-sync-streams">동기화와 스트림</Link>에서 살펴본다.</p>
      </div>

    </section>
    <ReviewPrompts questions={["원소 10개를 블록당 스레드 4개씩 나누면 스레드 몇 개가 배열에 접근하지 않을까? (7절과 8절)","스레드 4개짜리 블록 세 개를 워프 하나로 합칠 수 있을까? (7절과 12절)","너비 5와 높이 3인 배열에서 2행 3열은 몇 번 원소일까? 원소가 4바이트면 시작점에서 얼마나 떨어졌을까? (11절)"]} />
    <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={{cuda:{id:"cuda",label:"NVIDIA cuda-samples · v13.0",badgeClass:"bg-sky-50 border-sky-300 text-sky-800"},hip:{id:"hip",label:"ROCm HIP-Examples · pinned source",badgeClass:"bg-amber-50 border-amber-300 text-amber-800"}}} />
  </div>;}
