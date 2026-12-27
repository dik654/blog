import ShortExplainer from "@/components/viz/ShortExplainer";
import { START, SIZE, REUSE, LEVEL, BAND } from "./gpu-memory-hierarchy-and-roofline/viz/sectionHeads.shorts";
import { RooflineArithmeticViz } from "@/components/articles/calculation-structure-gallery";
import { Link } from "react-router-dom";
import AddressSectorsViz from "@/pages/articles/gpu/gpu-memory-hierarchy-and-roofline/viz/AddressSectorsViz";
import RooflineCeilingViz from "@/pages/articles/gpu/gpu-memory-hierarchy-and-roofline/viz/RooflineCeilingViz";
import BytesInFlightViz from "@/pages/articles/gpu/gpu-memory-hierarchy-and-roofline/viz/BytesInFlightViz";
import BelowRoofBranchViz from "@/pages/articles/gpu/gpu-memory-hierarchy-and-roofline/viz/BelowRoofBranchViz";
import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs, fileTrees } from "@/pages/articles/gpu/gpu-execution-sources/codeRefs";

/** teach-system S→B→0…7. Same 64-element trace; official source snapshots pinned. */
export default function Article() {
  const sidebar = useCodeSidebar();
  return <div className="space-y-16">
    <section id="overview" data-teach-level="S" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1 · 64번만 더하는데 GPU는 무엇을 기다릴까?</h2>
      <ShortExplainer spec={START} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">두 배열의 원소를 64번 더할 때 계산은 금방 끝나도 입력을 기다리느라 연산 장치가 쉴 수 있다. 데이터를 가져오는 속도가 느린지, 다음 주소를 몰라 요청조차 내지 못하는지에 따라 고칠 곳이 다르다.</p>
        <p className="leading-8">덧셈 64번에 필요한 768바이트가 어디를 지나는지 따라가 보자. 주소 사이의 간격을 바꿔 보고 계산과 전송이 각각 처리량을 얼마나 제한하는지 구한다. 실제 측정값이 두 상한보다 낮아도 원인을 알려면 더 살펴야 한다.</p>
      </div>
      <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">먼저 요청한 양과 실제로 이동한 양이 어디서 달라지는지 살핀다.</p>
    </section>
    <section id="black-box" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2 · 가까운 곳에서 값을 찾으면 어디까지 덜 읽을까?</h2>
      <NumericPath title="값을 찾지 못하면 다음 단계에서 읽는다" steps={[{"label": "계산 직전", "value": "연산에 쓸 값"}, {"label": "가까운 보관", "value": "최근 데이터"}, {"label": "큰 저장소", "value": "원본 배열"}]} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">계산에 바로 쓸 값은 연산 장치 가까이에 둔다. 더 필요한 값은 보다 크고 멀리 있는 저장소에서 찾는다. 최근에 쓴 값을 가까운 곳에서 찾으면 먼 저장소까지 다시 읽으러 갈 필요가 없다.</p>
        <p className="leading-8">프로그램이 요구한 양과 실제로 칩 밖으로 오간 양이 달라질 수 있다. 처리량을 계산하기 전에 어느 지점을 지나는 바이트를 셀지 정한다.</p>
      </div>
      <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">우선 요청량과 실제 전송량이 같다고 가정하자.</p>
    </section>
    <section id="case" data-teach-level="0" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3 · 두 배열을 읽고 결과를 쓰면 총 768바이트다</h2>
      <ShortExplainer spec={SIZE} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">원소 64개짜리 배열 두 개를 더한다고 하자. 원소 하나가 4바이트면 입력으로 512바이트를 읽고 결과로 256바이트를 쓴다. 덧셈 64번에 필요한 유효 데이터는 768바이트다. 1바이트당 64 ÷ 768 = 1/12번 더하는 셈이다.</p>
        <p className="leading-8">이 덧셈을 초당 최대 1조 번 처리할 수 있고 같은 메모리 경계에서 초당 최대 1조 바이트를 옮길 수 있다고 하자. 연습을 위해 정한 값이다. 실제 GPU의 사양이나 복사와 요청 시작에 드는 비용은 반영하지 않았다.</p>
      </div>
      <NumericPath title="원소 하나를 기준으로 다시 세면 같은 비율이 나온다" steps={[
        { label: "입력 두 개", value: "4 + 4 = 8 B", detail: "한 배열에서 한 원소씩 읽는다." },
        { label: "결과 한 개", value: "8 + 4 = 12 B", detail: "결과 하나를 쓰는 양도 더한다." },
        { label: "덧셈 한 번", value: "1/12 FLOP/B", detail: "64개로 늘려도 이 비율은 같다." },
      ]} />
      <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 768바이트를 요청해도 주소 배치에 따라 전송 횟수가 달라진다. 첫 32개가 입력 하나를 읽는 경우부터 살핀다.</p>
    </section>
    <section id="picture" data-teach-level="1" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4 · 연속된 128바이트가 언제 다섯 조각에 걸칠까?</h2>
      <AddressSectorsViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">작업 32개가 4바이트씩 연속으로 읽으면 유효 데이터는 128바이트다. 시작 주소가 128바이트 경계에 맞을 때는 32바이트 조각 네 개에 들어간다. 시작점이 4바이트 밀리면 다섯 조각에 걸친다. 총 160바이트 중 유효한 부분은 128 ÷ 160 = 80%다.</p>
        <p className="leading-8">원소 하나씩 건너뛰어 간격이 2가 되면 32바이트 조각 여덟 개에 걸쳐 총 256바이트가 된다. 간격을 8로 늘리면 32개 조각에 걸쳐 1,024바이트가 된다. 이 예에서 마지막으로 읽는 원소는 31 × 8 = 248번이다. 간격 8을 시험할 때는 원래의 64개짜리 배열과 별개로 원소가 최소 249개인 입력을 가정한다.</p>
      </div>
      <NumericPath title="32개 작업이 유효 128B를 요청하는 세 가지 주소 배치" steps={[{"label": "연속·정렬", "value": "4×32B"}, {"label": "간격 2", "value": "8×32B"}, {"label": "간격 8", "value": "32×32B"}]} />
      <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주소에 따라 요청이 걸친 조각이 4개, 5개, 8개, 32개로 늘었다. 실제로 먼 저장소에서 읽는 양은 아직 계산하지 않았다.</p>
    </section>
    <section id="need" data-teach-level="2" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">5 · 주소를 모으는 일과 값을 재사용하는 일은 어떻게 다를까?</h2>
      <ShortExplainer spec={REUSE} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
            가까운 주소의 요청을 하나로 묶으면 가져온 데이터 중 더 많은 부분을 쓸 수 있다. 여러 계산이 같은 입력을 반복해 쓸 때는 그 값을 가까운 곳에 보관해 재사용하면 다시 읽으러 갈 일이 줄어든다.
          </p>
        <p className="leading-8">이번 덧셈은 각 입력을 한 번만 읽는다. 공동 작업 공간에 복사하고 기다려도 원본에서 읽을 양이 줄지 않을 수 있다. 데이터 이동을 줄여서 아낀 시간과 새로 생긴 복사 및 대기 시간을 비교한다.</p>
      </div>
      <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 값을 누가 언제 쓸 수 있는지는 저장소와 주소 공간을 나눠 보면 분명해진다.</p>
    </section>
    <section id="names" data-teach-level="3" className="scroll-mt-20">
      <span id="hierarchy" className="scroll-mt-20" />
      <span id="paper-hopper-h100-memory" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">6 · 누가 쓸 수 있는 값이고 어디에 저장될까?</h2>
      <ShortExplainer spec={LEVEL} />
      <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
        <table data-role-name-table className="w-full table-fixed text-left text-sm leading-7">
          <caption className="sr-only">앞에서 본 역할에 이름 붙이기</caption>
          <thead className="hidden bg-neutral-50 sm:table-header-group dark:bg-neutral-900"><tr><th scope="col" className="w-[30%] p-3 align-top">앞에서 본 역할</th><th scope="col" className="p-3 align-top">이름과 이 사례에서의 뜻</th></tr></thead>
          <tbody>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">개별 값과 공유하는 값</th><td className="block break-words p-3 align-top sm:table-cell">스레드의 계산값은 레지스터(register)에 둔다. 블록이 직접 관리하며 함께 쓰는 공간은 공유 메모리(shared memory)다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">최근 데이터의 자동 보관</th><td className="block break-words p-3 align-top sm:table-cell">캐시(cache)에는 L1과 L2 같은 계층이 있다. NVIDIA GPU에서 L1은 SM 단위로 두고 L2는 더 넓은 범위의 요청을 받는다. 용량과 경로는 GPU 세대마다 다르다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">스레드 전용 주소</th><td className="block break-words p-3 align-top sm:table-cell">CUDA 로컬 메모리(local memory)에는 레지스터에서 밀려난 값이나 동적으로 접근하는 배열이 놓일 수 있다. 장치 메모리에 있는 값을 캐시를 통해 읽고 쓴다. 스레드 전용이라도 접근이 항상 빠른 것은 아니다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">읽기 전용 주소</th><td className="block break-words p-3 align-top sm:table-cell">상수 메모리(constant memory)에서는 한 워프가 같은 주소를 읽을 때 값을 한 번에 전달할 수 있다. 주소가 다르면 요청이 나뉜다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">응답 시간과 전송 속도</th><td className="block break-words p-3 align-top sm:table-cell">요청을 보내고 값이 돌아오기까지 걸리는 시간은 지연(latency)이다. 단위 시간에 옮길 수 있는 데이터양은 대역폭(bandwidth)이다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">이웃한 주소의 요청을 묶는 일</th><td className="block break-words p-3 align-top sm:table-cell">이를 병합(coalescing)이라고 한다. 여기서 다루는 NVIDIA GPU의 32바이트 요청 단위는 섹터(sector)다. HBM의 행이나 명령 하나와 구별한다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">1바이트당 연산 수</th><td className="block break-words p-3 align-top sm:table-cell">선택한 메모리 경계에서 1바이트를 옮길 때 수행한 연산 수가 연산 집약도(arithmetic intensity)다. 부동소수점 연산 한 번을 1 FLOP으로 센다. 여기서는 덧셈 한 번이 1 FLOP이다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">계산과 전송의 상한</th><td className="block break-words p-3 align-top sm:table-cell">계산 속도와 전송 속도로 처리량의 상한을 그린 모형을 루프라인(roofline)이라고 한다. 이번 덧셈에 다른 자료형이나 행렬 전용 명령의 최고 성능을 적용할 수는 없다.</td></tr>
          </tbody>
        </table>
      </div>
      <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이제 칩과 장치 메모리 사이의 전송량으로 64번의 덧셈에 해당하는 상한을 구해 보자.</p>
    </section>
    <section id="mechanism" data-teach-level="4" data-calculation-explained className="scroll-mt-20">
      <span id="transactions" className="scroll-mt-20" />
      <span id="latency-bandwidth" className="scroll-mt-20" />
      <span id="roofline-bound" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">7 · 1/12 FLOP/B에 1 TB/s를 곱하면 약 83.3 GFLOP/s다</h2>
      <RooflineCeilingViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">덧셈 64번의 연산량은 64 FLOP이고 읽고 쓰는 유효 데이터는 768바이트다. 이만큼이 실제로 DRAM을 오간다고 가정한다. 연산 집약도는 64 FLOP ÷ 768바이트 = 1/12 FLOP/B다.</p>
      </div>
      <RooflineArithmeticViz mode="intensity" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">대역폭 상한인 1 TB/s는 초당 10¹²바이트다. 여기에 1바이트당 1/12 FLOP을 곱하면 10¹² × 1/12 ≈ 833억 FLOP/s, 곧 약 83.3 GFLOP/s다. 연산 상한 1 TFLOP/s보다 작으므로 이 모형에서 일정하게 작업을 계속 처리할 때는 전송 속도가 먼저 한계에 닿는다.</p>
        <p className="leading-8">시간으로 바꿔 보면 계산에는 64 ÷ 10¹²초 = 0.064 ns, 전송에는 768 ÷ 10¹²초 = 0.768 ns에 해당하는 물량이다. 둘 중 긴 0.768 ns는 작업이 충분해 장치가 계속 최대 속도를 낼 때의 처리량을 시간으로 나타낸 값이다. 실제 커널에 작업 64개만 보내면 요청을 시작하고 메모리가 응답하기까지 기다리는 시간도 든다.</p>
        <p className="leading-8">
            두 선이 만나는 지점(ridge point)의 연산 집약도는 1 TFLOP/s ÷ 1 TB/s = 1 FLOP/B다. 같은 계산에서 실제 전송량이 늘면 연산 집약도가 낮아져 점이 왼쪽으로 간다. 캐시의 값을 재사용해 HBM 전송량이 줄면 HBM 기준의 점은 오른쪽으로 갈 수 있다.
          </p>
      </div>
      <BytesInFlightViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">한 요청의 평균 왕복 시간이 500 ns라고 가정하자. 1 TB/s를 유지하려면 평균 10¹² × 500 × 10⁻⁹ = 500,000바이트, 곧 500 KB가 처리 중이어야 한다. 처리량에 평균 왕복 시간을 곱한 값이다. 작업 64개의 768바이트만으로는 이 상태에 이르지 못한다. 독립적으로 보낼 요청을 늘릴 수 없다면 지연이 성능을 제한한다.</p>
        <p className="leading-8">유효 데이터 768바이트를 1 μs에 처리했다고 가정하면 유효 대역폭은 0.768 GB/s다. DRAM 측정 지표가 다른 읽기와 쓰기 양을 보고하면 그 합을 같은 구간의 시간으로 나눠 실제 대역폭을 따로 표시한다.</p>
      </div>
      <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">유효 대역폭을 구하는 식에서 어떤 바이트를 세는지 확인해 보자.</p>
</section>
    <section id="source" data-teach-level="5" className="scroll-mt-20">
      <span id="paper-cuda-best-practices-memory" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">8 · 512바이트와 256바이트를 더해 실행 시간으로 나눈다</h2>
      <ShortExplainer spec={BAND} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">CUDA Best Practices Guide 13.0.2의 유효 대역폭 계산식(Effective Bandwidth Calculation)은 읽은 바이트와 쓴 바이트를 더한 뒤 실행 시간으로 나눈다. 읽기 512바이트와 쓰기 256바이트에 1 μs가 걸렸다면 768 ÷ 10⁻⁶ = 768,000,000 B/s, 곧 0.768 GB/s다.</p>
        <p className="leading-8">안내서의 병합 설명은 연산 능력 등급 6.0 이상을 다룬다. 이때 워프가 요청한 주소는 32바이트 단위로 묶인다. 연속된 128바이트는 정렬했을 때 네 조각에, 4바이트 밀렸을 때 다섯 조각에 걸친다. 캐시에서 조각을 재사용하면 HBM까지 추가로 읽으러 갈 필요가 없을 수 있다.</p>
        <p className="leading-8">요청이 걸친 섹터 32개는 4개의 여덟 배다. HBM 전송량이나 한 번의 읽기 지연도 여덟 배라고 단정할 수는 없다. 요청을 어떻게 병합하는지, 캐시에 값이 있는지, 다른 요청과 얼마나 겹치는지 확인한다.</p>
      </div>
      <SourceApplication source="CUDA Best Practices13.0.2 ·Effective Bandwidth Calculation" excerpt="effective bandwidth" application="(512 B + 256 B) ÷ 1 μs = 0.768 GB/s다. 유효 대역폭과 DRAM에서 측정한 대역폭은 따로 기록한다." /><CitationBlock source="CUDA Best Practices13.0.2 ·Effective Bandwidth Calculation" citeKey={1} href="https://docs.nvidia.com/cuda/archive/13.0.2/cuda-c-best-practices-guide/index.html">9.2.2절에서 읽고 쓴 바이트 수를 더해 시간으로 나누는 식을 확인한다.</CitationBlock>
      <NumericPath title="마이크로초를 초로 바꿔 대역폭의 단위를 맞춘다" steps={[
        { label: "읽기와 쓰기의 합", value: "768 B", detail: "512 B에 256 B를 더한다." },
        { label: "초당 유효량", value: "768 × 10⁶ B/s", detail: "1 μs가 10⁻⁶초이므로 10⁶을 곱한다." },
        { label: "초당 기가바이트", value: "0.768 GB/s", detail: "1 GB가 10⁹바이트이므로 10⁹으로 나눈다." },
      ]} />
      <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">코드 한 줄에서 읽기 두 번과 쓰기 한 번을 어떻게 세는지 살핀다.</p>
    </section>
    <section id="comparison" data-teach-level="6" data-calculation-explained className="scroll-mt-20">
      <span id="paper-roofline-williams" className="scroll-mt-20" />
      <span id="paper-nsight-compute-roofline" className="scroll-mt-20" />
      <span id="evidence" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">9 · 실제 덧셈 한 줄을 어느 처리량과 비교할까?</h2>
      <RooflineArithmeticViz mode="boundary" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">보관한 vectorAdd의 <code>C[i] = A[i] + B[i] + 0.0f</code>에는 입력 둘과 출력 하나가 있다. 컴파일러가 0.0f를 더하는 연산을 없앴다고 가정하면 원소 64개에 64 FLOP이다. 특정 빌드에서 실제로 실행한 명령은 GPU 기계어(SASS)로 확인한다. 코드가 한 줄이라고 메모리 명령도 하나로 세지는 않는다.</p>
        <p className="leading-8">연산 상한과 비교할 때는 실제 사용한 실행 파이프라인의 처리량과 명령 구성을 확인한다. FP32 스칼라 덧셈의 상한으로 FP16 텐서 연산의 최댓값을 쓰면 서로 다른 장치를 비교하게 된다. 한 파이프라인의 사용률이 80%를 넘었다는 임의의 기준만으로 연산이 병목이라고 단정할 수도 없다.</p>
        <p className="leading-8">DRAM 처리량이 높을 때 옮긴 바이트 수를 줄여 실행 시간도 줄면 대역폭이 병목이라는 근거가 된다. DRAM과 연산 처리량이 모두 낮다면 실행 가능한 워프(eligible warp)가 적은지, 앞선 결과를 기다리는지, 그리드가 작은지, 호출 사이에 공백이 있는지 살핀다. 지표 하나로 원인을 모두 알 수는 없다.</p>
        <p className="leading-8">루프라인 원논문 3절은 캐시를 거친 뒤 DRAM을 오간 1바이트당 연산 수를 operational intensity라고 정의한다. 앞에서 구한 1/12 FLOP/B를 여기에 쓰려면 실제 DRAM 전송량도 768바이트여야 한다. 논문에서 쓰는 대역폭은 메모리 핀의 명목 수치와 구별해 지속적으로 옮길 수 있는 양을 기준으로 삼는다.</p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">측정점이 선 아래에 있다는 사실만으로는 어느 동기화나 주소 의존 관계에서 기다리는지 알 수 없다. <Link to="/cs/gpu/sm-warp-scheduling-and-issue#issue-scoreboard">SM의 발행 후보와 스코어보드</Link>에서 이 원인을 살핀다.</p>
      </div>
      <CodeViewButton label="vectorAdd의 실제 읽기 2회·쓰기 1회" onClick={() => sidebar.open("cuda-kernel", codeRefs["cuda-kernel"])} /><SourceApplication source="NVIDIA vectorAdd · 3f1c509 · 52행" excerpt="C[i] = A[i] + B[i] + 0.0f;" application="0.0f를 더하는 연산을 없앴다고 가정하면 덧셈 64번에 64 FLOP이고 유효 데이터는 768바이트다. 스칼라 덧셈에 텐서 연산 상한을 쓰지 않는다." /><CitationBlock source="NVIDIA vectorAdd · 3f1c509 · 52행" citeKey={2} href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/0_Introduction/vectorAdd/vectorAdd.cu">52행은 두 입력 배열의 같은 원소끼리 더해 하나의 결과 배열에 쓴다.</CitationBlock><CitationBlock source="Williams 외 ·Roofline(2009)" citeKey={3} href="https://escholarship.org/uc/item/78h8v7mr">연산 집약도와 대역폭, 최대 계산 속도로 상한을 구한다. 실제 병목은 별도로 찾아야 한다.</CitationBlock><CitationBlock source="NVIDIA Nsight Compute ·2026-10-04 확인 ·Profiling Guide" citeKey={4} href="https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html">메모리 계층과 실행 파이프라인, 스케줄러 지표의 정의를 확인한다.</CitationBlock>
      <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">원인이 다르면 시간을 줄이는 실험도 달라진다.</p>
</section>
    <section id="limits" data-teach-level="7" className="scroll-mt-20">
      <span id="latency-launch-bound" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">10 · 실제 처리량이 상한보다 낮으면 무엇부터 바꿀까?</h2>
      <BelowRoofBranchViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">작은 커널 1,000개를 순서대로 호출하고 한 번에 4 μs가 더 든다고 하자. 호출 비용만 4 ms다. 이때는 호출 횟수를 줄여 보는 실험이 유용할 수 있다. 다만 커널을 합치면 레지스터와 공유 메모리를 더 써서 스필이 생기거나 함께 머무는 워프가 줄 수 있다. 바꾼 뒤 전체 실행 시간을 다시 잰다.</p>
        <p className="leading-8">다음 주소를 정하려면 앞에서 읽은 값이 필요할 때가 있다. 이 경우에는 메모리 대역폭이 넓어도 다음 요청을 보낼 수 없다. 독립적인 작업을 늘리거나 의존 경로를 바꿔 본다. 이미 대역폭을 모두 쓰고 있다면 작업을 더 늘려도 바이트당 시간은 줄지 않는다.</p>
        <p className="leading-8">H100 등 제품의 수치를 쓸 때는 모델(SKU)과 클록, 자료형, 희소성, 문서 버전을 함께 기록한다. 여기서 쓴 1 TFLOP/s와 1 TB/s는 연습용 가정이다. HBM의 층과 채널, 행의 실제 동작은 <Link to="/cs/gpu/hbm-stack-and-memory-requests#mechanism">메모리 제어기 뒤의 경로</Link>에서 다룬다.</p>
      </div>
      <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 64번의 덧셈도 주소 배치에 따른 요청 효율, 처리량 상한, 읽기 지연과 호출 비용을 구별해야 어느 실험부터 할지 정할 수 있다.</p>
    </section>
    <ReviewPrompts questions={["768바이트를 1 μs에 처리했다면 유효 대역폭은 얼마일까? (7절과 8절)", "섹터가 4개에서 32개로 늘면 HBM 전송량과 지연도 여덟 배라고 단정할 수 있을까? (8절)", "스칼라 덧셈에 FP16 텐서 연산의 최대 처리량을 적용하면 왜 안 될까? (9절)"]} />
    <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={{ cuda: { id: "cuda", label: "NVIDIA cuda-samples · v13.0", badgeClass: "bg-sky-50 border-sky-300 text-sky-800" }, hip: { id: "hip", label: "ROCm HIP-Examples · pinned source", badgeClass: "bg-amber-50 border-amber-300 text-amber-800" } }} />
  </div>;
}
