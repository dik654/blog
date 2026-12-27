import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../../world-systems/FlowRail";
import NumericPath from "../../world-systems/NumericPath";
import BudgetShiftViz from "./viz/BudgetShiftViz";
import { OVERVIEW_SHORT, BLACK_BOX_SHORT } from "./viz/sections.shorts";

export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 예산 100을 둘러싼 전국시대의 논쟁</h2>
        <div className="mb-8"><ShortExplainer spec={OVERVIEW_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            한 나라가 쓸 수 있는 예산이 100이고, 군비 50, 흉년 구제 20, 큰 의례 20, 행정 10으로 나눠 두었다고 해 보자. 국경을 지키고 백성을 먹이면서 전통의 질서와 관리의 통제까지 바라지만 돈은 늘지 않는다.
          </p>
          <p className="text-lg leading-8">
            전국시대(戰國, Zhanguo)는 Stanford 철학백과 「Legalism in Chinese Philosophy」 항목의 표기로 기원전 453~221년이며, 221년 진(秦)의 통일로 끝난다. 시작 연도는 서술마다 조금 다르게 잡힌다.
          </p>
          <p className="text-lg leading-8">
            이 시기 중국의 여러 사상가는 이 장부에서 무엇을 먼저 줄이고 어떤 기준을 세울지를 두고 다르게 답했다. 유가는 관계와 덕을, 묵가는 널리 미치는 이익과 해악을 앞세웠고, 도가 계열은 이름과 과도한 개입을 따졌으며, 법가라고 묶인 흐름은 표준·직책·상벌에 힘을 실었다.
          </p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          그래서 전국시대의 경쟁은 추상적인 사상보다 통치의 선택에서 먼저 읽기 시작한다.
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 평화를 원해도 셈이 갈리는 이유</h2>
        <div className="mb-8"><ShortExplainer spec={BLACK_BOX_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            평화를 바라는 마음이 같아도 무엇을 좋은 결과로 셀지에서 벌써 길이 갈린다. 백성의 생계, 가족과 정치의 역할, 전쟁 억제, 국가의 생존, 욕망을 줄이는 삶 가운데 어느 것을 앞에 둘 것인가?
          </p>
          <p className="leading-8">
            사람이 교육과 모범으로 달라질 수 있는지, 이익을 좇는 행동은 제도로 돌려세워야 하는지도 다툼거리였다. 이때 사상은 마음속 의견에 머물지 않고 인재 선발과 명령 보고, 의례, 세금과 전쟁을 설계하는 언어가 된다.
          </p>
        </div>
        <FlowRail
          title="전국시대 정책 논쟁을 읽는 순서"
          steps={[{"actor": "한정된 예산", "movement": "군비·구제·의례·행정에 드는 비용을 적는다.", "receives": "배분 100"}, {"actor": "경쟁 기준", "movement": "관계·공익·무위·표준으로 같은 선택을 평가한다.", "receives": "서로 다른 처방"}, {"actor": "집행과 권력", "movement": "결과와 행정의 정확성, 통치 목적을 나눠 본다.", "receives": "반례와 수정"}]}
        />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          학파 이름은 정책 처방과 이어 놓아야 무엇이 다른지 보인다.
        </p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 군비 50과 의례 20을 줄이면 구제비는 얼마나 늘까</h2>
        <BudgetShiftViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            설명용으로 군비를 50에서 35로, 큰 의례를 20에서 10으로 줄이면 25가 남는다. 여기서 20을 구제에 더해 40으로 만들고 나머지 5를 행정에 보태 15로 만들면 합계는 다시 100이다.
          </p>
          <p className="leading-8">
            묵가의 절용(쓰임을 아낌)·비공(공격 전쟁 반대) 관점에서는 공격 전쟁과 지나친 장례·음악이 백성에게 지우는 비용을 물을 수 있다. 유가라면 의례를 줄였을 때 욕망과 역할을 조정하던 기능을 잃는다고 반론할 수 있고, 법가 흐름은 구제의 선의보다 명확한 집행과 군사 경쟁의 현실부터 볼 수 있다.
          </p>
        </div>
        <NumericPath
          title="전쟁 중인 나라의 설명용 예산 100"
          steps={[{"label": "기존", "value": "군비50·구제20", "detail": "의례20·행정10을 더해 100이다."}, {"label": "줄인 몫", "value": "군비−15·의례−10", "detail": "25를 다른 용도로 옮긴다."}, {"label": "새 배분", "value": "구제40·행정15", "detail": "군비35·의례10과 합쳐 100이다."}, {"label": "검사", "value": "결과+권력", "detail": "효용과 집행, 목적의 정당성을 함께 본다."}]}
        />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          묵가의 비판과 다른 전통의 반론이 이렇게 한 장부 위에 놓인다.
        </p>
      </section>
    </>
  );
}
