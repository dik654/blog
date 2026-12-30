import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import YieldDefectViz from "./yield-defect-and-packaging/viz/YieldDefectViz";
import DenominatorViz from "./yield-defect-and-packaging/viz/DenominatorViz";
import CriticalAreaViz from "./yield-defect-and-packaging/viz/CriticalAreaViz";
import DefectCountGridViz from "./yield-defect-and-packaging/viz/DefectCountGridViz";
import WaferCandidatesViz from "./yield-defect-and-packaging/viz/WaferCandidatesViz";
import ClusteringGridViz from "./yield-defect-and-packaging/viz/ClusteringGridViz";

import ShortExplainer from "@/components/viz/ShortExplainer";
import NumericPath from "../world-systems/NumericPath";
import {
  YIELD_CASE_FLOW,
  YIELD_LIMITS_FLOW,
  YIELD_NAMES_FLOW,
  YIELD_OVERVIEW_FLOW,
  YIELD_PACKAGE_FLOW,
  YIELD_SENS_FLOW,
  YIELD_SOURCE_FLOW,
  YIELD_WHY_FLOW,
} from "./yield-defect-and-packaging/viz/sectionFlows.shorts";

export default function YieldDefectAndPackagingArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 어느 단계에서 몇 개가 남았을까</h2>
<ShortExplainer spec={YIELD_OVERVIEW_FLOW} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">웨이퍼 위에 같은 회로를 많이 만들어도 모두 출하할 수 있는 것은 아니다. 작은 결함이 전기 연결을 망가뜨리기도 하고, 다이를 붙이거나 마지막 기능을 확인하는 과정에서도 탈락이 생긴다. 그러니 한 단계의 통과율을 공장 전체의 결과로 읽으면 남은 칩 수를 잘못 세게 된다.</p><p className="leading-7">후보 1000개를 한 묶음으로 잡고 결함 계산에서 조립·시험까지 따라가 보자. 먼저 결함이 실제 고장을 만드는 자리를 나눈 뒤 그 자리에 결함이 없을 확률을 계산하고, 다음 단계로 넘어갈 때는 분모를 앞 단계 통과분으로 바꾼다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 결함 검사와 조립·시험을 지나 출하까지</h2>
<NumericPath title="한 묶음의 다이를 따라가기" steps={[{"label": "시작", "value": "후보1000개", "detail": "이 수를 첫 분모로 둔다."}, {"label": "첫 판단", "value": "치명적 결함을 피했는가", "detail": "설명용 확률로 통과 기대 개수를 구한다."}, {"label": "다음 판단", "value": "조립·시험을 통과했는가", "detail": "첫 판단을 통과한 다이만 다음 분모에 넣는다."}, {"label": "결과", "value": "출하 가능한 개수", "detail": "처음1000개에 대해 최종 비율을 계산한다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">첫 판단에서는 정한 종류의 결함만 세고, 그 밖의 사양 탈락과 조립·최종 시험 손실은 설명을 위해 다음 단계의 비율에 묶는다. 실제 생산 기록이라면 손실 원인마다 검사 단계와 분모를 더 잘게 나눠야 한다.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 1000개에서 약 904.8개, 다시 약 886.7개</h2>
<ShortExplainer spec={YIELD_CASE_FLOW} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">모든 숫자는 <strong>가정</strong>이다. 각 다이에서 점 결함 하나가 들어오면 기능이 깨지는 위치의 면적을 1 cm²로 둔다. 그런 결함의 밀도는 평균 0.1개/cm²이고 공간적으로 독립적으로 흩어진다고 가정하면, 한 다이가 만날 평균 결함 수는 0.1개다.</p><p className="leading-7">이 조건에서 해당 결함이 없는 확률은 약 90.48%라서 후보 1000개의 통과 기대 개수는 약 904.8개다. 그 통과분 중 다음 단계에서 98%가 남는다고 추가로 가정하면 출하 기대 개수는 약 886.7개가 된다.</p><p className="leading-7">904.8개라고 해서 0.8개짜리 칩을 조립한다는 뜻은 아니다. 같은 조건의 생산을 많이 반복할 때의 평균을 계산한 값이고, 한 번의 생산에서는 각 단계가 정수 개수로 기록된다.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 결함 위치 지도와 단계별 통과 장부</h2>
<NumericPath title="두 가지 기록의 역할" steps={[{"label": "위치 지도", "value": "고장을 만드는 자리", "detail": "같은 결함도 어디에 놓였는지에 따라 영향이 다르다."}, {"label": "첫 장부", "value": "1000개 중 결함을 피한 수", "detail": "평균 밀도와 위험 면적을 확률로 바꾼다."}, {"label": "다음 장부", "value": "첫 통과분 중98%", "detail": "조립·시험에 들어간 대상에서 살아남은 비율이다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">두 선 사이를 이어 붙이는 자리에 결함 하나가 놓이면 회로가 달라진다. 하지만 같은 크기의 결함이라도 전기적으로 민감하지 않은 자리에 놓이면 같은 고장을 만들지 않을 수 있다. 그래서 다이 전체의 바깥 면적과 고장을 만드는 위치의 면적을 구분한다.</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 면적과 분모를 왜 나눌까</h2>
<ShortExplainer spec={YIELD_WHY_FLOW} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">다이의 바깥 면적을 그대로 위험 면적으로 넣으면 결함의 크기와 실제 배선 간격이 빠진다. 어떤 결함이 어느 위치에서 고장을 내는지 먼저 정해야 밀도에 곱할 면적을 고를 수 있다.</p></div><DenominatorViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">다음 단계의 98%를 처음 1000개에 바로 곱해도 문제다. 앞 단계에서 탈락한 다이가 다시 들어오기 때문이다. 두 통과율은 분모를 이어야 하므로, 이미 결함을 피한 다이 중에서 다음 조건도 통과하는 비율을 곱한다.</p></div>
</section>

<section id="names" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 위험 면적·평균 결함 수·통과율의 이름</h2>
<ShortExplainer spec={YIELD_NAMES_FLOW} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">정한 종류의 결함이 고장을 일으킬 수 있는 위치의 면적이 <strong>임계 면적 A<sub>c</sub></strong>이고, 여기에 평균 결함 밀도를 곱한 값이 <strong>평균 결함 수 λ</strong>다. 평균이 0.1이라고 해도 개별 다이에 생긴 결함의 확정 개수를 말하는 것은 아니다.</p><p className="leading-7">어느 단계에 들어온 대상 중 조건을 통과한 비율은 그 단계의 <strong>수율</strong>이다. 어떤 검사와 분모를 썼는지 함께 적어야 같은 뜻의 수치끼리 비교할 수 있다.</p></div>
</section>

<section id="area" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 고장 자리를 모아 1 cm²로 가정하기</h2>
<CriticalAreaViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">입자가 웨이퍼에 있어도 모든 위치가 똑같이 위험한 것은 아니고, 두 선을 이어 붙이거나 한 선을 끊을 수 있는 자리가 더 위험하다. 특정 크기의 결함이 기능 고장을 만들 수 있는 위치를 모은 면적이 <strong>임계 면적 A<sub>c</sub></strong>인데, 여기서 쓰는 가상 1 cm²는 다이의 바깥 치수를 그대로 뜻하지 않는다.</p><p className="leading-7">다이가 기능 검사에서 양품이 되는 비율과 속도·전력 같은 사양까지 통과하는 비율도 구분해야 한다. 이 글의 첫 계산이 다루는 것은 임계 면적에 치명적 점 결함이 0개일 확률뿐이다.</p><p className="leading-7"><em>다이가 커졌다는 말만으로는 임계 면적이 정확히 몇 배인지 정할 수 없다.</em></p></div><CitationBlock source="MIT OpenCourseWare 2.830J/6.780J, Lecture 10, ‘Yield Modeling’ (2008), 원본 6–7·14·17·19·23·25·30쪽" citeKey={1} href="https://ocw.mit.edu/courses/2-830j-control-of-manufacturing-processes-sma-6303-spring-2008/4aff1e21de13870355ef44dbe71f45c6_lecture10.pdf">MIT 공식 강의안은 기능·파라미터 수율을 구분하고 결함 밀도, 임계 면적, 공간적으로 독립인 점 결함의 포아송 모형과 그 한계를 설명한다. 아래 면적·밀도는 강의의 측정 데이터가 아니다.</CitationBlock>
</section>

<section id="poisson" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 평균 0.1개에서 결함 0개 확률까지</h2>
<DefectCountGridViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">결함 밀도 D<sub>0</sub>가 0.1개/cm²이고 임계 면적 A<sub>c</sub>가 1 cm²라면, 한 다이에 들어올 것으로 기대되는 결함 수는 λ=D<sub>0</sub>A<sub>c</sub>=0.1개다. 그렇다고 다이마다 0.1개의 결함이 있는 것은 아니고, 0개인 다이가 많고 1개 이상인 다이가 일부 섞인 분포의 평균이 0.1개다.</p><p className="leading-7">서로 무관하게 흩어진 점 결함이 임계 면적에 하나만 들어와도 기능을 잃는다고 가정하면, 결함이 0개일 확률은 Y=e<sup>−λ</sup>=e<sup>−0.1</sup>≈0.9048이다.</p><p className="leading-7">가상 후보 다이 1000개가 각각 이 조건을 가진다면 결함 모형상 양품의 <strong>기댓값</strong>은 약 904.8개다. 실제 시험에서 0.8개의 다이가 나온다는 뜻도, 한 번의 생산 결과를 보장한다는 뜻도 아니다.</p><p className="leading-7"><em>평균 결함 수에서 0개일 확률로 넘어가는 자리에 포아송 계산이 있다.</em></p></div><YieldDefectViz /><ExplainedFormula question="임계 면적에 치명적 점 결함이 하나도 없을 확률은 얼마일까?" idea="결함 밀도와 임계 면적을 곱해 평균 결함 수를 구한 뒤 포아송 분포의 0개 확률 e⁻λ를 계산한다." formula={String.raw`Y_0=e^{-D_0A_c}`} annotatedFormula={String.raw`Y_0=e^{-\underbrace{D_0A_c}_{\text{평균 결함 수}}}`} operations={[{expression:String.raw`\begin{gathered}\lambda=0.1\,\mathrm{cm^{-2}}\times1\,\mathrm{cm^2}\\[4pt]=0.1\end{gathered}`,annotation:"단위 면적당 평균 결함 수에 임계 면적을 곱한다."},{expression:String.raw`Y_0=e^{-0.1}\approx0.9048`,annotation:"임계 면적 안에 0개일 포아송 확률이다."},{expression:String.raw`1000Y_0\approx904.8`,annotation:"1000개 후보의 결함 모형상 양품 기댓값이다."}]} terms={[{symbol:"D₀",name:"평균 결함 밀도",description:"가정한 0.1개/cm²이다."},{symbol:"A_c",name:"임계 면적",description:"결함이 생기면 기능을 잃는 위치의 가상 1 cm²이다."},{symbol:"Y₀",name:"결함 0개 확률",description:"전체 공정·패키징 수율과는 다르다."}]} assumptions={["점 결함이 공간적으로 독립이고 평균 밀도가 일정하다.","임계 면적에 결함 하나가 생기면 기능 고장이 난다."]} interpretation="가상 결함 0개 확률은 약 90.48%이며, 1000개 후보의 양품 기댓값은 약 904.8개다." />
</section>

<section id="source" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 원문의 0개 확률에 같은 면적과 밀도를 넣으면</h2>
<ShortExplainer spec={YIELD_SOURCE_FLOW} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT 강의안 17쪽은 점 결함, 결함 하나의 고장, 공간적 비상관이라는 조건 아래에서 임계 면적과 밀도로 수율을 계산한다. 포아송 분포에서 결함 개수가 k일 확률은 <code>exp(−λ)λᵏ/k!</code>인데, 원문이 묻는 고장 없는 경우를 보려고 k=0을 넣으면 exp(−λ)만 남는다.</p><p className="leading-7">같은 사례에서는 λ=0.1×1=0.1이므로 exp(−0.1)≈0.904837이고, 1000개에 곱하면 약 904.837개다. 평균 결함 수 0.1을 통과율 0.9로 단순히 빼는 계산과 다른 이유는, 한 다이에 결함이 여러 개 들어올 수 있는 분포를 셌기 때문이다.</p><p className="leading-7">원문 30쪽에 따르면 고장을 만드는 위치는 결함 크기와 단선·단락 종류에 따라 달라진다. 그러니 여기의 1 cm²와 0.1개/cm²는 같은 결함 종류를 기준으로 맞춘 가정이다. 서로 다른 입자 크기의 밀도와 면적을 아무렇게나 곱해서는 안 된다.</p></div>
</section>

<section id="sensitivity" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 면적과 밀도는 바꾸되 후보 수는 따로</h2>
<ShortExplainer spec={YIELD_SENS_FLOW} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">결함 밀도 0.1개/cm²를 그대로 두고 임계 면적만 4 cm²로 가정하면 평균은 0.4개, 결함 0개 확률은 e<sup>−0.4</sup>≈67.03%가 된다. 거꾸로 면적 1 cm²는 두고 결함 밀도만 0.2개/cm²로 올리면 e<sup>−0.2</sup>≈81.87%다. 밀도와 임계 면적은 곱으로 들어가므로 어느 쪽을 줄여도 이 단순 모형의 확률은 올라간다.</p></div><WaferCandidatesViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">다만 이 두 면적 사례를 같은 웨이퍼에서 후보 다이 1000개씩 놓고 비교하면 안 된다. 물리적 다이 크기와 가장자리 손실이 달라지면 웨이퍼에 놓이는 후보 수부터 달라지기 때문에, 여기서는 한 다이의 결함 회피 확률만 견준다.</p><p className="leading-7"><em>한 다이의 통과 확률과 웨이퍼 한 장의 후보 개수는 따로 본다.</em></p></div>
</section>

<section id="package" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 원문의 조립·시험 순서에 대응시킨 98%</h2>
<ShortExplainer spec={YIELD_PACKAGE_FLOW} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">가상 후보 1000개에서는 앞의 결함 모형상 약 904.8개가 남을 것으로 기대된다. 이어서 <strong>그 통과 다이 중</strong> 조립·최종 시험을 통과하는 비율을 임의로 98%라고 놓으면 출하 기대 개수는 904.8×0.98≈886.7개이고, 처음 후보에 대한 합성 비율은 약 88.67%다.</p><p className="leading-7">98%는 인텔 공장의 공개 수율이 아니라 단계별 분모를 연습하려고 둔 가정이다.</p><p className="leading-7">실제 패키지는 다이를 기판에 붙이고 외부 연결과 보호·열 방출 경로를 마련하며, 조립 뒤에는 열·전기·기능 시험으로 불량과 사양을 가린다. 그래서 포아송 결함식에 패키징 98%를 억지로 넣지 않고, 앞 단계 통과분에 대한 <strong>조건부 통과율</strong>로 곱해야 한다.</p><p className="leading-7"><em>앞 단계 90.48%와 뒤 단계 98%를 곱하려면 두 비율의 분모가 이어져야 한다.</em></p></div><CitationBlock source="Intel Tech 101, ‘How Silicon Die Become Chip Packages’ (2025-02-19)" citeKey={2} href="https://www.intel.com/content/www/us/en/newsroom/tech101/manufacturing/how-silicon-die-become-chip-packages.html">인텔 공식 설명은 다이 부착, 패키지의 보호·연결·열 역할, 조립 후 열·전기·기능 시험의 흐름을 보여 준다. 본문의 조건부 98%와 886.7개는 인텔이 보고한 값이 아니다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">인텔의 공식 공정 소개는 다이 부착, 접합부를 채우는 재료, 열을 퍼뜨리는 덮개, 열·전압을 가하는 시험, 전기 시험, 사용 환경을 흉내 낸 검증을 구분한다. 예제의 98%는 이런 뒤 단계와 남은 사양 손실을 묶은 가정일 뿐, 각 단계의 실측 수율을 공개한 것은 아니다.</p><p className="leading-7">기호로 쓰면 첫 조건이 A, 뒤 조건이 B이고 최종 비율은 P(A)×P(B|A), 곧 0.904837×0.98≈0.886741이다. 뒤 비율이 처음부터 조건부라서 두 단계가 서로 독립이라고 추가로 가정할 필요가 없다. 처음 전체에 대한 P(B)를 썼다면 같은 곱을 정당화할 수 없다.</p></div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">12. 결함 뭉침과 사양 탈락이라는 한계</h2>
<ShortExplainer spec={YIELD_LIMITS_FLOW} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">점 결함이 완전히 무관하게 흩어지고 하나가 반드시 고장을 낸다는 가정은 거칠다. 결함이 뭉치거나 크기별 영향이 다르거나 일부 회로에 여분 회로가 있으면 실제 확률은 달라진다.</p><p className="leading-7">선폭·저항·속도처럼 연속적인 사양 변화도 포아송의 0개 확률 하나로는 설명할 수 없다. 그래서 공정에서는 결함 지도, 웨이퍼 시험, 조립 뒤 시험을 함께 보고 수율 손실의 위치를 찾는다.</p></div><ClusteringGridViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">뭉침이 숫자를 어떻게 바꾸는지는 평균을 같게 두면 바로 비교된다. 8절의 평균 결함 수 λ=0.1은 그대로 두고, 결함이 고르게 흩어진 경우와 몇몇 다이에 몰린 경우를 나란히 놓아 보자.</p><p className="leading-7">이미 죽은 다이에 결함이 하나 더 떨어지면 추가로 잃는 다이가 없으니, 평균이 같아도 뭉칠수록 결함 0개인 다이가 조금 더 남는다.</p><p className="leading-7">7절에서 인용한 MIT 2.830J Lecture 10이 이 차이를 식으로 적는다. PDF 19쪽의 <strong>Murphy 수율 모형</strong>은 결함 밀도 D가 웨이퍼마다 다르다고 보고 Y=∫e<sup>−A₀D</sup>f(D)dD처럼 밀도 분포 f(D)로 포아송 확률을 평균한다. 모든 웨이퍼의 밀도가 D₀ 하나라면 원래 포아송 식으로 돌아간다.</p><p className="leading-7">PDF 23쪽은 f(D)에 감마 분포를 넣은 <strong>음이항(negative binomial) 모형</strong>을 제시하고, 분포 모양을 정하는 α를 군집(cluster) 매개변수라고 부른다. α가 크면 밀도의 흩어짐이 작아 뭉침이 적고, PDF 25쪽처럼 α→∞에서는 포아송 식과 같아진다. 같은 쪽은 α를 실측으로 정해야 하며 일반적인 메모리·마이크로프로세서에서 1.5~2라고 적는다.</p></div><ExplainedFormula question="평균 결함 수가 0.1로 같을 때 결함이 뭉치면 0개 확률은 얼마나 달라질까?" idea="평균 결함 수 λ=D₀A_c를 군집 매개변수 α로 나눈 만큼 1에 더하고 −α제곱을 취한다. α가 작을수록 뭉침이 강하다." formula={String.raw`Y=\left(1+\frac{D_0A_c}{\alpha}\right)^{-\alpha}`} annotatedFormula={String.raw`Y=\left(1+\frac{\overbrace{D_0A_c}^{\text{평균 결함 수 }\lambda}}{\underbrace{\alpha}_{\text{군집 매개변수}}}\right)^{-\alpha}`} operations={[{expression:String.raw`\begin{gathered}\lambda=0.1\,\mathrm{cm^{-2}}\times1\,\mathrm{cm^2}\\[4pt]=0.1\end{gathered}`,annotation:"8절과 같은 평균 결함 수를 쓴다."},{expression:String.raw`\begin{gathered}\alpha=1:\ (1+0.1)^{-1}\\[4pt]\approx0.9091\end{gathered}`,annotation:"강하게 뭉친 경우(가정)로, 1/(1+λ)와 같다."},{expression:String.raw`\begin{gathered}\alpha=5:\ (1+0.02)^{-5}\\[4pt]\approx0.9057\end{gathered}`,annotation:"덜 뭉친 경우(가정)로, 포아송 0.9048에 가까워진다."},{expression:String.raw`\begin{gathered}\lambda=0.4,\ \alpha=1:\\[4pt]1/1.4\approx0.7143\end{gathered}`,annotation:"10절의 4 cm² 면적에서는 포아송 0.6703과의 차이가 약 4.4%p로 커진다."}]} terms={[{symbol:"D₀",name:"평균 결함 밀도",description:"가정한 0.1개/cm²이다."},{symbol:"A_c",name:"임계 면적",description:"8절과 같은 가상 1 cm²이다."},{symbol:"α",name:"군집 매개변수",description:"작을수록 결함이 일부 다이에 몰린다. α→∞이면 포아송과 같다."},{symbol:"Y",name:"결함 0개 확률",description:"뭉침을 반영한 결함 모형상 수율이며 사양 탈락은 포함하지 않는다."}]} assumptions={["α=1·α=5는 비교를 위한 가정이며 실제 공정의 α는 실측으로 정한다.","임계 면적에 결함 하나가 생기면 고장이라는 8절의 가정은 그대로 둔다."]} interpretation="λ=0.1에서는 포아송 90.48%, α=5 90.57%, α=1 90.91%로 차이가 작지만, λ=0.4에서는 포아송 67.03%와 α=1 71.43%로 벌어진다. 다이가 크거나 결함이 많을수록 뭉침을 무시한 포아송 식은 수율을 더 낮게 추정한다." /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">회로가 만들어지고 시험까지 거쳤으니 이제 칩을 쓰는 사람의 자리에서 안쪽을 제어하는 법이 남는다. 다음 임베디드 글은 메모리 주소로 주변 장치의 레지스터를 읽고 쓰는 한 동작에서 시작한다.</p><p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> 임계 면적 1 cm²와 밀도 0.1개/cm²에서 평균 결함 수는? (답: 8·9절) 임계 면적을 네 배로 하면 한 다이의 확률은? (답: 10절) 98%를 1000개 전체가 아닌 앞 단계 통과분에 곱하는 까닭은? (답: 11절)</p><p className="leading-7"><Link to="/electronics/semiconductors/interconnect-and-rc-delay#limits">앞 글의 배선 타이밍</Link>처럼, 이 단순 확률도 실제 추출·시험 데이터로 교정해야 한다.</p></div>
</section>
</div>;
}
