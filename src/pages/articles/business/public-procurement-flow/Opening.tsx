import ShortExplainer from "@/components/viz/ShortExplainer";
import { WHY, PROCESS } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import RouteChoiceViz from "./viz/RouteChoiceViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 public-procurement-flow.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 공공기관에 팔려면 언제 입찰을 거쳐야 할까?</h2>
        <ShortExplainer spec={WHY} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            직원 25명인 소프트웨어 회사가 처음으로 공공기관 사업을 알아본다. 누구는 공공기관과 거래하려면 무조건 입찰에서 가격으로 겨뤄야 한다고 말한다. 어떤 회사는 경쟁 없이 바로 계약했다고 한다. 어느 경우에 경쟁을 거치고 언제 바로 계약할 수 있을까?
          </p>
          <p className="leading-7">
            이 글은 법령과 공고 문구를 토대로 일반적인 절차를 설명한다. 법률·세무 자문을 대신할 수 없다. 실제 사업에서는 그 사업의 공고문과 계약 조건, 그날 시행 중인 법령을 다시 살펴야 한다.
          </p>
          <p className="leading-7">
            공공기관은 세금을 쓴 이유를 설명해야 하므로 경쟁이 원칙이다. 법에서 열거한 경우에만 경쟁 없이 계약할 수 있다. 금액이 작거나 회사에 특정 자격이 있거나 제품이 정부의 인증이나 지정을 받았을 때가 여기에 해당한다.
          </p>
          <p className="leading-7">
            어느 방식으로 계약해도 그 뒤에 지켜야 할 규칙은 비슷하다. 계약을 지키겠다는 담보를 미리 맡기고 납품이 늦어지면 하루마다 정해진 비율의 돈을 물어낸다. 일을 끝내면 정해진 기한 안에 검사를 거쳐 대금을 받는다.
          </p>
          <p className="leading-7">
            공공기관에 파는 방법이 여럿이어도 각각 지켜야 할 비율과 기한이 있다. 누가 언제 무엇을 주고받는지부터 보자.
          </p>
        </div>
        <ContentBoundary article="public-procurement-flow" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 회사와 기관이 계약 전후로 주고받는 서류와 담보</h2>
        <ShortExplainer spec={PROCESS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            물건이나 서비스를 파는 회사와 대금을 지급하는 공공기관이 거래한다. 정부의 계약 전담 기관이 공공기관을 대신해 계약 절차를 맡기도 한다. 회사 대신 담보 증서를 발급해 주는 보증 기관까지 모두 네 당사자가 참여한다.
          </p>
          <ol>
            <li>기관이 정부의 온라인 입찰 게시판에 무엇을 사려는지 공고한다.</li>
            <li>회사가 제안서와 가격을 제출한다. 낙찰받으면 계약하겠다는 담보 증서도 낸다.</li>
            <li>계약을 맺을 때 일을 끝까지 해내겠다는 담보를 다시 맡기고 일을 시작한다.</li>
            <li>회사가 일을 마쳤다고 알리면 기관이 검사한다. 검사를 마치고 회사가 대금을 청구하면 기관이 지급한다.</li>
            <li>회사는 대금을 받기 전에 고장을 고쳐 주겠다는 담보를 한 번 더 맡긴다.</li>
          </ol>
          <p className="leading-7">
            왜 담보를 세 번 맡길까? 낙찰받고도 계약하지 않거나 계약하고도 일을 끝내지 못하거나 납품 뒤 고장을 내버려 둘 수 있다. 기관은 회사가 각각의 약속을 어겼을 때 받아 낼 금액을 미리 정해 둔다.
          </p>
          <p className="leading-7">
            경쟁 없이 계약하면 이 중 첫 두 단계에서 경쟁하는 절차가 빠진다. 담보와 검사, 대금 지급 절차는 대체로 그대로 남는다.
          </p>
          <p className="leading-7">
            같은 회사라도 사업 금액이 다르면 계약 방법이 달라질까? 규모가 다른 사업 셋을 비교해 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 1,800만 원과 8,000만 원, 5억 원 사업의 계약 방식</h2>
        <RouteChoiceViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            1절의 회사는 직원 25명인 소기업이다(가정). 올해 공공 사업 기회가 세 건 있다. 시청 홈페이지 개선에 1,800만 원, 공공기관 데이터 화면에 8,000만 원, 부처 업무 시스템 구축에 5억 원이다(모두 가정). 세 건 모두 입찰을 거쳐야 할까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            기준은 기관이 발주 전에 예상한 계약 금액인 추정가격이다. 국가계약법 시행령에 따르면 물품과 용역의 추정가격이 2,000만 원 이하면 경쟁 없이 계약할 수 있다. 홈페이지 개선은 1,800만 원이므로 회사의 특정 자격을 따지지 않아도 이 조건에 든다.
          </p>
          <p className="leading-7">
            2,000만 원을 넘으면 어떤 회사인지 살핀다. 1억 원 이하 구간에서는 소기업과 소상공인, 여성기업, 장애인기업, 사회적기업 등과 경쟁 없이 계약할 수 있다. 이 회사는 소기업이라 8,000만 원짜리 데이터 화면 사업도 해당한다.
          </p>
          <p className="leading-7">
            5,000만 원 이하 구간에는 별도 조건도 있다. 청년창업기업과 인구감소지역에 본점을 둔 기업, 국가 연구개발 사업의 연구 장비가 해당한다. 작은 회사와 지역을 키우려는 정책 목적을 금액별 기준에 반영한 것으로 읽힌다(해석).
          </p>
          <p className="leading-7">
            5억 원 사업은 앞의 금액 조건에 들지 않아 경쟁을 거친다. 소프트웨어 사업에서는 기술을 크게 평가하는 협상 방식이 우선이다. 그래서 이 회사는 기술 점수가 일정 수준에 이르러야 가격으로 겨룰 수 있다.
          </p>
          <p className="leading-7">
            기술 배점의 85% 이상을 받아야 한다. 이 사업의 기술 배점을 90점으로 가정하면 하한은 76.5점이다. 그보다 낮으면 가격을 아무리 낮게 써도 협상 대상에서 빠진다. 입찰할 때는 써낸 금액의 5% 이상을 담보로 맡긴다.
          </p>
        </div>
        <CalculationWalkthrough
          title="금액에 따라 달라지는 계약 방식"
          question="같은 소기업이 1,800만 원과 8,000만 원, 5억 원 사업을 맡으려면 각각 어떻게 계약할까? 5억 원 사업에서 통과해야 할 조건은 무엇일까?"
          scope="같은 소기업을 놓고 추정가격으로 나눈다. 인증·지정 제품과 분할 발주, 사업별 참가 자격 제한은 제외한다."
          steps={[
            {
              label: "홈페이지 개선",
              expression: "1,800만 원 ≤ 2,000만 원",
              result: "경쟁 없이 계약 가능",
              reason: "시행령 제26조 제1항 제5호 가목2의 소액 구간이므로 별도의 회사 자격을 묻지 않는다.",
            },
            {
              label: "데이터 화면",
              expression: "2,000만 원 < 8,000만 원 ≤ 1억 원",
              result: "소기업이면 경쟁 없이 계약 가능",
              reason: "같은 호 가목3은 소기업·소상공인과 거래하는 물품과 용역을 이 구간에 둔다. 회사 자격 확인서가 필요하다.",
            },
            {
              label: "업무 시스템 구축",
              expression: "5억 원 > 1억 원",
              result: "경쟁, 협상에 의한 계약",
              reason: "앞의 금액 구간에서 벗어난다. 소프트웨어 진흥법 제49조에 따라 협상 방식을 우선 적용한다.",
            },
            {
              label: "협상 대상 하한",
              expression: "90점 × 85%",
              result: "76.5점",
              reason: "기술 점수가 배점의 85% 이상이어야 협상적격자가 된다. 90점 배점은 가정이다. 별표 원문은 대조하지 못했다.",
            },
            {
              label: "입찰 담보",
              expression: "5억 원 × 5%",
              result: "2,500만 원",
              reason: "시행령 제37조 제1항은 입찰금액의 5% 이상을 입찰보증금으로 정한다. 투찰 금액 5억 원은 가정이다.",
            },
          ]}
          conclusion="작은 두 사업은 금액과 회사 자격에 따라 경쟁 없이 계약할 수 있다. 5억 원 사업에서는 기술 점수를 76.5점 이상 받아야 가격으로 겨룰 수 있다."
          caveats={[
            "사업 금액과 회사 규모, 기술 배점 90점과 투찰 금액은 계산을 위한 가정이다.",
            "경쟁 없이 계약할 수 있어도 기관이 반드시 그 방식을 써야 하는 것은 아니다. 같은 금액에서도 기관은 경쟁을 선택할 수 있다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            금액과 무관하게 경쟁 없이 계약할 근거도 있다. 소프트웨어 품질 인증을 받은 제품이나 우수 제품으로 지정된 제품, 혁신 제품, 정부가 선정한 클라우드 서비스는 인증이나 지정이 유효한 동안 해당한다. 4절에서 그 이유를 살펴보자.
          </p>
          <p className="leading-7">
            공공기관이 대금을 제때 줘도 담보를 맡기고 검사를 기다리는 동안 회사 현금은 묶인다. <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>에서 본 것과 같은 원리다. 계약에서 대금 지급까지 각 단계에는 왜 이런 규칙이 있을까?
          </p>
        </div>
      </section>
    </>
  );
}
