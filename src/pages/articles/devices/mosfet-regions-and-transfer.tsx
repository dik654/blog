import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import MosfetRegionsViz from "./mosfet-regions-and-transfer/viz/MosfetRegionsViz";
import MosfetStructureViz from "./mosfet-regions-and-transfer/viz/MosfetStructureViz";
import ChannelProfileViz from "./mosfet-regions-and-transfer/viz/ChannelProfileViz";
import ChargeAreaCurrentViz from "./mosfet-regions-and-transfer/viz/ChargeAreaCurrentViz";

import NumericPath from "../world-systems/NumericPath";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  MOS_CASE_SHORT,
  MOS_HANDOFF_SHORT,
  MOS_LIMITS_SHORT,
  MOS_OVERVIEW_SHORT,
  MOS_SOURCE_LIMIT_SHORT,
  MOS_WHY_SHORT,
} from "./mosfet-regions-and-transfer/viz/section-flows.shorts";

export default function MosfetRegionsAndTransferArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 같은 전극 전압인데 흐름은 왜 더 늘지 않을까?</h2>
<ShortExplainer spec={MOS_OVERVIEW_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    앞 글의 절연된 전극은 아래 표면에 모이는 전자 수를 조절했다. 이번에는 그 표면의 양끝을 이어 전자를 흘려 보는데, 양끝 전압을 올리면 처음에는 전류가 늘다가 어느 지점부터 증가가 작아진다. 전자가 지나가는 길의 끝에서 무엇이 달라지는 것일까?
  </p>
  <p className="leading-7">
    먼저 전하를 조절하는 위 전극과 전자를 옮기는 양끝이 맡은 일을 나눈다. 그러고 나면 같은 길인데도 입구와 출구의 전하량이 다른 까닭이 보이고, 한 소자의 세 전압을 따라 계산해 원문 식이 어디까지 맞는지도 확인할 수 있다.
  </p>
</div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 두 전압을 정하고 읽는 전류 하나</h2>
<NumericPath title="바깥 단자에서 하는 실험" steps={[{"label": "제어 전압", "value": "위 전극 1.5 V", "detail": "아래 표면에 모이는 전하를 조절한다."}, {"label": "양끝 전압", "value": "0.2→1.0→1.5 V", "detail": "한쪽 끝은 0 V에 고정하고 다른 끝을 올린다."}, {"label": "관찰", "value": "0.18→0.5→0.5 mA", "detail": "이상 모델이 주는 양끝 전류다."}]} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    온도와 소자의 치수·재료는 바꾸지 않고, 아래 실리콘 바탕도 0 V에 둔다. 전류는 위 전극 전압 하나로 다 정해지지 않는다. 전극 전압이 같아도 길 양끝의 전압 차이가 흐름을 바꾸기 때문이다.
  </p>
</div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 한 소자에 걸어 보는 세 전압</h2>
<ShortExplainer spec={MOS_CASE_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    여기 나오는 수치는 모두 <strong>가정</strong>이다. 위 전극은 1.5 V이고, 표면에 전자가 충분히 모이는 기준은 0.5 V다. 두 값의 차이 1.0 V가 길을 만드는 여유이며, 치수와 재료가 전류에 주는 영향은 1 mA/V²라는 비례값 하나로 묶는다.
  </p>
  <p className="leading-7">
    한쪽 끝과 바탕을 0 V에 두면, 다른 끝이 0.2 V일 때 0.18 mA가 흐르고 1.0 V일 때는 0.5 mA가 흐른다. 1.5 V까지 올려도 긴 소자의 이상 모델에서는 0.5 mA 그대로다. 뒤의 두 값이 왜 같은지는 출구 쪽 전하에서 찾게 된다.
  </p>
  <p className="leading-7">
    물론 실제 미세 공정 제품을 잰 값은 아니다. 길이가 충분히 길고 전자가 움직이기 쉬운 정도가 일정한 첫 모델을 골랐을 뿐이며, 어느 조건부터 이 그림을 고쳐야 하는지는 뒤에서 살펴본다.
  </p>
</div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 출구 쪽 표면에는 전자가 덜 모인다</h2>
<NumericPath title="0.2 V를 건 길에서 보는 전압 여유" steps={[{"label": "입구", "value": "1.5−0.5−0=1.0 V", "detail": "표면 전자를 모으는 여유가 크다."}, {"label": "길 중간", "value": "입구보다 높은 전위", "detail": "위 전극과의 전압 차이가 작아진다."}, {"label": "출구", "value": "1.5−0.5−0.2=0.8 V", "detail": "입구보다 전자가 덜 모인다."}]} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    위 전극은 어디서나 같은 1.5 V지만 아래 길의 전위는 자리마다 다르다. 출구로 갈수록 길의 전위가 높아져 위 전극이 표면을 당기는 전압 여유가 줄어드니, 이 길을 균일한 고정 저항 하나로만 볼 수는 없다.
  </p>
  <p className="leading-7">
    출구를 1.0 V까지 올리면 그 끝의 여유는 0 V가 된다. 그렇다고 길 전체의 전자가 한꺼번에 사라지는 것은 아니며, 입구 쪽에서는 전자가 계속 공급된다.
  </p>
</div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 전하를 모으는 일과 옮기는 일이 모두 필요한 까닭</h2>
<ShortExplainer spec={MOS_WHY_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    위 전극만 올려 전자를 모아도 양끝에 전압 차이가 없으면 이 정적 모델의 순전류는 0이다. 거꾸로 양끝 전압만 준다고 원하는 표면 전자 층이 저절로 생기지도 않으므로, 길에 있는 전하와 길을 따라 작용하는 전기장을 함께 알아야 한다.
  </p>
  <p className="leading-7">
    양끝 전압을 올리면 전자를 옮기는 힘은 커지는 반면 출구 쪽 전하량은 줄어드는데, 이 두 변화가 겹쳐 전류의 증가가 둔해진다. 아래 바탕의 전위도 표면 조건에 관여하는 탓에 이번 계산에서는 한쪽 끝과 묶어 고정했다. 이제 각 단자에 이름을 붙일 차례다.
  </p>
</div>
</section>

<section id="terminals" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 조절·공급·수집·바탕에 붙는 이름</h2>
<MosfetStructureViz />
<div className="overflow-x-auto"><table className="w-full min-w-[320px] text-left text-sm"><thead><tr><th className="p-3">먼저 본 역할</th><th className="p-3">이름</th><th className="p-3">이 사례의 연결</th></tr></thead><tbody><tr><td className="p-3">절연층 너머 표면 전하를 조절</td><td className="p-3">게이트</td><td className="p-3">1.5 V</td></tr><tr><td className="p-3">전자를 공급하는 끝</td><td className="p-3">소스</td><td className="p-3">0 V</td></tr><tr><td className="p-3">전자를 받아들이는 끝</td><td className="p-3">드레인</td><td className="p-3">0.2→1.0→1.5 V</td></tr><tr><td className="p-3">표면 아래의 실리콘 바탕</td><td className="p-3">바디</td><td className="p-3">소스와 같은 0 V</td></tr></tbody></table></div>
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    p형 실리콘 표면 양쪽에 전자가 많은 n형 영역을 만들면, 표의 소스와 드레인이 그 영역에 연결된다. 위쪽 게이트는 절연층을 사이에 두고 있어 전자를 직접 통과시키는 공급 단자가 아니다.
  </p>
  <p className="leading-7">
    이 조건에서 전자는 소스에서 드레인으로 움직이고, 양의 관습 전류는 반대로 드레인에서 소스로 센다. 이 글의 양수 드레인 전류도 그 관습을 따른다. 바디가 다른 전위에 있으면 표면 전하가 생기는 기준이 바뀔 수 있어 연결 조건을 밝혀 두었다.
  </p>
</div>
</section>

<section id="channel" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 같은 길에서 위치마다 읽는 전하량</h2>
<ChannelProfileViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    게이트 전압이 앞 글의 문턱보다 높으면 절연층 바로 아래 표면에 전자가 모인다. 전극 아래에서 소스와 드레인을 잇는 이 얇은 전자 층이 <strong>채널</strong>이다. 전극 전압이 문턱을 넘는 만큼은 <strong>여분 전압</strong>이라고 부르자. 예제에서는 1.5 V에서 0.5 V를 뺀 1.0 V다.
  </p>
  <p className="leading-7">
    채널의 전자 층은 어디서나 같은 두께가 아니다. 소스 쪽을 0 V로 두면 그곳에는 여분 전압 1.0 V가 온전히 걸리지만, 드레인으로 갈수록 채널의 전위가 올라가 게이트와 채널 사이의 전압이 줄어든다. 그래서 드레인 쪽일수록 전자 층이 얇아지는 셈이다.
  </p>
  <p className="leading-7">
    <em>채널이 생겼다는 사실만으로는 전류가 정해지지 않는다. 길을 따라 바뀌는 국소 전압까지 세어야 한다.</em>
  </p>
</div>
</section>

<section id="states" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 0.2·1.0·1.5 V에서 길의 끝은 어떻게 다를까?</h2>
<MosfetRegionsViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    게이트가 문턱 아래인 0.4 V라면 이상 모델은 강한 전자 채널이 없다고 보고 드레인 전류를 0으로 놓는데, 이 상태가 <strong>차단</strong>이다. 다만 실제 소자는 문턱 아래에서도 조금 흐른다. 문턱을 완전히 닫히는 문으로 생각하면 누설을 놓친다.
  </p>
  <p className="leading-7">
    게이트가 1.5 V이고 양끝 전압이 0.2 V면 드레인 쪽에도 여분 전압 1.0−0.2=0.8 V가 남는다. 전자 길이 끝까지 이어져 있고 양끝 전압을 올리면 전류도 커지는 <strong>선형 영역</strong>이다. 이름이 ‘선형’이어도 0.2 V 범위 밖의 모든 전압에서 전류가 정확히 비례한다는 뜻은 아니다.
  </p>
  <p className="leading-7">
    양끝 전압을 여분 전압 1.0 V까지 올리면 드레인 끝의 국소 여분 전압이 거의 0이 되어 채널 끝이 잘록해진다. 그보다 높은 양끝 전압은 주로 잘록해진 부분에 걸리므로, 긴 채널의 이상 모델에서 흐름은 거의 일정한 셈이다. 이 영역의 이름이 <strong>포화</strong>다.
  </p>
  <p className="leading-7">
    포화는 ‘전류가 최대한 많이 흐른다’는 스위치 표현과 같은 말이 아니다. 드레인 전압을 더 올려도 전류가 더는 크게 늘지 않는다는 I–V 곡선의 성질을 가리킨다.
  </p>
  <p className="leading-7">
    <em>여분 전압 1.0 V는 드레인 쪽 채널이 잘록해지는 양끝 전압의 기준이다.</em>
  </p>
</div>
</section>

<section id="current" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 원문의 국소 전하를 적분해 얻는 0.18 mA</h2>
<ChargeAreaCurrentViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            앞 절에서 본, 드레인 끝의 전자 층이 잘록해지는 상태가
            <strong>핀치오프</strong>다. 이름 그대로 채널 끝이 좁아지지만
            전자가 드레인에 닿는 길이 완전히 막힌 것은 아니다.
          </p>
          <p className="leading-7">
            채널의 국소 전압은 소스에서 0으로 시작해 드레인의 양끝 전압까지
            올라가며, 각 지점의 전자 전하는 절연층 용량에 ‘게이트 여분
            전압−그 지점 전압’을 곱한 값으로 근사한다. 길을 따라 이 전하와
            전기장이 만드는 전류를 합치면, 양끝 전압에 비례하는 항에서
            양끝 전압의 제곱 항을 빼는 식이 나온다.
          </p>
          <p className="leading-7">
            비례값 k에는 전자 이동도와 산화막의 <strong>면적당</strong> 용량
            C′<sub>ox</sub>, 채널 폭과 길이의 비가 들어간다. 앞 글의 0.345 pF는
            면적 100 µm² 전체의 용량이라 여기의 C′<sub>ox</sub>와는 단위가
            다르다. 이 글에서는 k 전체를 1 mA/V²로 <strong>가정</strong>한다.
          </p>
        </div>
        <div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            조금 더 펼쳐 보자. 소스에서 거리 y만큼 간 자리의 전위 V(y)는
            0에서 시작해 드레인에서 V<sub>DS</sub>가 되고, 그 자리의 면적당
            전자 전하는 대략 −C′<sub>ox</sub>[V<sub>ov</sub>−V(y)]다. 이동도가
            일정하면 이 전하에 길 방향 전기장을 곱한 전류가 모든 y에서 같아야 한다.
          </p>
          <p className="leading-7">
            그래서 V(y)를 0부터 V<sub>DS</sub>까지 더해 가면 첫 항은
            V<sub>ov</sub>V<sub>DS</sub>, 줄어드는 전하의 몫은
            V<sub>DS</sub>²/2가 된다. 채널이 끝까지 이어지는 경우에만
            쓸 수 있는 적분이다.
          </p>
        </div>
        <ExplainedFormula
          question="게이트 1.5 V, 양끝 0.2 V에서 흐르는 전류는 얼마일까?"
          idea="채널 끝까지 강한 반전이 남아 있으면, 국소 전하가 길을 따라 줄어드는 양을 적분하면 된다."
          formula={String.raw`I_D=k\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right)`}
          annotatedFormula={String.raw`\underbrace{I_D}_{\text{드레인 전류}}=k\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right)`} mobileFormula={String.raw`\underbrace{I_D}_{\substack{\text{드레인}\\[2pt]\text{전류}}}=k\left(V_{ov}V_{DS}-\frac{V_{DS}^2}{2}\right)`}
          operations={[
            { expression: String.raw`V_{ov}=1.5-0.5=1.0\,\mathrm V`, annotation: "게이트 전압에서 문턱을 뺀다." },
            { expression: String.raw`I_D(0.2\,\mathrm V)=0.18\,\mathrm{mA}`, annotation: "1 mA/V²×(1.0×0.2−0.2²/2)이다." },
          ]}
          terms={[
            { symbol: "I_D", name: "드레인 전류", description: "드레인에서 소스로 흐르는 관습 전류를 양수로 센다." },
            { symbol: "k", name: "전류 비례값", description: "μnC′ox(W/L)을 묶은 값이고 C′ox는 면적당 용량이다. 이 글에서는 1 mA/V²로 가정한다." },
            { symbol: "Vov", name: "여분 전압", description: "VGS−Vth이며 이 글에서는 1.0 V다." },
            { symbol: "VDS", name: "양끝 전압", description: "드레인 전위에서 소스 전위를 뺀 값이다." },
          ]}
          assumptions={["길고 균일한 채널과 낮은 횡방향 전기장에서의 일정 이동도를 둔다.", "바디와 소스를 같은 전위에 두고 문턱·k가 일정하다고 본다.", "0≤VDS<Vov의 선형 영역에만 이 식을 적용한다."]}
          interpretation="0.2 V에서는 0.18 mA다. 양끝 전압이 1.0 V에 가까워질수록 드레인 끝의 전자 층이 약해져 단순 비례 증가가 둔해진다."
        />
        <div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            경계인 1.0 V를 위 식에 넣으면 0.5 mA다. 이상적인 긴 채널 모형은
            드레인 쪽 채널이 잘록해진 뒤에도 그 값을 유지하므로, 양끝 전압을
            1.5 V로 올려도 0.5 mA다. 같은 k·문턱에서 게이트만 2.0 V로 높이면
            여분 전압과 포화 시작 양끝 전압은 둘 다 1.5 V가 되고 포화 전류는
            1.125 mA로 바뀐다(가정).
          </p>
        </div>
        <ExplainedFormula
          question="드레인 쪽 채널이 잘록해진 뒤의 이상 전류는 얼마일까?"
          idea="선형 영역 식에 경계 VDS=Vov를 대입하면 두 영역이 만나는 값이 나온다."
          formula={String.raw`I_{D,sat}=\frac{kV_{ov}^2}{2}`}
          annotatedFormula={String.raw`\underbrace{I_{D,sat}}_{\text{포화 전류}}=\frac{kV_{ov}^2}{2}`}
          operations={[
            { expression: String.raw`V_{DS,sat}=V_{ov}=1.0\,\mathrm V`, annotation: "이상 모형의 선형·포화 경계다." },
            { expression: String.raw`I_{D,sat}=0.5\,\mathrm{mA}`, annotation: "1 mA/V²×(1.0 V)²/2이다." },
          ]}
          terms={[
            { symbol: "I_{D,sat}", name: "포화 전류", description: "이상 모형에서 드레인 전압을 더 올려도 거의 일정한 전류다." },
            { symbol: "V_{DS,sat}", name: "포화 시작 전압", description: "이 예제에서는 여분 전압 1.0 V와 같다." },
          ]}
          assumptions={["앞의 긴 채널·일정 이동도·고정 k 가정을 그대로 둔다.", "채널 길이 변조와 속도 포화를 뺐으므로 실제 소자의 일정 전류와 다를 수 있다."]}
          interpretation="가정한 게이트 1.5 V에서는 양끝 1.0 V와 1.5 V 모두 이상 모형의 0.5 mA다."
        />
        <CitationBlock
          source="MIT OpenCourseWare 6.720J, Lecture 25 (2007), 10–13쪽; Lecture 26 (2007), 5–8쪽"
          citeKey={1}
          href="https://ocw.mit.edu/courses/6-720j-integrated-microelectronic-devices-spring-2007/8ad0e553fbdaed10f6102b04451e547e_lecture25.pdf"
        >
          강의안 25의 10쪽에는 국소 반전 전하 Q<sub>i</sub>(y)가 위치에 따라
          달라지는 식이, 13쪽에는 그 값을 적분한 선형 영역 전류식이 있다.
          드레인 끝의 핀치오프와 포화 전류식은 강의안 26의 7쪽에 나온다. 두
          원본 PDF의 해당 쪽을 확인했다. 1 mA/V²·0.5/1.5 V는 강의안의 실험
          결과가 아니라 이 글의 계산 가정이다.
        </CitationBlock>
        <CitationBlock
          source="MIT OpenCourseWare 6.720J, Lecture 26, ‘Long MOSFET’ (2007), 5·7·8쪽"
          citeKey={2}
          href="https://ocw.mit.edu/courses/6-720j-integrated-microelectronic-devices-spring-2007/59850a07f95e9f50d32185eb46503460_lecture26.pdf"
        >
          원본 7쪽의 포화 경계 V<sub>DS,sat</sub>=V<sub>GS</sub>−V<sub>T</sub>와
          포화식 I<sub>D,sat</sub>=(W/2L)µ<sub>e</sub>C<sub>ox</sub>(V<sub>GS</sub>−V<sub>T</sub>)²을
          확인했다. 원문의 C<sub>ox</sub>는 면적당 용량이어서, 본문은
          C′<sub>ox</sub>로 구분해 쓰고 k=µ<sub>e</sub>C′<sub>ox</sub>W/L로 묶었다.
        </CitationBlock>
        <div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7"><em>0.2 V의 0.18 mA도, 경계인 1.0 V부터의 이상 포화값 0.5 mA도 한 전류식에서 이어져 나온다.</em></p>
        </div>
</section>

<section id="source-limit" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 원문이 경계 부근에서 근사를 경고하는 이유</h2>
<ShortExplainer spec={MOS_SOURCE_LIMIT_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    MIT 강의안 25의 10쪽은 위치별 표면 전하를 <code>Qi(y)=−Cox[VGS−V(y)−VT]</code>로 적는데, 원문의 Cox는 면적당 용량이다. 13쪽에서 이를 길 방향으로 적분한 식에 k=1 mA/V²와 여분 전압 1.0 V를 넣으면 <code>ID=k(1.0×VDS−VDS²/2)</code>가 된다. 여기의 수치는 본문 가정이다.
  </p>
  <p className="leading-7">
    같은 소자의 VDS를 0.8 V로 두면 1×(0.8−0.8²/2)=0.48 mA로, 이상 포화값 0.5 mA의 96%다. 강의안 26의 4쪽도 여분 전압의 80% 지점에서 이 96% 관계를 보여 준다. 전류는 경계에 닿기 전부터 벌써 평평해진다.
  </p>
  <p className="leading-7">
    그런데 강의안 26의 3쪽은 경계에 가까워질수록 전기장이 커져, 채널이 완만하게 변하고 이동도가 일정하다는 근사가 나빠진다고 짚는다. 앞 절에서 1.0 V를 넣어 0.5 mA로 이은 계산은 첫 모델의 연결법일 뿐, 경계의 실제 전기장까지 정확히 푼 결과가 아니다.
  </p>
  <p className="leading-7">
    끝이 잘록해졌다고 전자 흐름이 끊기는 것도 아니다. 강의안 26의 5쪽처럼 그 부분의 전기장이 전자를 드레인으로 옮길 수 있는데, 이 점을 놓치면 포화 전류를 0으로 잘못 예측하게 된다.
  </p>
</div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 실제 소자에서 다시 확인할 조건</h2>
<ShortExplainer spec={MOS_LIMITS_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    실제 소자에서 드레인 전압을 더 올리면 잘록해진 부분이 소스 쪽으로 조금 밀려 유효 채널 길이가 줄어든다. 이 <strong>채널 길이 변조</strong>가 있어 포화 전류는 완전히 평평할 수 없는 것이다. 채널이 짧거나 전기장이 매우 강하면 이동도가 일정하다는 전제도 깨진다.
  </p>
  <p className="leading-7">
    문턱 아래에서는 약한 반전 전류가 흐르고, 바디 전위가 달라지면 문턱도 움직인다. 그러니 0.5 mA와 제곱식은 긴 채널의 이상 계산값으로 읽어야 한다.
  </p>
  <p className="leading-7">
    디지털 회로에서는 꺼졌을 때의 작은 누설과 켜졌을 때의 낮은 저항이 중요하고, 증폭 회로에서는 게이트 변화에 따른 전류 변화와 드레인 전압에 따른 전류 변화를 함께 본다. 어느 영역에서 쓸지는 회로의 목적과 전압 여유가 정하며, ‘포화’라는 이름만으로 디지털의 켜짐 상태를 결정하지 않는다.
  </p>
  <p className="leading-7">
    <em>이상식은 영역을 나누는 출발점이다. 실제 설계의 경계는 데이터시트의 전압·전류·온도 곡선으로 다시 확인한다.</em>
  </p>
</div>
</section>

<section id="handoff" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">12. 영역과 전류를 예측한 다음은 에너지</h2>
<ShortExplainer spec={MOS_HANDOFF_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
  <p className="leading-7">
    <Link to="/electronics/devices/mos-capacitor-and-inversion#numbers">앞 글의 전극 전하 계산</Link>에
    이번 글의 양단자 전류를 더하면, 스위치를 한 번 뒤집을 때 채워야 할
    전하와 꺼진 뒤에도 남는 누설을 따질 수 있다. 다음 글은 그 에너지
    장부를 센다.
  </p>
  <p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> 게이트 1.5 V에서 양끝 0.2 V와 1.0 V는 왜 서로 다른 영역일까? (답: 8절) 이상 모형에서 양끝 1.0 V와 1.5 V의 전류는 왜 같을까? (답: 9·10절) 실제 소자에서도 정확히 같을까? (답: 11절)</p>
</div>
</section>
</div>;
}
