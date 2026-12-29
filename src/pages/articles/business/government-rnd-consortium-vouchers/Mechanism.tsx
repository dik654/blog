import { VOCABULARY } from "./viz/checkpoints.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROLES } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import RuleReasonViz from "./viz/RuleReasonViz";
import YearEndFlowViz from "./viz/YearEndFlowViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 A(정부 3억 원, 자기 몫 1억 원)를 그대로 따라간다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 연구비를 쓸 때 항목을 나누고 증빙을 남기는 이유</h2>
        <RuleReasonViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            3절의 A가 예산 4억 원을 1년 동안 쓴다. A가 지켜야 할 규칙을 보면서 각 규칙이 어떤 문제를 막는지 살펴보자.
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            먼저 돈을 항목별로 나눈다. 인건비와 연구 장비, 재료, 출장과 회의에 드는 비용은 직접비다. 기관이 공통으로 쓰는 비용은 간접비다. 계획서에 항목별로 금액을 적고 그 안에서 쓴다.
          </p>
          <p className="leading-7">
            이렇게 나눠야 나중에 어디에 썼는지 확인할 수 있다. 국가연구개발혁신법 제13조에 따라 연구비는 통합정보시스템에서 사용하고 관리한다. 지출마다 증빙을 붙여야 연차가 끝날 때 계획과 실제 지출을 한 줄씩 대조할 수 있다.
          </p>
          <p className="leading-7">
            값비싼 장비는 별도 심의를 거친다. 다른 과제와 함께 쓰는 장비는 과제마다 쓰는 만큼 비용을 나눈다. 한 과제의 연구비로 산 장비를 회사가 다른 일에 공짜로 쓴다면 정부 돈을 과제 밖에 쓰는 셈이다(해석).
          </p>
          <p className="leading-7">
            간접비 비율은 기관마다 다르다. 시행령 제21조에 따라 위원회가 기관별 계산 기준을 산출한다. 2026년 2월 개정으로 직접비가 부족하면 간접비를 직접비로 옮겨 달라고 요청할 수 있게 됐다.
          </p>
          <p className="leading-7">
            A가 현금 1,000만 원을 낼 때도 기한을 지켜야 한다. 기업이 자기 몫을 내지 않으면 정부도 지급을 멈출 수 있다(시행령 제19조 제5항). 회사도 돈을 부담한다는 전제가 사라지면 정부가 계속 낼 이유도 줄어든다.
          </p>
          <p className="leading-7">
            연구자 한 명이 동시에 맡을 수 있는 과제는 최대 5개다. 그중 책임자로 맡을 수 있는 과제는 최대 3개다(시행령 제64조). 여러 과제에 이름만 올려 인건비를 나눠 받는 일을 막으려는 장치로 해석할 수 있다.
          </p>
          <p className="leading-7">
            A의 수석 연구원이 이미 과제 4개에 참여하고 그중 3개의 책임자를 맡았다고 하자(가정). 새 과제에 참여할 수는 있어도 책임자를 맡을 수는 없다. 한 연구자의 여러 과제 참여율을 더한 값의 한도는 연구비 사용 기준 고시에서 정한다.
          </p>
          <p className="leading-7">
            시행령 제65조에 따르면 과학기술 분야 과제에 참여하는 연구자와 기관은 연구노트를 쓰고 관리해야 한다. 기관은 자체 지침도 둔다. 누가 언제 무엇을 했는지 남겨야 실제로 연구했는지와 성과가 누구 것인지를 증명할 수 있다는 취지로 읽힌다(해석).
          </p>
          <p className="leading-7">
            혁신법 제14조는 선정평가 외에 단계 평가와 최종 평가를 둔다. 여러 해에 걸친 과제라면 중간에도 계획대로 진행하는지 다시 평가한다.
          </p>
          <p className="leading-7">
            규칙을 크게 어기면 다음 과제에 참여하지 못할 수 있다. 혁신법 제32조는 부정행위, 고의로 연구를 하지 않은 경우, 정당한 사유 없이 포기한 경우, 기술료나 회수금을 내지 않은 경우에 참여 제한과 제재부가금을 둔다. 돌려줄 돈을 안 내는 일도 제재 사유다.
          </p>
          <p className="leading-7">
            확인일 기준으로 참여 제한은 10년 이내, 제재부가금은 지급한 연구비의 5배 이내다. 2027년 3월 16일부터는 각각 20년과 30배로 올라간다. 제재와 별개로 관련 연구비를 환수할 수도 있다.
          </p>
          <p className="leading-7">
            A와 B, C가 맡은 일과 각자 낸 돈을 법령과 공고에서는 무엇이라고 부를까?
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 주관기관과 공동기관, 위탁기관은 어떤 돈을 관리할까?</h2>
        <ShortExplainer spec={ROLES} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">앞에서 본 역할과 돈을 공고문과 협약서에 나오는 이름에 맞춰 보자.</p>
        </div>
        <TermBreakdown
          title="과제에서 맡은 일"
          items={[
            {
              term: "주관연구개발기관",
              description: "과제를 총괄하고 전담 기관과 협약을 맺는다. 계획서와 보고서를 대표로 낸다.",
              example: "3절의 A다. 예산 4억 원을 관리하며 그 안에 C에 맡긴 3,000만 원이 들어 있다.",
              boundary: "다른 기관의 예산까지 대신 정산하지는 않는다. 함께 연구하는 기관은 각자 자기 몫을 책임진다.",
            },
            {
              term: "공동연구개발기관",
              description: "주관기관과 함께 연구하고 자기 예산을 따로 받는다.",
              example: "3절의 B다. B는 연구비 계좌에서 정부 몫 1.4억 원과 자기 몫 6,000만 원을 쓴다.",
              boundary: "중견기업이어서 중소기업보다 더 높은 비율을 부담한다.",
            },
            {
              term: "위탁연구개발기관",
              description: "주관기관이나 공동기관이 맡긴 연구의 일부를 수행한다.",
              example: "3절의 C다. A의 예산 중 3,000만 원으로 시험의 일부를 맡는다.",
              boundary: "일부만 맡으면 기관부담금을 면제받을 수 있다(시행령 제19조 제2항).",
            },
            {
              term: "전문기관",
              description: "부처를 대신해 공고와 평가, 협약과 정산을 맡는다.",
              example: "사업마다 정보통신기획평가원이나 한국산업기술기획평가원 같은 곳을 지정한다.",
              boundary: "과제마다 전문기관이 달라 세부 지침과 서식도 다르다.",
            },
          ]}
        />
        <ShortExplainer spec={VOCABULARY} />
        <TermBreakdown
          title="부담할 몫과 남길 자료"
          items={[
            {
              term: "기관부담연구개발비",
              description: "기업이 부담하는 자기 몫이다. 현금과 기존 인력의 인건비 같은 현물로 채운다.",
              example: "A는 1억 원 중 1,000만 원 이상, B는 6,000만 원 중 780만 원 이상을 현금으로 낸다.",
              boundary: "현물로 잡은 인력이 실제로는 다른 일에 매여 있다면 정산에서 인정받지 못한다.",
            },
            {
              term: "비목(직접비와 간접비)",
              description: "연구비를 쓰는 항목이다. 인건비와 연구시설·장비비, 연구재료비, 연구활동비 같은 직접비와 간접비로 나눈다.",
              example: "A가 쓴 회의비는 연구활동비에 들어간다. 증빙이 있어야 인정받는다.",
              boundary: "항목별 한도와 인정 기준은 과기정통부 고시 「국가연구개발사업 연구개발비 사용 기준」에서 정한다.",
            },
            {
              term: "3책5공",
              description: "한 연구자가 동시에 최대 5개 과제에 참여하고 그중 최대 3개의 책임자를 맡을 수 있다는 한도를 줄여 부르는 말이다.",
              example: "이미 과제 3개의 책임자를 맡았다면 새 과제에는 참여만 할 수 있다.",
              boundary: "근거는 시행령 제64조 제1항이다. 예외로 인정하는 과제는 조문에서 확인한다.",
            },
            {
              term: "연구노트",
              description: "연구 과정과 결과를 날짜순으로 종이나 전자 문서에 남긴 기록이다.",
              example: "A의 연구원은 시험 설계와 결과를 그날그날 적는다. A는 연구노트 지침을 둔다.",
              boundary: "시행령 제65조는 과학기술 분야 과제에 연구노트 작성과 관리 의무를 둔다.",
            },
            {
              term: "참여제한과 제재부가금",
              description: "규칙을 크게 어긴 기관이나 연구자가 일정 기간 국가 과제에 참여하지 못하게 하거나 돈을 내게 하는 처분이다.",
              example: "확인일 기준으로 10년 이내 또는 5배 이내다. 2027년 3월 16일부터는 20년과 30배로 바뀐다.",
              boundary: "제재 사유가 생긴 과제의 종료일부터 10년이 지나면 처분할 수 없다.",
            },
            {
              term: "바우처(수요기업과 공급기업)",
              description: "정부가 서비스를 사는 수요기업에 쓸 곳이 정해진 이용권을 준다. 납품을 확인한 뒤에는 서비스를 판 공급기업에 대금을 준다.",
              example: "2026년 클라우드 바우처에서는 정부가 이용 금액의 최대 75%, 수요기업이 20%, 공급기업이 5~10%를 낸다.",
              boundary: "공급기업은 먼저 공급기업 명단에 등록해야 한다. 모집 시기를 놓치면 다음 해를 기다려야 한다.",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            A가 주관기관, B가 공동기관, C가 위탁기관이다. 기업이 보태는 자기 몫이 기관부담연구개발비다. 연차가 끝날 때 A의 장부를 보고, A가 공급기업으로서 바우처로 판 서비스의 대금도 따져 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. A가 연구비를 정산하고 바우처 대금을 받을 때</h2>
        <YearEndFlowViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            A의 연구 과제에서 1년이 지났다. 쓰지 못한 돈과 증빙이 부족한 지출이 있다. 같은 해 A는 클라우드 서비스를 바우처로 한 건 팔았다. A는 언제 무엇을 돌려주고 어떤 돈을 받을까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            연차가 끝날 때 A의 직접비 1,200만 원과 간접비 300만 원이 남았다고 하자. 회의비 200만 원은 참석자와 안건 기록이 없어 인정받지 못했다(가정). 정산은 단계가 끝난 뒤 3개월 안에 한다.
          </p>
          <p className="leading-7">
            <Link to="/economics/business/tips-program-flow#trace">국가연구개발비 정산과 회수</Link>에서 봤듯 남은 직접비와 기준을 어기고 쓴 돈은 회수 대상이다. A는 기업이므로 쓰고 남은 간접비 300만 원도 돌려준다.
          </p>
          <p className="leading-7">
            연구비 계좌에 붙은 이자도 원칙적으로 국고에 넣는다(시행령 제20조 제3항). 정부 돈을 미리 받아 생긴 이자여서 회사 수입으로 보지 않는 셈이다(해석).
          </p>
          <p className="leading-7">
            이번에는 A가 받을 돈을 보자. A가 수요기업 D에 1년 동안 클라우드 서비스를 6,000만 원어치 제공했다. 공급기업이 부담할 비율을 가장 낮은 5%로 잡았다고 가정한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="A가 돌려줄 돈과 받을 돈"
          question="A는 연차 끝에 얼마를 돌려줄까? 성과 매출이 생기면 기술료는 얼마이고 바우처 한 건에서 실제로 받는 돈은 얼마일까?"
          scope="A 한 곳만 계산한다. 정산 잔액과 매출, 기술기여도, 바우처 금액은 가정이다."
          steps={[
            {
              label: "정산에서 돌려줄 돈",
              expression: "1,200만 원 + 300만 원 + 200만 원",
              result: "1,700만 원",
              reason: "시행령 제26조에 따라 직접비 잔액과 영리기관의 간접비 잔액, 기준을 어기고 쓴 금액 전액이 회수 대상이다.",
            },
            {
              label: "매출 20억 원인 해의 기술료",
              expression: "20억 원 × 30% × 2.5%",
              result: "1,500만 원",
              reason: "중소기업은 실시 수익에 기술기여도를 곱한 값의 2.5%를 낸다.",
            },
            {
              label: "A의 기술료 상한",
              expression: "정부 3억 원 × 10%",
              result: "3,000만 원",
              reason: "A가 받은 정부 몫의 10%가 상한이다. 정부 몫이 작을수록 상한도 낮다.",
            },
            {
              label: "상한에 닿는 해",
              expression: "3,000만 원 ÷ 1,500만 원",
              result: "2년째",
              reason: "같은 매출이 이어지면 2년째에 상한에 닿는다. 이후에는 더 내지 않는다.",
            },
            {
              label: "바우처 정부 몫",
              expression: "6,000만 원 × 75%",
              result: "4,500만 원",
              reason: "전담 기관이 납품을 확인한 뒤 A에 정부 몫을 직접 보낸다.",
            },
            {
              label: "수요기업 D의 몫",
              expression: "6,000만 원 × 20%",
              result: "1,200만 원",
              reason: "구매자도 일부를 부담하게 해 필요 없는 수요가 몰리지 않도록 한다.",
            },
            {
              label: "A가 실제로 받는 돈",
              expression: "6,000만 원 − 6,000만 원 × 5%",
              result: "5,700만 원",
              reason: "공급기업이 내는 300만 원은 사실상 할인이다. A가 매출에서 실제로 회수하는 돈은 5,700만 원이다.",
            },
          ]}
          conclusion="이 예에서 A는 단계가 끝난 뒤 3개월 안에 1,700만 원을 돌려준다. 성과가 팔리면 2년 동안 기술료를 최대 3,000만 원까지 낸다. 바우처 한 건에서는 5,700만 원을 뒤늦게 받는다."
          caveats={[
            "직접비 잔액에서 정부가 낸 비율만큼만 돌려줄지 등 세부 사항은 협약과 연구비 사용 기준에서 확인한다.",
            "클라우드 바우처의 공급기업 부담 비율은 5~10%다. 10%로 계산하면 A가 받는 돈은 5,400만 원이다.",
            "잔액과 매출, 기술기여도, 바우처 금액은 계산을 위해 정했다(가정).",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            계산법은 <Link to="/economics/business/tips-program-flow#trace">정부납부기술료와 상한</Link>에서 본 것과 같다. 여기서는 정부 몫이 3억 원이어서 상한에 더 빨리 닿는다. 받은 정부 돈이 적을수록 기술료 부담이 일찍 끝난다.
          </p>
          <p className="leading-7">
            바우처 대금은 결과 평가와 정산을 거친 뒤에 받는다. 납품한 달과 돈이 들어오는 달 사이가 한참 벌어질 수 있다. 2026년 AI 바우처와 데이터 바우처의 사업 기간은 11월 30일에 끝난다. 그해 후반에 납품이 몰리면 현금은 연말 이후에 들어온다.
          </p>
          <p className="leading-7">
            바우처 매출이 이어질지는 다음 해에 알 수 있다. 지원이 끝나고도 D가 자기 돈으로 같은 서비스를 계속 쓰면 A의 고객으로 남고, 그렇지 않으면 매출은 한 해로 끝난다. 이렇게 고객으로 남아야 정부가 의도한 공급기업 육성도 이룰 수 있다고 본다(해석).
          </p>
          <p className="leading-7">
            A가 돈을 돌려주거나 내는 경우는 세 가지다. 연차가 끝나면 연구비를 정산하고, 연구 성과로 매출이 나면 기술료를 낸다. 규칙을 어기면 환수와 제재를 받을 수 있다. 근거를 법령과 공고에서 찾아보자.
          </p>
        </div>
      </section>
    </>
  );
}
