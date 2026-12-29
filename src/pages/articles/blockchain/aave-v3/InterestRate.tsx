import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_11 } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import ModernAaveViz from "./viz/ModernAaveViz";
import TeachCode from "./TeachCode";
import RateKinkViz from "./viz/RateKinkViz";
export default function InterestRate(){return <div className="mb-16 space-y-14 [&_section]:space-y-5 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
<section id="interest-rate" data-teach-level="6"><h2>10. 남은 자금이 줄어들수록 차입 이율이 빠르게 오른다</h2>
      <RateKinkViz/>
      <p>풀에 있는 돈의 몇 %를 빌려줬을까? 8000/(2000+8000)=80%로 계산한다. 두 금액을 모두 10으로 나눈 가용 자금 200과 부채 800에서도 80%가 나온다. 이율을 처음에는 완만하게 높이다가 사용률이 기준을 넘을 때 더 빠르게 높이면 자금이 거의 소진될 때 차입을 줄이고 공급을 늘릴 유인이 생긴다. 참여자들이 실제로 그렇게 반응하거나 돈을 바로 뺄 수 있다는 보장은 없다.</p><p>기본 이율 2%, 첫 구간 증가분 4%포인트, 두 번째 구간 증가분 75%포인트, 기준 사용률 80%, 이자 중 프로토콜 몫 10%로 가정하자. 사용률이 80%면 첫 증가분을 전부 더해 차입 이율은 6%다. 사용률 90%는 남은 20%포인트 구간의 절반을 지난 값이다. 75%포인트의 절반인 37.5를 더하면 43.5%가 된다.</p><ExplainedFormula question="기준 사용률 위아래의 이율은 어떻게 이어질까?" idea="각 구간에서 진행한 비율에 해당 구간의 최대 증가분을 곱한다. 공급 이율은 차입 이율에 실제로 이자를 내는 비중과 공급자 몫을 곱한 값이다." formula={String.raw`r_v(U)=\begin{cases}r_0+s_1U/U_*&U\le U_*\\r_0+s_1+s_2(U-U_*)/(1-U_*)&U>U_*\end{cases},\quad r_L=r_vU_s(1-RF)`}
            mobileFormula={String.raw`\begin{aligned}
U\le U_*:\ &r_v=r_0+s_1\frac{U}{U_*},\\[3pt]
U>U_*:\ &r_v=r_0+s_1\\
&\quad+s_2\frac{U-U_*}{1-U_*},\\[3pt]
&r_L=r_vU_s(1-RF)
\end{aligned}`} annotatedFormula={String.raw`\begin{aligned}r_v&=r_0+s_1+s_2\underbrace{\frac{U-U_*}{1-U_*}}_{\text{두 번째 구간 진행 비율}}\ (U>U_*),\\ r_L&=r_v\underbrace{U_s}_{\text{이자를 내는 비중}}\underbrace{(1-RF)}_{\text{공급자 몫}}\end{aligned}`} operations={[{expression:String.raw`U/U_*`,annotation:"첫 구간의 끝인 80%까지 얼마나 왔는지 구한다."},{expression:String.raw`(U-U_*)/(1-U_*)`,annotation:"90%−80%=10%포인트를 남은 20%포인트로 나누면 두 번째 구간의 절반이다."},{expression:String.raw`r_vU_s(1-RF)`,annotation:"차입자가 낸 이자에서 프로토콜 몫을 빼고 공급 잔액에 배분한다."}]} terms={[{symbol:"U",name:"차입 사용률",description:"총부채를 가용 자금과 총부채의 합으로 나눈 값이다."},{symbol:"U_*",name:"기울기가 바뀌는 기준",description:"예시에서는 80%다. 실제 설정은 자산마다 다르다."},{symbol:"r_0,s_1,s_2",name:"기본값과 구간 증가분",description:"같은 자산별 장부에 설정한 연율 기준 값이다."},{symbol:"U_s",name:"공급 측 사용률",description:"공급 측 사용률의 분모에는 unbacked를 더할 수 있다."},{symbol:"RF",name:"프로토콜 이자 몫",description:"공급자에게 배분하지 않고 프로토콜이 받는 비율이다."}]} assumptions={["동일한 자산 설정과 갱신 시점을 쓴다.","연율 표시는 현재 계산 값으로 미래 이율이나 실현 복리 수익률을 보장하지 않는다."]} interpretation="unbacked=0일 때 사용률 80%에서 공급 이율은 6%×80%×90%=4.32%다. 사용률 90%에서는 43.5%×90%×90%=35.235%다."/><ModernAaveViz mode="rate"/></section>
<section id="rate-source" data-teach-level="6"><h2>11. 사용률이 정확히 80%면 어느 구간의 이율을 쓸까?</h2>
      <ShortExplainer spec={SECTION_11} />
      <p>원문은 <code>borrowUsageRatio &gt; optimalUsageRatio</code>일 때만 두 번째 식을 쓴다. 두 값이 같으면 else에서 기본 2%에 4%×80%/80%를 더한 6%가 나온다. 이 값 6%에 80%와 90%를 차례로 곱해 공급 이율을 구한다.</p><TeachCode codeKey="rate" label="사용률·두 이율 계산 실제 원문"/><p>이 구현에서 availableLiquidity는 상태로 관리한 <code className="[overflow-wrap:anywhere]">virtualUnderlyingBalance</code>에 이번에 늘어난 양을 더하고 줄어든 양을 뺀 값이다. 언제나 토큰 계약의 balanceOf로 직접 읽은 잔액을 쓰는 것은 아니다. 여기서는 이렇게 계산한 가용 자금이 2000이고 부채가 8000이라고 가정했다.</p><p>unbacked는 아직 대응 자산으로 뒷받침되지 않는 공급량이다. 이를 1000으로 바꾸면 차입 사용률은 8000/10000=80% 그대로지만 공급 측 비율은 8000/11000≈72.727%로 내려간다. 공급 이율은 약 3.92727%다. 부채가 0이면 이 함수는 공급 이율 0과 기본 차입 이율을 바로 반환한다.</p><div id="paper-aave-rate-strategy"><CitationBlock source="Aave Origin cff15de6 · DefaultReserveInterestRateStrategyV2, 124–169행" citeKey={2} href="https://github.com/aave-dao/aave-v3-origin/blob/cff15de6d1271b0c800fc001f4aea4c263e8a597/src/contracts/misc/DefaultReserveInterestRateStrategyV2.sol"><p>원문에서 두 사용률의 분모와 기준 사용률에 따른 분기, reserveFactor를 빼는 방식을 대조했다. 2%, 4%, 75%는 함수에 넣은 가상 설정이며 특정 배포의 현재 값과 구별해야 한다.</p></CitationBlock></div><p>이율을 잔액에 반영하는 과정까지 살펴봤다. C의 담보 가치가 8000달러로 줄면 누가 얼마를 갚고 무엇을 받을까?</p></section>
</div>}
