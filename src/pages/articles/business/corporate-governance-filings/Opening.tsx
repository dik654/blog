import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShareVoteViz from "./viz/ShareVoteViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 corporate-governance-filings.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 투자 계약서에 서명했더니 서류 한 묶음이 따라왔습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            창업자 두 사람의 회사가 첫 투자 20억 원을 받기로 합니다(가정). 계약서에 서명하면 끝날 줄 알았는데, 법무 담당이 회사 규칙 문서 수정안, 주주 동의서 두 장, 도장 증명서, 법원 신고 서류를 차례로 보냅니다. 돈 한 번 받는 데 왜 이렇게 많은 종이가 필요할까요?
          </p>
          <p className="leading-7">
            법률·세무 자문이 아니라 법령 문구 기준의 일반 흐름입니다. 실제 투자와 신고 전에는 회사의 규칙 문서와 투자 계약서를 법무사, 세무사와 함께 다시 읽어야 합니다.
          </p>
          <p className="leading-7">
            짧게 답하면, 회사는 사람이 아니라서 스스로 서명할 수 없기 때문입니다. 누가 회사를 대신해 결정했는지, 그 결정을 할 자격이 있었는지, 결정이 바깥에 공개되었는지를 서류가 한 단계씩 증명합니다.
          </p>
          <p className="leading-7">
            이 글은 그 서류들이 어떤 순서로 이어지는지를 한 회사의 숫자로 따라갑니다. 투자 한 번이 끝난 뒤에는 같은 회사가 한 해의 장부를 닫고 주주에게 승인받는 연간 흐름과, 회사가 커지면 외부 회계감사를 받게 되는 선까지 봅니다.
          </p>
          <p className="leading-7">
            지금은 서류 한 장 한 장이 따로 노는 행정이 아니라, 결정 하나가 바깥에서 믿을 수 있는 사실이 되기까지의 사슬이라는 것만 들고 가면 됩니다. 그 사슬에 누가 서 있는지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="corporate-governance-filings" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 주인, 경영자, 서명자, 공개 장부, 상대방이 줄을 섭니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 회사의 결정은 다섯 자리를 거칩니다. 회사의 주인들, 주인들이 고른 경영자들, 회사를 대신해 서명하는 한 사람, 법원이 관리하는 공개 장부, 그리고 그 장부를 보고 거래하는 은행과 투자자입니다.
          </p>
          <ol>
            <li>주인들은 주식 수만큼 표를 던져 경영자를 고르고, 회사 규칙 문서를 바꿀지 정합니다.</li>
            <li>경영자들은 회의로 돈을 빌릴지, 새 주식을 낼지 같은 업무를 정합니다.</li>
            <li>서명하는 사람은 그 결정을 계약서에 옮기고, 등록해 둔 회사 도장을 찍습니다.</li>
            <li>공개 장부는 지금 누가 회사를 대표하고 자본금이 얼마인지 누구나 볼 수 있게 적어 둡니다.</li>
            <li>은행과 투자자는 장부와 회의 기록을 보고 이 서명을 믿어도 되는지 판단합니다.</li>
          </ol>
          <p className="leading-7">
            순서가 이렇게 생긴 이유는 상대방 쪽에서 보면 분명해집니다. 은행은 회사 안에서 무슨 회의가 있었는지 볼 수 없습니다. 그래서 회의 기록과 공개 장부라는 두 증거를 받아 서명한 사람이 정말 회사를 대신할 수 있었는지 확인합니다.
          </p>
          <p className="leading-7">
            작은 회사는 이 다섯 자리가 몇 사람에게 겹칩니다. 창업자가 주인이면서 경영자이고 서명자이기도 합니다. 그래도 서류는 자리마다 따로 남겨야 하는데, 나중에 들어오는 투자자와 은행은 그 사람이 어느 자격으로 서명했는지를 묻기 때문입니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도면 충분합니다. 다음 절에서는 창업자 두 사람의 주식 수에 실제 숫자를 넣고, 표가 몇 장이면 무엇을 정할 수 있는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 20억 원을 받아도 자본금은 5,000만 원만 늘어납니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            창업자 A와 B가 액면 500원짜리 주식을 100,000주씩, 모두 200,000주 가진 회사가 있습니다(가정). 이사는 대표이사를 맡은 A 한 사람입니다. 이 회사가 20억 원을 받고 투자자에게 새 주식 100,000주를 내주면 무엇이 바뀔까요?
          </p>
        </div>
        <ShareVoteViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            먼저 자본금입니다. 자본금은 받은 돈 전체가 아니라 액면가에 발행한 주식 수를 곱한 값입니다. 투자 전 200,000주는 1억 원이고, 새 주식 100,000주가 더해지면 1.5억 원이 됩니다. 20억 원 가운데 나머지 19.5억 원은 장부에서 따로 적는 돈입니다.
          </p>
          <p className="leading-7">
            이 차이가 중요한 이유는 법이 회사의 무게를 자본금으로 재기 때문입니다. 자본금 10억 원 미만 회사는 이사를 1~2명만 두고 주주 회의를 간단히 열 수 있습니다. 20억 원을 받은 이 회사도 자본금은 1.5억 원이라 여전히 그 특례 안에 있습니다.
          </p>
          <p className="leading-7">
            다음은 표입니다. 투자 뒤 전체 주식은 300,000주이고 주식 하나가 표 하나입니다. 주주 회의의 결정은 두 조건을 함께 넘어야 합니다. 출석한 표 가운데 일정 비율 이상, 그리고 전체 주식 가운데 일정 비율 이상입니다.
          </p>
          <p className="leading-7">
            일반 안건은 출석 표의 과반수와 전체의 4분의 1(75,000주) 이상이면 됩니다. 회사 규칙 문서를 바꾸는 무거운 안건은 출석 표의 3분의 2 이상과 전체의 3분의 1(100,000주) 이상이 필요합니다.
          </p>
          <p className="leading-7">
            세 주주가 모두 출석하면 무거운 안건의 문턱은 200,000주입니다. 창업자 두 사람을 합치면 딱 200,000주라 둘이 뜻을 모으면 넘고, 한 사람이라도 돌아서면 넘지 못합니다. 투자 계약에 투자자 동의 조항이 따로 붙는 경우가 많은 것도 이 숫자를 보면 이해가 됩니다(경험담).
          </p>
          <p className="leading-7">
            반대로 B가 빠지고 A와 투자자만 나와 A만 찬성하면 일반 안건도 통과하지 못합니다. 출석 200,000주 가운데 100,000주는 정확히 절반이고, 과반수는 절반을 넘어야 하기 때문입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 자본금과 표"
          question="20억 원을 받고 새 주식 100,000주를 내주면 자본금과 주주 회의의 문턱은 어떻게 바뀌나요?"
          scope="보통주 한 종류만 있다고 두고, 투자자가 몇 주를 받는지 정하는 계산은 다루지 않습니다."
          steps={[
            {
              label: "투자 전 자본금",
              expression: "200,000주 × 500원",
              result: "1억 원",
              reason: "자본금은 액면가에 발행한 주식 수를 곱한 값입니다.",
            },
            {
              label: "투자 뒤 자본금",
              expression: "1억 원 + 100,000주 × 500원",
              result: "1.5억 원",
              reason: "20억 원을 받아도 자본금은 새 주식의 액면 합계인 5,000만 원만 늘어납니다.",
            },
            {
              label: "10억 원 선까지의 주식 수",
              expression: "10억 원 ÷ 500원",
              result: "2,000,000주",
              reason: "액면 500원이면 발행 주식이 이만큼 쌓여야 소규모 회사 특례를 벗어납니다.",
            },
            {
              label: "일반 안건의 전체 기준",
              expression: "300,000주 ÷ 4",
              result: "75,000주",
              reason: "출석 과반수와 함께 전체의 4분의 1 이상이 찬성해야 합니다.",
            },
            {
              label: "무거운 안건, 전원 출석",
              expression: "300,000주 × 2/3",
              result: "200,000주",
              reason: "출석 3분의 2 이상과 전체 3분의 1(100,000주) 이상을 함께 넘어야 합니다. 창업자 합계와 같습니다.",
            },
            {
              label: "A와 투자자만 출석, A만 찬성",
              expression: "100,000주 ÷ 200,000주",
              result: "50%, 부결",
              reason: "과반수는 절반을 넘어야 하므로 정확히 절반은 통과하지 못합니다.",
            },
          ]}
          conclusion="20억 원을 받아도 자본금은 1.5억 원이라 소규모 회사로 남고, 창업자 두 사람은 함께일 때만 무거운 안건의 문턱을 넘습니다."
          caveats={[
            "주식 수, 액면가, 투자 금액은 계산을 보이려고 정한 값입니다(가정).",
            "정관이 결의 요건을 다르게 정하거나 의결권이 다른 종류주식이 있으면 문턱이 바뀝니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            새 주식을 내주는 투자가 지분을 나누는 대가로 돈을 받는 일이라는 점은{" "}
            <Link to="/economics/business/tips-program-flow#small-case">지분을 내주는 돈과 내주지 않는 돈</Link>에서 먼저 셌습니다. 이 글은 그 새 주식이 회사 서류를 어떻게 움직이는지를 봅니다.
          </p>
          <p className="leading-7">
            이제 숫자 세 개가 손에 있습니다. 1.5억 원의 자본금, 이사 한 사람, 창업자 합계 200,000주입니다. 다음 절은 이 숫자들이 투자 날의 서류 사슬에서 고리마다 무엇을 정하는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
