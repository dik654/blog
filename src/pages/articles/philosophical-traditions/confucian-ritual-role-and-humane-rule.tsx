import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import HollowFormViz from "./confucian-ritual-role-and-humane-rule/viz/HollowFormViz";
import ScarcityBoundaryViz from "./confucian-ritual-role-and-humane-rule/viz/ScarcityBoundaryViz";
import TwoMeetingsViz from "./confucian-ritual-role-and-humane-rule/viz/TwoMeetingsViz";
import {
  CF_BLACKBOX_SHORT,
  CF_CASE_SHORT,
  CF_LIMITS_SHORT,
  CF_NAMES_SHORT,
  CF_NEED_SHORT,
  CF_OVERVIEW_SHORT,
  CF_SOURCE_SHORT,
} from "./confucian-ritual-role-and-humane-rule/viz/section-flows.shorts";

const SOURCES = [
  { source: "Chinese Text Project · Analects, Wei Zheng (James Legge 역)", excerpt: "If they be led by virtue, and uniformity sought to be given them by the rules of propriety, they will have the sense of shame", application: "형벌을 피하는 행동과 부끄러움을 배운 행동을 곡물 100자루의 두 회의에 대입해 구분할 수 있다.", citation: "The Analects, Wei Zheng 2.1·2.3, Chinese Text Project", href: "https://ctext.org/analects/wei-zheng", note: "『논어』 위정편의 한문 원문, 판본 정보와 James Legge 영어 번역을 함께 제공하는 고전 원문 데이터베이스다. 사이트가 자동 조회를 막아 2019-06-24 Wayback 사본으로 Legge 번역 문장을 2차 확인했다(2026-10-09)." },
  { source: "Chinese Text Project · Xunzi, 禮論 (한문 원문)", excerpt: "人生而有欲，欲而不得，则不能无求", application: "곡물 100의 부족 앞에서 한도 없이 구해 다툼이 생길 때 예가 배분 기준과 경계를 세우는 기능을 읽어 낼 수 있다.", citation: "Xunzi, Li Lun, Chinese Text Project", href: "https://ctext.org/xunzi/li-lun/ens", note: "욕망·물자 부족·다툼과 예의 기원을 잇는 『순자』 예론의 한문 원문과 판본 정보를 제공한다. 이 페이지에는 영어 번역이 없어 한문 원문을 그대로 인용했다(“사람은 나면서 욕망이 있고, 욕망을 얻지 못하면 구하지 않을 수 없다”). 사이트가 자동 조회를 막아 2023-06-10 Wayback 사본으로 2차 확인했다(2026-10-09). 영어 번역으로 대조하려면 Eric L. Hutton 역 『Xunzi: The Complete Text』(Princeton University Press, 2014) 19장 「Discourse on Ritual」(201–217쪽)을 보면 된다. 이 번역본은 서지만 Crossref DOI 기록(10.1515/9781400852550-022)으로 확인했고 본문 문장은 인용하지 않았다." },
] as const;

export default function ConfucianRitualRoleAndHumaneRuleArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 예는 식사 자리의 순서처럼 작은 행동에서 시작한다</h2>
        <ShortExplainer spec={CF_OVERVIEW_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            홍수가 지나간 마을에 곡물 100자루만 남았다고 해 보자. 누구에게 먼저 물을지, 씨앗과 당장 먹을 몫을 어떻게 가를지, 결정한 사람이 자기 몫을 얼마나 가져갈지에 따라 공동체의 다음 행동이 달라진다.
          </p>
          <p className="text-lg leading-8">
            유가에서 말하는 예(禮)를 절하는 각도 같은 겉모양으로만 읽으면 좁다. 장례와 식사, 정치와 가족 관계에서 욕망을 곧장 밀어붙이지 않고 다른 사람과 자기 역할을 먼저 의식하게 만드는 반복된 형식이기 때문이다. 그렇다면 이 형식은 인(仁)이나 덕치와 어떻게 이어질까?
          </p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          유가를 추상적인 복종 규칙으로 두지 않으려고, 부족한 곡물을 나눌 때의 말투와 절차와 역할에서 출발했다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 욕망에서 덕까지 이어지는 네 흐름</h2>
        <ShortExplainer spec={CF_BLACKBOX_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            사람은 당장 더 받고 싶어 하면서도 부모·자녀·관리·이웃처럼 서로 다른 관계 속에 산다. 예는 누가 먼저 말하고 누가 양보하며 무엇을 책임질지를 몸으로 되풀이하게 하는데, 그 반복이 쌓이면 다음 상황에서 무엇을 부끄러워하고 무엇을 마땅하다고 느낄지가 바뀐다.
          </p>
          <p className="leading-8">
            덕은 규칙을 한 번 지켜서 받는 점수가 아니라 이런 판단과 태도가 자리 잡은 상태를 가리킨다. 덕치도 마찬가지로, 지도자가 벌을 앞세워 위협하기보다 자신의 행실과 공적인 절차로 따를 기준을 보이는 정치다. 그렇다고 형벌이 사라진다는 뜻은 아닌데, 다만 질서를 움직이는 주된 힘을 어디에 두느냐에서 갈라지는 셈이다.
          </p>
        </div>
        <FlowRail
          title="욕망을 공동 판단으로 바꾸는 세 흐름"
          steps={[
            { actor: "각 가구", movement: "필요와 욕망, 맡은 역할을 말한다.", receives: "먹을 몫·돌봄과 말할 자리" },
            { actor: "예의 절차", movement: "순서·양보·책임과 배분 기준을 반복한다.", receives: "예측 가능한 관계와 행동 훈련" },
            { actor: "지도자와 공동체", movement: "모범과 실제 배분으로 기준을 검증한다.", receives: "신뢰 또는 위선에 대한 판단" },
          ]}
        />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          예를 규칙 목록이 아니라 행동을 빚는 과정으로 보았으니, 이제 곡물 100자루를 실제로 나눠 볼 차례다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 홍수 뒤 곡물 100자루를 네 몫으로</h2>
        <ShortExplainer spec={CF_CASE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            마을 회의가 곡물 100자루 가운데 50자루는 모든 가구의 당장 먹을 몫, 20자루는 노인·환자·어린이를 위한 추가 몫, 20자루는 다음 철의 씨앗, 10자루는 운송·보관 담당자의 운영 몫으로 정했다고 가정한다. 특정 고대 국가의 통계가 아니라 판단 구조를 보려고 만든 숫자다.
          </p>
          <p className="leading-8">
            합계가 100으로 맞는다고 공정성 문제까지 끝나는 것은 아니다. 관리가 10자루를 먼저 떼고 나머지 사람에게 희생을 요구했을 수도 있으니, 취약한 사람의 말을 들었는지와 씨앗을 남길 이유를 설명했는지도 따져야 한다. 예는 바로 이 결정에 담긴 관계와 태도를 검사한다.
          </p>
        </div>
        <NumericPath
          title="홍수 뒤 곡물 100자루"
          steps={[
            { label: "공통 식량", value: "50자루", detail: "모든 가구의 당장 먹을 몫" },
            { label: "추가 돌봄", value: "20자루", detail: "노인·환자·어린이" },
            { label: "다음 철 씨앗", value: "20자루", detail: "미래 생산을 위한 보존" },
            { label: "운영", value: "10자루", detail: "운송·보관 책임" },
          ]}
        />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          욕망과 역할이 실제로 부딪히는 장부가 생겼다. 같은 장부가 다른 회의에서 나올 수도 있을까?
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 같은 배분, 다른 회의</h2>
        <TwoMeetingsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            첫 회의의 관리는 늦게 온 가구를 벌주겠다고 위협해 50·20·20·10을 정한다. 둘째 회의의 관리는 자신의 운영 몫을 먼저 줄일 가능성을 열어 두고 이유와 역할을 설명한 뒤 같은 숫자에 합의를 얻는다. 마지막 배분표는 똑같지만 다음 위기가 왔을 때 사람들이 협력할 이유는 같지 않다.
          </p>
          <p className="leading-8">
            유가는 지도자의 모범, 말과 행동의 일치, 관계에 맞는 배려가 다른 사람의 수치심과 판단을 길러 준다고 본다. 감정만 따르라는 말로 들릴 수 있지만 묻는 것은 따로 있다. 바깥의 통제에 기대지 않고 스스로 행동을 고치는 능력을 어떻게 기를까 하는 물음이다.
          </p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          벌을 피하려는 협력과 도덕적 판단에서 나오는 협력이 갈렸다. 그렇다면 법과 벌은 왜 모자라다고 하는 걸까?
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 법과 벌만으로 부끄러움을 배울 수 있을까</h2>
        <ShortExplainer spec={CF_NEED_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            법과 형벌은 최소선을 긋고 잘못을 빠르게 멈춰 세울 수 있다. 하지만 들키지 않을 때에도 약속을 지켜야 하는 까닭이나 역할끼리 부딪힐 때 무엇을 양보할지, 남의 어려움을 내 판단에 넣는 법까지 저절로 가르쳐 주지는 않는다.
          </p>
          <p className="leading-8">
            예를 되풀이하는 일은 구체적인 상황에서 욕망을 한 박자 늦추고 다른 사람의 자리를 먼저 보게 하는 훈련이다. 다만 형식이 권력자 편한 대로 굳어 버리면 오히려 부당함을 가려 주므로, 지금의 예가 정말 인을 드러내는지는 계속 판단해야 한다.
          </p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          사람을 향한 관심과 그것을 몸에 익히는 형식, 지도자의 정치 방식이 뒤섞여 있었다. 셋을 갈라 이름을 붙여 보자.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 인·예·덕치, 세 이름</h2>
        <ShortExplainer spec={CF_NAMES_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            인(仁)은 다른 사람을 사람답게 대하고 관계 속의 책임을 실천하는 도덕적 방향이다. 예(禮)는 그 방향을 인사·식사·장례·회의·정치처럼 되풀이할 수 있는 행위의 형식으로 옮긴 것이고, 덕치는 명령과 처벌에 앞서 지도자의 성품과 모범이 질서를 이끈다는 정치 원리다.
          </p>
          <p className="leading-8">
            세 말은 서로 바꿔 쓸 수 없다. 마음이 따뜻해도 공정한 절차가 없으면 가까운 사람만 챙기게 되고, 예를 빈틈없이 지켜도 인이 빠지면 껍데기만 남는다. 지도자의 덕을 아무리 말해도 견제와 제도 문제는 따로 남는다.
          </p>
        </div>
        <TermBreakdown
          title="유가의 행동 훈련을 읽는 세 개념"
          items={[
            { term: "인(仁)", description: "다른 사람을 사람답게 대하고 관계 속 책임을 실천하려는 도덕적 방향이다.", example: "취약한 가구의 필요를 자기 몫과 같은 회의 장부에 넣는다.", boundary: "가까운 사람에 대한 정만으로 공정한 배분이 저절로 정해지지는 않는다." },
            { term: "예(禮)", description: "도덕적 방향을 되풀이할 수 있는 몸가짐·말·의례·회의와 정치 절차로 옮긴 형식이다.", example: "관리 몫을 먼저 떼지 않고 필요와 역할을 듣는 순서를 반복한다.", boundary: "역사 속 신분 규칙이나 겉예절 목록을 통째로 옳다고 인정하는 말은 아니다." },
            { term: "덕치", description: "지도자의 성품과 모범이 명령·처벌보다 앞서 사람들이 따를 기준을 만든다는 정치 원리다.", example: "관리가 먼저 책임지는 모습을 보이고 배분 이유를 공개한다.", boundary: "좋은 지도자 한 명이 법·견제·행정 능력을 대신할 수 있다는 뜻은 아니다." },
          ]}
        />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          세 개념의 역할이 갈렸다. 작은 형식 하나가 다음 판단을 어떻게 바꾸는지는 한 사람의 행동을 따라가면 보인다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 반복한 몸가짐이 판단과 관계를 바꾸는 길</h2>
        <HollowFormViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            운영 담당자가 회의 때마다 자기 몫 10자루를 먼저 못 박지 않고 취약한 가구의 말부터 듣는 절차를 되풀이한다고 해 보자. 다른 사람은 양보가 한쪽만 손해 보는 일이 아니라 역할에 따르는 책임이라고 기대하게 되고, 다음 위기에는 정보를 숨길 이유가 줄어든다.
          </p>
          <p className="leading-8">
            그렇다고 반복이 늘 좋은 성품을 만드는 것은 아니다. 겉으로는 양보하면서 뒤에서 친족에게 더 주거나, 지위가 낮은 사람에게만 침묵을 요구하는 일도 가능하다. 그러니 행동의 형식과 실제 배분, 말할 권리, 이후의 관계를 함께 확인해야 한다.
          </p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          반복된 형식이 실제 권력과 배분을 가릴 수도 있었다. 『논어』는 덕치에서 무엇을 기대했는지 원문의 맥락에서 읽어 보자.
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 『논어』의 덕치와 형벌 비교</h2>
        <ShortExplainer spec={CF_SOURCE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            『논어』 위정편은 두 가지 이끄는 방식을 맞세운다. 정령과 형벌로 이끌면 사람들은 벌을 피하지만 부끄러움을 갖지 않을 수 있고, 덕과 예로 이끌면 부끄러움을 알고 스스로 바로잡는다는 것이다. 같은 편에서 덕으로 다스리는 사람은 제자리를 지키고 뭇별이 그쪽을 향하는 북극성에 비유된다.
          </p>
          <p className="leading-8">
            이 대목을 형벌을 없애라는 행정 지침으로 곧장 읽을 수는 없다. 곡물 100자루 사례에서도 관리가 처벌 없이 나눠야 한다는 뜻으로 쓰지 않는다. 자기 행실과 절차가 사람들이 따를 기준을 만들고 있는지 묻는 규범적 비교로 가져온다.
          </p>
        </div>
        <SourceApplication source={SOURCES[0].source} excerpt={SOURCES[0].excerpt} application={SOURCES[0].application} />
        <CitationBlock source={SOURCES[0].citation} citeKey={1} href={SOURCES[0].href}>{SOURCES[0].note}</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          『논어』가 덕과 예의 효과를 대비했다면, 예가 애초에 왜 생기는지는 다른 문헌에 물어야 한다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 욕망과 한정된 물자, 『순자』가 본 예의 출발</h2>
        <ScarcityBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            『순자』 예론의 설명은 욕망에서 시작한다. 사람에게는 욕망이 있고 원하는 것을 다 얻지 못하면 구하게 되며, 구하는 데 한도와 경계가 없으면 다투게 되기 때문에, 옛 왕이 분배의 기준과 경계를 세워 욕망과 물자가 함께 자라게 했다는 것이다. 여기서 예는 이미 조화로운 마음에 덧붙이는 장식이 아니라 충돌을 다루는 제도적 형식이다.
          </p>
          <p className="leading-8">
            100자루로 채울 수 없는 요구가 몰렸을 때, 누가 얼마를 받고 왜 기다려야 하는지를 드러내는 기능이 이 설명에서 읽힌다. 그래도 『논어』와 『순자』를 유가의 공식 하나로 합치면 인간 본성과 교육, 정치 권력을 보는 차이를 놓치게 된다.
          </p>
        </div>
        <SourceApplication source={SOURCES[1].source} excerpt={SOURCES[1].excerpt} application={SOURCES[1].application} />
        <CitationBlock source={SOURCES[1].citation} citeKey={2} href={SOURCES[1].href}>{SOURCES[1].note}</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          덕과 예의 훈련, 자원을 나누는 기능, 유가 안의 차이를 함께 보았다. 남은 것은 이 예를 오늘의 절차에 어디까지 가져올 수 있느냐다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 예를 신분 질서나 예절 목록으로 굳히지 않기</h2>
        <ShortExplainer spec={CF_LIMITS_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            유가 문헌에는 가족·성별·신분의 역사적 위계가 담겨 있고, 뒤의 국가들은 예를 복종의 근거로 쓰기도 했다. 오늘의 회의 규칙에 가져오려면 고대의 역할을 그대로 베낄 것이 아니라 누가 말할 수 있고 누가 비용을 지는지를 다시 물어야 한다.
          </p>
          <p className="leading-8">
            동아시아의 유학도 시대마다 하나가 아니었다. 고대 중국의 『논어』와 『순자』, 송대 성리학, 조선·일본·베트남의 제도, 현대의 재해석은 저마다 다른 문제와 권력을 마주했다. 그 가운데 여기서 맡은 것은 인·예·덕치를 처음 가르는 일까지다.
          </p>
        </div>
        <ReviewPrompts
          questions={[
            "곡물 배분 숫자가 같아도 두 회의의 도덕적 결과가 달라질 수 있는 이유는 무엇일까? (답: 3·4절)",
            "인·예·덕치가 각각 맡는 도덕적 방향·행동 형식·정치 방식은 어떻게 다를까? (답: 6절)",
            "『순자』가 욕망을 없애기보다 분배 기준과 경계가 필요하다고 보는 이유는 무엇일까? (답: 9절)",
          ]}
        />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          아래 질문을 들고 지금 속한 조직의 절차를 한번 검사해 보자.
        </p>
      </section>
    </div>
  );
}
