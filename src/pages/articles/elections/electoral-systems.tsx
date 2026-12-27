import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOUNDARY_FLOW } from "./electoral-systems/viz/boundary.shorts";
import { PLURALITY_FLOW } from "./electoral-systems/viz/plurality.shorts";
import ElectoralSystemsViz from "./electoral-systems/viz/ElectoralSystemsViz";
import DivisorViz from "./electoral-systems/viz/DivisorViz";
import DivisorCompareViz from "./electoral-systems/viz/DivisorCompareViz";
import LsqSquaresViz from "./electoral-systems/viz/LsqSquaresViz";
import MixedSeatsViz from "./electoral-systems/viz/MixedSeatsViz";
import SeatRoomViz from "./electoral-systems/viz/SeatRoomViz";
import SurplusVotesViz from "./electoral-systems/viz/SurplusVotesViz";
import ThresholdViz from "./electoral-systems/viz/ThresholdViz";

/**
 * 표를 의석으로 바꾸는 규칙이 결과를 정한다
 *
 * 4편이 의석 분포를 주어진 것으로 두고 계산했으니, 그 의석이 어디서 오는지를
 * 받는다. 선거구에서 나눌 의석 수와 그 의석을 배분하는 규칙이 함께 결과를
 * 만든다는 것을 축으로 삼고, 집계 규칙 자체의 한계는 다음 글이 소유한다.
 */
export default function ElectoralSystemsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          표는 그대로인데 의석만 바뀐다
        </h2>

        <ElectoralSystemsViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글에서는 의석 분포에 따라 정당의 협상력과 정부 구성이 어떻게
            달라지는지 살펴봤는데, 그 의석 분포는 어디에서 오는 것일까? 유권자가
            던진 표가 같아도 표를 세고 의석을 나누는 규칙에 따라 결과가 달라진다.
          </p>

          <p className="leading-7">
            선거 규칙은 표를 의석으로 그대로 옮기는 통로가 아닌 셈이다. 위 그림의
            한 정당은 44퍼센트의 표로 아홉 석을 모두 얻지만, 비례로 나누면 네 석, 선거구 경계만 다시 그으면 세 석만 얻는다. 계산이 틀리거나 표가 조작된 것이 아니라,
            어떤 표를 의석으로 인정하고 남는 몫을 어떻게 나눌지 정한 규칙이 다른
            것이다.
          </p>
        </div>

        <ContentBoundary article="electoral-systems" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            그렇다면{" "}
            <strong>
              표를 의석으로 바꾸는 규칙은 무엇을 정하고, 그 대가로 무엇을 버릴까?
            </strong>{" "}
            한 선거구에서 몇 명을 뽑고 당선자를 어떻게 가리는지에서 출발해, 1등이
            의석을 가져가는 방식과 득표율에 맞춰 나누는 방식을 견주고 그 차이를
            수로 잰 다음, 둘을 섞으면 무엇이 달라지는지까지 따라가 보자.
          </p>

          <p className="leading-7">
            다만 어떤 집계 규칙을 골라도 피할 수 없는 한계는 여기서 다루지 않고,
            다음 글인{" "}
            <Link to="/politics/elections/voting-paradoxes">
              다수결의 역설
            </Link>
            에서 이어 간다.
          </p>
        </div>
      </section>

      <section id="district-magnitude" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          한 선거구에서 몇 명을 뽑느냐가 왜 중요할까
        </h2>

        <SeatRoomViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            선거 제도는 네 가지를 골라 만든다. 한 선거구에서 몇 사람을 뽑을지와
            당선자를 어떻게 가릴지를 정해야 하고, 의석 배분에 참여할 최소 득표율과
            유권자가 후보와 정당 가운데 무엇을 고를지도 결과를 흔든다.
          </p>

          <p className="leading-7">
            가장 먼저 걸리는 것은 뽑는 사람의 수인데, 이 수가 의석을 나눌 수 있는
            범위를 정한다. 한 명만 뽑으면 한 자리를 여러 정당에 나눠 줄 수 없지만
            열 명을 뽑으면 나눌 여지가 생긴다. 누가 몇 석을 받는지는 그다음에
            적용하는 배분 규칙의 몫이다.
          </p>

          <p className="leading-7">
            가령 열 석을 득표율에 비례해 나누면 10퍼센트 안팎을 받은 정당도 한 석을
            얻을 가능성이 생긴다. 그러나 열 석을 모두 1등 정당에 주는 정당 블록
            투표라면 선거구가 커져도 결과는 비례에 가까워지지 않는다. 선거구 크기가
            나눌 여지를 만들면 배분 공식이 그 안에서 실제 결과를 정하는 셈이다.
          </p>
        </div>

        <ThresholdViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            봉쇄조항은 어떤 정당이 배분에 참여할 수 있는지를 먼저 가리고, 투표
            방식은 유권자가 정당과 후보 가운데 무엇을 고르는지를 바꾼다. 그러니 네
            선택 가운데 하나만 보고는 결과를 예측할 수 없다.
          </p>
        </div>

        <TermBreakdown
          title="선거 결과를 함께 만드는 네 가지 선택"
          items={[
            {
              term: "선거구 크기",
              description:
                "한 선거구에서 뽑는 사람의 수다. 한 자리인지 여러 자리인지에 따라 의석을 여러 정당에 나눌 수 있는 범위가 달라진다.",
              example:
                "한 명만 뽑으면 한 자리를 쪼갤 수 없다. 열 명을 비례 방식으로 나누면 10퍼센트 안팎의 정당에도 한 자리가 돌아갈 가능성이 생긴다.",
              boundary:
                "비례 배분에서는 선거구가 클수록 대체로 비례성이 높아지지만, 여러 자리를 1등이 모두 가져가는 블록 투표에서는 반대 결과도 난다. 크기만으로는 비례성을 보장할 수 없다.",
            },
            {
              term: "당선 결정 방식",
              description:
                "표를 의석으로 바꾸는 계산 규칙이다. 1등만 가져가는 방식과 몫을 나누는 방식에서 크게 갈린다.",
              example:
                "같은 득표를 단순다수로 세면 한 당이 전부 가져가고, 몫으로 나누면 여러 당에 흩어진다.",
              boundary:
                "한 자리만 뽑으면 의석률을 여러 정당에 나눌 수는 없다. 다만 어느 후보를 승자로 정하는지는 단순다수·결선·선호 이전 같은 규칙에 따라 달라질 수 있다.",
            },
            {
              term: "봉쇄조항",
              description:
                "의석 배분에 참여하려면 넘어야 하는 최소 득표율이나 최소 지역구 의석 수다.",
              example:
                "전국 득표 3퍼센트를 넘지 못한 정당을 배분에서 빼도 그 표가 다른 정당으로 직접 옮겨가지는 않는다. 남은 정당끼리 의석을 나누니 그들의 상대 몫이 커진다.",
              boundary:
                "정당이 너무 잘게 쪼개지는 것을 막는 장치다. 하지만 문턱 바로 아래의 표는 통째로 빠지므로 불비례를 오히려 키울 수 있다.",
            },
            {
              term: "투표 방식",
              description:
                "유권자가 투표용지에서 후보와 정당 가운데 무엇을 고르는지 정하는 규칙이다.",
            },
          ]}
        />

        <CitationBlock
          source="International IDEA · Electoral System Design: The New International IDEA Handbook"
          citeKey={1}
          href="https://www.idea.int/sites/default/files/publications/electoral-system-design-the-new-international-idea-handbook.pdf"
        >
          International IDEA는 선거 공식과 선거구 크기를 서로 다른 핵심 변수로
          구분한다. 한 자리를 여러 정당에 나눌 수 없으니 비례대표에는 복수 의석
          선거구가 필요하고, 비례 배분 안에서는 선거구가 클수록 대체로 비례성이
          높아진다. 하지만 블록 투표와 정당 블록 투표에서는 선거구가 커질수록
          오히려 비례성이 낮아질 수 있다. 선거구 크기가 의석을 나눌 수 있는 범위를
          정하면 배분 공식이 그 안에서 실제 결과를 만든다.
        </CitationBlock>
      </section>

      <section id="plurality" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1등만 뽑으면 어떤 표가 사라질까
        </h2>

        <ShortExplainer spec={PLURALITY_FLOW} />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            한 선거구에서 한 명만 뽑아 1등에게 의석을 주는 방식은 단순한 대신 많은
            표를 결과에서 뺀다. 첫 그림의 예에서는 44퍼센트를 얻은 정당이 아홉 석을
            모두 가져가고, 41퍼센트와 15퍼센트를 얻은 정당은 한 석도 받지 못한다.
          </p>

          <p className="leading-7">
            이렇게 표를 빼는 데에도 이유는 있다. 한 정당이 실제 득표율보다 많은
            의석을 얻으면 단독 과반이 생길 가능성이 커지는데, 앞 글에서 봤듯 단독
            과반은 연립 협상과 거부권자를 줄여 정부가 더 빨리 결정하도록 돕는다.
            그 값으로 많은 표가 의석으로 이어지지 않는다.
          </p>

          <p className="leading-7">
            규칙은 유권자의 선택에도 손을 뻗는다. 이길 가능성이 작은 후보에게 던진
            표가 의석이 되지 않을 것 같으면 당선 가능성이 큰 후보에게 표를 옮길 수
            있다. 계산 규칙이 표를 빼는 효과에 그 사실을 아는 유권자가 선택을 바꾸는
            효과가 겹치면서, 다수제에서는 정당 수가 줄어드는 경향이 나타난다.
          </p>

          <p className="leading-7">
            다만 경향이지 법칙은 아니다. 지지가 특정 지역에 몰린 정당은 전국 득표가
            작아도 그 지역에서 계속 1등을 하므로 사라지지 않는다. 표가 어디에 몰려
            있는지가 결과를 얼마나 크게 바꾸는지는 경계를 다시 그어 보면 드러난다.
          </p>
        </div>

        <div id="districting" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            같은 표에 선거구 경계만 다시 그으면
          </h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              첫 그림의 마지막 장면은 선거구 경계만 바꾼 실험이었다. 전국 득표는
              44·41·15로 같고 계산 규칙과 유권자도 그대로인데, 아홉 석을 모두 얻던
              정당의 의석이 세 석으로 줄어든다.
            </p>
          </div>

          <SurplusVotesViz />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              다수제에서 이기는 데 필요한 것은 큰 표차가 아니라 1등이기 때문이다.
              어느 선거구에서 90 대 5로 이겨도 한 석이고 다른 선거구에서 59 대 21로
              이겨도 한 석이다. 첫 선거구에서는 이기는 데 쓰고 남은 표가 더 많으니,
              표가 한곳에 몰린 쪽이 손해를 본다.
            </p>

            <p className="leading-7">
              이 성질을 일부러 이용하면 선거구 경계가 정치적 도구가 된다. 상대
              지지자를 몇 개 선거구에 몰아넣으면 승리에 쓰고 남는 표가 많아지고,
              반대로 여러 선거구에 잘게 흩으면 어디에서도 1등을 하지 못하게 만들 수
              있다. 어느 쪽이든 득표수는 그대로인데 의석만 달라진다.
            </p>

            <p className="leading-7">
              그래서 다수제를 쓰는 곳에서는 경계를 누가 긋는가도 제도의 일부가
              된다. 선거 규칙만큼 지도를 그리는 일도 결과를 움직이므로, 지도를
              그리는 쪽이 중립적인지는 따로 따져야 한다.
            </p>
          </div>
        </div>
      </section>

      <section id="proportional" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          의석은 쪼갤 수 없는데 어떻게 비례해 나눌까
        </h2>

        <DivisorViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            반대쪽에는 여러 의석을 득표율에 맞춰 나누는 방식이 있다. 그런데 의석은
            소수점 단위로 쪼갤 수 없어서, 44퍼센트에 9석을 곱해 3.96석이 나와도
            0.96석만 따로 떼어 줄 방법은 없다.
          </p>

          <p className="leading-7">
            그래서 비례대표제 안에서도 소수점 이하의 몫을 처리하는 방법이 여러
            갈래로 나뉜다. 널리 쓰이는 한 방식은 각 정당의 표를 1, 2, 3으로 차례로
            나눠 몫을 구한 뒤, 그 몫을 큰 순서로 세워 의석 수만큼 고른다.
          </p>

          <p className="leading-7">
            의석을 받은 정당은 다음 계산에서 더 큰 수로 표를 나누니 몫이 줄어들고,
            충분히 작아지면 아직 의석을 받지 못한 정당에도 차례가 온다. 위 그림이
            보인 순서를 절차로 적으면 아래와 같다.
          </p>
        </div>

        <AlgorithmBlock
          title="몫을 큰 순서로 세워 의석을 하나씩 나누는 절차"
          input={[
            "각 정당의 득표수",
            "나눌 의석 수",
            "봉쇄조항이 있다면 그 문턱",
          ]}
          steps={[
            {
              code: "봉쇄조항을 넘지 못한 정당을 먼저 배분 대상에서 제외한다.",
              note: "제외된 표가 다른 정당으로 직접 넘어가지는 않는다. 그 표를 계산에서 빼고 남은 정당끼리 의석을 나누므로 남은 정당의 상대 몫이 커진다.",
            },
            {
              code: "각 정당의 득표를 1, 2, 3, … 으로 나눈 몫을 모두 구한다.",
              note: "나누는 수는 그 정당이 이미 받은 의석 수에 1을 더한 값이다. 의석을 많이 받을수록 다음 몫이 작아진다.",
            },
            {
              code: "모든 몫을 큰 순서로 한 줄로 세운다.",
              note: "정당별로 따로 세우지 않고 전부 섞어 한 줄로 만든다. 이 줄이 곧 의석을 가져가는 순서다.",
            },
            {
              code: "앞에서부터 나눌 의석 수만큼 끊고, 각 몫의 주인에게 의석을 하나씩 준다.",
              note: "끊는 자리 바로 뒤에 있던 몫은 의석으로 바뀌지 못하는데, 그 몫이 누구 것인지에서 제도의 성격이 드러난다.",
            },
            {
              code: "나누는 수를 1, 3, 5, … 로 바꾸면 다른 방식이 된다.",
              note: "첫 몫은 두 방식 모두 득표를 1로 나누고, 차이는 한 석을 받은 뒤부터 생긴다. 다음 몫을 2가 아니라 3으로 나누니 이미 의석을 받은 정당의 몫이 더 크게 줄어, 경계 의석이 작은 정당으로 갈 가능성이 커진다.",
            },
          ]}
          output="각 정당이 가져가는 의석 수와 마지막 의석 바로 다음 순위의 몫"
        />

        <DivisorCompareViz />

        <CitationBlock
          source="European Parliamentary Research Service · Understanding the d’Hondt method (2024)"
          citeKey={2}
          href="https://www.europarl.europa.eu/RegData/etudes/BRIE/2024/762352/EPRS_BRI%282024%29762352_EN.pdf"
        >
          EPRS는 D’Hondt를 제수를 쓰는 최고평균 방식으로 분류한다. 각 정당의
          득표를 이미 받은 의석 수에 1을 더한 값으로 나누고, 매 차례 가장 큰 몫을
          가진 정당이 다음 의석을 받는다. 396·369·135표에 이 절차를 아홉 번
          적용하면 4·4·1석이 된다. 같은 자료는 D’Hondt가 Sainte-Laguë보다 득표가
          큰 정당에 유리한 경향이 있다고 설명하며, 의석을 정수로 나눠야 하므로
          어떤 배분 방식에서도 일정한 불비례가 남는다고 덧붙인다.
        </CitationBlock>
      </section>

      <section id="disproportionality" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          득표율과 의석률은 얼마나 어긋났을까
        </h2>

        <LsqSquaresViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            지금까지 말로 견준 두 제도의 차이도, 각 정당의 득표율과 의석률이 얼마나
            어긋났는지 계산하면 같은 기준으로 크기를 잴 수 있다.
          </p>

          <p className="leading-7">
            각 정당의 득표율에서 의석률을 빼면 어긋난 정도가 나온다. 그런데 이 차이를
            그대로 더하면 남는 쪽과 모자라는 쪽이 서로 지워져 언제나 0이 되므로,
            부호가 달라도 크기가 남도록 각 값을 제곱해서 더한다.
          </p>

          <p className="leading-7">
            제곱에는 효과가 하나 더 있어서 큰 어긋남에 더 큰 가중치가 붙는다. 여러
            정당이 조금씩 손해 본 경우와 한 정당이 크게 손해 본 경우를 다르게
            계산하려는 선택이다.
          </p>
        </div>

        <ExplainedFormula
          question="어떤 제도에서 득표율과 의석률이 더 크게 어긋날까?"
          idea="정당마다 득표율과 의석률의 차이를 구하고 상쇄되지 않도록 제곱해서 더한다. 합을 반으로 나누는 것은 하나의 왜곡이 두 번 세어지기 때문이다. 한 정당이 더 받으면 다른 정당이 그만큼 덜 받으니, 같은 왜곡이 양쪽에서 한 번씩 계산에 들어온다."
          formula={String.raw`\mathrm{LSq} = \sqrt{\tfrac{1}{2} \sum_{i=1}^{n} (v_i - s_i)^2}`}
          annotatedFormula={String.raw`\mathrm{LSq} = \sqrt{\tfrac{1}{2} \sum_{i=1}^{n} \underbrace{(v_i - s_i)^2}_{i\text{의 득표율과 의석률의 어긋남}}}`}
          operations={[
            {
              expression: String.raw`(v_i - s_i)^2`,
              annotation: [
                "득표율에서 의석률을 뺀 차이를 제곱한다. 남는 쪽과 모자라는 쪽이 상쇄되지 않게 하려는 것이다.",
                "제곱이므로 큰 어긋남 하나가 작은 어긋남 여럿보다 훨씬 무겁게 들어간다.",
              ],
            },
            {
              expression: String.raw`\tfrac{1}{2}`,
              annotation: [
                "한 정당이 더 받은 만큼 다른 정당이 덜 받아 같은 왜곡이 두 번 세어지므로, 반으로 나눠 한 번으로 만든다.",
                "이 인자가 없으면 값이 언제나 √2배 커질 뿐 제도 사이의 순서는 바뀌지 않는다.",
              ],
            },
            {
              expression: String.raw`\sqrt{\phantom{x}}`,
              annotation: [
                "제곱해서 더한 값을 다시 퍼센트 단위로 되돌린다.",
                "그래서 결과를 '평균적으로 몇 퍼센트포인트 어긋났는가'에 가깝게 읽을 수 있다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`v_i`,
              name: "정당 i의 득표율",
              description:
                "전체 유효표에서 그 정당이 받은 비율이며 퍼센트로 쓴다.",
            },
            {
              symbol: String.raw`s_i`,
              name: "정당 i의 의석률",
              description:
                "전체 의석에서 그 정당이 얻은 비율이며 같은 단위로 쓴다.",
            },
            {
              symbol: String.raw`\mathrm{LSq}`,
              name: "불비례 지수",
              description:
                "0이면 득표율과 의석률이 완전히 일치한다. 값이 클수록 표가 의석으로 옮겨 가는 과정에서 많이 비틀렸다는 뜻이다.",
            },
          ]}
          assumptions={[
            "정당이 분석의 단위라고 둔다. 무소속이 많으면 각각을 하나의 정당처럼 세어야 해서 값이 흔들린다.",
            "득표율과 의석률은 같은 시점의 같은 선거에서 잰다고 둔다. 지역구와 비례를 따로 뽑는 제도라면 어느 표를 기준으로 삼을지부터 정해야 한다.",
            "비례에서 벗어난 정도만 재고, 그 벗어남이 정당한지 아닌지는 판단하지 않는다.",
          ]}
          interpretation="아래 계산 장부는 소선거구 단순다수의 50.2가 어디서 나오는지 한 줄씩 펼친다. 같은 네 단계를 전국 비례 4·4·1에 적용하면 약 3.7이고, 선거구 경계만 바꾼 3·6·0에 적용하면 약 22.3이다. 같은 표를 놓고 규칙만 바꿨는데 격차가 크게 달라진 것이다. 다만 값이 작다고 곧바로 더 좋은 제도라고 결론 내려서는 안 된다. 이 수는 비례에서 벗어난 정도만 재며 단독 과반이나 대표와 지역의 연결은 세지 않는다."
        />

        <CalculationWalkthrough
          title="불비례 지수 계산 장부"
          question="44·41·15퍼센트의 표가 9·0·0석이 되면 왜 50.2일까?"
          scope="같은 선거에서 세 정당의 득표율과 의석률만 비교한다. 단위는 퍼센트포인트다."
          steps={[
            {
              label: "득표율 적기",
              expression: "v = (44, 41, 15)",
              result: "합계 100%",
              reason: "가당·나당·다당이 받은 표의 비율이다.",
            },
            {
              label: "9·0·0석을 의석률로",
              expression: "s = (9/9, 0/9, 0/9) × 100",
              result: "s = (100, 0, 0)",
              reason: "의석 수와 득표율을 같은 퍼센트 단위로 맞춘다.",
            },
            {
              label: "정당마다 어긋난 크기",
              expression: "v − s = (−56, 41, 15)",
              result: "56·41·15%p 차이",
              reason: "부호는 더 받았는지 덜 받았는지를 나타내는데, 다음 줄에서 제곱하면 크기만 남는다.",
            },
            {
              label: "차이를 제곱해 더하기",
              expression: "(−56)² + 41² + 15²",
              result: "3136 + 1681 + 225 = 5042",
              reason: "남는 쪽과 모자라는 쪽이 서로 지워지지 않게 제곱한다.",
            },
            {
              label: "반으로 줄이고 단위 되돌리기",
              expression: "√(5042 ÷ 2)",
              result: "√2521 ≈ 50.2",
              reason: "한 정당이 더 받은 만큼 다른 정당이 덜 받아 같은 왜곡을 두 번 센 셈이다. 그래서 2로 나눈 뒤 제곱근을 씌워 퍼센트포인트 단위로 돌아온다.",
            },
          ]}
          conclusion="소선거구 단순다수의 불비례 지수는 약 50.2로, 같은 표를 전국 비례로 나눈 4·4·1석의 약 3.7보다 훨씬 크다."
          caveats={[
            "정부를 빨리 구성하는 효과와 지역 대표성은 이 수에 넣지 않았다.",
            "무소속이 많거나 지역구표와 정당표가 따로 있으면 어떤 표를 기준으로 삼을지 먼저 정해야 한다.",
          ]}
        />

        <CitationBlock
          source="Michael Gallagher · Election indices (최소제곱지수의 출처를 저자 본인이 밝힌 문서)"
          citeKey={3}
          href="https://doi.org/10.1016/0261-3794(91)90004-C"
        >
          위 지수는 저자 본인이 정리한 &ldquo;Election indices&rdquo; 문서에서
          &ldquo;득표 분포와 의석 분포 사이의 불비례를 재는 최소제곱지수(LSq)&rdquo;로
          소개되며, 출처를 Michael Gallagher, &lsquo;Proportionality, disproportionality
          and electoral systems&rsquo;, <em>Electoral Studies</em> 10권 1호(1991),
          33~51쪽으로 밝힌다. 같은 문서는 정당 수를 재는 다른 지수의 출처도 함께
          적고 있다. 다만 1991년 원 논문은 출판사 쪽에서 자동 조회를 막아 직접
          열지 못했다. 여기서는 서지 사항과 지수의 출처만 확인했고, 계산 과정은
          앞에서 직접 풀었다.
        </CitationBlock>

        <ProgressiveDetail
          title="불비례가 낮으면 언제나 좋을까?"
          preview="이 수는 비례에서 벗어난 정도만 재고, 벗어남의 대가로 무엇을 얻었는지는 세지 않는다."
        >
          <p className="leading-7">
            값이 0이라는 것은 득표율과 의석률이 일치한다는 뜻일 뿐, 그 의회가 잘
            굴러간다는 뜻은 아니다. 비례성이 높아 여러 정당이 의회에 들어오면 앞
            글에서 본 정부 구성 협상이 늘어날 수 있다. 그러나 정당 수가 적거나 연립
            관행이 안정적이면 같은 문제가 반드시 생기지는 않는다.
          </p>
          <p className="leading-7">
            반대로 값이 크다는 것도 그 자체로는 판정이 아니다. 다수제의 높은 값은
            단독 과반이 나올 가능성을 높이는 과정에서 생길 수 있는데, 그 대신 얻는
            정부 구성의 안정성을 더 중시할지는 이 지수만으로 판단할 수 없다.
          </p>
          <p className="leading-7">
            그러니 이 지수 하나로는 어떤 제도를 고를 수 없다. 득표율과 의석률이
            얼마나 어긋났는지는 보여 주지만, 정부 구성의 안정성이나 지역 대표성은
            따로 비교해야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="mixed" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          두 방식을 섞으면 무엇이 달라지나
        </h2>

        <MixedSeatsViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            많은 나라는 한쪽만 고르지 않고 두 방식을 함께 쓴다. 일부 의석은
            소선거구에서 뽑아 지역과 대표를 잇고, 나머지는 정당 득표에 따라 나눠
            비례성을 보완한다.
          </p>

          <p className="leading-7">
            섞는 방법은 크게 둘이다. 지역구 의석과 비례 의석을 따로 계산해 더하면
            지역구에서 생긴 불비례는 비례 의석 수만큼만 줄어든다. 반대로 정당
            득표율에 따라 전체 의석을 먼저 정하고 지역구 당선 의석을 뺀 나머지를
            채우면 최종 분포가 득표율에 더 가까워진다. 겉으로는 똑같이 혼합형이라
            불러도 결과를 만드는 원리까지 같지는 않은 것이다.
          </p>

          <p className="leading-7">
            한국은 지역구를 소선거구 단순다수로 뽑고 비례대표 46석은 지역구 당선 의석을 절반만 반영해 나누는 준연동형에 속한다(공직선거법 제189조). 헌법은 국회를 보통·평등·직접·비밀선거로 선출된 의원으로
            구성하고 의원 수는 200명 이상으로 두도록 정하되, 선거구와 비례대표의
            구체적인 규칙은 헌법이 아니라 법률에 맡긴다.
          </p>

          <p className="leading-7">
            이 구조에서는 헌법을 고치지 않고도 일반 법률 절차로 선거 규칙을 바꿀 수
            있다. 그런데 그 법률을 고치는 국회의원은 현재 규칙으로 당선된
            사람들이라서, 규칙을 고치는 쪽과 그 규칙의 적용을 받는 쪽이 같은 셈이다.
          </p>
        </div>

        <CitationBlock
          source="대한민국헌법 제41조 (한국법제연구원 영문 번역본)"
          citeKey={4}
          href="https://elaw.klri.re.kr/eng_service/lawView.do?hseq=1&lang=ENG"
        >
          제1항은 국회가 &ldquo;보통·평등·직접·비밀선거로 국민이 선출한
          의원으로 구성된다&rdquo;고 정하고, 제2항은 의원 수를 법률로 정하되
          200인 이상이어야 한다고 한다. 제3항은 &ldquo;국회의원의 선거구,
          비례대표제, 그 밖에 국회의원 선거에 관한 사항은 법률로 정한다&rdquo;고
          하여 구체적인 선거 제도를 법률에 위임한다. 위 본문에서 선거구와
          비례대표의 규칙을 헌법 개정 없이 일반 법률 절차로 바꿀 수 있다고 한
          근거가 이 위임 구조다. 번역본은 참조용이며 법적 효력은 국문 원문에
          있다고 이 사이트가 명시한다.
        </CitationBlock>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          제도는 무엇을 버릴지 정할 뿐 옳은 답을 정하지 않는다
        </h2>

        <ShortExplainer spec={BOUNDARY_FLOW} />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            어느 제도가 더 옳은지는 기준 하나로 답할 수 없다. 다수제는 단독 과반이
            나올 가능성을 높이는 대신 많은 표를 의석으로 바꾸지 못할 수 있고,
            비례제는 더 많은 표를 의석에 반영하는 대신 여러 정당이 의회에 들어오면
            정부를 구성하기 위한 협상이 늘어날 수 있다.
          </p>

          <p className="leading-7">
            앞의 계산은 유권자의 선호가 고정돼 있고 제도는 그 선호를 세는 방법만
            바꾼다고 가정했다. 실제 선거에서는 유권자도 규칙을 보고 표를 다르게
            쓰므로 득표율 자체가 제도의 영향을 받는다.
          </p>

          <p className="leading-7">
            더 밑바닥의 문제도 남는다. 지금까지는 어떻게 세느냐만 따졌을 뿐, 셈
            자체가 사람들의 뜻을 제대로 담을 수 있는지는 묻지 않았다. 선택지가 셋
            이상이면 어떤 집계 규칙도 피하지 못하는 이상한 일들이 생기는데, 다음
            글인{" "}
            <Link to="/politics/elections/voting-paradoxes">
              다수결의 역설
            </Link>
            에서는 어떤 규칙을 고를지가 아니라 집계 규칙 자체에 어떤 한계가 있는지
            살펴본다.
          </p>
        </div>

        <ReviewPrompts
          questions={[
            "가당은 전국 득표가 44퍼센트인데 어떻게 아홉 석을 모두 얻을 수 있을까? (답: 2절)",
            "가당이 첫 의석을 받은 뒤 다음 몫은 198이다. 그런데 둘째 의석은 왜 나당으로 갈까? (답: 3절)",
            "불비례 지수가 50.2에서 3.7로 낮아졌다는 사실만으로는 왜 뒤 제도가 더 낫다고 결론 내릴 수 없을까? (답: 4절)",
          ]}
        />
      </section>
    </div>
  );
}
