import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SURPLUS_SPLIT, SURPLUS_SUM, SURPLUS_FAIR, SURPLUS_INFO } from "./surplus-and-efficiency/viz/sectionHeads.shorts";
import SurplusViz from "./surplus-and-efficiency/viz/SurplusViz";
import PriceCapViz from "./surplus-and-efficiency/viz/PriceCapViz";
import TaxWedgeViz from "./surplus-and-efficiency/viz/TaxWedgeViz";

/**
 * 거래에서 생긴 이득은 누구에게 돌아갈까?
 *
 * 경제 시리즈 4편. 3편이 남긴 "정해진 결과가 좋은 것인가"를 받는다. 두 잉여의
 * 정의, 균형이 총잉여를 최대로 만드는 이유, 값을 묶었을 때의 이전과 소멸까지가
 * 범위다. 효율이 공정이 아니라는 것과 잉여를 더하는 전제를 마지막에 짚는다.
 */
export default function SurplusAndEfficiencyArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가격 7에 사고팔고 나면
        </h2>
        <SurplusViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글의 시장에서는 가격이 7에서 멈췄고 네 개가 거래됐다. 양쪽이 거래할 수량을 정한 뒤에도 한 가지 질문이 남는다. 그 결과가 좋은지 무엇을 보고 판단할까?
          </p>

          <p className="leading-7">
            10까지 내려고 했던 사람이 7에 샀다. 생각한 것보다 3을 덜 냈다. 비용이 4인 물건을 7에 판 사람도 비용을 제하고 나면 3이 남는다.
          </p>

          <p className="leading-7">
            첫 그림에서처럼 한 건마다 양쪽에 남는 몫을 더하면 시장 전체가 얻은 이득을 잴 수 있다.
          </p>
        </div>

        <ContentBoundary article="surplus-and-efficiency" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>거래에서 얼마의 이득이 생기고 누가 얼마씩 가져갈까?</strong>
          </p>

          <p className="leading-7">
            사는 사람과 파는 사람의 몫부터 계산해 보자. 균형에서 왜 합이 가장 큰지 알면 가격을 묶었을 때 주인이 바뀐 몫과 사라진 이득도 나눠 볼 수 있다.
          </p>

          <p className="leading-7">
            다만 이 합만 알아서는 이득을 공정하게 나눴는지 알 수 없다. 마지막에 그 까닭을 짚는다.
          </p>
        </div>
      </section>

      <section id="two-surpluses" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 사는 쪽과 파는 쪽에 각각 남는 몫
        </h2>
        <ShortExplainer spec={SURPLUS_SPLIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글에서 사는 쪽은 내려고 한 금액 이하로 사고 파는 쪽은 비용 이상으로 팔았다. 그러니 거래한 건마다 양쪽에 얼마나 남았는지 계산할 수 있다. 금액이 딱 맞으면 남는 몫은 0이다.
          </p>

          <p className="leading-7">
            사는 사람이 낼 뜻이 있던 최대 금액에서 실제로 낸 가격을 뺀 게 소비자잉여다. 여섯 명 중 가격 7에 산 넷은 3, 2, 1, 0만큼씩 덜 냈다. 합은 6이다.
          </p>

          <p className="leading-7">
            파는 사람이 받은 가격에서 그 한 개를 만드는 비용을 뺀 게 생산자잉여다. 판 네 사람의 몫도 3, 2, 1, 0이다. 합은 역시 6이다.
          </p>

          <p className="leading-7">
            두 합이 같은 건 앞 글에서 사려는 줄과 팔려는 줄을 대칭으로 놓았기 때문이다. 두 줄의 모양이 달라지면 합도 달라질 수 있다.
          </p>

          <p className="leading-7">
            마지막 거래에서는 사는 쪽의 최대 금액도 만드는 비용도 가격과 같은 7이었다. 양쪽의 잉여는 모두 0이다. 이 한 건은 거래해도 안 해도 이득이 같다.
          </p>

          <p className="leading-7">
            이 시장에서는 양쪽에 잉여가 0인 사람이 한 명씩 나타나는 가격에서 움직임이 멈췄다.
          </p>
        </div>

        <TermBreakdown
          title="어느 금액에서 무엇을 뺄까?"
          description="소비자잉여와 생산자잉여를 구하려면 앞 글에서 두 줄을 세울 때 쓴 금액과 거래 가격을 견준다."
          items={[
            {
              term: "사는 쪽의 여유",
              description:
                "최대한 낼 마음이 있던 금액에서 실제로 낸 가격을 뺀다.",
              example:
                "10까지 내려고 했던 사람이 7에 사면 3이 남는다. 여섯 중 물건을 산 넷의 몫을 더하면 6이다.",
              boundary:
                "최대 금액은 본인도 정확히 모르거나 물어봐도 사실대로 말할 이유가 없을 수 있다. 실제 선택을 보고 거꾸로 추정한다.",
            },
            {
              term: "파는 쪽의 여유",
              description:
                "받은 가격에서 한 개를 더 만드는 비용을 뺀다.",
              example:
                "비용이 4인 물건을 7에 팔면 3이 남는다. 판 넷의 몫을 더하면 6이다.",
              boundary:
                "이번 한 개를 더 만드는 비용만 센다. 이미 지어 되돌릴 수 없는 설비 비용은 뺀다.",
            },
            {
              term: "둘을 더한 값",
              description:
                "모든 거래에서 생긴 이득을 더한 총잉여다. 이 글에서는 이 값으로 결과를 견준다.",
              example:
                "두 잉여 6과 6을 더하면 12다.",
              boundary:
                "이 합으로는 누가 얼마를 가져갔는지 모른다. 몫을 전혀 다르게 나눠도 합은 12가 될 수 있다.",
            },
          ]}
        />
      </section>

      <section id="total-surplus" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 한 거래에서 양쪽의 몫을 더하면
        </h2>
        <ShortExplainer spec={SURPLUS_SUM} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            이번에는 한 건씩 산 사람과 판 사람의 몫을 합쳐 보자. 사는 쪽에서 뺀 가격을 파는 쪽에서 다시 더하므로 가격이 식에서 사라진다.
          </p>

          <p className="leading-7">
            남는 건 사는 사람이 내려고 했던 금액과 파는 사람이 쓴 비용의 차이다. 첫 쌍은 10에서 4를 빼면 6이다. 둘째는 9에서 5를 빼면 4, 셋째는 8에서 6을 빼면 2다.
          </p>

          <p className="leading-7">
            <strong>같은 사람들이 같은 물건을 거래한다면 가격은 전체 이득을 어떻게 나눌지만 정한다.</strong> 2편에서 가온과 나루가 케이크 두 개와 빵을 바꿀 때 교환 비율에 따라 각자 가져갈 몫이 달라지던 것과 같다.
          </p>

          <p className="leading-7">
            몇 쌍까지 거래해야 이득이 가장 클까? 차이가 양수인 쌍을 더하면 총잉여가 늘고 음수인 쌍을 더하면 줄어든다.
          </p>

          <p className="leading-7">
            넷째 쌍은 7과 7이라 차이가 0이다. 다섯째는 6과 8이라 −2다. 한 쌍씩 더한 누적값은 6, 10, 12, 12, 10, 6이다. 세 쌍과 네 쌍에서 똑같이 최대인 12가 나온다.
          </p>

          <p className="leading-7">
            앞 글에서는 가격과 최대 금액, 비용이 같은 사람도 거래에 넣었다. 이 기준으로는 차이가 양수인 세 쌍에 차이가 0인 넷째 쌍까지 포함한다. 그래서 균형 거래량은 넷이고 그 수량에서도 총잉여가 가장 크다.
          </p>
        </div>

        <ExplainedFormula
          question="어느 거래까지 더하면 총잉여가 가장 클까?"
          idea="한 쌍의 이득은 사는 쪽의 최대 금액에서 파는 쪽의 비용을 뺀 값이다. 거래 가격은 그 이득을 둘로 나눈다. 같은 쌍들이 거래한다면 총잉여는 각 쌍의 차이를 더한 값이다. 양수를 더하면 늘고 음수를 더하면 줄어든다. 차이가 0인 거래도 포함해 마지막으로 최대인 수량을 고른다."
          formula={String.raw`TS(Q) = \sum_{i=1}^{Q} (v_i - c_i), \qquad Q^{*} = \max\{\, Q : v_Q \ge c_Q \,\}`}
          annotatedFormula={String.raw`\begin{gathered}TS(Q) = \sum_{i=1}^{Q} \underbrace{(v_i - c_i)}_{\text{값이 지워진 차이}}\\[5pt]Q^{*} = \max\{\, Q : \underbrace{v_Q \ge c_Q}_{\text{뒤집히기 직전}} \,\}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}TS(Q)=\sum_{i=1}^Q(v_i-c_i)\\Q^*=\max\{Q:v_Q\ge c_Q\}\end{gathered}`}
          operations={[
            {
              expression: String.raw`v_i - c_i`,
              annotation: [
                "i번째 쌍에서 사는 쪽의 최대 금액과 파는 쪽 비용의 차이다.",
                "실제 가격 P를 넣으면 (v_i − P) + (P − c_i)다. 뺀 P를 다시 더하므로 이 쌍에서 나오는 이득은 가격이 얼마든 같다.",
              ],
            },
            {
              expression: String.raw`\sum_{i=1}^{Q} (v_i - c_i)`,
              annotation: [
                "거래한 모든 쌍의 차이를 더한 값이다. 양쪽 잉여를 따로 구해 합친 값과 같다.",
                "최대 금액이 큰 사람부터, 비용이 적은 사람부터 고른다. 같은 사람끼리 짝만 바꾸면 합은 같다. 더 높은 금액을 낼 사람이나 더 적은 비용으로 팔 사람을 빼면 합이 작아질 수 있다.",
              ],
            },
            {
              expression: String.raw`\max\{\, Q : v_Q \ge c_Q \,\}`,
              annotation: [
                "차이가 음수가 되기 직전까지의 수량이다.",
                "v가 줄고 c가 늘면 차이도 줄어든다. 한번 음수가 된 뒤에는 계속 음수다. 차이가 0인 쌍을 넣기 직전과 넣은 직후는 동률이다. 첫 글에서 한 단위씩 비교했듯 여기서는 그중 큰 수량을 고른다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`v_i`,
              name: "i번째 구매자가 내려고 했던 최대 금액",
              description:
                "앞 글에서 기회비용을 따져 정한 최대 금액을 큰 순서로 세웠다.",
            },
            {
              symbol: String.raw`c_i`,
              name: "i번째 판매자에게 든 비용",
              description:
                "한 개를 더 만드는 비용을 낮은 순서로 세웠다. 앞 글에서 팔려는 사람들이 선 순서다.",
            },
            {
              symbol: String.raw`TS(Q)`,
              name: "Q쌍까지 거래한 총잉여",
              description:
                "거래에서 생긴 이득의 합이다. 누가 가져갔는지는 알 수 없다.",
            },
          ]}
          assumptions={[
            "최대 금액이 큰 사람과 비용이 낮은 사람부터 거래에 참여한다. 그 순서를 벗어나 참여자가 달라지면 같은 수량에서도 총잉여가 작아질 수 있다.",
            "사람마다 금액을 같은 무게로 더한다. 같은 1만 원이면 누구에게 가든 똑같이 센다. 마지막 절에서 이 가정을 다시 살핀다.",
            "한 사람이 한 개씩 거래한다고 가정한다. 여러 개를 사고팔면 한 단위마다 금액이 달라질 수 있으니 물건 한 단위씩 다시 줄을 세운다.",
          ]}
          interpretation="최대 금액은 10, 9, 8, 7, 6, 5이고 비용은 4, 5, 6, 7, 8, 9다. 쌍별 차이는 6, 4, 2, 0, −2, −4다. 누적은 6, 10, 12, 12, 10, 6이므로 네 쌍까지 최대인 12를 유지한다. 가격 7에 산 쪽의 잉여 6과 판 쪽의 잉여 6을 더해도 12다. 같은 네 쌍이 거래한다고 가정하면 가격이 6이든 8이든 총잉여는 12고 몫만 바뀐다. 실제로 그 가격에 같은 네 쌍이 다 동의한다는 뜻은 아니다. 12는 다른 결과와 견줄 때 쓸 수 있는 값이다. 그 자체로 좋고 나쁨을 알려 주지는 않는다."
        />
      </section>

      <section id="price-cap" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 가격을 5로 묶으면 이득은 어디로 갈까?
        </h2>
        <PriceCapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            이제 가격을 5보다 높게 받을 수 없게 한다고 하자. 가격을 묶기 전과 뒤의 두 잉여를 비교해 보자.
          </p>

          <p className="leading-7">
            비용이 5를 넘는 사람은 만들지 않는다. 팔려는 사람이 둘로 줄었는데 사려는 사람은 여섯이라 넷은 사지 못한다.
          </p>

          <p className="leading-7">
            가장 많이 내려고 했던 두 사람이 산다면 판 쪽의 잉여는 6에서 1로 5만큼 줄고 산 쪽의 잉여는 6에서 9로 3만큼 는다. <strong>한쪽에서 줄어든 5 중 상대에게 넘어간 몫은 3이다.</strong> 차이 2는 어느 쪽에도 남지 않는다.
          </p>

          <p className="leading-7">
            사라진 2는 셋째 쌍의 거래가 무산된 탓이다. 8까지 낼 사람과 비용이 6인 사람이 거래했다면 2만큼 이득이 생겼을 텐데 가격을 묶어 그 거래가 이뤄지지 않았다.
          </p>

          <p className="leading-7">
            최대 금액이 큰 두 사람에게 꼭 돌아간다는 보장은 없다. 같은 5를 내려는 사람이 여섯이라 가격만으로는 누가 살지 결정할 수 없기 때문이다.
          </p>

          <p className="leading-7">
            먼저 온 두 사람이 물건을 받고 도착 순서가 각자의 최대 금액과 무관하다고 하자. 산 쪽의 잉여는 평균 5가 된다. 판 쪽의 1을 더하면 합은 6이다. <strong>평균으로 잃는 몫이 2에서 6으로 늘어난다.</strong>
          </p>

          <p className="leading-7">
            가격을 묶으려면 물건을 누구에게 줄지도 정해야 한다. 따로 정하지 않으면 줄을 서느라 보내는 시간처럼 아무에게도 돌아가지 않는 비용이 생길 수 있다.
          </p>
        </div>

        <AlgorithmBlock
          title="가격을 묶기 전과 뒤를 비교하는 절차"
          input={[
            "개입 전의 두 줄과 균형",
            "개입의 내용과 그것이 바꾸는 것",
            "누가 받을지를 정하는 방식",
          ]}
          steps={[
            {
              code: "개입 전 총량을 쌍별 차이의 합으로 구한다",
              note: "각 쌍에서 가격이 지워지므로 같은 사람들이 거래한 총잉여는 개입 전 가격과 무관하다.",
            },
            {
              code: "개입 뒤 실제 거래량을 사려는 양과 팔려는 양의 작은 쪽으로 정한다",
              note: "가격이 묶이면 양쪽 수량의 차이가 그대로 남는다. 둘 중 작은 쪽만큼 거래한다.",
            },
            {
              code: "그 수량에서의 총량을 다시 구하고 차이를 사라진 값으로 적는다",
              note: "이뤄질 수 있었는데 사라진 거래에서 두 사람이 얻었을 이득이다.",
            },
            {
              code: "양쪽 여유를 각각 다시 구해 이동한 몫을 적는다",
              note: "한쪽이 잃은 만큼 모두 다른 쪽에 돌아가지는 않는다. 그 차이가 앞에서 구한 손실과 맞는지 확인한다.",
            },
            {
              code: "누가 받을지를 정하는 방식을 넣어 다시 계산한다",
              note: "최대 금액이 큰 순서와 다르게 물건을 나누면 산 쪽 잉여가 더 작아질 수 있다. 줄 서는 시간처럼 누구에게도 돌아가지 않는 비용도 더한다.",
            },
          ]}
          output="이동한 몫과 사라진 값, 그리고 배분 방식에 따라 달라지는 범위"
        />

        <ProgressiveDetail
          title="한 개당 세금 4는 누가 얼마나 부담할까?"
          preview="단위당 세금을 붙이면 사는 가격이 오르고 파는 쪽이 받는 가격이 내린다. 두 줄의 기울기에 따라 양쪽의 부담이 달라진다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              이번에는 가격 상한 대신 같은 시장에서 한 개당 4의 세금을 파는 쪽이 낸다고 하자. 파는 사람에게는 비용이 모두 4씩 오른 셈이다.
            </p>
          </div>

          <TaxWedgeViz />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              새 균형에서는 가격 9에 두 개가 거래된다. 사는 쪽은 7에서 9로 2를 더 낸다. 파는 쪽은 세금을 내고 나면 7에서 5로 2를 덜 받는다. 세금 4를 반씩 부담한다.
            </p>

            <p className="leading-7">
              앞 글에서 최대 금액은 1씩 낮아지고 비용은 1씩 높아졌다. 두 줄의 기울기 크기가 같아 반씩 부담하는 예다. 한쪽 줄이 더 가파르면 그쪽이 더 많이 부담한다.
            </p>

            <p className="leading-7">
              이 예에서 세금을 직접 낼 사람을 사는 쪽으로 바꿔도 부담 비율은 같다. 누가 납부할지는 법이 정하고 실제 부담은 두 줄의 모양이 정한다.
            </p>

            <p className="leading-7">
              양쪽의 몫에 세금으로 거둔 8까지 더해도 총잉여는 12에서 10으로 줄었다. 줄어든 2는 여기서도 무산된 거래의 이득이다. 이 계산에서는 가격을 묶었을 때와 달리 세수 8이 남아 있다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="not-fairness" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 합이 12면 공정하게 나눈 걸까?
        </h2>
        <ShortExplainer spec={SURPLUS_FAIR} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            총잉여만으로 거래 결과를 판단하기 어려운 이유가 두 가지 있다.
          </p>

          <p className="leading-7">
            첫째, 총잉여에는 누가 얼마나 얻었는지 나오지 않는다. 12를 산 쪽이 모두 가져갔다고 해도 합은 12고 판 쪽이 모두 가져가도 12다. 합이 같아도 나누는 방식은 전혀 다를 수 있다.
          </p>

          <p className="leading-7">
            가격을 5로 묶은 예는 총잉여가 줄어 손해로 보인다. 그런데 가격을 묶는 목적이 몫을 다르게 나누는 데 있다면 합계만 봐서는 그 목적을 얼마나 이뤘는지 평가하기 어렵다.
          </p>

          <p className="leading-7">
            둘째, 사람마다 금액을 같은 무게로 더할 수 있다고 가정한다. 같은 1만 원이면 누구에게 가든 같은 값으로 센다.
          </p>

          <p className="leading-7">
            계산에는 편리해도 강한 가정이다. 최대 금액에는 물건을 얼마나 원하는지와 함께 돈을 얼마나 낼 수 있는지도 반영된다. 가진 돈이 많은 사람의 잉여가 더 크게 잡힐 수 있다.
          </p>

          <p className="leading-7">
            그래도 총잉여를 구하면 <strong>다르게 나눌 때 무엇을 얼마나 포기하는지 숫자로 볼 수 있다.</strong> 분배를 바꾸기 위해 어느 정도까지 포기할지는 별도로 판단할 일이다. 그 판단까지 여기서 내리지는 않는다.
          </p>
        </div>

        <ProgressiveDetail
          title="효율적이라는 말로 알 수 있는 범위"
          preview="다른 누구에게도 손해를 끼치지 않고 누군가를 더 낫게 할 길이 남아 있지 않다는 뜻이다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              이 계산에서는 총잉여가 최대인 상태를 효율적이라고 부른다. 더 만들어 낼 이득이 남아 있지 않다는 뜻이다.
            </p>

            <p className="leading-7">
              한 사람이 전부 가져가고 나머지는 하나도 못 받는 상태도 이 뜻에서는 효율적일 수 있다. 더 만들 이득이 없기 때문이다.
            </p>

            <p className="leading-7">
              따라서 효율은 판단의 출발점이다. 이득을 더 만들 수 있다면 얻을 몫을 나눠 아무도 손해 보지 않고 누군가는 더 나아질 방법을 찾을 수 있는지 살핀다. 효율적이라면 이제 남은 이득을 어떻게 나눌지 따져야 한다.
            </p>

            <p className="leading-7">
              효율적이니 좋은 결과라고 단정하면 이 구분이 흐려진다. 합을 구해도 분배를 둘러싼 판단은 남는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          사람마다 다른 금액을 누가 모았을까?
        </h2>
        <ShortExplainer spec={SURPLUS_INFO} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            한 거래에서 양쪽 잉여를 더하면 가격이 지워지고 최대 금액과 비용의 차이가 남는다. 앞 글의 균형에서 그 합이 최대였다. 가격을 묶었더니 일부는 상대에게 옮겨 가고 일부는 사라졌다.
          </p>

          <p className="leading-7">
            3편에서 사지 못한 두 사람은 최대 금액이 남은 물건의 비용보다 낮았다. 그 거래들까지 했다면 총잉여는 줄었을 것이다. 앞 글의 결과를 총잉여로 평가하면 균형이 가장 높은 점수를 받는 이유다.
          </p>

          <p className="leading-7">
            그런데 지금까지는 두 줄을 이미 알고 있다고 가정했다. 아무도 각자의 최대 금액과 비용을 모아 놓지 않았는데 가격 하나에 어떻게 그 사정이 담길까?
          </p>

          <p className="leading-7">
            다음 글에서는 가격이 수천 명의 사정을 어떻게 전하고 중앙에서 모아 계산해도 같은 일을 할 수 있을지 살핀다.
          </p>

          <p className="leading-7">
            분배를 바꾸려면 총잉여를 얼마나 포기해도 될지는 <Link to="/politics/polity/collective-choice-problem">한 사회에 하나만 존재할 수 있는 결정</Link>에 관한 문제다. 가격이 지워지는 계산은 2편에서 교환 비율이 각자의 몫만 정한다는 결론을 얻은 <Link to="/economics/scarcity/gains-from-trade#where-gain-comes-from">과정</Link>을 여러 사람에게 넓힌 것이다.
          </p>
        </div>
      </section>
    </div>
  );
}
