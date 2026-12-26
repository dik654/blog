import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RULES_SHORT } from "./viz/rules.shorts";
import { DCO_BASELINE_SHORT, DCO_TEXAS_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(korea-baseline) → 3(texas). 숫자는 ../dc-overseas-grid-rules.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 대형 센터가 어디서 신청하느냐에 따라 받는 질문이 다르다</h2>
        <ShortExplainer spec={RULES_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            센터를 지으려는 쪽에서 보면 한국의 신청서는 &quot;이 변전소가 받쳐 주나&quot;를 묻는 서류에서 시작하지만, 텍사스에서는 보증금을 내라는 요구를 받고 아일랜드에서는 자기 발전기를 가져오라는 요구를 받는다. 같은 문제를 어디서 자르느냐가 나라마다 다른 셈이다.
          </p>
          <p className="leading-7">
            그래서 미국과 아일랜드, 싱가포르, 일본이 대형 부하를 연결하는 방법을 공개된 규정과 정부 문서에서 확인한 만큼만 비교한다. 조항 번호와 날짜는 규제기관이나 정부 사이트에서 직접 연 것만 단정하고, 해설 기사나 법무법인 글로만 본 것은 2차라고 적는다.
          </p>
          <p className="leading-7">
            한국의 규칙은 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가 글</Link>이, 한국 사업이 실제로 이 규칙을 지나는 모습은 <Link to="/cs/gpu/dc-korea-project-status-2026">사업 현황 글</Link>이 다룬다. 여기서는 규칙의 모양만 나라별로 놓고 한국과 닮은 점과 다른 점을 마지막에 정리한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            위 그림에서 센터와 계통은 모든 장면에서 같은 자리에 있고, 아래 두 칸만 바뀐다. 텍사스는 신청서에 비용을 얹고, PJM은 서비스 메뉴를 만들고, 아일랜드는 발전기를 동반하게 하고, 싱가포르는 총량을 배분하고, 일본은 빈 자리를 공개한다.
          </p>
        </div>
        <ContentBoundary article="dc-overseas-grid-rules" />
      </section>

      <section id="korea-baseline" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 비교하기 전에 한국의 기준선부터</h2>
        <ShortExplainer spec={DCO_BASELINE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            한국에서 10MW를 넘는 전기를 받으려면 한전의 기술검토 회신을 붙여 기후에너지환경부에 평가서를 내고, 통보서를 받아야 전기 사용을 신청할 수 있다. 수도권 데이터센터의 통과선은 75점이고, 점수와 상관없이 변전소의 변압기 부하율이 넘치면 떨어진다(조문은 평가 글에서 직접 확인).
          </p>
          <p className="leading-7">
            요점은 한국의 장치가 &quot;이 사업이 지금 있는 계통에 붙을 수 있는가&quot;를 사전에 판정하는 심사라는 점이다. 한국 조문은 여기서 다시 읽지 않고 평가 글의 확인 범위를 가져왔으니 항목별 세부는 그 글에서 보면 된다.
          </p>
          <p className="leading-7">
            이 기준선에 놓고 보면 다른 나라의 규칙은 (이 글의 분류로) 신청서를 거르는 문턱을 올리는 나라(텍사스), 붙는 쪽이 설비를 가져오게 하는 나라(PJM의 일부, 아일랜드), 총량이나 빈 자리를 정부가 직접 다루는 나라(싱가포르, 일본)의 세 갈래로 나뉜다.
          </p>
        </div>
      </section>

      <section id="texas" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 텍사스: 신청서가 쌓이지 않도록 문턱에 비용을 단다</h2>
        <ShortExplainer spec={DCO_TEXAS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            텍사스 상원 법안 6호(SB 6)는 2025년 6월 20일 주지사가 서명해 곧바로 효력이 생겼다(주 의회 사이트의 이력 확인). 법은 규제기관이 대형 부하의 접속 기준을 정하게 하고 그 문턱을 75MW로 두라고 쓰며, 더 낮춰야 한다고 규제기관이 판단하면 낮출 수 있다고 덧붙였다.
          </p>
          <p className="leading-7">
            기준에 들어가는 것은 신청서에 붙는 서류와 돈이다. 부지를 소유하거나 임차했다는 증명, 메가와트당 얼마로 정하는 보증, 같은 용도로 비슷한 요청을 다른 곳에도 냈는지 밝히는 공개, 초기 송전 검토에 붙는 최소 10만 달러의 정액 수수료가 있다(법안문 요약 도구로 읽었고 조항 번호는 제37.0561조다).
          </p>
          <p className="leading-7">
            비상 때의 규칙도 있다. 법은 현장 수요의 절반 이상을 감당하는 비상 발전이 있는지 밝히게 하고, 시장 서비스를 다 쓴 뒤에도 부족하면 계통 운영자가 비상 발전을 가동하거나 부하를 줄이라고 지시할 수 있게 했으며, 수요 감축 서비스 발동에는 24시간 전 통지가 따른다.
          </p>
          <p className="leading-7">
            발전소와 부하가 한 지점에 붙는 공동 입지는 따로 심사한다. 독립 운영 기관이 필요한 정보를 받은 뒤 120일 안에 검토를 마치고, 규제 위원회는 결과를 받은 뒤 60일 안에 결정해야 해서 합치면 최대 180일이다. 이 기한이 어떤 신청에 적용되는지는 법안문의 해당 조항(제39.169조)을 더 읽어야 정확하다.
          </p>
          <p className="leading-7">
            정리하면 텍사스는 센터가 자리를 잡아 두는 신청을 하기 전에 돈과 서류로 진지함을 보이게 하고, 비상 때는 센터가 스스로 발전하거나 줄이는 책임을 지게 한 규칙이다. 한국과 겹치는 부분은 8절에서 나란히 놓는다.
          </p>
        </div>
      </section>
    </>
  );
}
