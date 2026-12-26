import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CONSTRUCTION_CRITICAL_PATH_SHORT } from "./viz/path.shorts";
import { WAIT_HEAD_SHORT } from "./viz/wait.shorts";
import { FIVE_HEAD_SHORT } from "./viz/five.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 ../dc-construction-commissioning.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 건물은 끝났는데 전기실에 넣을 변압기가 오지 않았다면</h2>
        <ShortExplainer spec={WAIT_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            골조도 올라가고 배관도 다 들어가 공사 현장이 거의 끝나 보이는데, 정작 전기실 한 칸이 비어 있다고 가정해 보자. 전기를 받는 변압기가 아직 공장에서 오는 중이라면 건물이 아무리 완성돼도 불은 켜지지 않는다.
          </p>
          <p className="leading-7">
            데이터센터 공사는 건물을 짓는 일이면서, 건물보다 늦게 도착할 수 있는 장비를 언제 주문하느냐를 정하는 일이기도 하다. 52개 시장을 조사한 한 건설 컨설팅 업체의 2025년 설문에서 응답자의 48%가 일정을 가장 크게 막는 것으로 전력 확보를 꼽았고, 대표 인터뷰는 계통 연결의 긴 대기를 주된 제약이라고 말한다.
          </p>
          <p className="leading-7">
            그래서 공사를 인허가, 설계, 장비 발주, 시공, 시운전의 다섯 칸으로 나누고, 어느 칸이 전체 일정을 정하는지부터 가정한 달력으로 세어 보자. 이어서 시운전 다섯 단계가 각각 무엇을 증명하는지와 건설비 숫자를 읽는 법을 보고, 공개 자료로 아직 알 수 없는 것은 끝에 따로 적는다. 전기를 받는 일정은 <Link to="/cs/gpu/dc-grid-impact-assessment-korea#calendar">전력계통영향평가와 전기를 받는 일정</Link>에서 이미 따라가 봤으니 여기서는 건물 쪽 공사를 본다.
          </p>
        </div>
        <ContentBoundary article="dc-construction-commissioning" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 인허가에서 가동까지, 다섯 칸을 한 줄로 놓으면</h2>
        <ShortExplainer spec={FIVE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            현장에서 하는 일을 순서대로 적으면 부지와 전력 확보, 인허가, 설계, 골조, 전기와 기계 설비, 시운전, 인도다. 다섯 칸으로 묶으면 인허가, 설계, 장비 발주, 시공, 시운전인데, 칸마다 앞 칸이 끝나야 시작하는 일과 겹쳐 돌릴 수 있는 일이 섞여 있다.
          </p>
          <p className="leading-7">
            겹쳐 돌릴 수 있는 쪽은 설계와 인허가의 뒷부분, 그리고 골조와 설비 설치다. 반대로 겹칠 수 없는 쪽은 시운전인데, 전기와 냉각이 설치되어 연결돼야 시작할 수 있고 장비가 없으면 아예 시작하지 못한다. 그래서 변압기, 발전기, 스위치기어, 냉동기는 설계가 끝나기도 전에 주문하는 것이 현장의 관행이다.
          </p>
          <p className="leading-7">
            한국에서 이 첫 칸이 어떻게 풀리는지, 즉 건축 인허가와 전기 신청이 어떻게 얽히는지는 <Link to="/cs/gpu/dc-ai-build-korea-map">한국에서 AI 데이터센터 짓기</Link>가 지도로 보여 주니 인허가 절차를 조문 단위로 다시 정리하지는 않는다. 대신 어느 칸이 가장 늦어질 수 있는지를 숫자 하나로 따라가 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 변압기 납기가 24개월이면 24개월 공사가 34개월이 된다</h2>
        <ShortExplainer spec={CONSTRUCTION_CRITICAL_PATH_SHORT} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            아래 달력은 모두 설명용 가정이다. 공개 자료에는 변압기 납기를 몇 주나 몇 달로 단정한 1차 수치가 없었고 한 시장 분석 업체는 납기가 늘고 있다고만 적었으니, 24개월은 가정한 값이다. 결론이 아니라 "이 값이면 어떻게 되는가"를 보는 장치로 읽으면 된다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 변압기가 줄기가 되는 일정"
          question="건물이 20개월에 끝나는데 변압기 납기가 24개월이면 가동은 언제이고, 발주를 당기면 얼마나 줄어들까?"
          scope="모든 달력은 설명용 가정이다. 골조 6~16개월, 설비 설치 12~20개월, 변압기 발주 4개월째, 도착 뒤 결선 2개월, 시운전 4개월로 두고 다른 장비의 납기는 따지지 않는다. 전력계통 영향평가 글의 달력(공사 24개월, 시운전 3개월)과는 따로 둔 가정이다."
          steps={[
            { label: "건물 쪽 기준 일정", expression: "20 + 4", result: "24개월", reason: "설비 설치가 20개월에 끝나고 시운전 4개월이 이어지는, 변압기가 제때 왔을 때의 일정." },
            { label: "변압기 도착", expression: "4 + 24", result: "28개월째", reason: "4개월째에 주문해 납기 24개월을 기다린다." },
            { label: "건물이 기다리는 시간", expression: "28 − 20", result: "8개월", reason: "건물이 20개월에 끝난 뒤 전기를 넣을 수 없는 구간이다." },
            { label: "가동 시점", expression: "28 + 2 + 4", result: "34개월", reason: "도착 뒤 결선 2개월과 시운전 4개월이 차례로 뒤따라 기준 24개월보다 10개월 늦다." },
            { label: "발주를 0개월로 당기면", expression: "0 + 24 + 2 + 4", result: "30개월", reason: "도착이 24개월째가 되어 34개월에서 4개월이 줄어든다." },
          ]}
          conclusion="가장 늦게 오는 장비의 납기가 전체 일정을 정한다. 그러니 가동일을 더 크게 움직이는 것은 건물을 빨리 짓는 일보다 장비를 언제 주문하느냐다."
          caveats={[
            "납기 24개월과 결선·시운전 기간은 설명용 가정이며 공개 1차 자료로 확인한 값이 아니다.",
            "실제 현장에서는 장비마다 납기가 따로라 가장 늦은 하나가 줄기가 되고, 그 하나는 계속 바뀔 수 있다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            건물이 일찍 끝나도 장비가 늦으면 소용이 없다. 설계가 끝나기를 기다리지 않고 4개월 일찍 주문하면 그만큼이 가동일에서 그대로 빠지는데, 주문을 앞당기려면 설계가 끝나기 전에 장비 사양부터 정해야 한다. 그 사양을 고정하는 일이 곧 설계의 첫 결정이 되는 셈이다.
          </p>
        </div>
      </section>
    </>
  );
}
