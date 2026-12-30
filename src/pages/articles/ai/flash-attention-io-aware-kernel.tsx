import TermBreakdown from "@/components/articles/term-breakdown";
import BasisTraceViz from "./flash-attention-io-aware-kernel/viz/BasisTraceViz";
import OnlineSoftmaxTileViz from "./flash-attention-io-aware-kernel/viz/OnlineSoftmaxTileViz";
import HbmRoundTripViz from "./flash-attention-io-aware-kernel/viz/HbmRoundTripViz";
import LanePartialSumViz from "./flash-attention-io-aware-kernel/viz/LanePartialSumViz";
import ConditionalRescaleViz from "./flash-attention-io-aware-kernel/viz/ConditionalRescaleViz";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import PaperReading from "./research-audit-sources/PaperReading";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHECK_LIMITS, CODE_PATH, IO_CONTRACT, NAME_MAP } from "./flash-attention-io-aware-kernel/viz/flow.shorts";
import { codeRefs, fileTrees, projectMetas } from "./flash-attention-io-aware-kernel/codeRefs";
import { ExecutionKernelMapReturn, ExecutionKernelSeriesLocator } from "./shared/ExecutionKernelSeriesLocator";

export default function Article(){
  const sidebar=useCodeSidebar();
  return <div className="space-y-16">
    <ExecutionKernelSeriesLocator current="traffic" />
    <section id="overview" data-teach-level="S" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1 · 같은 답을 더 적은 왕복으로 구한다</h2>
      <OnlineSoftmaxTileViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">(가정) 문장 속 한 위치가 앞의 네 위치를 얼마나 참고할지 정한다고 해 보자. 이미 계산한 점수는 [1, 3, 2, 5]이고 가져올 값은 [2, 4, 6, 8]인데, 여기서 가중평균 7.376113을 구하는 과정을 끝까지 따라가 본다.</p>
        <p className="leading-8">핵심은 점수 전체를 메모리에 적어 두지 않고 지금까지의 기준값과 두 합만 고쳐 가도 답이 구해진다는 데 있다. 그렇게 같은 계산을 했을 때 GPU의 어디에서 기다림이 생기는지도 이어서 살핀다.</p>
      </div>


      <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">따라갈 출력 숫자 하나는 정해졌으니, 무엇이 들어가고 무엇이 나오는지부터 약속해 둔다.</p>
    </section>
    <section id="black-box" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2 · 점수와 값을 받아 가중평균을 돌려준다</h2>
      <ShortExplainer spec={IO_CONTRACT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">입력은 네 위치의 점수와 각 위치에서 가져올 값이다. 점수를 양수인 가중치로 바꾼 뒤 값에 곱해 더한 것을 가중치의 합으로 나누면 여러 값이 섞인 숫자 하나가 나온다. 실제 모델은 같은 일을 여러 위치와 값의 여러 성분에 반복한다.</p>
        <p className="leading-8">이번 사례는 네 위치를 모두 참고하고 가져온 값을 임의로 버리지 않으며, 구현을 바꿔도 같은 가중평균이 나와야 한다. 아직 볼 수 없는 미래 위치를 허용하거나 일부 연결을 생략하면 입력의 의미부터 달라지기 때문이다. 숫자를 저장하면서 생기는 반올림 오차는 이 수학적 약속과 따로 검사한다.</p>
      </div>

      <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">출력이 같아야 한다는 조건이 섰으니 네 항을 직접 더해 볼 차례다.</p>
    </section>
    <section id="case" data-teach-level="0" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3 · 네 항을 한 번에 계산하면 7.376113이다</h2>
      <NumericPath title="한 행의 값이 출력이 되는 길" steps={[{"label": "점수", "value": "1, 3, 2, 5", "detail": "크기 조정이 끝난 점수 네 개"}, {"label": "공통 기준", "value": "최대 5", "detail": "지수에서 같은 값을 뺌"}, {"label": "두 합", "value": "8.876695 / 1.203438", "detail": "값의 가중합 / 지수합"}, {"label": "출력", "value": "7.376113", "detail": "반올림한 가중평균"}]} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">가장 큰 점수 5를 빼고 지수를 취하면 약 [0.018316, 0.135335, 0.049787, 1]이 된다. 합은 1.203438, 각 항에 [2, 4, 6, 8]을 곱한 합은 8.876695이고 둘을 나눈 값이 7.376113이다.</p>
        <p className="leading-8">모든 지수에 같은 e⁻⁵가 곱해졌을 뿐이라 분자와 분모의 비율은 그대로다. 큰 지수가 넘치지 않도록 기준을 옮기는 까닭이 여기 있고, 뒤에서 조각을 합칠 때도 같은 원리를 쓴다.</p>
      </div>
      <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 번에 계산한 답은 얻었다. 조각으로 나눠 읽으면 조각마다 무엇을 들고 있어야 할까?</p>
    </section>
    <section id="picture" data-teach-level="1" className="scroll-mt-20">
      <span id="tiling" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">4 · 조각을 버리고 기준값과 두 합만 남긴다</h2>
      <NumericPath title="두 조각이 하나의 기준을 공유하는 과정" steps={[{"label": "첫 조각", "value": "기준 3 · 합 1.135335", "detail": "가중합 4.270671"}, {"label": "기준 이동", "value": "이전 합 × e⁻²", "detail": "분자와 분모에 같은 배율"}, {"label": "둘째 조각", "value": "e⁻³와 1 추가", "detail": "값 6과 8도 함께 반영"}, {"label": "최종 상태", "value": "기준 5 · 출력 7.376113", "detail": "점수 전체를 보관하지 않음"}]} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">첫 조각 [1, 3]을 읽고 나면 기준은 3, 지수합은 1.135335, 값의 가중합은 4.270671이다. 다음 조각 [2, 5]에서 최대가 5로 바뀌는데, 이때는 옛 두 합을 e⁻²만큼 줄이고 새 조각의 합을 더하면 된다.</p>
        <p className="leading-8">전체 구조는 큰 저장 공간, 계산기 가까이의 작은 작업 공간, 다음 조각까지 남기는 상태로 나뉜다. 작은 공간에서 점수 두 개를 처리해 버리고 기준과 두 합만 남긴 채 다음 값을 가져오면, 모든 점수를 큰 저장 공간에 써 두었다가 다시 읽는 왕복을 피할 수 있다.</p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">1절 첫 그림에서 막대 높이는 e^(점수−기준)이었다. 기준이 5로 올라가는 순간 이미 버린 조각 1의 막대까지 함께 줄어드는 모습을 보면, 두 합에 같은 배율을 곱하는 이유가 드러난다.</p></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">각 조각의 평균을 먼저 내고 두 평균을 반씩 섞으면 어떨까? 첫 평균은 약 3.761594, 둘째는 7.905148이라 약 5.833371이 나오는데, 정답 7.376113과 다르다. 두 조각이 전체에서 차지하는 가중치가 같지 않은 탓이다.</p><p className="leading-8">기준값도 버릴 수 없다. 첫 합은 점수에서 3을 뺀 결과이고 둘째 합은 5를 뺀 결과라서, 3에서 5로 기준을 옮기는 e⁻²를 곱해야 두 합의 크기를 곧바로 견줄 수 있다. 남겨야 하는 것은 평균 하나가 아니라 기준값과 정규화하기 전의 두 합인 셈이다.</p></div>
      <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">조각을 합치는 자리는 찾았다. 그런데 이런 구조가 왜 필요한지는 바이트로 세어 봐야 보인다.</p>
    </section>
    <section id="need" data-calculation-explained data-teach-level="2" className="scroll-mt-20">
      <span id="problem" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">5 · 계산보다 중간 행렬의 왕복이 커질 수 있다</h2>
      <HbmRoundTripViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">(가정) 크기가 커지면 어떻게 되는지는 따로 본다. 위치 4,096개에 성분 64개를 두고 숫자 하나를 2바이트에 저장하며, 위치를 가리거나 무작위로 연결을 끊지 않는다. Q·K·V 배열은 각각 4,096위치 × 위치마다 64개 값 = 262,144개 값이다. 값마다 2바이트니 배열 하나는 524,288바이트, 곧 512KiB이고 세 배열을 합쳐 1.5MiB다.</p>
        <p className="leading-8">위치마다 4,096개 위치와 비교하면 점수가 4,096²개 생긴다. 점수 배열과 정규화한 가중치 배열은 각각 4,096²개 값 × 값마다 2바이트 = 32MiB다. 이 32MiB짜리 배열 2개를 한 번씩 쓰고 한 번씩 읽으면 이동량은 32MiB × 2배열 × 쓰기·읽기 2회 = 128MiB다. 필요한 두 조각을 계산한 자리에서 바로 써 버리면 배열 전체를 저장하지 않아도 된다.</p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">위 그림은 512KiB를 한 칸으로 두고 이 왕복을 센 것이다. 입력 세 배열은 3칸인데 S와 P는 64칸씩이고, 그 64칸이 네 번 오간다.</p></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">128MiB는 입력 세 배열 합의 약 85.33배다. 64배가 되려면 출력 배열까지 넣은 네 배열의 합 2MiB를 분모로 삼아야 한다. 독립 계산 묶음 32개와 입력 8건이면 32GiB이고, 가정한 2TB/s로 나눈 17.18ms는 이 왕복만 따진 처리량 하한이다. 실제 실행시간도 아니고 모든 attention의 병목을 단정하는 숫자도 아니다.</p>
        <p className="leading-8">이 숫자는 점수와 가중치를 별도 배열에 남기는 설명용 구현의 장부다. 실제 라이브러리는 이미 여러 계산을 합쳐 중간 저장을 피하기도 하니, 함수 이름만 보고 모든 호출에 128MiB 왕복을 붙이면 안 된다.</p>
      </div>

      <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">왕복을 줄일 이유는 분명해졌다. 이제 저장물과 알고리즘마다 이름을 붙인다.</p>
    </section>
    <section id="names" data-teach-level="3" className="scroll-mt-20">
      <span id="io-aware" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">6 · FlashAttention은 어텐션 행렬 전체를 저장하지 않고 계산한다</h2>
      <ShortExplainer spec={NAME_MAP} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">이제 먼저 해 본 계산에 이름을 붙인다. 관심 위치가 다른 위치의 값을 가중평균하는 연산이 attention인데, 역할과 이름을 한 줄씩 이어 두면 코드의 약자가 무엇을 저장하는지 읽힌다.</p>
      </div>
      <TermBreakdown title="이미 계산한 역할에 붙는 이름" items={[
        {term:"관심 위치와 비교 대상 → query Q · key K",description:"두 배열을 곱해 위치 사이 점수를 만든다. 점수 크기를 √d로 나누는 조정까지 마친 사례가 [1,3,2,5]다.",example:"d는 각 행의 성분 개수다. 허용하지 않는 위치는 mask로 가린다."},
        {term:"섞을 값 → value V",description:"가중치에 곱하는 값이다. 여기서는 각 위치의 한 성분 [2,4,6,8]만 따라간다."},
        {term:"양수 가중치를 합 1로 바꾸기 → softmax",description:"점수 S에 지수를 취해 합으로 나누면 확률 P가 된다. 최종 출력 O는 P와 V의 곱이다."},
        {term:"중간 배열 남기기 → materialization",description:"점수 S와 확률 P를 큰 저장 공간인 HBM에 써 두었다가 다음 계산에서 읽는 방식이다."},
        {term:"한 번에 처리할 조각 → tile",description:"가까운 작업 공간에 들어가는 만큼 읽어 계산한다. 네 점수를 둘씩 나눈 사례가 이 역할이다."},
        {term:"기준과 합을 이어 갱신하기 → online softmax",description:"기준 m, 지수합 ℓ, 가중합 u를 남겨 두고 마지막에 O=u/ℓ를 계산한다."},
        {term:"이동 비용까지 세기 → IO-aware 설계",description:"계산 횟수뿐 아니라 저장 공간 사이를 오가는 양도 센다. 128MiB 왕복을 없앨 수 있느냐가 그런 질문이다."},
        {term:"칩 내부의 작은 저장 공간 → SRAM",description:"논문의 모형은 가까운 저장 공간을 하나로 묶어 센다. 실제 shared memory와 register는 쓰는 방법도 한도도 다른 자원이다.",boundary:"SM이라는 실행 단위 한 개의 용량을 GPU 전체의 대역폭과 곧바로 짝지어 비교하지 않는다."},
        {term:"숫자의 저장 형식 → dtype",description:"앞의 2바이트 가정은 FP16 같은 형식에 해당한다. 합을 쌓는 형식은 입력 형식과 다를 수 있다."}
      ]}/>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">FlashAttention이 말하는 exact는 sparse·저차원 근사로 attention 연결을 줄이지 않는다는 뜻이다. 덧셈 순서나 지수 구현, dtype가 다르면 수치 오차는 생길 수 있다.</p>
        <p className="leading-8">원 논문 정리 2는 위치 수 N, 성분 수 d, 가까운 저장 용량 M을 원소 개수로 두고 d≤M≤Nd에서 접근량을 Θ(N²d²/M)로 분석한다. 작은 공간에 조각을 놓고 몇 번씩 다시 읽는지를 세는 모형이라, 이 점근식에 숫자를 넣은 비율은 실제 바이트나 실측 가속비가 아니다.</p>
      </div>

      <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">붙인 이름이 모두 같은 네 점수 계산을 가리킨다. 다음은 갱신식을 유도할 차례다.</p>
    </section>
    <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
      <span id="online-softmax" className="scroll-mt-20" />
      <span id="backward" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">7 · 옛 합의 기준을 옮기면 중간 행렬이 필요 없다</h2>
      <BasisTraceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">점수 s에 대해 e^(s−m)=e^(s−m_old)×e^(m_old−m)이 성립한다. 그래서 이전 조각의 점수를 하나씩 다시 읽지 않고 이미 쌓아 둔 합 전체에 같은 배율을 곱하면 되고, 값의 가중합도 마찬가지다.</p>
        <p className="leading-8">분모만 바꿔서는 모자란다. 첫 가중합 4.270671을 그대로 둔 채 둘째의 가중합만 더하면 약 12.569393이 되는데, 올바른 분모 1.203438로 나눠도 출력은 10.444571로 틀린다. 그러니 7.376113을 되찾으려면 옛 분자에도 e⁻²를 곱해야 하는 셈이다.</p>
      </div>
<ExplainedFormula question={"점수 네 개를 둘씩 읽어도 왜 같은 가중평균이 나올까?"} idea={"옛 합과 새 항을 같은 기준점으로 바꾸면 서로 더할 수 있다. 분자와 분모에 같은 배율을 곱하니 비율도 그대로 남는다."} formula={"m=\\max(m_o,\\max S_j),\\ a=e^{m_o-m},\\ \\ell=a\\ell_o+\\sum e^{S_j-m},\\ u=au_o+\\sum e^{S_j-m}V_j,\\ O=u/\\ell"} annotatedFormula={"\\begin{aligned}m&=\\max(m_o,\\max S_j),\\quad a=e^{m_o-m}\\\\\\ell&=\\underbrace{a\\ell_o}_{\\text{옛 합 보정}}+\\sum e^{S_j-m}\\\\u&=\\underbrace{au_o}_{\\text{옛 가중합 보정}}+\\sum e^{S_j-m}V_j\\\\O&=u/\\ell\\end{aligned}"} mobileFormula={String.raw`\begin{aligned}m&=\max(m_o,\max S_j),\\[8pt]a&=e^{m_o-m}\\[8pt]\ell&=\underbrace{a\ell_o}_{\text{옛 합 보정}}+\sum e^{S_j-m}\\[8pt]u&=\underbrace{au_o}_{\substack{\text{옛 가중합}\\[2pt]\text{보정}}}+\sum e^{S_j-m}V_j\\[8pt]O&=u/\ell\end{aligned}`} operations={[{"expression": "e^{m_o-m}", "annotation": ["지수합과 분자를 옛 기준에서 새 기준으로 함께 옮긴다."]}, {"expression": "\\sum e^{S_j-m}V_j", "annotation": ["같은 기준으로 계산한 현재 조각의 가중값을 더한다."]}]} terms={[{"symbol": "m_o,m", "name": "이전·현재 기준", "description": "지수 overflow를 막으려고 쓰는 행의 최대 점수다."}, {"symbol": "\\ell,u", "name": "분모·분자", "description": "지수합과 값의 가중합을 정규화하지 않은 채 보관한다."}, {"symbol": "S_j,V_j", "name": "현재 tile", "description": "scale·mask를 이미 적용한 점수와 그 위치의 값이다."}]} assumptions={["dropout이 없고 유효한 key가 하나 이상 있는 행을 다룬다.", "실수 산술에서 성립하는 동치이며, 실제 부동소수점 결과가 bit 단위로 같다는 보장은 없다."]} interpretation={"[1,3]을 읽은 뒤에는 m=3, ℓ=1.135335, u=4.270671이다. [2,5]까지 읽으면 m=5, ℓ=1.203438, u=8.876695이 되어 O≈7.376113이 나온다."} />
<AlgorithmBlock title={"두 조각의 분자와 분모를 같은 기준으로 합치는 의사코드"} input={["점수 S=[1,3,2,5], 값 V=[2,4,6,8], tile 크기 2", "점수에는 scale과 mask를 이미 적용했다고 가정한다."]} steps={[{"code": "m = −∞; l = 0; u = 0", "note": "최댓값, 지수 합, 가중합을 보관한다."}, {"code": "for (scores, values) in paired_tiles(S, V, 2):", "note": "점수와 값의 같은 위치를 둘씩 읽는다."}, {"code": "  new_m = max(m, max(scores)); a = 0 if l == 0 else exp(m − new_m)", "note": "첫 조각에는 옛 합이 없어 0을 쓴다."}, {"code": "  p = exp(scores − new_m)", "note": "새 조각을 새 기준점에 맞춘다."}, {"code": "  l = a * l + sum(p); u = a * u + sum(p * values); m = new_m", "note": "옛 합도 같은 배율로 바꾼 다음 새 항을 더한다."}, {"code": "return u / l", "note": "분자와 분모의 공통 배율이 사라진다."}]} output={"u≈8.876695, l≈1.203438, O≈7.376113; 실제 커널의 병렬 실행 순서는 별개다."} />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">학습 때는 출력에서 입력 쪽으로 변화량을 되돌리는 역전파가 뒤따른다. 필요한 점수와 확률을 Q·K에서 다시 만들면 N×N 배열 전체를 들고 있지 않아도 되는데, 이 선택이 재계산이다. N=4096이면 FP16 확률 배열은 32MiB지만 행마다 FP32 통계 하나씩이면 16KiB다.</p><p className="leading-8">그렇다고 16KiB만으로 학습이 끝나는 것은 아니다. 입력과 출력, 필요한 행 통계는 남겨야 하고, 무작위로 연결을 끊는 dropout을 썼다면 같은 선택을 재현할 난수 상태도 있어야 한다. 저장량을 줄이는 대신 늘어난 계산이 시간을 얼마나 바꾸는지는 따로 재야 한다.</p></div>
      <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">보관할 상태는 식에서 정해졌다. 공식 코드의 실제 변수와 맞춰 본다.</p>
    </section>
    <section id="source" data-teach-level="5" className="scroll-mt-20">
      <span id="paper-online-softmax" className="scroll-mt-20" />
      <span id="paper-flashattention" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">8 · 공식 코드의 row_scale에 e⁻²를 넣는다</h2>
      <ShortExplainer spec={CODE_PATH} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">공식 소스 e9515d5의 Softmax.online_softmax는 row_max_prev와 row_max_cur의 차이에 scale_log2를 곱한 뒤 exp2를 호출한다. 이미 scale한 네 점수 사례라면 log₂e를 곱하게 되므로 2^((3−5)log₂e)=e⁻²다.</p>
        <p className="leading-8">그다음 옛 부분합에 이 배율을 곱해 현재 조각의 합에 더한다. 다만 코드의 row_sum 하나를 곧바로 행 전체의 ℓ로 읽으면 안 된다.</p>
        <p className="leading-8">사이드바에는 고정한 commit의 파일 원문 전체가 있다. 이 일반 함수에서는 한 행을 네 실행 스레드가 나눠 처리하며, 스레드 하나의 몫을 lane이라 부른다. online_softmax 안의 최대값은 네 lane 사이에서 합치지만 합계는 아직 lane마다의 부분합이다. 다음 절의 FA4 특수 경로는 이 배치를 그대로 쓰지 않는다.</p>
      </div>
<CodeViewButton label="공식 소스 · online_softmax 213–251행" onClick={() => sidebar.open("softmax", codeRefs.softmax)} /><SourceApplication source={"공식 코드의 갱신식"} excerpt={"row_sum[r] * row_scale[r]"} application={"이 식은 lane별 부분합에 적용된다. 네 부분합을 마지막에 더하면 1.135335×e⁻²+e⁻³+1≈1.203438이다."} /><CitationBlock source={"공식 코드의 갱신식"} citeKey={2} href={"https://github.com/Dao-AILab/flash-attention/blob/e9515d5dee6ade134a33d6020d38d01ef0596996/flash_attn/cute/softmax.py"}>2026-10-04에 고정한 공식 원문이다.</CitationBlock>
      <LanePartialSumViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">(가정) 산술을 확인할 수 있게 각 조각의 첫 항은 레인 0(lane 0)에, 둘째 항은 레인 1(lane 1)에 두고 나머지 두 레인의 합은 0으로 둔다. 첫 부분합은 [e⁻²,1,0,0]이고, 둘째 조각까지 처리하면 [e⁻⁴+e⁻³,e⁻²+1,0,0], 약 [0.068103,1.135335,0,0]이 된다. 부분합을 논리적으로 배정한 것일 뿐, 실제로 지원되는 작은 GPU 배열 배치를 실행한 결과는 아니다.</p>
        <p className="leading-8">finalize가 width=4로 네 값을 합치면 1.203438이 나온다. 추가 가중치와 별도 배율이 없는 이번 조건에서는 그 역수가 반환값이고, 이후 row_sum 저장 칸은 로그 지수합으로 덮어쓴다. 같은 변수라도 함수에 들어가기 전의 부분합과 끝난 뒤의 통계는 다른 값이다.</p>
        <p className="leading-8">분자 보정은 rescale_O 몫이다. 이 함수에 e⁻²를 넘기면 첫 가중합 4.270671이 약 0.577972로 줄고, 새 값의 가중합 6e⁻³+8을 더하면 8.876695가 된다. 값을 곱하고 더하는 행렬 연산은 이 보조 함수 바깥에서 하므로, softmax.py만 읽고 전체 attention 커널이 끝났다고 여기면 안 된다.</p>
      </div>
      <div className="flex flex-wrap gap-3"><CodeViewButton label="부분합을 합치는 finalize" onClick={() => sidebar.open("finalize",codeRefs.finalize)}/><CodeViewButton label="분자에도 배율을 곱하는 rescale_O" onClick={() => sidebar.open("rescale",codeRefs.rescale)}/></div>
<PaperReading id="paper-flashattention-reading" title={"FlashAttention · 2022"} href={"https://arxiv.org/html/2205.14135v2"} problem={"N×N 점수와 확률 중간값을 HBM에 쓰고 읽는 비용"} idea={"tile과 online softmax, backward 재계산"} assumption={"온칩 저장량과 dtype에 맞는 tile이 필요"} experiment={"원 논문의 모델·GPU 구성에서 저자 측정"} boundary={"FLOPs가 같아도 시간은 달라지며 모든 shape에서 같은 이득이 나는 것은 아니다."} />
      <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">실제 코드와 3→5 계산이 맞아떨어졌다. 그렇다면 Blackwell에서 새로 남는 병목은 무엇일까?</p>
    </section>
    <section id="comparison" data-teach-level="6" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">9 · FA4는 지수 계산과 온칩 이동도 함께 겹친다</h2>
      <ConditionalRescaleViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">같은 네 점수에서 둘째 조각을 꼭 기준 5로 옮겨야 하는 것은 아니다. 기준 3을 유지하면 ℓ=1.135335+e⁻¹+e²≈8.892271, u≈65.590396이고 비율은 여전히 7.376113이다. 다만 큰 지수를 계속 허용하면 overflow가 생기므로 기준을 갱신하는 조건과 dtype의 범위를 함께 지켜야 한다.</p>
        <p className="leading-8">실제 조건은 고정 원문의 SoftmaxSm100.update_row_max_from_local에 있다. 점수를 이미 조정한 이 사례에서는 (3−5)log₂e≈−2.885390을 계산한다. 임계값을 3이라 가정하면 −2.885390≥−3이라 기준 3과 배율 1을 유지하고, 임계값 2에서는 조건이 거짓이라 기준 5와 배율 e⁻²를 반환한다.</p>
        <p className="leading-8">이 임계값의 단위는 2의 지수라서 자연지수 점수의 차이 2와 곧바로 비교할 수 없다. 기본값 0에서는 양의 임계값 검사 자체를 끄고, 양의 임계값과 차이가 정확히 같으면 코드의 ≥ 때문에 유지 분기로 간다. 논문의 식 (6)만 보면 놓치기 쉬운 단위와 경계다.</p>
        <p className="leading-8">이 분기는 원문 함수 몸체를 그대로 뽑아 타입 표기와 컴파일 장식만 걷어 내고 실행해 봤다. 컴파일 시 조건은 보통의 참·거짓 값으로, 지수 함수는 Python의 2의 거듭제곱으로 대신했다. 기준 3·5의 분기는 확인했지만 GPU의 근사 지수나 병렬 실행, 전체 커널 속도를 재현한 검사는 아니다.</p>
        <p className="leading-8">FA4는 이런 조건부 기준 갱신을 지수 계산, 행렬곱, 가까운 저장 공간의 이동과 함께 설계한다. 아래에서 각 역할의 이름을 살펴본다. <Link to="/cs/ai/moe-decode-kernel-roofline#tmem-official-source">tcgen05·TMEM 실제 명령</Link>과 <Link to="/cs/gpu/warp-specialization-and-async-pipelines">Hopper의 TMA·WGMMA</Link>는 각각 연결한 글에서 더 자세히 다룬다.</p>
        <p className="leading-8">행렬 연산 장치만 빨라진다고 전체 attention이 같은 배율로 빨라지지는 않는다. 가정상 10시간 가운데 행렬곱 5시간을 절반으로 줄여도 총 7.5시간, 약 1.33배에 그친다. 그래서 FA4는 나머지 지수·이동·동기화가 실행 경로에 얼마나 남느냐를 묻는다.</p>
      </div>
<CodeViewButton label="기준 3을 유지할지 고르는 실제 분기" onClick={() => sidebar.open("conditional",codeRefs.conditional)}/>
      <TermBreakdown title="FA4가 함께 배치하는 작업" items={[
        {term:"행렬곱 누적 → MMA",description:"점수와 값의 가중합을 계산한다. 이 장치만 빨라져서는 지수 계산과 데이터 이동이 그대로 남는다."},
        {term:"곱한 뒤 더하기 → FMA",description:"지수의 일부를 다항식으로 근사하는 데 쓴다. 별도 지수 장치와 일을 나누는 대신 레지스터와 명령 비용이 생긴다."},
        {term:"행렬 누적값의 전용 저장 공간 → TMEM",description:"Blackwell에서 중간 점수와 출력의 배치를 바꿔 서로 다른 작업을 겹쳐 실행할 여지를 만든다."},
        {term:"두 실행 블록의 협력 → 2-CTA MMA",description:"두 블록이 행렬곱을 나눠 맡는다. FA4 역전파의 조합에서는 가까운 메모리 이동과 원자적 누적 부담을 줄인다.",boundary:"블록이 두 개라고 해서 모든 저장량과 시간이 절반이 되지는 않는다."}
      ]}/>
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">같은 기준으로 분자와 분모에 곱해진 공통 배율은 나눗셈에서 사라진다. 하지만 overflow로 이미 잃은 값이나 항마다 다른 근사 오차까지 마지막 나눗셈이 되살려 주지는 않는다. 기준을 유지해도 수학적으로 같다는 것과 실제 형식에서 안전하다는 것은 따로 검사해야 한다.</p></div>
<SourceApplication source={"FA4 식 (6) · 기준을 유지하는 분기"} excerpt={"O_{j-1}+e^{S_j−m_{j-1}}V_j"} application={"기준 3을 유지해도 분자·분모를 같은 기준으로 누적하면 65.590396/8.892271≈7.376113이다."} /><CitationBlock source={"FA4 식 (6) · 기준을 유지하는 분기"} citeKey={2} href={"https://arxiv.org/html/2603.05451v1"}>2026-10-04에 고정한 공식 원문이다.</CitationBlock><PaperReading id="paper-flashattention4" title={"FlashAttention-4 · arXiv 2603.05451v1"} href={"https://arxiv.org/html/2603.05451v1"} problem={"Blackwell에서 행렬곱 외 자원이 병목으로 남음"} idea={"지수·MMA·이동 겹침, 조건부 rescaling, TMEM·2CTA"} assumption={"지원 target·tile·dtype의 오차와 자원 조건을 지켜야 함"} experiment={"저자 비교는 BF16, head dim·sequence length와 baseline version별 kernel 측정"} boundary={"v1 본문은 B200, 부록 A.1은 B100으로 표기가 불일치한다. 이 글은 최고 가속비를 제품 성능 보장으로 인용하지 않는다."} />
      <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">수학은 같아도 실행 비용은 다르다는 것을 갈라 봤다. 남은 일은 측정 조건과 실패 조건을 정하는 것이다.</p>
    </section>
    <section id="limits" data-teach-level="7" className="scroll-mt-20">
      <span id="boundary" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">10 · 텐서의 모양과 오차 기준을 맞춰 시간을 잰다</h2>
      <ShortExplainer spec={CHECK_LIMITS} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">비교할 때는 batch·head·sequence·head dim, causal mask, dtype, dropout, forward/backward와 backend 버전을 고정하고, warmup·동기화·반복 측정도 똑같이 맞춘다. 네 점수를 CPU로 검산한 것은 GPU 성능 재현이 아니다.</p>
        <p className="leading-8">긴 입력을 읽을 때와 질의 하나로 다음 토큰을 만들 때는 병렬로 처리할 수 있는 양과 KV 이동량이 다르다. <Link to="/cs/ai/attention-kernel-anatomy-and-backends">백엔드 선택을 다룬 글</Link>에서 지원하는 텐서의 모양을 확인하고 <Link to="/cs/gpu/gpu-memory-hierarchy-and-roofline">메모리와 연산 상한</Link>을 실제 성능 카운터의 측정값과 견준다.</p>
        <p className="leading-8">예측해 보자. 모든 점수에 100을 더하면 출력이 변할까? mask가 같고 실수 계산이 정확하다면 변하지 않는데, 그 까닭은 7절의 공통 기준 이동식으로 돌아가 설명할 수 있어야 한다.</p>
      </div>

      <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">출력의 동치, 수치 오차, 실제 시간을 하나씩 검증하고 나면 이 글의 추적이 끝난다.</p>
    </section>
    <ReviewPrompts questions={["모든 점수에 같은 100을 더하면 출력이 바뀔까? (답: 7절)", "128MiB가 입력 세 배열의 64배라는 주장은 왜 틀릴까? (답: 5절)", "행렬곱만 두 배 빨라져도 전체 시간이 절반이 되지 않는 이유는 무엇일까? (답: 9절)"]} />
    <ContentBoundary article="flash-attention-io-aware-kernel" />
    <ExecutionKernelMapReturn current="traffic" />
    <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={projectMetas} />
  </div>;
}
