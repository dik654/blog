import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../../world-systems/FlowRail";
import NumericPath from "../../world-systems/NumericPath";
import PromotionGapViz from "./viz/PromotionGapViz";
import SingleAxisViz from "./viz/SingleAxisViz";
import { BLACK_BOX_SHORT, OVERVIEW_SHORT } from "./viz/sections.shorts";

export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 승진율 두 개로는 보이지 않는 경험</h2>
        <div className="mb-8"><ShortExplainer spec={OVERVIEW_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            승진 심사를 받은 100명 가운데 여성은 40명 중 8명, 남성은 60명 중 18명이 승진했다고 해 보자. 승진율은 각각 20%와 30%다. 그러나 부서·인종·장애·돌봄 시간에 따라 후보가 어디에 배치됐는지까지 따라가지 않으면 이 차이가 어디서 왔는지는 알 수 없다.
          </p>
          <p className="text-lg leading-8">
            페미니즘 철학이 바꾼 것은 여성도 기존의 보편 원칙에 넣어 달라는 요구보다 넓다. 누가 지식의 주체로 인정받는가, 돌봄과 의존은 왜 사적인 일로 밀려났는가, 성별은 인종·계급과 어떻게 얽혀 제도를 만드는가 하는 물음이 모두 철학의 문제가 됐다.
          </p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          그러니 100명의 장부는 성별·인종·돌봄 조건을 한자리에 놓고 읽어야 한다.
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 승진 결과 뒤에서 열어 볼 네 조건</h2>
        <div className="mb-8"><ShortExplainer spec={BLACK_BOX_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            평가 항목을 무엇으로 두고 결정을 누가 내릴지는 규칙이 정한다. 같은 사무실에서도 어떤 위험을 겪고 어떤 정보를 얻는지는 사회적 위치에 따라 달라진다. 돌봄과 감정 노동은 성과표 밖에서 조직을 떠받치는데, 정작 맡은 사람에게는 경력 공백이라는 비용으로 돌아올 수 있다.
          </p>
        </div>
        <SingleAxisViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            교차 권력은 성별·인종·계급·장애에 점수를 따로 매겨 더한 값이 아니다. 흑인 여성처럼 두 분류가 만나는 자리에 있는 사람은 어느 한 집단의 대표 사례와도 맞지 않을 수 있고, 그래서 법과 통계에서 사라지는 구조가 생긴다. 교차 권력이라는 말은 바로 그 구조를 가리키는 셈이다.
          </p>
        </div>
        <FlowRail
          title="승진 격차를 페미니즘 철학으로 조사하는 순서"
          steps={[
            { actor: "평균", movement: "여성 20%와 남성 30%의 차이를 확인한다.", receives: "10%p 차이" },
            { actor: "위치와 노동", movement: "부서·돌봄·보이지 않는 업무를 다시 넣는다.", receives: "빠진 경로" },
            { actor: "교차 권력", movement: "단일 축에서 사라진 집단과 결정 권한을 본다.", receives: "제도 수정" },
          ]}
        />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          마지막에 찍힌 승진 결과만 볼 것이 아니라 그 조건이 만들어진 경로를 거슬러 올라가야 한다.
        </p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 20%와 30%라는 평균 아래를 다시 열면</h2>
        <PromotionGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            이번에는 여성 40명과 남성 60명을 인종·부서·돌봄 책임으로 한 번 더 나눴다고 해 보자. 그러면 10%포인트라는 전체 평균 차이가 특정 부서에 배치된 탓인지, 같은 부서 안에서 받은 평가 탓인지, 후보가 되기도 전에 빠져나간 탓인지를 단계별로 따질 수 있다.
          </p>
          <p className="leading-8">
            물론 이 숫자는 실제 기업 통계가 아니고 분석 순서를 보이려고 만든 예다. 집단을 잘게 쪼개다 보면 표본이 무의미해질 수 있고, 반대로 한 범주로 뭉치면 내부 차이가 가려진다. 정성 기록과 제도가 지나온 경로를 숫자와 함께 봐야 하는 까닭이다.
          </p>
        </div>
        <NumericPath
          title="승진 심사 100명의 첫 장부"
          steps={[
            { label: "여성", value: "40명 중 8명", detail: "설명용 승진율은 20%다." },
            { label: "남성", value: "60명 중 18명", detail: "설명용 승진율은 30%다." },
            { label: "첫 차이", value: "10%p", detail: "원인이 아니라 더 조사할 신호다." },
            { label: "다시 열기", value: "부서·인종·돌봄", detail: "후보 형성과 교차 집단을 함께 본다." },
          ]}
        />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          성별이라는 축 하나만으로는 보이지 않던 차이를 이렇게 찾아 나간다.
        </p>
      </section>
    </>
  );
}
