import LessonSection from "@/components/articles/lesson-section";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import FactoryLoopViz from "./japan-money-banks-industry-and-catchup/viz/FactoryLoopViz";
import MoneyToGrowthTimelineViz from "./japan-money-banks-industry-and-catchup/viz/MoneyToGrowthTimelineViz";
import PreTrendViz from "./japan-money-banks-industry-and-catchup/viz/PreTrendViz";
import { JP_CASE, JP_DOUBT, JP_LIMITS, JP_NAMES, JP_NEED, JP_OVERVIEW, JP_PATH, JP_SOURCE } from "./japan-money-banks-industry-and-catchup/viz/sections.shorts";

export default function Article() {
  return (
    <div className="space-y-16">
      <LessonSection id="overview" level="S" title="1. 공장 자금 100은 정부 명령만으로도 자유시장만으로도 모이지 않았다" bridge="메이지기의 통화 통일과 전후 고도성장을 공장 장부 하나에 놓고 읽어 보자.">
        <ShortExplainer spec={JP_OVERVIEW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">기계를 들이고 공장을 복구하는 데 100이 필요하다고 하자. 기업이 이익에서 20을 내고 은행이 60을 빌려주며 정부가 전력·항만 같은 기반에 20을 보탠다면, 셋이 떠안는 위험도 손에 쥐는 통제권도 서로 다르다.</p>
          <p className="text-lg leading-8">그래서 일본의 산업화는 국가가 모든 기업을 만든 이야기도, 민간기업이 홀로 자란 이야기도 아니다. 밑에는 에도기에 자란 상업과 기술이 있었다. 그 위에 새 조세와 통화 제도가 놓였고, 은행과 교육, 군수가 더해지는 동안 민간의 경쟁도 겹쳐 쌓였다.</p>
        </div>
      </LessonSection>

      <LessonSection id="black-box" level="B" title="2. 세금·통화·은행 신용·기업 투자를 따로 놓기" bridge="국가와 시장이라는 두 상자 사이에는 돈이 실제로 지나간 길이 있다.">
        <ShortExplainer spec={JP_PATH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">정부는 토지세와 국채로 재정을 꾸리고 엔이라는 단위를 통일했다. 은행이 예금을 모아 기업에 대출하면, 기업은 기계·기술·노동에 투자해 만든 생산물을 국내외에 팔았다.</p>
          <p className="leading-8">전후에는 정부의 외환·수입 통제와 은행 중심 금융, 기업의 설비투자, 미국 시장 접근이 함께 돌아갔다. 다만 어떤 요소가 있었다는 것과 그것이 성장에 실제로 얼마나 기여했는지는 따로 물어야 한다.</p>
        </div>
        <FlowRail title="공통 통화에서 은행 신용과 공장 투자로 이어지는 길" steps={[
          { actor: "국가 기반", movement: "통화 단위·세금·전력·항만을 정비한다.", receives: "공통 결제" },
          { actor: "은행", movement: "예금을 모아 기업의 설비자금으로 바꾼다.", receives: "대출 60" },
          { actor: "기업", movement: "기술과 노동을 묶어 생산·수출·상환을 반복한다.", receives: "공장 100" },
        ]} />
      </LessonSection>

      <LessonSection id="case" level="0" title="3. 자기자금 20·은행대출 60·기반시설 20으로 채우는 공장 100" bridge="합치면 100이지만 갚을 의무와 얻는 권한은 돈의 출처마다 다르다.">
        <ShortExplainer spec={JP_CASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">설명용 공장 하나를 놓아 보자. 자기자금 20과 은행대출 60을 모아 설비에 80을 쓰고, 정부가 전력망과 항만 가운데 이 공장이 쓰는 몫 20을 대면 생산 조건 100이 갖춰진다.</p>
          <p className="leading-8">기업 장부에는 빚 60과 이자가 남지만, 정부 기반시설 20은 여러 기업과 주민이 함께 쓴다. 20+60+20=100으로 합계가 맞는다고 해서 각 돈의 소유권과 위험까지 같아지는 것은 아니다.</p>
        </div>
        <NumericPath title="공장 조건 100을 세 자금으로 나누기" steps={[
          { label: "기업 자기자금", value: "20", detail: "주주·유보이익이 위험을 진다." },
          { label: "은행대출", value: "60", detail: "원금과 이자를 갚아야 한다." },
          { label: "공공 기반", value: "20", detail: "전력·항만의 이용 몫을 단순화했다." },
          { label: "생산 조건", value: "20+60+20=100", detail: "설명용 합계이며 역사 통계가 아니다." },
        ]} />
      </LessonSection>

      <LessonSection id="picture" level="1" title="4. 1871년 엔에서 1882년 중앙은행, 전후 복구와 고도성장까지" bridge="공장을 짓기 전에 필요한 것이 결제와 신용의 기반이다.">
        <MoneyToGrowthTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">메이지 정부가 새 화폐 조례로 엔·전·리를 둔 것은 1871년이었고, 그 뒤 여러 정부·민간 은행권이 뒤섞이는 문제를 겪고서 1882년에 일본은행을 세웠다. 철도와 우편, 교육, 그리고 관영 사업 일부는 민간 기업이 다음 투자를 하는 바탕이 됐다.</p>
          <p className="leading-8">전쟁 동원과 식민지 지배가 남긴 파괴 뒤, 1945~1973년에는 복구·수출·설비투자·도시 이동이 빠르게 진행됐다. 오카자키 데쓰지에 따르면 이 기간의 연평균 성장률은 7.6%였다.</p>
          <p className="leading-8">일본 경제는 1949년 계획·통제 체제에서 시장경제로 넘어가며 달러당 360엔의 고정환율을 정했다. 다만 이 성장을 전쟁과 제국의 비용을 지운 성공 모형으로만 읽을 수는 없다.</p>
        </div>
      </LessonSection>

      <LessonSection id="need" level="2" title="5. 산업정책이 있었다고 성장이 모두 그 덕일까" bridge="지원받은 산업이 자랐다는 사실과 지원이 만든 성과 사이에는 확인할 고리가 남아 있다.">
        <ShortExplainer spec={JP_NEED} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">정부는 석탄·철강에 자원을 먼저 배정했고 수입·외환·기술 도입을 관리했다. 그런데 지원받은 산업이 자랐다는 사실만으로는, 지원하지 않았을 때보다 결과가 나았다고 확정할 수 없다.</p>
          <p className="leading-8">민간의 경쟁, 교육받은 노동, 해외 기술, 높은 저축, 세계 수요도 함께 움직였기 때문이다. 정책의 순효과를 비교하려면 실패한 지원과 쇠퇴 산업의 조정 비용까지 넣어야 한다.</p>
        </div>
      </LessonSection>

      <LessonSection id="names" level="3" title="6. 통화 통일·우선 생산·추격형 구조전환" bridge="결제 기반, 자원 배분, 산업 이동은 서로 다른 도구다.">
        <ShortExplainer spec={JP_NAMES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지역마다 다른 화폐와 단위를 공통 결제 장부로 바꾸는 일이 통화 통일이다. 우선 생산 정책은 모자란 석탄·철강·자금을 고른 산업에 먼저 배정한 전후 복구 방식을 가리킨다.</p>
          <p className="leading-8">추격형 구조전환은 노동과 자본이 생산성이 다른 농업·경공업·중화학·서비스 사이를 옮기며 선도국의 기술을 배우는 과정이다. 소득이 느는 만큼 노동 안전과 오염, 지역 격차도 함께 봐야 한다.</p>
        </div>
        <TermBreakdown title="일본 산업화의 자금과 이동을 읽는 세 도구" items={[
          { term: "통화 통일", description: "여러 단위와 발행 주체를 공통 화폐·결제 체계로 묶는 과정이다.", example: "1871년 엔을 도입하고 1882년 일본은행을 세웠다.", boundary: "통화 통일만으로 신용의 안전과 산업 성장이 보장되지는 않는다." },
          { term: "우선 생산 정책", description: "전후 부족한 물자와 금융을 석탄·철강 같은 선택 부문에 먼저 배정한 정책이다.", example: "공장과 운송에 필요한 기초재를 먼저 복구한다.", boundary: "지원 산업이 성장했다는 것만으로 정책의 순효과가 증명되지는 않는다." },
          { term: "추격형 구조전환", description: "기존 기술을 배우며 노동·자본이 생산성이 다른 산업으로 이동하는 과정이다.", example: "농업에서 제조업과 서비스로 노동이 옮겨 간다.", boundary: "모든 나라가 같은 순서와 속도로 따라갈 수 있다는 뜻은 아니다." },
        ]} />
      </LessonSection>

      <LessonSection id="mechanism" level="4" title="7. 공장 100의 돈이 생산·수출·상환으로 돌아오는 길" bridge="처음의 세 자금이 다음 투자에 남기는 흔적이 이 한 바퀴에 담긴다.">
        <FactoryLoopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">공장은 설비 80과 기반시설 20을 써서 물건을 만든다. 판매대금에서 임금·재료·세금·이자를 낸 뒤 남은 이익을 다음 설비에 넣으면 내부자금이 커진다.</p>
          <p className="leading-8">수출로 번 외화는 새 기계와 원료를 들여올 여지를 만든다. 거꾸로 해외 수요 감소·환율 변화·유가 상승은 대출 상환과 산업 구성을 흔들었고, 1970년대 이후 조정을 요구했다.</p>
        </div>
      </LessonSection>

      <LessonSection id="source" level="5" title="8. 일본은행 기록이 보여 주는 엔 도입과 은행권 정리" bridge="공장 자금의 첫 칸인 결제·은행 제도는 공식 연표에 맞춰 확인할 수 있다.">
        <ShortExplainer spec={JP_SOURCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">일본은행 화폐박물관은 1871년 엔 도입, 1872년 국립은행 제도, 1877년 전쟁 금융과 인플레이션, 1882년 일본은행 설립을 차례로 이어 설명한다. 이름과 달리 국립은행은 국영은행이 아니라 법에 따른 민간은행이었다.</p>
          <p className="leading-8">통화 제도의 통일은 거래비용을 줄였지만 산업화의 충분조건은 아니었다. 농민이 낸 세금과 노동자의 생활, 전쟁 비용과 제국의 자원 이동은 별도 장부에 남겨 두어야 한다.</p>
        </div>
        <SourceApplication source="Bank of Japan Currency Museum · Modern Times" excerpt="Birth of the yen" application="1871년 화폐 단위와 1882년 중앙은행이 공장 금융에 앞서 결제 기반을 만든 순서가 확인된다." />
        <CitationBlock source="Bank of Japan Currency Museum, Historical events and currencies in use" citeKey={1} href="https://www.imes.boj.or.jp/cm/english/history/content/">공식 화폐 연표를 썼고, 공장 100의 자금 구성은 설명용 가정이다.</CitationBlock>
      </LessonSection>

      <LessonSection id="comparison" level="6" title="9. 효과는 유보하고 부작용은 적은 오카자키의 RIETI 글" bridge="정책 성공담은 효과의 불확실성과 비용을 곁에 두고 읽는다.">
        <ShortExplainer spec={JP_DOUBT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">오카자키 데쓰지가 쓰고 RIETI가 전재한 글은 산업정책의 목표와 수단이 시기마다 크게 바뀌었다고 정리한다. 그 가운데 가장 부족했던 석탄과 철강에 물자를 몰아준 것이 우선 생산 정책(1947~1948년)이다.</p>
          <p className="leading-8">1947년 1월 정책을 시작한 뒤 석탄 생산은 늘었지만, 정책 전부터 이미 늘고 있었으므로 정책 덕분인지는 분명하지 않다고 글은 쓴다. 섬유 생산 감소는 이 정책의 부작용이었고, 부흥금융금고 채권을 일본은행이 사들여 돈을 푼 일은 인플레이션을 키웠다고 본다.</p>
        </div>
        <PreTrendViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">그러니 공장 자금 100에서 정부 몫 20이 필요했다는 가정과, 그 20이 어느 사업에서 생산을 얼마나 더 만들었는지는 다른 질문이다. 뒤의 질문에 답하려면 비교 대상과 장기 비용이 있어야 한다.</p>
        </div>
        <SourceApplication source="Okazaki Tetsuji (RIETI) · Industrial Policy in Japan" excerpt="recovery and high growth" application="1945~1973년 정책의 시기 구분과 우선 생산의 불확실한 효과·부작용을 함께 읽게 되고, 지원이 있었다는 것과 인과효과를 가르게 된다." />
        <CitationBlock source="Okazaki Tetsuji, 'Industrial Policy in Japan: 70-Year History since World War II', Japan SPOTLIGHT, March/April 2017 (RIETI 전재)" citeKey={2} href="https://www.rieti.go.jp/en/papers/contribution/okazaki/06.html">전후 산업정책의 시기 구분, 연평균 7.6% 성장, 우선 생산의 효과 유보와 부작용 서술을 확인했다(확인일 2026-10-09). 다른 나라의 처방으로 그대로 옮기지 않는다.</CitationBlock>
      </LessonSection>

      <LessonSection id="limits" level="7" title="10. 일본의 경로는 복사해 쓸 처방이 아니다" bridge="시기·국제질서·사회관계가 다른 경우는 따로 남는다.">
        <ShortExplainer spec={JP_LIMITS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">일본에는 에도기의 높은 상업화, 특정한 토지·교육 제도, 미국 점령과 냉전 질서, 큰 세계시장이라는 조건이 있었다. 은행 대출 비중과 산업 보조금을 똑같이 둔다고 같은 결과가 나오지는 않는다.</p>
          <p className="leading-8">고도성장의 평균은 여성의 무급 돌봄, 비정규·중소기업 노동, 공해 지역과 식민지 경험을 숨길 수 있다. 생산성과 소득의 수치를 생활에 일어난 모든 변화로 바꿔 읽지 않는다.</p>
        </div>
        <ReviewPrompts questions={[
          "자기자금 20·대출 60·공공 기반 20의 권리와 의무는 왜 서로 다를까? (답: 3절)",
          "산업정책이 있었다는 사실만으로 성장 효과가 증명되지 않는 까닭은 무엇일까? (답: 5·9절)",
          "일본의 산업화 경로를 다른 나라에 그대로 복사할 수 없게 하는 조건은 무엇일까? (답: 10절)",
        ]} />
      </LessonSection>
    </div>
  );
}
