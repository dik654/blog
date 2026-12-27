import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BD_LIMITS, BD_NEXT, BD_OVERVIEW, BD_SOURCE, BD_WHY } from "./bands-and-doping/viz/section-flows.shorts";
import BandDiagramViz from "./bands-and-doping/viz/BandDiagramViz";
import CarrierCountViz from "./bands-and-doping/viz/CarrierCountViz";
import CarrierLadderViz from "./bands-and-doping/viz/CarrierLadderViz";
import ChargeBalanceViz from "./bands-and-doping/viz/ChargeBalanceViz";
import DopantSiteViz from "./bands-and-doping/viz/DopantSiteViz";
import HoleMotionViz from "./bands-and-doping/viz/HoleMotionViz";

import NumericPath from "../world-systems/NumericPath";

export default function BandsAndDopingArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 원래 있던 전자가 모두 전류가 되지는 않는다</h2>
<div className="not-prose my-6"><ShortExplainer spec={BD_OVERVIEW} /></div>
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">크기와 온도가 같은 실리콘이라도 다른 원자를 조금 섞으면 움직이는 전하 수가 크게 달라진다. 그런데 실리콘에 원래 있던 전자가 모두 전류를 만드는 것은 아니어서, 어떤 상태가 움직임에 참여하는지부터 나눠야 원자를 섞는 효과를 설명할 수 있다.</p><p className="leading-7">같은 부피의 두 조각을 놓고 움직일 수 있는 전자와 빈자리를 센 뒤, 새 원자가 전자를 내놓은 자리의 전하까지 더해 보자. 끝에서는 원문의 평형식에 같은 숫자를 넣어 적은 쪽 전하 수까지 구한다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 같은 온도에서 넣는 원자만 바꿔 보기</h2>
<NumericPath title="실리콘 두 조각을 비교하는 조건" steps={[{"label": "같게 두기", "value": "부피1 cm³ · 온도300 K", "detail": "재료와 온도는 고정한다."}, {"label": "바꾸기", "value": "섞은 원자의 종류·수", "detail": "한 조각에만 전자를 내놓기 쉬운 원자를 넣는다."}, {"label": "비교하기", "value": "움직이는 전하 수", "detail": "전체 원자 수와 구별해 센다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">여기서 보려는 것은 원자를 섞은 효과라서, 섞은 뒤에 바깥에서 빛을 비추거나 전하를 주입하지 않고 안정된 상태를 비교한다. 움직이는 음전하가 늘었다고 재료 전체에 그만큼의 음전하가 더해진 것은 아니다. 남아 있는 양전하까지 확인해야 한다.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 1 cm³ 두 조각의 10¹⁰개와 10¹⁶개</h2>
<CarrierLadderViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">기준 조각 A는 300 K의 순수 실리콘이고, 움직이는 전자와 양전하처럼 셀 빈자리가 각각 약 10¹⁰개다. 이 농도 10¹⁰ cm⁻³는 MIT 6.012 강의안의 교육용 기준값이며, 모든 온도에 정확히 들어맞는 재료 상수는 아니다.</p><p className="leading-7">조각 B에는 전자를 내놓기 쉬운 원자를 10¹⁶개/cm³ 넣고 거의 모두 작동한다고 <strong>가정</strong>한다. 부피가 1 cm³이니 넣은 원자도 모두 10¹⁶개다. 이때 움직이는 전자는 약 10¹⁶개, 빈자리는 약 10⁴개로 계산된다.</p></div>

<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">전자 수만 보면 A의 백만 배다. 그런데 실리콘 원자 밀도 약 5×10²²개/cm³에 견주면 넣은 원자는 약 500만 개 중 1개꼴에 지나지 않는다. 원자를 이만큼 적게 바꿨는데 이동 전하 수는 왜 이렇게 크게 늘까?</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 움직이는 전자, 옮겨 가는 빈자리, 제자리의 전하</h2>
<NumericPath title="조각 B에서 서로 다른 세 역할" steps={[{"label": "움직이는 음전하", "value": "약10¹⁶개", "detail": "전류에 참여할 수 있는 전자다."}, {"label": "움직이는 양전하처럼 세기", "value": "빈자리 약10⁴개", "detail": "이웃 전자가 메우면 빈자리는 반대로 움직인다."}, {"label": "제자리에 남은 양전하", "value": "새 원자 자리 약10¹⁶개", "detail": "전자를 내놓은 원자는 결정에 고정된다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">빈자리는 결정에 뚫린 작은 구멍이 아니다. 전자가 차지하던 상태가 비고, 주변 전자들이 그 상태를 바꿔 가며 옮겨 가는 효과를 세는 것이다. 전자가 있을 수 있는 에너지의 상태와 원자가 놓인 공간의 위치도 서로 구분해야 한다.</p><p className="leading-7">아래 에너지 구간이 가득 차 있으면 작은 전기장으로 옮겨 갈 빈 상태가 모자라고, 위 구간으로 올라간 전자와 아래에 남은 빈자리가 이동에 참여한다. 새 원자를 섞으면 전하를 움직이는 상태로 만드는 데 드는 에너지와 이동 전하 수가 달라진다.</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 이동 전하 수와 전체 전하량은 왜 따로 셀까?</h2>
<div className="not-prose my-6"><ShortExplainer spec={BD_WHY} /></div>
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">전체 원자나 전자를 아무리 세어도 그중 어느 전자가 움직이는 상태에 있는지는 드러나지 않는다. 그래서 이동할 수 있는 상태를 먼저 가려내고, 전자 하나를 내놓은 원자 자리에 무엇이 남았는지까지 세어야 전체 전하가 맞는다.</p><p className="leading-7">조각 B에서는 움직이는 전자가 크게 늘어도 그만큼의 양전하가 결정에 남는다. 순수 조각에서 전자가 올라갈 때는 사정이 달라 빈자리가 하나 함께 생긴다. 두 경우를 모두 ‘전자와 빈자리가 짝으로 생겼다’고 세면 농도를 잘못 예측한다.</p><p className="leading-7">안정된 상태라면 전자와 빈자리가 생기는 속도와 다시 합쳐지는 속도도 맞아야 한다. 전자 수는 늘려 놓고 빈자리 수를 그대로 두면 이 조건까지 어긋난다. 그러니 역할마다 이름을 붙이고 이동 전하 장부와 전체 전하 장부를 함께 계산해 보자.</p></div>
</section>

<section id="states" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 가능한 에너지 자리의 묶음, 에너지띠</h2>
<BandDiagramViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">실리콘 원자 하나에 속한 전자만 그려서는 고체 전체가 왜 전류를 흘리는지 보이지 않는다. 원자가 규칙적으로 많이 모인 결정에는 전자가 차지할 수 있는 에너지 자리가 구간으로 모이고, 그 사이에는 차지할 수 없는 간격이 있다. 아래 구간이 가득 차 있으면 작은 전기장을 걸어도 그 안에서 옮겨 갈 빈자리가 모자란다. 위 구간에 올라온 전자에게는 움직일 자리가 있고, 아래에 남은 빈자리도 이동에 참여한다.</p>
          <p className="leading-7">가능한 자리의 묶음이 <strong>에너지띠</strong>이고 띠와 띠 사이의 간격이
            <strong>띠틈</strong>이다. 순수한 실리콘의 띠틈으로는 300 K 부근에서 약 1.1 eV라는 기준값을 흔히 쓴다. 1 eV는 전하량 1 e가 1 V 차이를 지날 때 주고받는 에너지여서, 앞의 회로 글에서 전압을 두 점 사이의 에너지 차이로 읽은 것과 이어진다.</p>
          <p className="leading-7">Wilson은 1931년 원문 460쪽에서 허용되는 에너지 구간과 그 사이의 허용되지 않는 구간을 나누고, 낮은 구간이 가득 찬 상태에서는 작은 전기장으로 전류를 만들기 어렵다고 설명한다. 그가 적은 것은 가능한 상태의 구조다. 이 글의 300 K 실리콘 전하 수는 그 논문에서 가져온 측정값이 아니다.</p>
          <p className="leading-7"><em>가능한 에너지 자리와 빈자리를 나눠 놓고 보면, 전자라고 해서 모두 곧바로 전류를 만드는 것은 아니다.</em></p>
        </div>
        <CitationBlock
          source="A. H. Wilson, ‘The Theory of Electronic Semi-Conductors,’ Proceedings of the Royal Society A 133 (1931), 458–491, 460쪽"
          citeKey={1}
          href="https://ethw-images.s3.us-east-va.perf.cloud.ovh.us/ieee/b/b4/P3_Proc._R._Soc._Lond._A-1931-Wilson-458-91.pdf"
        >
          원문 460쪽의 문장은 주기적인 결정에서 전자가 차지할 수 있는 에너지가
          띠로 갈리고 띠 사이에 유한한 간격이 있다는 설명이다. 스캔의 해당
          쪽을 직접 읽었다. 현대의 실리콘 1.1 eV와 도핑 예제는 이 원문이
          측정한 결과로 적지 않는다.
        </CitationBlock>
</section>

<section id="intrinsic" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 기준 조각 A에서 전자와 정공 함께 세기</h2>
<HoleMotionViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">온도가 0 K보다 높으면 일부 전자가 결합 상태를 떠나 움직일 수 있는 상태로 올라가고, 떠난 결합에는 빈자리가 남는다. 주변 전자가 그 빈자리를 차례로 메우면 빈자리가 반대쪽으로 움직이는 것처럼 셀 수 있다. 이동하는 전자는 음전하를, 이 빈자리는 양전하를 옮기는 셈이다.</p>
          <p className="leading-7">이 빈자리의 이름이 <strong>정공</strong>이다. 결합 하나가 끊어질 때 전자와 정공이 짝으로 생기고 다시 만나면 사라질 수 있어서, 바깥에서 전하를 넣거나 빛을 비추지 않은 열평형의 순수 실리콘은 두 농도가 같다. MIT 6.012 Lecture 2는 300 K 실리콘의 그 공통 농도를 약 10¹⁰ cm⁻³로 둔다. 1 cm³ 안에 약 10¹⁰개라는 뜻이다.</p>
          <p className="leading-7">같은 강의가 제시한 원자 수 약 5×10²²개/cm³에 견주면 움직이는 전하는 훨씬 적다. 원자를 모두 움직이는 전하로 세면 안 되는 까닭이 여기에 있는 셈이다. 온도를 바꾸면 짝이 생기는 정도도 달라지므로, 10¹⁰은 실리콘에 늘 고정된 상수가 아니다.</p>
          <p className="leading-7"><em>기준 조각 A에서는 전자와 정공이 짝으로 생기니 각각 약 10¹⁰개로 센다.</em></p>
        </div>
        <CitationBlock
          source="MIT OpenCourseWare 6.012, Lecture 2, Semiconductor Physics (2005), 강의안 4·6·9·11쪽"
          citeKey={2}
          href="https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2005/e1a94598c1fd641fc15636a9ad14de1a_lec2.pdf"
        >
          강의안은 실리콘 원자 밀도 5×10²² cm⁻³, 전자·정공의 짝 생성,
          300 K의 고유 전하 농도 약 10¹⁰ cm⁻³를 각각 제시한다. 실리콘 결합
          그림이 실제로는 여러 원자 자리에 퍼지는 전자와 정공의 모습을
          단순화한 것이라는 경고도 자료 안에 있다.
        </CitationBlock>
</section>

<section id="dopants" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 조각 B에 넣는, 전자를 내놓는 원자</h2>
<DopantSiteViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">이번에는 둘째 조각 B를 만든다. 실리콘 자리 일부에 인처럼 바깥 전자가 하나 더 있는 원자를 넣으면, 네 전자는 주변 실리콘과 결합하고 남은 하나가 움직이는 상태로 풀리기 쉽다. 이렇게 전자를 내놓는 원자가 <strong>도너</strong>다. 거꾸로 붕소처럼 바깥 전자가 하나 적어 결합의 빈자리를 만들기 쉬운 원자는 <strong>억셉터</strong>라고 부른다.</p>
          <p className="leading-7">1 cm³에 도너를 10¹⁶개 넣고 거의 모두 이온화한다고 가정하면 움직이는 전자도 약 10¹⁶개가 된다. 전자가 빠져나간 자리에는 움직이지 않는 양전하 도너 이온이 약 10¹⁶개 남으므로, 둘을 함께 세면 멀리 떨어진 균일한 재료의 순전하는 거의 0이다. 전자가 백만 배가 됐어도 재료 전체에 거대한 음전하를 새로 만든 것은 아니다.</p>
          <p className="leading-7">Shockley의 1949년 원문 435쪽 서론은 도너 농도와 억셉터 농도로 실리콘·게르마늄의 n형과 p형을 구분하고, 한 결정 안에서 한쪽에서 다른 쪽으로 바뀌면 접합이 된다는 말로 시작한다. 이 글의 10¹⁶개 설정은 그 논문의 측정 수치가 아니다.</p>
          <p className="leading-7"><em>도너가 전자를 내놓아도 그 자리에 양전하 이온이 남으니 벌크의 전하 장부는 맞는다.</em></p>
        </div>
        <CitationBlock
          source="W. Shockley, ‘The Theory of p-n Junctions in Semiconductors and p-n Junction Transistors,’ Bell System Technical Journal 28 (1949), 435–489, 435쪽"
          citeKey={3}
          href="https://vtda.org/pubs/BSTJ/vol28-1949/articles/bstj28-3-435.pdf"
        >
          원문 435쪽 서론의 도너 N<sub>d</sub>와 억셉터 N<sub>a</sub>의 비교,
          그리고 p형·n형 경계의 설명을 스캔에서 확인했다. 아래의 300 K
          실리콘 계산은 MIT 강의 자료의 기준값에 이 글의 도핑 가정을 대입한
          교육용 예다.
        </CitationBlock>
</section>

<section id="count" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 많은 쪽과 적은 쪽은 몇 개일까?</h2>
<CarrierCountViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">조각 B의 전자가 10¹⁶개라는 것은 알았는데, 정공은 순수한 조각 A처럼 10¹⁰개로 남을까? 열평형에서 재료와 온도가 같다면 전자 농도와 정공 농도를 곱한 값은 순수 상태의 공통 농도를 제곱한 값이 된다. 짝이 생기는 과정과 다시 합쳐지는 과정이 평형을 이루기 때문이다.</p>
        </div>
        <ExplainedFormula
          question="전자 수가 늘어난 조각의 정공 수는 얼마일까?"
          idea="같은 300 K 실리콘의 열평형에서는 양쪽 농도의 곱이 순수 상태 농도의 제곱과 같아야 한다."
          formula={String.raw`np=n_i^2,\qquad p=\frac{(10^{10})^2}{10^{16}}=10^4\;\mathrm{cm}^{-3}`}
          annotatedFormula={String.raw`\underbrace{np}_{\text{도핑한 조각}}=\underbrace{n_i^2}_{\text{순수한 조각}}`}
          operations={[{ expression: String.raw`\frac{n_i^2}{n}`, annotation: "순수 상태의 농도 곱을 늘어난 전자 농도로 나누면 남은 정공 농도가 나온다." }]}
          terms={[
            { symbol: "n", name: "전자 농도", description: "조각 B에서 약 10¹⁶ cm⁻³다(가정)." },
            { symbol: "p", name: "정공 농도", description: "같은 부피에서 구할 소수 쪽의 농도다." },
            { symbol: "n_i", name: "순수 상태의 농도", description: "MIT 6.012의 300 K 실리콘 기준값으로 약 10¹⁰ cm⁻³다." },
          ]}
          assumptions={["같은 실리콘과 300 K를 비교한다.", "빛이나 외부 주입이 없는 열평형과 비축퇴 근사를 둔다.", "도너가 거의 전부 이온화하고 보상 도핑은 없다고 둔다."]}
          interpretation="조각 B에는 전자가 약 10¹⁶ cm⁻³, 정공이 약 10⁴ cm⁻³ 있다. 전자가 10¹²배 많다."
        />
        <div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">전자처럼 많은 쪽이 <strong>다수 캐리어</strong>, 정공처럼 적은 쪽이
            <strong>소수 캐리어</strong>다. 억셉터를 10¹⁶ cm⁻³ 넣은 조각에서는 역할이 뒤집혀 정공이 약 10¹⁶개, 전자가 약 10⁴개가 된다(가정). 적은 쪽도 사라진 것은 아니어서 다음 접합 글에서 그 이동을 다시 세어야 한다.</p>
          <p className="leading-7">도너와 억셉터를 함께 넣을 때는 개수를 그대로 더하지 않는다. 1 cm³에 도너 10¹⁶개와 억셉터 2×10¹⁵개가 모두 이온화한다면 순도너는 8×10¹⁵개다(가정). 전자는 약 8×10¹⁵ cm⁻³, 정공은 10²⁰을 그 수로 나눈 약 1.25×10⁴ cm⁻³가 된다. 원자가 실제로 얼마나 이온화했는지도 확인해야 한다.</p>
          <p className="leading-7"><em>조각 B의 10¹⁶과 10⁴는 따로 외울 수가 아니다. 두 수를 곱하면 같은 온도의 평형값 10²⁰이 나온다.</em></p>
        </div>
        
</section>

<section id="source" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 같은 사례에 대입하는 평형식과 중성 조건</h2>
<div className="not-prose my-6"><ShortExplainer spec={BD_SOURCE} /></div>
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT 강의안 9쪽은 열평형에서 <code>G₀=R₀</code>를 놓고 <code>n₀p₀=nᵢ²</code>로 잇는다. 14쪽에 나오는 도너 우세 근사는 <code>n₀≈Nd, p₀≈nᵢ²/Nd</code>이고 원문의 예는 Nd=10¹⁷ cm⁻³다. 같은 관계에 이 글이 가정한 10¹⁶을 넣어 전자 약 10¹⁶, 정공 약 10⁴ cm⁻³를 얻었다.</p></div><ChargeBalanceViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">완전히 이온화한 도너만 있는 균일한 벌크라면 중성 조건은 더 정확하게 <code>n=p+Nd</code>다. n을 Nd와 똑같은 값으로 적으면 작은 p를 빠뜨리게 된다. 여기서는 10⁴가 10¹⁶에 비해 매우 작아서 그 차이를 무시한 근사를 쓴다.</p><p className="leading-7">억셉터 2×10¹⁵ cm⁻³까지 완전히 이온화했다면 <code>n+Na=p+Nd</code>다. 같은 근사로 n≈Nd−Na=8×10¹⁵, p≈10²⁰/(8×10¹⁵)=1.25×10⁴ cm⁻³가 된다. 원자 개수를 더하는 것이 아니라 양전하와 음전하가 서로 보상하는 만큼을 빼는 것이다.</p><p className="leading-7">Wilson의 1931년 원문 460쪽은 “bands of allowed energies”와 “bands of disallowed energies”를 구분하는데, 이 문장은 가능한 에너지 상태의 구조를 설명한다. 위의 300 K 농도 계산은 뒤에 나온 강의안과 본문의 가정을 이은 것이니 Wilson 논문의 실리콘 측정값으로 읽으면 안 된다.</p></div><CitationBlock source="MIT 6.012 Lecture 2 (2005), 9·13·14·17쪽" citeKey={4} href="https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2005/e1a94598c1fd641fc15636a9ad14de1a_lec2.pdf">원문의 열평형식과 충분히 이온화한 도너·억셉터 근사를 본문의 두 조각에 적용한다. 보상 도핑과 가정 수치는 전하 중성 조건을 더해 계산했다.</CitationBlock>
</section>

<section id="boundaries" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 온도·빛·이동도가 바뀌면</h2>
<div className="not-prose my-6"><ShortExplainer spec={BD_LIMITS} /></div>
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">조각 B의 움직이는 전자가 백만 배라고 해서 전도도도 정확히 백만 배라고 말할 수 있을까? 전류는 움직일 수 있는 수만이 아니라 같은 전기장에서 각각 얼마나 잘 이동하는지에도 달려 있고, 뒤의 것이
            <strong>이동도</strong>다. 불순물을 넣으면 전하 수가 늘지만 산란도 늘어 이동도가 달라질 수 있다.</p>
        </div>
        <ExplainedFormula
          question="농도만으로 전도도를 정할 수 있을까?"
          idea="전자와 정공의 수에 각자의 이동도를 곱한 뒤 두 전류 기여를 합친다."
          formula={String.raw`\sigma=q(n\mu_n+p\mu_p)`}
          annotatedFormula={String.raw`\sigma=q\left(\underbrace{n\mu_n}_{\text{전자 기여}}+\underbrace{p\mu_p}_{\text{정공 기여}}\right)`}
          operations={[{ expression: String.raw`n\mu_n+p\mu_p`, annotation: "전자와 정공의 수에 각자의 이동 능력을 곱해 더한다." }]}
          terms={[
            { symbol: String.raw`\sigma`, name: "전도도", description: "전기장에 대한 전류 밀도의 비. 단위는 S/m다." },
            { symbol: "q", name: "전하 크기", description: "전자 전하의 크기로 약 1.6×10⁻¹⁹ C다." },
            { symbol: String.raw`\mu_n,\mu_p`, name: "이동도", description: "전기장에 대한 전자와 정공의 속도 반응. 단위는 m²/(V·s)다." },
          ]}
          assumptions={["낮은 전기장의 선형 응답을 본다.", "같은 온도, 같은 재료의 벌크 영역을 비교한다.", "S/m를 얻으려면 cm⁻³로 적은 n과 p를 m⁻³로 바꾼다."]}
          interpretation="전자 농도가 같아도 이동도가 절반이면 전자 쪽 전도도 기여도 절반이 된다."
        />
        <div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">온도를 바꾸면 순수 농도 10¹⁰ cm⁻³부터 달라진다. 아주 낮은 온도에서는 넣은 원자가 전자를 충분히 풀어 놓지 못할 수 있고, 도핑이 높으면 단순한 열평형 근사와 이동도 모델을 다시 살펴야 한다. 빛을 비추거나 큰 전류를 주입한 경우에는 전자와 정공 농도의 곱을 앞의 평형값에 묶어 두어서도 안 된다.</p>
          <p className="leading-7">관측으로 확인할 때는 온도, 넣은 원자의 수, 실제 이동 전하 농도, 전도도를 따로 잰다. 농도가 예상과 다르면 이온화와 보상 도핑부터, 농도는 맞는데 전도도가 다르면 이동도와 산란부터 살핀다.</p>
          <p className="leading-7"><em>농도 계산을 끝냈더라도 전류를 알려면 전하가 얼마나 잘 움직이는지와 온도를 더 확인해야 한다.</em></p>
        </div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">이번에는 다른 온도에서 순수 농도가 10¹³ cm⁻³라고 새로 <strong>가정</strong>해 보자. 도너가 계속 완전히 이온화하고 n≈10¹⁶인 열평형이라면 p≈(10¹³)²/10¹⁶=10¹⁰ cm⁻³다. 어느 실제 온도에서 이 값이 나오는지는 별도 자료가 필요하고, 이동도가 그대로 유지된다고도 말할 수 없다.</p><p className="leading-7">빛을 켜 두면 전자·정공의 생성이 바깥 에너지를 받는다. 값이 시간에 따라 일정해 보인다는 관찰만으로는 열평형이라고 할 수 없어서, 빛을 비추기 전후의 온도와 n·p를 비교하고 생성과 재결합을 함께 확인해야 한다. 접합의 위치별 농도도 균일한 벌크의 한 값과 구분한다.</p></div>
</section>

<section id="handoff" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">12. 전하 수를 예측했다면 이제 두 영역의 경계</h2>
<div className="not-prose my-6"><ShortExplainer spec={BD_NEXT} /></div>
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">도너를 넣은 영역에는 움직이는 전자가, 억셉터를 넣은 영역에는 정공이 많다. 다음에는 이 두 영역을 한 결정 안에서 맞닿게 해 본다. 경계를 넘어 퍼져 간 전하와 뒤에 남은 고정 이온이
            <Link to="/electronics/circuits/lumped-circuit-and-conservation#small-circuit"> 전압과 전류</Link>를 어떻게 바꾸는지가 소자 글의 출발점이다.</p>
          <ol className="space-y-2 leading-7">
            <li>순수 상태에서 전자 하나가 움직이는 상태로 올라갈 때 함께 생기는 것은 무엇일까? (답: 7절)</li>
            <li>도너 10¹⁶ cm⁻³를 넣은 조각의 정공이 약 10⁴ cm⁻³인 이유는 무엇일까? (답: 9·10절)</li>
            <li>전자 수가 같은 두 조각의 전도도가 다를 수 있는 이유는 무엇일까? (답: 11절)</li>
          </ol>
        </div>
</section>
</div>;
}
