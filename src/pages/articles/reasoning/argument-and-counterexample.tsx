import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import CheckMatrixViz from "./argument-and-counterexample/viz/CheckMatrixViz";
import ConditionRowsViz from "./argument-and-counterexample/viz/ConditionRowsViz";
import StoreSplitViz from "./argument-and-counterexample/viz/StoreSplitViz";
import TwoFormsViz from "./argument-and-counterexample/viz/TwoFormsViz";
import { LIMITS_SPEC, MOZI_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC, SOURCE_SPEC } from "./argument-and-counterexample/viz/sections.shorts";

export default function ArgumentAndCounterexampleArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 결론과 근거 사이의 다리</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">“이 가게는 카드 결제를 받으니 전자제품 가게일 것이다.” 우연히 맞을 수는 있어도, 식당과 약국 역시 카드를 받는다. 그래서 철학에서 논증을 배운다는 것은 어려운 말을 외우는 일이 아니라, 결론이 근거에서 실제로 따라오는지 확인하는 습관을 들이는 일이다.</p>
          <p className="leading-8">끝까지 붙들 사례는 한 상권의 가게 100곳이다. 문장이 사실인지 먼저 보고, 사실이라고 놓아도 결론이 빠져나갈 구멍이 없는지 살핀 뒤, 구멍이 있다면 가장 작은 반례를 찾아낸다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          그럴듯한지가 아니라 문장 사이가 이어지는지를 묻기로 했다. 이제 주장을 네 칸으로 나눠 본다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 주장을 전제와 결론으로 나누기</h2>
        <FlowRail title="한 논증을 검사하는 순서" steps={[
          { actor: "이유가 되는 문장", movement: "사실과 가정을 따로 적는다.", receives: "검사할 입력" },
          { actor: "연결 규칙", movement: "입력은 그대로 두고 결론만 거짓인 경우를 찾는다.", receives: "반례의 가능성" },
          { actor: "받아들일 결론", movement: "사실 검사와 연결 검사를 모두 통과했는지 본다.", receives: "잠정적인 판단" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">먼저 이유로 내놓은 문장들을 왼쪽에, 그 이유를 대며 받아들이라는 문장을 오른쪽에 둔다. 둘 사이에는 왼쪽이 참일 때 오른쪽도 반드시 참인지 검사하는 다리가 놓이는데, 말하는 사람의 자신감이나 사례의 생생함은 이 다리와 상관이 없다.</p>
          <p className="leading-8">검사는 두 번이다. 한 번은 이유로 내놓은 문장이 사실인지 보고, 다른 한 번은 그 문장들을 모두 참이라고 잠시 놓아도 결론만 거짓인 경우를 만들 수 있는지 본다. 두 물음을 섞어 버리면 틀린 사실도, 틀린 추론도 고치기 어려워진다.</p>
        </div>
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          주장의 입력과 출력이 갈라졌다. 여기에 숫자를 붙이면 결론이 새는 자리가 보인다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 가게 100곳에서 찾은 빈틈</h2>
        <StoreSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한 상권에 가게가 100곳 있다고 하자. 전자제품 가게 40곳은 모두 카드 결제를 받고, 나머지 60곳 가운데 식당과 약국 50곳도 카드를 받으니 카드를 받는 가게는 모두 90곳이다. 추론의 모양을 보려고 세운 가정의 숫자다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가게 A가 카드를 받는다는 것만 알면 A는 90곳 가운데 하나일 뿐이다. 그 안에 전자제품 가게는 40곳뿐이고 다른 업종이 50곳이나 된다. “전자제품 가게이면 카드 결제”가 참이라 해도 “카드 결제이면 전자제품 가게”까지 따라오지는 않는 셈이다.</p>
        </div>
        <NumericPath title="카드 결제에서 업종으로 거꾸로 갈 때 생기는 빈틈" steps={[
          { label: "전체 가게", value: "100곳", detail: "설명을 위한 가정" },
          { label: "카드 결제", value: "90곳", detail: "전자 40 + 다른 업종 50" },
          { label: "전자제품", value: "40곳", detail: "카드 결제만으로는 한 곳을 고를 수 없음" },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          카드 결제라는 특징 하나로는 업종을 맞힐 수 없다는 반례가 숫자로 나왔다. 이름은 아직 붙이지 말고 모양부터 보자.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 참인 문장, 따라오는 관계</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">“전자제품 가게 40곳은 모두 카드를 받는다”는 사례 안에서 참이고 “A는 카드를 받는다”도 참일 수 있다. 그런데 두 문장을 나란히 놓아도 A의 업종은 정해지지 않는다. 참인 문장 두 개가 있다고 연결까지 빈틈없는 것은 아니다.</p>
          <p className="leading-8">거꾸로 연결 모양은 빈틈없는데 첫 문장이 거짓인 경우도 있다. “이 상권의 모든 가게가 밤 10시에 닫는다. A는 이 상권에 있다. 그러므로 A는 밤 10시에 닫는다”에는 빠져나갈 곳이 없지만, 24시간 영업점이 하나라도 있으면 첫 문장을 고쳐야 한다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          내용의 참과 구조의 빈틈이 서로 다른 칸에 놓였다. 왜 이렇게 나눠야 할까?
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 맞는 결론도 나쁜 추론에서 나올까?</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">A가 실제로 전자제품 가게라면 처음 내린 결론은 맞다. 그렇다고 카드 결제에서 업종을 알아낸 것은 아니어서, 우연히 맞은 결론을 좋은 추론으로 쳐 주면 같은 방법을 다음 가게에 썼을 때 실패한다.</p>
          <p className="leading-8">논증을 평가할 때 정답 하나보다 다시 쓸 수 있는 경로를 보는 까닭이 여기 있다. 법정의 증거든 과학의 가설이든 사업의 투자 판단이든, “결론이 맞았는가”와 “당시 근거에서 그 결론을 낼 수 있었는가”를 나눠 기록한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          결과만 채점해서는 추론 실력이 늘지 않는 까닭을 확인했으니 이제 각 역할에 표준 이름을 붙인다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 전제·결론·타당성·건전성이라는 이름</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <TermBreakdown title="논증을 읽는 네 이름" items={[
          { term: "전제", description: "결론의 이유로 내놓은 문장이다.", example: "전자제품 가게 40곳은 모두 카드를 받는다.", boundary: "전제라고 부른다고 참이 되지는 않는다." },
          { term: "결론", description: "전제들을 근거로 받아들이라고 요구하는 문장이다.", example: "가게 A는 전자제품 가게다.", boundary: "결론이 참이어도 그 논증이 좋았다는 뜻은 아니다." },
          { term: "타당성", description: "전제를 모두 참으로 놓으면 결론만 거짓인 경우가 없는 연결이다.", example: "모든 E가 C이고 A가 E이면 A는 C다.", boundary: "현실에서 전제가 참인지까지는 보장하지 않는다." },
          { term: "건전성", description: "연결이 타당하고 실제 전제도 모두 참인 논증이다.", example: "폐점 규칙과 A의 입점 사실을 모두 확인한 경우다.", boundary: "숨은 전제는 없는지, 말의 뜻이 바뀌지 않았는지도 따로 확인해야 한다." },
        ]} />
        <CheckMatrixViz />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          문장과 연결에 이름이 생겼다. 같은 100곳 사례로 두 추론 형식을 곧바로 맞대어 보자.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 두 추론 형식에 넣은 가게 A</h2>
        <TwoFormsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 형식은 “전자제품이면 카드 결제다. A는 전자제품이다. 그러므로 A는 카드 결제다”처럼 이어진다. 앞의 두 문장을 지키면서 결론만 거짓으로 만들 방법은 없는데, A가 전자제품 40곳 가운데 하나라면 카드 결제 90곳에도 반드시 들어가기 때문이다.</p>
          <p className="leading-8">둘째 형식은 “전자제품이면 카드 결제다. A는 카드 결제다. 그러므로 A는 전자제품이다”이다. 이번에는 A를 카드 결제를 받는 식당 50곳 중 하나로 고를 수 있고, 그러면 두 전제는 참인데 결론만 거짓이다. 이 한 곳이 반례가 되어 연결 전체가 무너진다.</p>
          <p className="leading-8">반례가 현실에 흔할 필요는 없다. 전제를 지키면서 결론만 거짓으로 만드는 경우가 하나라도 가능하면 “반드시 따라온다”는 주장은 거기서 끝난다. 어느 업종일 가능성이 큰지는 확률 자료를 따로 모아야 답할 수 있는 다른 물음이다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          같은 형식 안에서 90곳과 40곳을 다시 셌다. 오래된 원전은 이 구조를 어떻게 나눌까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 아리스토텔레스가 가른 논증과 증명</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">아리스토텔레스의 『분석론 전서』는 전제를 어떤 것을 다른 것에 긍정하거나 부정하는 문장으로 놓고, 항들이 일정한 관계에 있으면 결론이 따라오는 구조를 먼저 다룬다. 그다음 논증 일반과 증명을 가르는데, 연결이 성립한다고 그 전제가 지식을 주는 좋은 출발점이 되는 것은 아니어서다.</p>
        </div>
        <SourceApplication source="Aristotle · Prior Analytics I.4" excerpt="not every syllogism is a demonstration" application="가게 A의 폐점 시간이 형식상 따라오더라도, ‘모든 가게가 10시에 닫는다’는 전제를 조사하지 않았다면 현실을 증명한 것은 아니다." />
        <CitationBlock source="Aristotle, Prior Analytics I.1·I.4, A. J. Jenkinson 번역" citeKey={1} href="https://classics.mit.edu/Aristotle/prior.1.i.html">원문은 전제와 추론 형식을 먼저 정의하고 증명을 그중 한 종류로 구분한다. 가게 숫자는 이 글의 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          결론이 필연적으로 따라오는 구조와 지식을 주는 증명은 다른 것이었다. 이번에는 다른 전통이 원인을 가른 방식과 맞대어 본다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 묵가의 원인 구분과 조건</h2>
        <ShortExplainer spec={MOZI_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">중국 묵가의 『묵자』 「경상」은 어떤 일이 생기기 전에 반드시 필요한 것을 이유나 원인으로 설명하고, 같은 책의 해설 편 「경설상(經說上)」은 이를 둘로 나눈다. ‘작은 이유(소고, 小故)’는 있어도 반드시 그렇게 되지는 않지만 없으면 반드시 그렇게 되지 않는 필요 조건이다.</p>
          <p className="leading-8">반면 ‘큰 이유(대고, 大故)’는 있으면 반드시 그렇게 되는 더 큰 원인 묶음이다(有之必然，無之必不然). 이 구분을 빌리면 “카드 결제는 전자제품 가게이기 위한 조건인가”와 “카드 결제만으로 업종이 정해지는가”를 떼어 놓고 물을 수 있다.</p>
        </div>
        <ConditionRowsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">우리 사례에서 카드 결제는 전자제품 가게 40곳이 함께 가진 속성이지만 다른 업종 50곳도 가지고 있으니 업종을 정하는 충분한 표지는 못 된다. 필요한 조건을 충분한 조건으로 바꿔 말하는 순간 둘째 추론의 빈틈이 생긴다.</p>
        </div>
        <SourceApplication source="Mozi · Canon I" excerpt="what it must get before it will come about" application="필요한 조건 하나를 찾았다는 사실과 그 조건만으로 결과가 정해진다는 주장은 나눠야 한다." />
        <CitationBlock source="Chinese Text Project, Mozi · Canon I와 경설(Exposition of Canon I), A. C. Graham 역" citeKey={2} href="https://ctext.org/mozi/canon-i">원문과 번역은 원인·이름·분류를 짧은 경문(經)과 같은 책 안의 해설(經說)로 나눠 싣는다. 소고·대고 구분은 후대 주석이 아니라 「경설상」 본문에 있다(ctext는 자동 조회가 안 돼 2024-12-07 Wayback 사본과 zh.wikisource 「經說上」으로 2026-10-09 확인). 현대 논리 기호와 완전히 같은 체계로 보지는 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          ‘원인’이라는 말 하나 안에서도 필요한 조건과 충분한 묶음이 갈라진다. 남은 것은 현실 논증의 한계다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 불확실한 전제와 숨은 선택</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">현실에서는 “카드를 받는다”의 뜻부터 흔들린다. 간판에는 된다고 적혀 있어도 단말기가 고장 났을 수 있고, 특정 카드만 받거나 온라인 결제만 될 수도 있다. 문장의 범위를 맞추지 않으면 형식이 좋아도 서로 다른 대상을 말하게 된다.</p>
          <p className="leading-8">게다가 대부분의 판단이 묻는 것은 필연보다 가능성이다. 카드 결제 가게 90곳 중 전자제품 가게가 40곳이라는 정보는 무작위로 하나를 골랐을 때의 출발점 40/90을 줄 뿐이고, 위치·간판·재고 같은 새 근거가 들어오면 확률 판단은 바뀐다. 타당성 검사가 이 계산을 대신하지는 못한다.</p>
        </div>
        <ReviewPrompts questions={[
          "카드 결제 가게 90곳 중 다른 업종 50곳이 있다는 사실은 어느 추론의 반례일까? (답: 7절)",
          "연결 모양에 빈틈이 없어도 건전한 논증이 아닐 수 있는 까닭은 무엇일까? (답: 6절)",
          "카드 결제만으로 업종을 추론할 때 필요한 조건과 충분한 조건은 어떻게 뒤섞였을까? (답: 9절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          형식·사실·확률·말의 뜻은 따로 검사해야 한다. 아래 물음으로 같은 사례를 다시 판단해 보자.
        </p>
      </section>
    </div>
  );
}
