import ShortExplainer from "@/components/viz/ShortExplainer";
import { GROUPS, TIME } from "./amd-gpu-execution-and-hip/viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs, fileTrees } from "@/pages/articles/gpu/gpu-execution-sources/codeRefs";
import LaneGroupingViz from "./amd-gpu-execution-and-hip/viz/LaneGroupingViz";
import LaneMemoryPathViz from "./amd-gpu-execution-and-hip/viz/LaneMemoryPathViz";
import LdsBankViz from "./amd-gpu-execution-and-hip/viz/LdsBankViz";
import ByteTotalViz from "./amd-gpu-execution-and-hip/viz/ByteTotalViz";
import SharedPerLaneViz from "./amd-gpu-execution-and-hip/viz/SharedPerLaneViz";
import WarpSizeTargetViz from "./amd-gpu-execution-and-hip/viz/WarpSizeTargetViz";
import VgprPressureViz from "./amd-gpu-execution-and-hip/viz/VgprPressureViz";
import BoundsCheckViz from "./amd-gpu-execution-and-hip/viz/BoundsCheckViz";
import BallotWidthViz from "./amd-gpu-execution-and-hip/viz/BallotWidthViz";

/** teach-system S→B→0…7. Same 64-element trace; official source snapshots pinned. */
export default function Article() {
  const sidebar = useCodeSidebar();
  return <div className="space-y-16">
    <section id="overview" data-teach-level="S" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1 · 다른 GPU에서 37번 덧셈은 누가 맡을까?</h2>
      <ShortExplainer spec={GROUPS} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">두 배열에서 같은 번호의 원소를 하나씩 꺼내 더한다. 원소는 배열마다 64개다. 37번 덧셈은 GPU가 작업을 32개씩 묶으면 두 번째 묶음의 5번 자리에서, 64개씩 묶으면 첫 번째 묶음의 37번 자리에서 실행된다. 번호는 모두 0부터 센다.</p>
        <p className="leading-8">CUDA 코드를 AMD GPU에서 실행할 수 있도록 HIP으로 옮긴다고 하자. 먼저 답이 같은지 확인한다. 그다음 어느 작업이 같은 명령을 수행하고 어느 저장 공간을 함께 쓰는지 살핀다. 두 회사가 공개한 구현을 비교하되 특정 제품의 성능 순위를 매기지는 않는다.</p>
      </div>
      <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            37번의 자리가 바뀌어도 어떤 입력으로 어떤 결과를 내야 하는지는 같다.
          </p>
    </section>
    <section id="black-box" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2 · 두 배열을 보내면 결과 하나가 돌아온다</h2>
      <NumericPath title="같은 작업을 두 실행 환경에 제출하기" steps={[{"label": "입력", "value": "배열 두 개에 각 64개"}, {"label": "번역과 배치", "value": "해당 칩 명령"}, {"label": "출력", "value": "64개"}]} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">컴파일러가 덧셈 함수를 대상 칩의 명령으로 바꾼다. 주 프로그램은 두 입력 배열을 GPU에 보내고 함수를 호출한다. GPU는 작업을 묶어 값을 읽고 더한 뒤 결과를 쓴다. 실행이 끝나면 주 프로그램이 결과 배열을 가져온다.</p>
        <p className="leading-8">장치마다 덧셈 명령의 형태와 작업 묶음의 크기가 다를 수 있다. 답을 대조한 다음에는 각 장치가 어느 단계에서 기다리는지 확인한다.</p>
      </div>
      <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">우선 64개 덧셈에 필요한 데이터의 양을 세어 보자.</p>
    </section>
    <section id="case" data-teach-level="0" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3 · 입력 512바이트를 읽고 결과 256바이트를 쓴다</h2>
      <ByteTotalViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">원소 하나가 4바이트라고 가정한다. 배열 하나는 64 × 4 = 256바이트다. 입력 배열 두 개를 읽고 결과 배열 하나를 쓰므로 유효 데이터는 총 768바이트다. 덧셈 64번을 한 블록에 맡긴다.</p>
        <p className="leading-8">이 블록에서 한 번에 같은 명령에 참여할 작업 수가 32개면 두 묶음이고 64개면 한 묶음이다. 32개씩 묶으면 37번은 두 번째 묶음의 5번이다. 64개씩 묶으면 첫 번째 묶음의 37번이다. 묶음 수가 절반으로 줄어도 실행 시간이 절반으로 준다고 단정할 수 없다.</p>
      </div>
      <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">묶음이 바뀌면 37번과 함께 일하는 이웃도 달라진다.</p>
    </section>
    <section id="picture" data-teach-level="1" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4 · 32비트로 37번 작업의 참여를 표시할 수 있을까?</h2>
      <LaneGroupingViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">각 작업이 자기 입력만 더하면 묶음이 달라도 답은 같다. 반면 이웃의 값을 모아 더하거나 어느 작업이 조건을 만족했는지 알아보려면 함께 실행되는 범위를 알아야 한다.</p>
        <p className="leading-8">묶음 안의 자리를 비트 하나씩으로 표시하면 32비트로는 0~31번 자리만 나타낼 수 있다. 두 번째 묶음의 5번은 표시할 수 있지만 첫 번째 묶음의 37번은 표시할 수 없다. 64개씩 묶는 장치로 옮길 때 이런 가정을 확인한다.</p>
      </div>
      <NumericPath title="37번 작업의 위치" steps={[{"label": "작업 번호", "value": "37"}, {"label": "32개 단위", "value": "묶음 1·위치 5"}, {"label": "64개 단위", "value": "묶음 0·위치 37"}]} />
      <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">함께 실행되는 작업들은 무엇을 공유하고 어떤 값을 따로 둘까?</p>
    </section>
    <section id="need" data-teach-level="2" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">5 · 덧셈 명령은 함께 쓰고 입력값은 따로 둔다</h2>
      <SharedPerLaneViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">같은 동작을 하는 작업들을 묶으면 명령을 가져오고 해석하는 일을 함께 할 수 있다. 입력과 중간값은 작업마다 다르다. 모든 작업이 공통으로 쓰는 값은 한 곳에 두면 불필요한 복제를 줄일 수 있다.</p>
        <p className="leading-8">
            블록이 같은 입력 조각을 여러 번 사용한다면 그 조각을 함께 쓸 공간에 옮겨 두면 좋다. 이번 덧셈에서는 각 입력을 한 번만 쓴다. 다른 공간으로 옮기면 복사 명령과 대기 시간만 늘 수 있으므로 바로 읽고 쓰는 경로부터 측정한다.
          </p>
      </div>
      <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">AMD 문서에서는 함께 실행하는 작업과 그 작업을 처리하는 장치를 어떻게 구분할까?</p>
    </section>
    <section id="names" data-teach-level="3" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">6 · CU가 실행하는 작업 묶음을 웨이브프런트라고 한다</h2>
      <WarpSizeTargetViz />
      <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
        <table data-role-name-table className="w-full table-fixed text-left text-sm leading-7">
          <caption className="sr-only">앞에서 본 역할에 이름 붙이기</caption>
          <thead className="hidden bg-neutral-50 sm:table-header-group dark:bg-neutral-900"><tr><th scope="col" className="w-[30%] p-3 align-top">앞에서 본 역할</th><th scope="col" className="p-3 align-top">이름과 이 사례에서의 뜻</th></tr></thead>
          <tbody>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">명령을 함께 실행하는 묶음</th><td className="block break-words p-3 align-top sm:table-cell">AMD는 이 묶음을 웨이브프런트(wavefront)라고 부른다. CDNA 계열은 작업 64개가 기본 단위다. 묶음 안의 자리 하나가 레인(lane)이다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">묶음을 실행하는 장치</th><td className="block break-words p-3 align-top sm:table-cell">연산 장치(Compute Unit)를 줄여 CU라고 한다. CUDA의 SM과 역할을 비교할 수 있지만 개수나 내부 배치를 그대로 환산할 수는 없다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">개별 값과 공통 값</th><td className="block break-words p-3 align-top sm:table-cell">레인마다 다른 벡터 값은 벡터 레지스터(VGPR)에, 묶음이 공통으로 쓰는 스칼라 값은 스칼라 레지스터(SGPR)에 둔다. CUDA 레지스터와 비교할 때도 역할부터 맞춘다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">작업들이 직접 공유하는 공간</th><td className="block break-words p-3 align-top sm:table-cell">LDS(Local Data Share)는 CUDA의 공유 메모리에 대응한다. 어떤 데이터를 채우고 언제 사용할지는 프로그램이 관리한다. 캐시는 하드웨어가 관리한다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">프로그램과 실행 도구</th><td className="block break-words p-3 align-top sm:table-cell">HIP은 CUDA와 비슷한 코드 작성 방식과 실행 API를 제공한다. ROCm은 컴파일러와 런타임, 수학 라이브러리와 분석 도구까지 포함한다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">계산과 그래픽에 쓰이는 구조</th><td className="block break-words p-3 align-top sm:table-cell">CDNA는 데이터센터의 계산에, RDNA는 그래픽과 계산에 쓰인다. 운영체제와 라이브러리 지원 여부는 제품별로 확인한다.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="leading-8"><code>warpSize</code>는 명령에 참여하는 묶음의 폭이다. ROCm 7.0의 HIP 문서는 gfx9에서 64, gfx10 이상에서 32라고 명시한다. RDNA 명령어 규격(ISA)으로 64개 단위인 wave64를 표현할 수 있어도 이 버전의 HIP 런타임은 gfx10 이상에서 64를 지원하지 않는다. 이식할 때는 대상 장치의 <code>warpSize</code>를 조회한다.</p>
      <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            이제 CDNA4의 CU에서 37번 레인이 읽고 쓸 위치를 계산해 보자.
          </p>
    </section>
    <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">7 · CDNA4에서 37번 레인은 148바이트 떨어진 값을 읽는다</h2>
      <LaneMemoryPathViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">MI350X와 MI355X에 쓰인 CDNA4에서 스레드 64개짜리 블록 하나를 실행한다고 하자. 레인 64개가 웨이브프런트 하나를 이룬다. 37번 레인은 입력 A와 B 각각의 시작점에서 37 × 4 = 148바이트 떨어진 값을 읽는다. 읽은 값은 레인별 VGPR에 놓인다. 벡터 덧셈을 한 뒤 같은 번호의 결과를 쓴다. 공통 주소의 일부나 같은 제어 값은 스칼라 경로를 쓸 수 있다. 실제 배정은 컴파일러가 만든 명령을 확인해야 한다.</p>
        <p className="leading-8">CU의 L1 다음에는 연산 칩(XCD)마다 L2가 있다. 그다음에는 메모리 쪽의 인피니티 캐시(Infinity Cache)와 제어기를 거쳐 HBM에 닿는다. 캐시에서 값을 찾으면 다음 단계에서 덜 읽는다. 배열 하나에서 읽는 유효 데이터 256바이트와 각 계층의 전송량은 다를 수 있다. NVIDIA의 32바이트 섹터 계산을 AMD의 실제 전송 규칙으로 가정할 수는 없다.</p>
        <LdsBankViz />
        <p className="leading-8">CDNA4 백서 2258402-C의 9쪽에 따르면 LDS 용량은 160 KB다. 이전 세대인 CDNA3까지는 LDS를 뱅크 32개로 나눴다. 각 뱅크에는 32비트, 곧 4바이트인 항목이 512개씩 들어갔다. 따라서 용량은 32 × 512 × 4 = 65,536바이트였다. 1 KB를 1,024바이트로 세면 64 KB다.</p>
      </div>
      <NumericPath title="CDNA3 LDS 용량을 단위별로 곱하기" steps={[{"label": "뱅크 수", "value": "32개"}, {"label": "× 뱅크당 항목 512개", "value": "16,384개", "detail": "LDS 전체의 32비트 칸 수"}, {"label": "× 항목당 4바이트", "value": "65,536바이트", "detail": "1KB=1,024바이트로 나누면 64KB"}]} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">CDNA3에서 뱅크 하나는 한 번에 4바이트를 읽는다. 뱅크 32개가 한 클록에 함께 읽는 양은 32 × 4 = 128바이트다. 백서는 CDNA4에서 뱅크 수를 늘리면서 용량을 160 KB로 키웠고 “doubles the read bandwidth to 256 bytes per clock”이라고 적었다. 클록당 읽기 대역폭이 256바이트로 두 배가 됐다는 뜻이다.</p>
        <p className="leading-8">서로 다른 주소가 동시에 같은 뱅크를 요구하면 접근을 여러 번으로 나눠야 할 수 있다. 백서에는 CDNA4의 정확한 뱅크 수가 없다. MI355X에서는 CDNA3의 64 KB와 뱅크 32개라는 조건을 그대로 쓸 수 없다. CUDA에서 쓴 패딩을 적용하기 전에 대상 장치의 뱅크 수와 명령별 읽기 단위를 ISA 문서와 측정으로 확인한다.</p>
        <VgprPressureViz />
        <p className="leading-8">웨이브프런트마다 VGPR을 많이 쓰면 함께 머물 수 있는 웨이브프런트가 줄거나 일부 값이 전용 임시 메모리(private scratch)로 밀려날 수 있다. 이 현상이 스필이다. 블록마다 사용하는 LDS의 양도 동시에 머물 수 있는 블록 수를 제한한다. 덧셈은 똑같이 64번 하더라도 불필요한 임시 배열을 넣으면 느려질 수 있다.</p>
        <p className="leading-8">공유 공간을 쓰는 변형에서는 필요한 모든 스레드가 블록 동기화 지점에 도달해야 한다. 웨이브프런트 하나로 실행해도 동기화와 메모리 가시성 규칙을 따라야 한다. 비동기 복사에서는 요청을 보낸 시점과 복사 완료 시점, 값을 쓰기 시작하는 시점을 구분하고 대상 장치의 명령과 런타임이 각각 무엇을 보장하는지 확인한다.</p>
      </div>
      <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">37번의 위치를 AMD가 공개한 코드로도 계산해 보자.</p>
    </section>
    <section id="source" data-teach-level="5" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">8 · AMD 예제는 두 좌표를 원소 번호 37로 바꾼다</h2>
      <BoundsCheckViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">ROCm HIP-Examples의 커밋 <code>cdf9d101…</code>에서 <code>vectoradd_float</code> 함수는 x와 y를 먼저 구하고 <code>i = y × width + x</code>로 원소 번호를 계산한다. 너비 64, 높이 1, 블록 크기 64 × 1로 놓으면 x = 37, y = 0이므로 i = 37이다. 함수는 <code>b[37]</code>과 <code>c[37]</code>을 더해 <code>a[37]</code>에 쓴다.</p>
        <p className="leading-8">원본의 배열은 1,024 × 1,024이고 블록은 16 × 16이다. 64 × 1은 번호를 구하는 규칙만 적용해 본 예다. 원본은 <code>i &lt; width × height</code>를 검사한다. 배열 너비가 블록 너비의 배수가 아닐 때는 이 조건을 만족해도 x가 범위를 벗어날 수 있다. 크기를 바꿀 때는 <code>x &lt; width</code>와 <code>y &lt; height</code>를 각각 확인하고 호출할 블록 수도 함께 검증한다.</p>
        <p className="leading-8">옆에서 열어 볼 수 있는 원본 파일에는 HIP 헤더를 포함하는 구문과 메모리 할당, 복사와 커널 호출도 들어 있다. 이 커밋의 예제가 현재 ROCm이 지원하는 모든 장치의 성능을 보장하지는 않는다.</p>
      </div>
      <CodeViewButton label="AMD vectoradd_hip.cpp · 46–61행" onClick={() => sidebar.open("hip-kernel", codeRefs["hip-kernel"])} /><SourceApplication source="ROCm HIP-Examples ·cdf9d101 ·54–56행" excerpt="int i = y * width + x;" application="너비 64, 높이 1에 x = 37, y = 0을 넣으면 i = 37이다. CUDA 예제와 변수 이름이 다르니 각 배열의 역할부터 맞춘다." /><CitationBlock source="ROCm HIP-Examples ·cdf9d101 ·54–56행" citeKey={1} href="https://github.com/ROCm/HIP-Examples/blob/cdf9d101acd9a3fc89ee750f73c1f1958cbd5cc3/vectorAdd/vectoradd_hip.cpp">54~56행에서 원소 번호 i를 구하고 범위를 검사한 뒤 두 값을 더한다.</CitationBlock>
      <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">CUDA 코드도 원소 번호 37을 구한다. 이 번호만 같으면 그대로 옮겨도 될까?</p>
    </section>
    <section id="comparison" data-teach-level="6" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">9 · 함수 이름을 바꿔도 32비트로는 37번 비트를 담지 못한다</h2>
      <BallotWidthViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">CUDA가 계산한 64 × 0 + 37과 HIP이 계산한 0 × 64 + 37은 모두 37이다. 각자 맡은 원소끼리 더하는 연산은 두 구현의 입력과 출력만 잘 구별해도 답을 대조하기 쉽다.</p>
        <p className="leading-8">HIPIFY 문서에는 “HIPIFY does not automatically convert all CUDA code into HIP code seamlessly”라고 적혀 있다. 자동 변환을 지원하지 않는 구문은 사람이 살펴야 한다.</p>
        <p className="leading-8">예를 들면 코드에 직접 넣은 PTX 명령과 32개를 가정한 레인 마스크를 살펴볼 수 있다. 다만 2026년 10월 9일에 확인한 HIPIFY 문서에서는 인라인 PTX를 명시한 문장을 찾지 못했다. 특정 라이브러리 구현의 성능까지 자동으로 옮겨지지는 않는다.</p>
        <p className="leading-8">HIP의 <code>__ballot</code>은 레인별 조건을 비트 하나씩으로 모아 <code>unsigned long long</code> 형식으로 돌려준다.</p>
        <p className="leading-8">HIP 문서는 “the __ballot and __activemask built-ins in HIP have a 64-bit return value (unlike the 32-bit value returned by the CUDA built-ins)”라고 설명한다. HIP의 두 함수가 돌려주는 값은 64비트이고 CUDA의 대응 함수가 돌려주는 값은 32비트다.</p>
        <p className="leading-8">37번 레인의 조건은 결과의 37번 비트에 들어간다. 이 값을 32비트 변수에 받으면 0~31번 비트만 남아 37번 레인의 참여를 알 수 없다.</p>
        <p className="leading-8">이식할 때는 메모리 할당과 복사, 커널 호출 및 완료 확인부터 맞추고 CPU가 계산한 답과 비교한다. 다음으로 32를 상수로 쓴 곳에 대상 장치의 <code>warpSize</code>와 지원하는 마스크 형식을 써야 하는지 살핀다. 마지막으로 장치별 레지스터와 LDS 사용량, 메모리 전송 지표를 보며 블록 크기와 데이터 배치를 바꿔 측정한다. 웨이브프런트 안에서 값을 하나로 모으는 연산은 독립적인 덧셈 64번보다 확인할 조건이 많다.</p>
        <p className="leading-8">행렬 계산에는 CDNA의 MFMA와 RDNA3 이후의 WMMA 명령이 있다. 실제 명령은 데이터 형식과 행렬 크기, 대상 장치에 따라 달라진다. 이번처럼 독립적인 덧셈만 64번 하는 작업에는 행렬곱 명령인 MFMA를 쓸 이유가 없다.</p>
        <p className="leading-8">두 명령 계열을 다루는 상위 라이브러리가 rocWMMA다. 문서는 “The API is seamless across the supported CDNA and RDNA architectures.”라고 설명한다. 지원하는 두 구조에서 공통 API를 쓸 수 있다는 뜻이다. 2026년 10월 9일 확인 당시 세대별 지원 GPU 표는 확인하지 못했다. 실제 대상 장치는 선택한 ROCm 릴리스의 지원표에서 따로 확인한다.</p>
        <p className="leading-8">이 글은 ROCm 7.0.0의 HIP 문법과 실행 모델, CDNA4 ISA를 기준으로 한다. 제품 내부 구성은 2025년 10월 1일 개정 백서를 따랐다. CDNA5 등 후속 발표는 검증 범위에서 뺐다. 설치할 때는 선택한 ROCm 릴리스가 GPU와 운영체제를 모두 지원하는지 확인한다.</p>
      </div>
      <CodeViewButton label="NVIDIA vectorAdd.cu ·같은 37번 계산" onClick={() => sidebar.open("cuda-kernel", codeRefs["cuda-kernel"])} /><SourceApplication source="NVIDIA vectorAdd ·3f1c509 ·49행" excerpt="int i = blockDim.x * blockIdx.x + threadIdx.x;" application="64 × 0 + 37과 HIP의 0 × 64 + 37은 같은 원소를 가리킨다. 묶음 크기나 속도까지 같다고 볼 수는 없다." /><CitationBlock source="NVIDIA vectorAdd ·3f1c509 ·49행" citeKey={2} href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/0_Introduction/vectorAdd/vectorAdd.cu">49행에서 블록 크기와 블록 번호, 스레드 번호로 원소 번호를 구한다.</CitationBlock><CitationBlock source="AMD HIP7.0.0 ·hardware implementation" citeKey={3} href="https://rocm.docs.amd.com/projects/HIP/en/docs-7.0.0/understand/hardware_implementation.html">CU와 웨이브프런트의 관계를 설명한다. 제품별 성능은 따로 측정해야 한다.</CitationBlock><CitationBlock source="AMD CDNA4 Architecture 2258402-C ·9쪽" citeKey={4} href="https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/white-papers/amd-cdna-4-architecture-whitepaper.pdf">CDNA3의 뱅크 32개에 각 512개씩 들어간 32비트 항목과 CDNA4의 LDS 용량 160 KB, 클록당 읽기 256바이트를 비교한다. 메모리 계층의 세대별 구성도 확인할 수 있다.</CitationBlock><CitationBlock source="AMD CDNA4 ISA ·Matrix Arithmetic" citeKey={5} href="https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/instruction-set-architectures/amd-instinct-cdna4-instruction-set-architecture.pdf">MFMA 명령이 지원하는 장치와 피연산자, 행렬 크기를 확인한다.</CitationBlock>
      <CitationBlock source="HIP 7.0.0 · warpSize" citeKey={6} href="https://rocm.docs.amd.com/projects/HIP/en/docs-7.0.0/how-to/hip_cpp_language_extensions.html#warpsize">장치별 warpSize와 HIP의 지원 범위를 확인한다.</CitationBlock>
      <CitationBlock source="AMD HIPIFY · documentation" citeKey={7} href="https://rocm.docs.amd.com/projects/HIPIFY/en/latest/index.html">자동 변환의 한계를 설명한다. 인라인 PTX를 명시한 미지원 목록은 확인하지 못했다.</CitationBlock>
      <CitationBlock source="AMD rocWMMA · What is rocWMMA" citeKey={8} href="https://rocm.docs.amd.com/projects/rocWMMA/en/latest/what-is-rocwmma.html">CDNA와 RDNA에서 쓰는 공통 API를 설명한다. 2026년 10월 9일 확인 당시 세대별 지원 GPU 표는 확인하지 못했다.</CitationBlock>
      <CitationBlock source="HIP 7.0.0 · Warp vote and ballot functions" citeKey={9} href="https://rocm.docs.amd.com/projects/HIP/en/docs-7.0.0/how-to/hip_cpp_language_extensions.html#warp-vote-and-ballot-functions"><code>__ballot</code>·<code>__activemask</code>는 HIP에서 64비트, CUDA에서 32비트 값을 반환한다. 2026년 10월 9일 확인한 내용이다.</CitationBlock>
      <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">37번의 결과와 참여 비트를 확인하고 나면 장치별 실행 시간을 비교할 차례다.</p>
    </section>
    <section id="limits" data-teach-level="7" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">10 · 묶음 수가 절반으로 줄면 실행 시간도 절반이 될까?</h2>
      <ShortExplainer spec={TIME} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">실행 묶음의 폭은 한 명령에 참여하는 논리적 작업 수다. 묶음의 폭이 32에서 64로 바뀌었다고 두 배 빠르거나 느리다고 단정할 수 없다. 실제 명령 처리량과 메모리 대기, 분기 경로와 동시에 쓸 수 있는 자원에 따라 시간이 달라진다.</p>
        <p className="leading-8">같은 GPU도 연산 구역과 메모리 구역 설정, 컴파일러 옵션에 따라 사용할 수 있는 자원과 주소에 접근하는 경로가 달라질 수 있다. 정확한 GPU 모델명(SKU), gfx 대상, ROCm 및 드라이버 버전, 데이터 형식, 배열 크기와 장치의 실행이 끝났다고 보는 기준을 함께 기록한다.</p>
        <p className="leading-8">여기서는 원본 코드를 대조하고 원소 위치와 바이트 수를 검산했다. HIP 코드를 컴파일하거나 AMD 장치에서 실행하지는 않았다. 실제로 옮긴 코드는 경계에서도 답을 확인하고 동기화 오류가 없는지 검사해야 한다. 전체 완료 시간과 성능 지표도 같은 조건에서 측정한다.</p>
      </div>
      <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이 예에서 보존할 값은 37번의 계산 결과다. 묶음의 폭과 레인 번호, 실제 처리량은 대상 장치에서 확인한다.</p>
    </section>
    <ReviewPrompts questions={["CDNA의 64개 묶음에서 37번 작업은 몇 번 레인에 놓일까? (7절)", "64개 묶음의 참여를 32비트로 표시하면 무엇을 놓칠까? (4절과 9절)", "MI355X에도 CDNA3의 LDS 64 KB를 가정할 수 있을까? (7절)"]} />
    <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={{ cuda: { id: "cuda", label: "NVIDIA cuda-samples · v13.0", badgeClass: "bg-sky-50 border-sky-300 text-sky-800" }, hip: { id: "hip", label: "ROCm HIP-Examples · 보관한 원본", badgeClass: "bg-amber-50 border-amber-300 text-amber-800" } }} />
  </div>;
}
