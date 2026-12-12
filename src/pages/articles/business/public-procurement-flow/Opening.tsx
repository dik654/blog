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
        <h2 className="mb-6 text-2xl font-bold">1. 공공기관에 팔려는데 입찰부터 하라고 합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            직원 25명인 소프트웨어 회사가 공공기관 일을 처음 알아봅니다. 들려오는 말은 둘로 갈립니다. 공공은 무조건 입찰이라 가격 싸움이라는 말과, 어떤 회사는 경쟁 없이 바로 계약한다는 말입니다. 둘 다 맞다면 그 차이는 어디서 올까요?
          </p>
          <p className="leading-7">
            법률·세무 자문이 아니라 법령과 공고 문구 기준의 일반 흐름입니다. 실제 사업은 그 사업의 공고문과 계약 조건, 그날 시행 중인 법령을 다시 읽어야 합니다.
          </p>
          <p className="leading-7">
            답부터 적으면, 공공은 세금을 쓴 이유를 설명해야 해서 경쟁이 원칙이고 경쟁 없는 계약은 법이 열거한 경우에만 됩니다. 그 경우는 금액이 작을 때, 회사가 특정 자격을 가졌을 때, 제품이 정부의 인증이나 지정을 받았을 때입니다.
          </p>
          <p className="leading-7">
            경쟁을 거치든 거치지 않든 계약 뒤의 규칙은 비슷하게 단단합니다. 계약을 지키겠다는 담보를 미리 맡기고, 늦으면 날마다 정해진 비율로 물고, 끝나면 정해진 날짜 안에 검사와 지급을 받습니다.
          </p>
          <p className="leading-7">
            지금은 공공에 파는 길이 하나가 아니라는 것과, 어느 길이든 숫자로 박힌 규칙이 따라온다는 것만 들고 가면 됩니다. 그 숫자가 누구 사이에서 오가는지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="public-procurement-flow" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 회사와 기관 사이로 서류, 담보, 결과물, 대금이 오갑니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 당사자는 넷입니다. 파는 회사, 돈을 쓰는 공공기관, 기관을 대신해 계약 절차를 맡기도 하는 정부의 계약 전담 기관, 회사 대신 담보 증서를 써 주는 보증 기관입니다.
          </p>
          <ol>
            <li>기관이 정부의 온라인 입찰 게시판에 무엇을 사려는지 공고합니다.</li>
            <li>회사는 제안서와 가격, 그리고 낙찰되면 계약하겠다는 담보 증서를 냅니다.</li>
            <li>계약할 때 끝까지 해내겠다는 담보를 다시 맡기고 일을 시작합니다.</li>
            <li>끝났다고 알리면 기관이 검사하고, 회사가 청구하면 대금이 나옵니다.</li>
            <li>대금을 받기 전에 고장을 고쳐 주겠다는 담보를 한 번 더 맡깁니다.</li>
          </ol>
          <p className="leading-7">
            담보가 세 번 나오는 이유는 회사가 약속을 깨는 자리가 세 군데이기 때문입니다. 낙찰되고도 계약을 안 하거나, 계약하고도 끝내지 못하거나, 넘긴 뒤 고장을 내버려 두는 자리입니다. 기관은 자리마다 받아 낼 돈을 미리 잡아 둡니다.
          </p>
          <p className="leading-7">
            경쟁 없는 계약은 이 그림에서 1번과 2번의 경쟁 부분이 빠질 뿐입니다. 담보와 검사, 지급의 뒷부분은 대체로 그대로 남습니다.
          </p>
          <p className="leading-7">
            큰 흐름은 여기까지입니다. 다음 절에서는 같은 회사가 크기가 다른 사업 셋을 만났을 때 각각 어느 길로 가는지 금액으로 나눕니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 1,800만 원과 8,000만 원과 5억 원은 다른 길로 갑니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            1절의 회사는 직원 25명인 소기업입니다(가정). 올해 공공 사업 기회가 셋 보입니다. 시청 홈페이지 개선 1,800만 원, 공공기관 데이터 화면 8,000만 원, 부처 업무 시스템 구축 5억 원입니다(모두 가정). 셋은 같은 길로 갈까요?
          </p>
        </div>
        <RouteChoiceViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            기준이 되는 금액은 기관이 발주 전에 잡은 예상 계약 금액인 추정가격입니다. 국가계약법 시행령은 물품과 용역의 추정가격이 2,000만 원 이하면 경쟁 없이 계약할 수 있게 합니다. 홈페이지 개선 1,800만 원은 이 선 아래라 회사 자격과 상관없이 이 길이 열립니다.
          </p>
          <p className="leading-7">
            2,000만 원을 넘으면 회사가 누구인지가 중요해집니다. 1억 원 이하 구간에서는 소기업과 소상공인, 여성기업, 장애인기업, 사회적기업 등과 경쟁 없이 계약할 수 있습니다. 소기업인 이 회사는 8,000만 원 사업도 이 길로 갈 수 있습니다.
          </p>
          <p className="leading-7">
            5,000만 원 이하에는 따로 열린 자리도 있습니다. 청년창업기업, 인구감소지역에 본점을 둔 기업, 국가 연구개발 사업의 연구 장비가 그렇습니다. 작은 회사와 지역을 키우려는 정책 목적이 금액 구간으로 들어간 것으로 읽힙니다(해석).
          </p>
          <p className="leading-7">
            5억 원 사업은 어느 금액 구간에도 들지 않으니 경쟁으로 갑니다. 소프트웨어 사업은 가격만 보는 대신 기술을 크게 평가하는 협상 방식이 우선이라, 이 회사는 먼저 기술 점수의 문턱을 넘어야 가격으로 겨룰 자격을 얻습니다.
          </p>
          <p className="leading-7">
            문턱은 기술 배점의 85%입니다. 이 사업의 기술 배점이 90점이라면(가정) 76.5점이 하한이고, 그 아래면 가격이 아무리 낮아도 협상 대상에서 빠집니다. 입찰할 때는 써 낸 금액의 5% 이상을 담보로 맡깁니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 세 사업의 길"
          question="같은 소기업이 1,800만 원, 8,000만 원, 5억 원 사업을 만나면 각각 어느 길로 가고, 5억 원 사업에서는 무엇을 넘어야 하나요?"
          scope="추정가격만으로 길을 나눕니다. 인증·지정 제품, 분할 발주, 사업별 참가 자격 제한은 넣지 않습니다."
          steps={[
            {
              label: "홈페이지 개선",
              expression: "1,800만 원 ≤ 2,000만 원",
              result: "경쟁 없이 계약 가능",
              reason: "시행령 제26조 제1항 제5호 가목2의 소액 구간이라 회사 자격을 묻지 않습니다.",
            },
            {
              label: "데이터 화면",
              expression: "2,000만 원 < 8,000만 원 ≤ 1억 원",
              result: "소기업이면 경쟁 없이 계약 가능",
              reason: "같은 호 가목3이 소기업·소상공인과의 물품·용역을 이 구간에 둡니다. 회사 자격 확인서가 필요합니다.",
            },
            {
              label: "업무 시스템 구축",
              expression: "5억 원 > 1억 원",
              result: "경쟁, 협상에 의한 계약",
              reason: "금액 구간 밖이고, 소프트웨어 진흥법 제49조가 협상 방식을 우선하게 합니다.",
            },
            {
              label: "협상 대상 하한",
              expression: "90점 × 85%",
              result: "76.5점",
              reason: "기술 점수가 배점의 85% 이상이어야 협상적격자가 됩니다. 90점 배점은 가정이고 별표 원문은 대조하지 못했습니다.",
            },
            {
              label: "입찰 담보",
              expression: "5억 원 × 5%",
              result: "2,500만 원",
              reason: "시행령 제37조 제1항이 입찰금액의 5% 이상을 입찰보증금으로 정합니다. 투찰 금액 5억 원은 가정입니다.",
            },
          ]}
          conclusion="작은 두 사업은 금액과 회사 자격만으로 경쟁 없는 길이 열리고, 5억 원 사업은 기술 문턱 76.5점을 넘은 뒤에야 가격으로 겨룹니다."
          caveats={[
            "사업 금액, 회사 규모, 기술 배점 90점, 투찰 금액은 계산을 보이려고 정한 값입니다(가정).",
            "기관이 경쟁 없는 길을 쓸 수 있다는 뜻이지 반드시 쓴다는 뜻은 아닙니다. 기관은 같은 금액에서도 경쟁을 고를 수 있습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            금액과 상관없이 열리는 길도 있습니다. 소프트웨어 품질 인증을 받은 제품, 우수 제품으로 지정된 제품, 혁신 제품, 정부가 선정한 클라우드 서비스는 인증이나 지정이 유효한 동안 경쟁 없이 계약할 근거가 됩니다. 4절에서 이 길이 왜 있는지 봅니다.
          </p>
          <p className="leading-7">
            이제 길 셋과 숫자 셋이 손에 있습니다. 공공 일이 대금을 늦게 주지 않아도 회사 현금은 담보와 검사 기간 동안 묶입니다. 그 간격은{" "}
            <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>과 같은 원리로 읽습니다. 다음 절은 계약부터 지급까지 규칙마다 이유를 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
