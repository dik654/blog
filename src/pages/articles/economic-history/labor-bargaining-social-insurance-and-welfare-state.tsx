import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import IncidenceViz from "./labor-bargaining-social-insurance-and-welfare-state/viz/IncidenceViz";
import IncomeLedgerViz from "./labor-bargaining-social-insurance-and-welfare-state/viz/IncomeLedgerViz";
import SocialInsuranceTimelineViz from "./labor-bargaining-social-insurance-and-welfare-state/viz/SocialInsuranceTimelineViz";
import {
  BLACKBOX_SPEC,
  COMPARISON_SPEC,
  LIMITS_SPEC,
  MECHANISM_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./labor-bargaining-social-insurance-and-welfare-state/viz/sections.shorts";

export default function LaborBargainingSocialInsuranceAndWelfareStateArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 월급 100을 받아도 다치면 가구가 쓸 돈은 60으로 줄 수 있다</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">노동자가 월급 100에서 사회보험료 5를 내고 평소 95를 쓴다고 해 보자. 업무상 사고로 소득 40을 잃었는데 제도가 25를 지급하면, 그달의 충격은 15로 줄어들 뿐 사라지지는 않는다.</p>
          <p className="text-lg leading-8">그러니 노동의 역사를 임금 숫자가 오른 과정으로만 읽을 수는 없다. 노동시간과 안전, 고용계약이 있고 노동자가 함께 협상할 권리가 있으며 질병·실업·노령 때 소득을 잇는 제도도 있는데, 이것들은 서로 다른 시기에 만들어졌다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          임금·보험료·급여·보장 공백을 한 달 장부에 놓아 보았다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 임금·조건·협상력·급여 나누기</h2>
        <ShortExplainer spec={BLACKBOX_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">임금은 노동시간의 가격이다. 하지만 실제 생활은 근무시간과 사고 위험, 해고 가능성, 통근과 돌봄 비용에도 좌우되고, 명목임금이 같아도 물가와 주거비가 다르면 살 수 있는 양이 달라진다.</p>
          <p className="leading-8">개별 노동자가 혼자 정하기 어려운 임금·시간·안전은 노동조합과 단체교섭을 통해 함께 협상한다. 사회보험과 조세를 재원으로 한 급여는 한 걸음 더 나아가, 지금의 고용주를 넘어 위험을 여러 사람과 여러 시기로 나눈다.</p>
        </div>
        <FlowRail title="월급에서 공동 기금과 사고 급여로 이어지는 길" steps={[
          { actor: "노동자·사용자", movement: "임금과 노동조건을 정하고 보험료를 낸다.", receives: "월급 100·보험료 5" },
          { actor: "보험·국가", movement: "여러 사람의 기여와 세금을 모아 수급권을 관리한다.", receives: "공동 기금" },
          { actor: "사고를 겪은 가구", movement: "소득 손실 40 가운데 급여 25를 받는다.", receives: "가처분 85" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          고용이라는 한 거래 안에도 가격과 권리가 따로 들어 있다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 보험료 5로 평소 95를 쓰고 사고 손실 40 가운데 25를 메우면</h2>
        <IncomeLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">평소 가처분소득은 100−5=95다. 사고로 시장소득이 40 줄면 60이 되지만 급여 25를 받아 그달에 쓸 수 있는 돈은 85이고, 평소의 95보다 10 적다(가정: 사고가 난 달에는 보험료를 내지 않는다고 본다).</p>
          <p className="leading-8">첫머리의 손실 40 가운데 제도가 메운 몫은 25이고 남은 소득 충격은 15다. 가처분 기준의 차이가 10으로 다르게 나오는 까닭은 평소에도 보험료 5를 냈기 때문이다. 실제 보험료율이나 보상률이 아닌 설명용 장부다.</p>
        </div>
        <NumericPath title="평소 소득과 사고 뒤 보장을 구분하기" steps={[
          { label: "월급", value: "100", detail: "세금과 다른 공제는 생략한다." },
          { label: "평소 보험료", value: "−5→95", detail: "평소 가처분소득이다." },
          { label: "사고 소득 손실", value: "−40", detail: "시장소득은 60이 된다." },
          { label: "급여 지급", value: "+25→85", detail: "평소 가처분 95보다 10 적다." },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          기여와 급여, 남는 손실을 같은 단위로 셈했다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 공장 규율에서 플랫폼 노동까지</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">산업화는 공장 시간과 임금 노동을 넓히면서 산업재해와 아동 노동, 도시 빈곤을 드러냈다. 여기에 맞서 노동자 조직이 생기고 선거권이 넓어졌으며, 노동법이 노동시간·안전과 협상의 최소선을 만들었다.</p>
        </div>
        <SocialInsuranceTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">19세기 말부터는 여러 나라에서 질병과 산재에 대비하는 보험이 늘고 노령·실업 보험도 뒤를 이었으며, 제2차 세계대전이 끝난 뒤에는 의료와 연금, 가족 급여까지 확대됐다.</p>
          <p className="leading-8">독일은 비스마르크 시기에 1883년 질병보험, 1884년 산재보상, 1889년 세계 첫 노령 사회보험을 도입했고 실업보험은 1927년에 더했다.</p>
          <p className="leading-8">미국에서는 1935년 8월 14일 루스벨트 대통령이 사회보장법에 서명했고, 영국에서는 1942년 11월 베버리지 보고서 『사회보험과 관련 서비스』가 전후 제도의 설계도가 됐다(미국 사회보장청 역사 페이지·영국 의회 Living Heritage, 확인일 2026-10-09). 그런데 파견·자영업·플랫폼 노동이 커지면서 고용관계에 묶인 보호의 빈칸이 다시 드러났다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          보호 제도가 노동 형태의 변화를 어떻게 뒤따랐는지 살펴보았다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 복지 지출 총액보다 먼저, 누가 언제 얼마를 받는가</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지출액이 같아도 가입 기간과 고용 형태, 가구 상태에 따라 수급권은 다를 수 있다. 게다가 신청 절차가 어렵거나 지급이 늦으면 법에 적힌 급여와 위기 때 손에 쥘 수 있는 현금 사이에 틈이 생긴다.</p>
        </div>
        <IncidenceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">내는 쪽도 겉보기와 다를 수 있다. 사업주 부담으로 적힌 보험료도 임금·가격·고용을 통해 일부가 다른 사람에게 옮겨 갈 수 있으므로, 법적 납부자와 실제 경제적 부담, 급여를 받는 사람을 따로 적어야 한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          큰 예산이 실제 보장이 되려면 조건을 하나씩 확인해야 한다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 집단적 임금 결정·사회보험 위험분담·보장의 충분성이라는 이름</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">노동자와 사용자 조직이 임금·시간·안전 기준을 함께 정하는 과정이 집단적 임금 결정이다. 사회보험 위험분담은 여러 사람이 보험료나 세금을 내고, 질병·실업·노령 같은 사건을 겪은 사람에게 정해진 급여를 지급하는 제도를 말한다.</p>
          <p className="leading-8">보장의 충분성은 제도가 있는지만 묻지 않는다. 대상자 비율과 급여 수준, 받을 조건과 기간이 실제 생활 손실을 얼마나 메우는지 보는 기준이다.</p>
        </div>
        <TermBreakdown title="노동과 복지를 같은 장부에서 읽는 세 도구" items={[
          { term: "집단적 임금 결정", description: "노동자와 사용자 조직이 임금·시간·안전 기준을 함께 정하는 과정이다.", example: "한 노동자가 혼자 협상하기 어려운 안전 기준을 사업장 단위로 정한다.", boundary: "모든 노동자와 기업이 같은 교섭력과 적용 범위를 가진다는 뜻은 아니다." },
          { term: "사회보험 위험분담", description: "여러 사람이 보험료나 세금을 내고 정해진 위험을 겪은 사람에게 급여를 주는 제도다.", example: "손실 40 가운데 공동 기금이 25를 메운다.", boundary: "보험료를 냈다고 모든 손실이 자동으로 보상되지는 않는다." },
          { term: "보장의 충분성", description: "대상자·급여 수준·받을 조건·지급 기간이 실제 생활 손실을 얼마나 메우는지 보는 기준이다.", example: "가처분 95와 사고 뒤 85의 차이 10을 확인한다.", boundary: "복지 지출 총액이나 제도 이름만으로 판단하지 않는다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          노동시장과 복지국가를 이어 주는 세 제도를 갈라 놓았다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 한 사람의 보험료 5가 경기와 세대 사이의 완충 장치가 되는 길</h2>
        <ShortExplainer spec={MECHANISM_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">노동자와 사용자, 정부가 낸 돈은 보험 기금이나 예산에 모인다. 그 돈은 사고를 당했거나 일자리를 잃었을 때, 아프거나 늙었을 때 급여가 되어 나가는데, 이렇게 가구 소비의 급락이 덜해지면 지역 상점과 고용으로 번지는 충격도 줄어들 수 있다.</p>
          <p className="leading-8">문제는 경기가 나쁠 때 납부액은 줄고 급여 청구는 늘 수 있다는 점이다. 인구 고령화와 비정규 노동이 커지면 부담하는 사람과 받는 사람의 수, 급여 기준과 재원 조합도 다시 정해야 한다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          개인 장부에서 시작한 돈이 기금과 국가 재정까지 이어진다.
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. LSE 과정이 임금과 함께 묻는 것</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">LSE의 노동시장 역사 과정은 네 부분으로 짜여 있다. 먼저 인적·물적 자본을 놓고 장기 임금과 생산성, 기술 채택을 살핀 다음 국제 이주와 이민자의 경험으로 넘어가며, 지역·성별·인종에 따라 불평등과 이동성이 어떻게 달랐는지도 묻는다.</p>
          <p className="leading-8">평균임금이 오르는데도 특정 집단의 진입 장벽과 고용 불안은 남을 수 있다. 그래서 임금 자료의 구성과 노동시간, 무급 노동을 확인하지 않은 채 생산성의 몫이 고르게 돌아갔다고 결론 내리지 않는다.</p>
        </div>
        <SourceApplication source="LSE · Labour Markets in Historical Perspective" excerpt="long-run patterns in wage levels, productivity, and the adoption of new technology" application="임금과 기술·이주·성별·인종 격차를 노동시장사의 공통 질문으로 묶는다." />
        <CitationBlock source="LSE EH442, Labour Markets in Historical Perspective" citeKey={1} href="https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EH/2026_EH442.htm">2026/27 과정의 네 주제 축을 사용했으며 특정 국가의 제도 효과를 직접 입증하는 자료는 아니다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          노동은 가격 하나로 읽기보다 이동과 권력의 역사로 읽을 때 더 많이 보인다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. ILO 협약 102호의 아홉 위험과 보장 대상·수준·기간</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">1952년에 채택된 ILO 사회보장 최저기준 협약 102호에는 아홉 분야가 있다. 의료와 질병, 실업과 노령에 산재와 가족, 출산을 더하고 장애와 유족까지 담았으며, 대상 범위와 급여의 충분성, 받을 조건과 지급 기간에 최저선을 둔다.</p>
          <p className="leading-8">국가는 보편 급여, 사회보험, 사회부조처럼 서로 다른 방식으로 이 기준을 달성할 수 있다. 같은 이름의 제도라도 실제 보장률과 급여는 다르니, 국제 비교에서 지출 비율만 보아서는 안 된다.</p>
        </div>
        <SourceApplication source="ILO · Social Security Minimum Standards Convention" excerpt="nine social risks" application="보장 여부를 대상·급여 수준·조건·기간으로 나눠 월급 100 사례에 대조한다." />
        <CitationBlock source="International Labour Organization, Convention No. 102 FAQ" citeKey={2} href="https://www.ilo.org/frequently-asked-questions-social-security-minimum-standards-convention">2024년 ILO 설명의 아홉 분야와 핵심 원칙을 확인했으며 설명용 보험료·급여는 실제 기준이 아니다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          복지국가라는 큰 이름은 실제 급여 조건으로 열어 봐야 한다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 유럽의 전후 복지국가를 모든 노동자의 같은 경험으로 만들지 않는다</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">정규 임금 노동을 기준으로 만든 제도는 농민·자영업자·가사 노동자·이주 노동자와 비공식 노동을 늦게 포함하거나 아예 제외했다. 시민권과 거주 자격에 따라서도 급여에 다가갈 길이 갈렸다.</p>
          <p className="leading-8">급여가 충격을 줄인다고 해서 낮은 임금과 위험한 작업이 정당해지는 것은 아니다. 생활의 안전을 판단하려면 예방 규제와 노동자의 발언권, 현금급여와 공공서비스를 함께 봐야 한다.</p>
        </div>
        <ReviewPrompts questions={[
          "월급 100에서 보험료 5를 내고 사고로 40을 잃은 뒤 급여 25를 받으면 가처분소득은 얼마일까? (답: 3절)",
          "법에 제도가 있다는 사실과 실제 보장이 충분하다는 판단은 왜 다를까? (답: 5·6절)",
          "사업주가 법적으로 낸 보험료의 실제 부담은 어떤 경로로 다른 사람에게 옮겨 갈 수 있을까? (답: 5절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          식민지·비공식 노동·이주·가사 노동의 빈칸은 그대로 남겨 둔다.
        </p>
      </section>
    </div>
  );
}
