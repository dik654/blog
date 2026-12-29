import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import SwitchingEnergyViz from "./switching-energy-and-leakage/viz/SwitchingEnergyViz";
import ChargeAreaViz from "./switching-energy-and-leakage/viz/ChargeAreaViz";
import ActivityCountViz from "./switching-energy-and-leakage/viz/ActivityCountViz";

import NumericPath from "../world-systems/NumericPath";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  ACTIVITY_SHORT,
  CASE_SHORT,
  HANDOFF_SHORT,
  INTEGRAL_SHORT,
  LIMITS_SHORT,
  OVERVIEW_SHORT,
  PATHS_SHORT,
  WHY_SHORT,
} from "./switching-energy-and-leakage/viz/sections.shorts";

export default function SwitchingEnergyAndLeakageArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 뒤집는 비용과 가만히 두는 비용</h2>
<ShortExplainer spec={OVERVIEW_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">디지털 출력 하나가 낮은 전압에서 높은 전압으로 바뀌려면 다음 회로와 배선을 충전해야 하고, 값이 그대로인 동안에도 실제 소자에는 작은 전류가 흐른다. 두 비용은 원인이 다르므로 무엇을 줄일지도 따로 판단해야 한다.</p><p className="leading-7">위쪽 길로 출력을 채우고 아래쪽 길로 비우는 회로 하나에서 시작해 보자. 한 번 왕복하는 동안 공급원이 낸 에너지가 어디로 가는지 좇은 다음, 그 비용에 실제 왕복 횟수를 곱하고 가만히 있을 때의 전력을 더하면 된다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 전압계에는 보이지 않는 비용</h2>
<NumericPath title="같은 출력 하나를 관찰하기" steps={[{"label": "입력", "value": "낮음 ↔ 높음", "detail": "어느 길을 열지 바꾼다."}, {"label": "회로", "value": "전하를 채우고 비우기", "detail": "출력에 연결된 용량으로 전하를 옮긴다."}, {"label": "결과", "value": "출력 전압·공급 에너지", "detail": "전압 변화와 비용을 함께 읽는다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">논리값이 정상적으로 뒤집혀도 공급선에서는 에너지가 빠져나가는데, 출력 전압을 한 번 재는 것만으로는 그 비용이 보이지 않는다. 그래서 출력이 완전히 올라갔다 내려오는 횟수와 그때 공급선에서 옮겨 간 전하를 함께 센다.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 3.3 V 출력 하나, 초당 10만 번 왕복</h2>
<ShortExplainer spec={CASE_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">모든 수치는 <strong>가정</strong>이다. 공급 전압은 3.3 V, 충전할 용량은 10 pF로 두고, 초당 100만 번의 기준 주기 가운데 열 번에 한 번만 출력이 0 V에서 3.3 V로 올라갔다가 다시 0 V로 내려온다고 하자. 그러면 완전한 왕복은 초당 10만 번이다.</p><p className="leading-7">한 왕복에 공급원이 내는 에너지는 108.9 pJ이고, 이렇게 계속 바뀌는 비용을 초당으로 세면 10.89 µW가 된다. 가만히 있을 때도 공급선에 1 µA가 흐른다고 가정하면 3.3 µW가 더해져 모두 14.19 µW다. 세 숫자는 같은 회로의 에너지 계산에서 차례로 나온다.</p><p className="leading-7">10 pF는 이 출력에 연결된 전체 용량을 새로 가정한 값이다. 앞 글에서 면적 100 µm²의 절연층이 만든 용량 0.345 pF와는 같은 부품이 아니다.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 위로 채우고 아래로 비운다</h2>
<NumericPath title="출력 전압 한 왕복" steps={[{"label": "출력 낮음", "value": "0 V", "detail": "아래쪽 길이 열려 있다."}, {"label": "채우기", "value": "위쪽 길 열기", "detail": "공급선에서 전하를 받아 출력이 3.3 V가 된다."}, {"label": "출력 높음", "value": "3.3 V", "detail": "전하가 용량에 저장돼 있다."}, {"label": "비우기", "value": "아래쪽 길 열기", "detail": "저장된 전하가 빠져 출력이 0 V로 돌아간다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">안정된 상태에서는 두 길 가운데 한쪽이 닫혀 있다고 단순화한다. 실제로는 전환하는 순간에 두 길이 잠깐 함께 열릴 수 있지만 그 효과는 뒤에서 더하고, 지금은 출력의 충전과 방전만 따로 세는 첫 계산을 한다.</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 저장한 에너지와 공급한 에너지는 왜 다를까</h2>
<ShortExplainer spec={WHY_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">충전하는 동안 출력은 0 V에서 3.3 V로 올라가는데 공급선은 내내 3.3 V다. 공급선에서 온 전하가 용량에 쌓일수록 용량의 전압도 계속 높아지기 때문에, 공급한 에너지가 전부 용량에 남지는 않는다.</p><p className="leading-7">나머지는 저항이 있는 위쪽 경로에서 열로 바뀌고, 아래쪽으로 방전할 때는 저장했던 에너지마저 열이 된다. 충전 직후의 저장량만 보고 한 왕복의 비용이라고 하면 위쪽에서 이미 써 버린 몫을 빠뜨리는 셈이다. 이 경로의 소자에 이름을 붙인 뒤 숫자로 검산해 보자.</p></div>
</section>

<section id="two-paths" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 두 길에 이름 붙이기: CMOS 인버터</h2>
<ShortExplainer spec={PATHS_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">두 스위치를 위아래로 잇고 그 사이에 출력을 둔다. 위쪽은 3.3 V 공급선에, 아래쪽은 0 V에 닿는데, 입력이 낮으면 위쪽 길이 열려 출력 쪽 용량이 충전되고 입력이 높으면 위쪽이 닫히는 대신 아래쪽 길이 열려 쌓였던 전하가 빠져나간다.</p>
          <p className="leading-7">안정된 상태에서 두 길이 함께 열리지 않는 이 구조를 <strong>CMOS(상보형 MOS) 인버터</strong>라고 부른다. 위쪽 소자는 pMOS, 아래쪽 소자는 nMOS이고 출력은 입력을 뒤집은 값이다.</p>
          <p className="leading-7">여기서 부하 용량 10 pF는 다음 게이트의 입력, 출력 배선, 이 회로의 접합을 합친 <strong>가상값</strong>이다. 앞 글의 100 µm² 절연층 용량 0.345 pF를 그대로 옮긴 숫자가 아니며 둘은 서로 다른 회로 사례다.</p><p className="leading-7">출력을 3.3 V로 올리는 전하는 C×V=33 pC이고, 그때 용량에 남는 에너지는 ½CV²=54.45 pJ다.</p>
          <p className="leading-7"><em>출력이 높아졌을 때 남은 54.45 pJ만 보면 공급원이 실제로 낸 에너지의 절반을 놓친다.</em></p>
        </div>
</section>

<section id="energy-ledger" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 33 pC와 108.9 pJ는 어디로 갔나</h2>
<ChargeAreaViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">충전하는 내내 공급 전압이 3.3 V이므로 공급원이 내는 에너지는 3.3 V×33 pC=108.9 pJ다. 이 가운데 54.45 pJ는 용량에 저장되고 나머지 54.45 pJ는 위쪽 소자의 저항성 경로에서 열로 사라진다.</p><p className="leading-7">출력이 내려갈 때 이 이상 모형의 공급원은 새 에너지를 내지 않으며, 저장돼 있던 54.45 pJ가 아래쪽 소자에서 열이 된다. 결국 출력의 0→1→0 <strong>완전한 한 주기</strong>에 공급원에서 108.9 pJ가 나오고 모두 열이 된다.</p>
          <p className="leading-7">그래서 ‘충전 때 공급한 에너지’와 ‘어느 순간 용량에 저장돼 있는 에너지’는 구분해서 적어야 한다. 충전이 끝난 순간만 찍어 저장 에너지 ½CV²를 스위칭 에너지로 쓰면 한 주기 비용이 절반으로 계산되기 때문이다. 여기서 출력 1은 3.3 V, 0은 0 V다.</p>
        </div>
        <ExplainedFormula
          question="가정한 출력이 한 번 올라갔다 내려오면 공급원은 얼마를 낼까?"
          idea="충전 전하 CV가 일정한 공급 전압 V를 지나므로 공급 에너지는 CV²이다. 방전 때는 저장해 둔 같은 양의 에너지가 아래쪽 소자에서 사라진다."
          formula={String.raw`E_{cycle}=C_L V_{DD}^{2}`}
          annotatedFormula={String.raw`\underbrace{E_{cycle}}_{\text{한 완전 주기}}=C_L V_{DD}^{2}`}
          operations={[
            { expression: String.raw`Q=C_LV_{DD}=33\,\mathrm{pC}`, annotation: "10 pF×3.3 V" },
            { expression: String.raw`E_{cycle}=108.9\,\mathrm{pJ}`, annotation: "10 pF×(3.3 V)²" },
          ]}
          terms={[
            { symbol: "E_{cycle}", name: "완전 출력 주기 에너지", description: "출력 0→1→0 한 쌍에 공급원이 낸 에너지" },
            { symbol: "C_L", name: "부하 용량", description: "다음 입력과 배선·출력 접합을 합친 가정값 10 pF" },
            { symbol: "V_{DD}", name: "공급 전압", description: "가정한 3.3 V" },
          ]}
          assumptions={["이상적으로 0 V와 VDD 사이를 완전히 충전·방전한다.", "전환 중 두 소자가 동시에 켜져 흐르는 단락 전류와 내부 노드 손실은 뺀다."]}
          interpretation="한 번 올라갈 때 공급원에서 108.9 pJ가 나오고 그 절반은 잠시 저장된다. 내려오는 것까지 끝나면 108.9 pJ가 모두 소자에서 열이 된다."
        />
        <CitationBlock source="MIT OpenCourseWare 6.012, Lecture 14, ‘Digital Circuits (III): CMOS’ (2005), 22–25쪽" citeKey={1} href="https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2005/6bec6dd1b07b02a1a84098b78f068cc3_lec14.pdf">
          공식 강의안은 22쪽에서 충전 때의 공급 에너지 C<sub>L</sub>V<sub>DD</sub>²와 저장 에너지 ½C<sub>L</sub>V<sub>DD</sub>²를 구분하고, 23쪽에서 방전 때 저장 에너지가 아래쪽 소자에서 사라진다는 점을 보인다. 24쪽에는 완전한 주기당 C<sub>L</sub>V<sub>DD</sub>²가, 25쪽에는 평균 전력식 P<sub>D</sub>=f·E<sub>D</sub>=f·C<sub>L</sub>V<sub>DD</sub>²가 적혀 있다. 10 pF·3.3 V는 강의안의 측정치가 아니라 본문의 가정이다.
        </CitationBlock>
</section>

<section id="source-integral" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 원문의 충전·방전 식에 같은 숫자를 넣으면</h2>
<ShortExplainer spec={INTEGRAL_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT 강의안 14의 22쪽은 충전 중 공급 에너지를 <code>ES=CLVDD²</code>, 용량에 저장되는 에너지를 <code>EC=½CLVDD²</code>로 적는다. 공급선 전압은 일정해서 ∫VDD·CL dv=CLVDD²가 되지만 용량의 순간 전압은 v라서 ∫v·CL dv=½CLVDD²가 된다. 두 적분 모두 출력 전압 0에서 VDD까지가 범위다.</p><p className="leading-7">여기에 가정한 10 pF와 3.3 V를 넣으면 ES=108.9 pJ, EC=54.45 pJ이고 차이 54.45 pJ는 위쪽 소자에서 열이 된다. 원문 23쪽의 방전 단계에서는 공급 에너지가 0이며, 저장했던 54.45 pJ가 아래쪽 소자에서 열이 된다.</p><p className="leading-7">24쪽의 완전 주기 식은 <code>ED=EP+EN=ΣES=CLVDD²</code>다. 본문의 숫자로는 위쪽 열 54.45와 아래쪽 열 54.45를 더한 108.9 pJ인데, 왕복의 시작과 끝에서 저장량이 모두 0이니 공급한 에너지와 열의 합이 맞아떨어진다.</p><p className="leading-7">다만 이 결론은 일정한 전압 공급원에서 저항성 경로를 거쳐 완전히 충전·방전한다는 가정 위에 있다. 에너지를 공급원으로 되돌려 주는 별도 회로까지 똑같은 양을 소비한다는 뜻은 아니다.</p></div>
</section>

<section id="activity" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 주기당 비용을 초당 전력으로</h2>
<ShortExplainer spec={ACTIVITY_SHORT} />
<ActivityCountViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">기준 주기가 1 MHz라고 해서 출력이 매번 0→1→0을 마치지는 않는다. 여기서는 <strong>활동률 α</strong>를 ‘기준 주기 가운데 완전한 출력 한 쌍이 일어나는 비율’로 정한다. α=0.1이면 초당 100만 기준 주기 중 10만 번만 완전한 출력 주기가 생기므로 평균 동적 전력은 108.9 pJ×10만/s=10.89 µW다.</p><p className="leading-7">문헌에 따라서는 α를 클록 주기당 0→1 전환 횟수로 정의하기도 하는데, 이 사례에서는 두 정의 모두 10만 번의 충전을 센다. 하지만 α를 토글 총수로 바꾼 채 같은 식을 쓰면 두 배 오류가 난다.</p>
          <p className="leading-7">한쪽 상태에서 멈춘 이상적인 상보형 회로는 공급선에서 이어지는 직접 경로가 끊겨 정적 전력이 0이다. 그러나 실제 소자에는 문턱 아래 전류와 접합·절연층을 통한 누설이 남는다. 이 글의 대기 공급 전류 1 µA는 <strong>가정</strong>이며 온도, 공정, 전압, 입력 상태가 바뀌면 달라진다.</p><p className="leading-7">3.3 V×1 µA=3.3 µW이므로 단순히 합치면 10.89+3.3=14.19 µW다.</p>
          <p className="leading-7"><em>활동률을 0으로 내려도 이 가정의 대기 전력 3.3 µW는 남는다.</em></p>
        </div>
        <SwitchingEnergyViz />
        <ExplainedFormula
          question="활동률 10%와 가정한 누설을 합치면 평균 전력은 얼마일까?"
          idea="초당 완전 출력 주기 수에 주기당 에너지를 곱한 뒤, 대기 공급 전류가 만드는 전력을 따로 더한다."
          formula={String.raw`P=\alpha f C_LV_{DD}^{2}+V_{DD}I_{leak}`}
          annotatedFormula={String.raw`P=\underbrace{\alpha f C_LV_{DD}^{2}}_{\text{바뀔 때}}+\underbrace{V_{DD}I_{leak}}_{\text{가만히 있을 때}}`}
          operations={[
            { expression: String.raw`P_{dyn}=10.89\,\mathrm{\mu W}`, annotation: "0.1×10⁶/s×108.9 pJ" },
            { expression: String.raw`P_{idle}=3.3\,\mathrm{\mu W}`, annotation: "3.3 V×1 µA" },
            { expression: String.raw`P=14.19\,\mathrm{\mu W}`, annotation: "두 가정값에서 나온 항의 합" },
          ]}
          terms={[
            { symbol: String.raw`\alpha`, name: "활동률", description: "이 글에서는 기준 주기당 완전 0→1→0 출력 주기의 비율 0.1" },
            { symbol: "f", name: "기준 주기 빈도", description: "가정한 1 MHz" },
            { symbol: "I_{leak}", name: "대기 공급 누설", description: "실측값이 아니라 이 사례에서 둔 1 µA" },
          ]}
          assumptions={["대기 전류는 상태와 시간에 무관한 1 µA로 단순화한다.", "전환 중 단락 전류와 내부 노드, 전압에 따른 지연·누설 변화는 제외한다."]}
          interpretation="이 사례에서는 바뀌는 비용 10.89 µW와 가만히 있는 비용 3.3 µW를 따로 줄여야 한다."
        /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">가정한 용량만 절반인 5 pF로 바꾸고 전압·활동률·기준 주기를 그대로 두면, 동적 전력은 용량에 비례하므로 5.445 µW다. 대기 전류까지 1 µA 그대로라고 추가로 가정해야 합이 8.745 µW가 된다.</p><p className="leading-7">용량만 바꿨다는 사실이 누설도 같다는 보장은 되지 않는다. 실제로 용량을 줄일 때는 다음 입력의 크기와 배선 조건, 신호가 도착하는 지연까지 함께 확인해야 한다.</p></div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 전압을 낮추면 속도와 누설도 다시 본다</h2>
<ShortExplainer spec={LIMITS_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">위 식에서 다른 값을 수학적으로 고정하고 공급 전압만 3.3 V에서 1.8 V로 낮추면, 제곱으로 줄어드는 덕에 동적 전력이 10.89 µW에서 3.24 µW가 된다.</p><p className="leading-7">그러나 실제 칩에서는 구동 전류와 지연, 잡음 여유, 누설도 함께 바뀐다. 그러니 3.24 µW에 기존 대기 전력 3.3 µW를 기계적으로 더해 새 총 전력을 예측할 수는 없고, 전압을 낮춘 뒤에도 요구한 동작 속도를 지키는지 확인해야 한다.</p>
          <p className="leading-7">실제 전력에는 전환 중 두 소자가 잠깐 함께 켜지며 흐르는 전류, 내부 노드 충전, 원하지 않은 짧은 출력 변화인 글리치, 입력 신호의 완만한 경계, 온도에 따라 달라지는 누설도 들어간다.</p><p className="leading-7">회로 전체로 넓힐 때는 노드마다 용량과 실제 상승 횟수를 세고, 대기 전류와 전환 손실은 데이터시트나 측정으로 확인한다. 이 글의 14.19 µW는 그 절차를 보여 주는 출력 하나의 가상 계산값이다.</p>
          <p className="leading-7"><em>전환 비용은 용량·전압·움직이는 횟수가, 멈춘 상태의 비용은 실제 누설 전류가 정한다.</em></p>
        </div>
</section>

<section id="handoff" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 같은 계산으로 다음 결과 예측하기</h2>
<ShortExplainer spec={HANDOFF_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7"><Link to="/electronics/devices/mosfet-regions-and-transfer#limits">앞 글에서 본 이상 MOSFET과 실제 누설의 차이</Link>가 이 글의 대기 전력 항이 됐다. 이제 이 소자들을 같은 실리콘에 반복해서 만드는 공정으로 넘어가는데, 층을 쌓고 패턴을 남기는 방식이 왜 필요한지부터 살펴본다.</p>
          <p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> 충전 뒤에는 54.45 pJ만 남는데 공급원은 왜 108.9 pJ를 낼까? (답: 7·8절) 출력이 전혀 바뀌지 않으면 가정한 전력은 얼마일까? (답: 9절) 전압을 낮춘 뒤에는 왜 총 전력을 곧바로 계산할 수 없을까? (답: 10절)</p>
        </div>
</section>
</div>;
}
