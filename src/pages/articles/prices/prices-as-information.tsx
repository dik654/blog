import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PRICE_LOCAL, PRICE_ROLES, PRICE_OUTSIDE } from "./prices-as-information/viz/sectionHeads.shorts";
import KnowledgeSplitViz from "./prices-as-information/viz/KnowledgeSplitViz";
import PriceSignalViz from "./prices-as-information/viz/PriceSignalViz";
import StaleDataViz from "./prices-as-information/viz/StaleDataViz";

/**
 * 가격 하나로 열두 사람이 결정하는 법
 *
 * 경제 시리즈 5편. 4편이 남긴 "아무도 모아 두지 않은 사정이 어떻게 값 하나에
 * 담기는가"를 받는다. 분산된 지식, 값이 요약이 되는 조건, 값의 세 역할,
 * 중앙에서 계산할 때 달라지는 것까지가 범위다.
 */
export default function PricesAsInformationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          열두 사람의 숫자를 누가 다 알까?
        </h2>
        <KnowledgeSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 두 글에서는 사려는 줄과 팔려는 줄을 나란히 적었다. 그런데 시장의 어느 장부에도 그 두 줄이 함께 적혀 있지 않다. 열두 숫자를 열두 사람이 하나씩 알고 있을 뿐이다.
          </p>

          <p className="leading-7">
            판매자는 누가 어디까지 낼지 모르고 구매자는 물건을 하나 더 만드는 데 얼마가 드는지 모른다. 누구도 열두 숫자를 다 알지 못한다.
          </p>

          <p className="leading-7">
            그런데도 앞 글의 시장에서는 두 줄을 보며 계산했던 수량만큼 거래가 이뤄졌다. 첫 그림에서 각자가 거래를 결정하는 데 필요한 숫자를 세어 보자.
          </p>
        </div>

        <ContentBoundary article="prices-as-information" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>한곳에 모이지 않은 사정이 어떻게 가격 하나를 통해 전해질까?</strong>
          </p>

          <p className="leading-7">
            각자 아는 숫자가 왜 흩어져 있는지, 시장에서 결정할 때는 왜 가격 하나를 더 알면 되는지부터 살핀다. 가격이 바뀌면 행동까지 바꿀 이유가 무엇인지, 같은 일을 중앙에서 계산하려면 무엇이 필요한지도 따져 보자.
          </p>

          <p className="leading-7">
            여기서는 각자의 결정에 필요한 정보가 가격을 통해 어떻게 전해지는지 살핀다. 가격에 담기지 않는 비용은 다음 글의 문제다.
          </p>
        </div>
      </section>

      <section id="dispersed" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 두 줄을 적는 데 필요한 정보
        </h2>
        <ShortExplainer spec={PRICE_LOCAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글의 계산을 한곳에서 다시 하려면 열두 숫자를 모아야 한다. 그런데 막상 찾으려면 숫자로 적어 둔 자료조차 없는 경우가 있다.
          </p>

          <p className="leading-7">
            살 사람이 최대 얼마까지 낼지는 지금 그 돈으로 무엇을 할 수 있는지에 달려 있다. 1편에서 살핀 기회비용이다. 그 사람의 사정이 바뀌면 이 금액도 달라진다.
          </p>

          <p className="leading-7">
            생산 비용도 마찬가지다. 오늘 남은 재고, 이번 주에 쓸 수 있는 설비, 옆 가게가 어제 받은 가격까지 영향을 준다.
          </p>

          <p className="leading-7">
            당사자도 이런 사정을 숫자로 적어 두지는 않는다. 통계에 잡히지 않기도 하고 통계로 모일 즈음에는 이미 달라졌을 수도 있다.
          </p>

          <p className="leading-7">
            어려운 일은 계산 전에 시작된다. <strong>계산에 넣을 자료가 처음부터 한곳에 모여 있지 않다.</strong> 이 예에서는 자료를 모으는 편이 계산보다 어렵다.
          </p>
        </div>

        <CitationBlock
          source="F. A. Hayek, “The Use of Knowledge in Society”, American Economic Review XXXV(4), 1945, pp. 519–530"
          citeKey={1}
          href="https://www.econlib.org/library/Essays/hykKnw.html"
        >
          하이에크는 필요한 지식이 어떤 상태로 존재하는지를 두고 &ldquo;The knowledge of the circumstances of which we must make use never exists in concentrated or integrated form but solely as the dispersed bits of incomplete and frequently contradictory knowledge which all the separate individuals possess&rdquo;라고 썼다. 또 가격이 하는 일을 &ldquo;We must look at the price system as such a mechanism for communicating information if we want to understand its real function&rdquo;이라고 설명하고 &ldquo;a kind of machinery for registering change, or a system of telecommunications which enables individual producers to watch merely the movement of a few pointers&rdquo;라는 비유를 덧붙였다. 원문을 직접 열어 세 대목과 서지를 확인했다. 여기서 인용한 범위는 지식이 흩어져 있다는 진단과 가격이 정보를 전하는 기능까지다. 같은 글에서 이어지는 계획 경제 논쟁은 다루지 않는다.
        </CitationBlock>
      </section>

      <section id="sufficient" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 가격 8만 보고 내리는 결정
        </h2>
        <PriceSignalViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            한 사람은 몇 가지 숫자를 알아야 할까? 자기 숫자 하나와 시장 가격 하나면 된다.
          </p>

          <p className="leading-7">
            10까지 낼 뜻이 있는 사람은 가격이 7이면 산다. 남이 얼마까지 낼지, 이 물건을 만드는 데 얼마가 들었는지 묻지 않고도 한 번만 비교하면 된다.
          </p>

          <p className="leading-7">
            각자 한 번씩만 비교해도 가격 7에 사려는 사람이 넷, 팔려는 사람도 넷이다. 네 건은 앞 글에서 총잉여가 최대인 마지막 수량이었다.
          </p>

          <p className="leading-7">
            균형 가격을 기준으로 그만큼 이상 낼 사람과 그만큼 이하의 비용으로 만들 사람이 같은 수만큼 남기 때문이다. 앞 글에서 최대 금액과 비용의 차이가 0인 거래까지 세었던 결과와 같다.
          </p>

          <p className="leading-7">
            이번에는 물건을 한 개 더 만드는 비용이 모두 2씩 올랐다고 하자. 사는 사람들에게는 이 소식이 전해지지 않았다.
          </p>

          <p className="leading-7">
            새 가격이 8이 되면 8을 낼 뜻이 없는 세 명은 사지 않는다. 6과 5까지만 낼 두 명은 전에도 사지 않았고 7까지 낼 한 명이 이번에 빠졌다. <strong>사는 사람은 비용이 올랐다는 소식을 듣지 않고도 가격이 바뀐 걸 보고 결정을 바꿨다.</strong>
          </p>
        </div>

        <ExplainedFormula
          question="각자의 결정이 왜 시장 전체의 계산과 맞을까?"
          idea="자기 최대 금액이 시장 가격 이상이면 사고 한 개 더 만드는 비용이 가격 이하면 판다. 균형 가격에서는 양쪽에서 이 조건을 통과한 수가 같다. 그 수량이 앞 글에서 차이가 0인 쌍까지 포함해 총잉여가 가장 컸던 마지막 수량이다. 그래서 누구도 전체를 계산하지 않고 같은 답에 이를 수 있다."
          formula={String.raw`a_i = \mathbb{1}[\,v_i \ge P\,], \quad b_j = \mathbb{1}[\,c_j \le P\,] \;\Longrightarrow\; \sum_i a_i = \sum_j b_j = Q^{*}`}
          annotatedFormula={String.raw`\underbrace{a_i = \mathbb{1}[\,v_i \ge P\,]}_{\text{각자의 비교 한 번}}, \; \underbrace{b_j = \mathbb{1}[\,c_j \le P\,]}_{\text{파는 쪽도 한 번}} \;\Longrightarrow\; \underbrace{\textstyle\sum_i a_i = Q^{*}}_{\text{총량이 가장 큰 수량}}`}
          mobileFormula={String.raw`\begin{gathered}a_i=\mathbb{1}[v_i\ge P]\\b_j=\mathbb{1}[c_j\le P]\\\Longrightarrow\sum_i a_i=\sum_j b_j=Q^*\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathbb{1}[\,v_i \ge P\,]`,
              annotation: [
                "i번째 사람의 최대 금액을 가격과 비교한다. 사면 1, 사지 않으면 0이다.",
                "자기 숫자와 가격만 있으면 되므로 시장에 사람이 더 와도 각자 해야 할 비교는 한 번이다.",
              ],
            },
            {
              expression: String.raw`\sum_i a_i = \sum_j b_j`,
              annotation: [
                "살 사람 수와 만들 사람 수가 같아지는 가격이 균형 가격이다.",
                "자유롭게 가격을 부르는 이 예에서는 두 수가 다르면 거래하지 못한 쪽에서 가격을 바꾼다. 이 조정이 멈췄을 때는 양쪽 수가 같다.",
              ],
            },
            {
              expression: String.raw`Q^{*}`,
              annotation: [
                "앞 글에서 한 쌍씩 이득을 더해 구한 총잉여가 최대인 마지막 수량이다.",
                "이 수량과 위의 두 합이 같다. 가격 하나를 기준으로 두 줄에서 같은 수까지 거래하므로 세 숫자가 일치한다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`v_i,\; c_j`,
              name: "각자의 숫자",
              description:
                "살 사람의 최대 금액과 팔 사람이 한 개 더 만드는 데 드는 비용이다. 각자 자기 숫자만 알고 숫자들이 한곳에 모여 있지 않다고 가정한다.",
            },
            {
              symbol: String.raw`P`,
              name: "시장 가격",
              description:
                "모두가 볼 수 있는 숫자다. 각자가 자기 숫자와 비교하려고 밖에서 얻는 정보는 이 가격 하나다.",
            },
            {
              symbol: String.raw`Q^{*}`,
              name: "총잉여가 최대인 마지막 수량",
              description:
                "사는 사람이 내려는 최대 금액에서 파는 사람의 비용을 뺀 차이가 0 이상인 쌍의 수다.",
            },
          ]}
          assumptions={[
            "가격이 균형에 이르렀다고 가정한다. 가격이 움직이는 중이면 각자가 기준을 맞게 적용해도 수량이 전체 계산과 다를 수 있다.",
            "사는 쪽이 내는 가격과 파는 쪽이 받는 가격이 같다고 본다. 세금이나 중간 마진이 끼면 두 가격이 갈려 기준도 둘이 된다.",
            "한 사람의 결정이 남의 최대 금액이나 비용을 바꾸지 않는다고 본다. 이 가정이 깨지는 경우를 다음 글에서 다룬다.",
          ]}
          interpretation="최대 금액은 10, 9, 8, 7, 6, 5이고 비용은 4, 5, 6, 7, 8, 9다. 가격 7에 사는 쪽과 파는 쪽 모두 넷이다. 쌍별 차이는 6, 4, 2, 0, −2, −4여서 넷까지 총잉여가 최대다. 비용이 모두 2씩 올라 6, 7, 8, 9, 10, 11이 되면 가격은 8로 오르고 살 사람은 셋으로 준다. 새 차이는 4, 2, 0, −2, −4, −6이니 총잉여가 최대인 마지막 수량도 셋이다. 사는 쪽은 가격이 8이라는 소식만 들어도 된다. 가격이 움직이는 중이거나 양쪽이 보는 가격이 다르거나 한 사람의 결정이 남의 숫자를 바꾸면 이 일치를 보장할 수 없다."
        />

      </section>

      <section id="three-roles" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 재료가 귀해졌다는 소식과 가격 인상
        </h2>
        <ShortExplainer spec={PRICE_ROLES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            소식을 들은 사람이 그에 맞춰 행동할 이유까지 생길까? 가격이 정보를 전한다는 설명에는 이 질문이 남아 있다.
          </p>

          <p className="leading-7">
            누군가 재료가 귀해졌다고 알려 줬다. 아껴야 한다는 걸 알아도 내가 아껴서 얻는 이득이 모두 남에게 돌아가면 굳이 아끼지 않을 이유가 있다.
          </p>

          <p className="leading-7">
            가격이 올랐다면 아끼지 않은 사람이 더 낸다. 사정이 바뀌었다는 소식과 그에 맞춰 행동할 이유를 같은 숫자가 전한다.
          </p>

          <p className="leading-7">
            이 숫자는 누가 물건을 가져갈지도 정한다. 가격 8을 낼 수 있는 사람은 사고 7까지만 낼 사람은 사지 못한다.
          </p>

          <p className="leading-7">
            가격 하나가 세 가지 일을 함께 맡으면 편리하다. 반면 한 가지를 바꾸려고 가격을 건드리면 다른 두 가지도 영향을 받는다.
          </p>

          <p className="leading-7">
            앞 글에서 물건을 나누는 방식을 바꾸려고 가격 상한을 뒀다. 그랬더니 가격이 오르면서 전해지던 정보와 더 만들 이유가 함께 약해졌다. 만들 사람이 줄고 누가 받을지는 따로 정해야 했다.
          </p>
        </div>

        <TermBreakdown
          title="가격 하나가 하는 세 가지 일"
          description="가격을 바꾸면 세 가지가 한꺼번에 달라질 수 있다."
          items={[
            {
              term: "알려 주기",
              description:
                "사정이 바뀌었다는 사실을 전한다. 바뀐 원인까지 알려 주지는 않는다.",
              example:
                "비용이 올랐는지 다른 곳에 더 급한 쓸 일이 생겼는지 모른 채 가격이 8이라는 정보만 받는다.",
              boundary:
                "왜 가격이 움직였는지까지 알아야 판단할 수 있을 때는 가격만으로 부족하다.",
            },
            {
              term: "따르게 하기",
              description:
                "가격 변화를 무시하면 자신에게 손해가 돌아올 수 있다.",
              example:
                "아끼지 않으면 더 내야 한다. 이 경우에는 아끼도록 따로 설득할 필요가 없다.",
              boundary:
                "손해가 본인에게 돌아올 때만 이 유인이 작동한다. 손해를 남이 떠안으면 신호를 알아도 행동이 바뀌지 않을 수 있다.",
            },
            {
              term: "누가 가져갈지 정하기",
              description:
                "그 가격을 낼 수 있는 사람에게 물건이 돌아간다.",
              example:
                "가격이 8이면 8 이상 낼 뜻이 있는 세 사람이 가져간다.",
              boundary:
                "최대 금액에는 얼마나 원하는지와 얼마나 낼 수 있는지가 함께 들어간다. 4편에서 총잉여로는 공정을 잴 수 없다고 한 까닭과 이어진다.",
            },
          ]}
        />
      </section>

      <section id="central-calculation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 숫자를 모으는 사이에 비용이 오르면
        </h2>
        <StaleDataViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글의 문제를 중앙에서 풀면 어떨까? 숫자가 열두 개인 선형 문제라 계산 자체는 어렵지 않다.
          </p>

          <p className="leading-7">
            먼저 각자에게 물어 열두 숫자를 모아야 한다. 그런데 물어본다고 모두가 사실대로 답할 이유는 없다.
          </p>

          <p className="leading-7">
            내 답에 따라 배분이 달라지면 나에게 유리하게 말할 이유가 생긴다. 사는 사람은 낮게 부르고 파는 사람은 높게 부를 수 있다.
          </p>

          <p className="leading-7">
            시장에서는 너무 낮게 부르면 사지 못하고 너무 높게 부르면 팔지 못한다. 거래할지 말지 행동으로 답하므로 다르게 말하면 자신이 손해를 볼 수 있다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            자료도 계속 달라진다. 모으는 데 시간이 걸리면 이미 지난 사정으로 계산하게 된다. 그 사이 달라진 내용은 다음 주기에야 반영된다.
          </p>

          <p className="leading-7">
            결국 낡은 자료로 정확히 계산한 답과 각자 최신 정보에 따라 대략 반응한 결과를 견줘야 한다. 어느 쪽이 나은지는 자료가 얼마나 빨리 바뀌느냐에 달렸다.
          </p>
        </div>

        <AlgorithmBlock
          title="같은 물건을 나누는 두 가지 방법"
          input={[
            "각자만 아는 숫자",
            "그 숫자가 바뀌는 속도",
            "거짓으로 답할 때의 이득",
          ]}
          steps={[
            {
              code: "중앙: 모두에게 물어 숫자를 모은다",
              note: "자료를 모으는 동안 각자의 사정이 바뀔 수 있다.",
            },
            {
              code: "중앙: 답이 사실인지 확인할 방법을 마련한다",
              note: "배분이 답에 달려 있으면 자기에게 유리하게 답할 수 있다. 확인을 거치지 않은 자료로는 올바른 답을 얻기 어렵다.",
            },
            {
              code: "중앙: 모은 숫자로 풀고 결과를 내려보낸다",
              note: "이 예에서는 계산이 가장 쉬운 단계다.",
            },
            {
              code: "시장: 값 하나를 공개하고 각자가 자기 숫자와 견준다",
              note: "행동으로 답을 받는다. 너무 낮게 부르면 못 사고 너무 높게 부르면 못 팔아 당사자에게 손해가 돌아올 수 있다.",
            },
            {
              code: "시장: 남는 쪽이 값을 밀어 다시 견주게 한다",
              note: "자료를 다시 모을 필요 없이 사정이 달라진 사람이 거래할지 곧바로 다시 정한다.",
            },
          ]}
          output="물건을 나누는 두 방법과 각각 시간이 드는 단계"
        />

        <ProgressiveDetail
          title="계산 속도가 빨라지면 답도 달라질까?"
          preview="세 단계 중 계산이 빨라져도 자료를 모으고 확인할 일이 남는다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              계산 능력이 커지면 중앙에서 푸는 쪽이 유리해 보인다. 하지만 계산 자체를 빠르게 하면 세 단계 중 마지막 한 단계의 시간만 줄어든다.
            </p>

            <p className="leading-7">
              자료를 모으는 단계도 빨라질 수 있다. 거래 기록이 자동으로 쌓이면 관찰한 행동에서 각자의 숫자를 거꾸로 추정할 수 있다. 실제로 이런 방식을 쓰는 곳이 늘었다.
            </p>

            <p className="leading-7">
              사실인지 확인하는 단계는 사정이 다르다. 답이 배분에 영향을 주는 한 유리하게 말할 이유는 남는다. 계산량을 늘려도 그런 유인까지 없애기는 어렵다.
            </p>

            <p className="leading-7">
              그래서 중앙에서 계획을 세우기보다 관찰한 행동을 바탕으로 가격을 더 자주 고치는 방식이 늘었다. 두 방법의 장점을 섞어도 정보를 모으고 확인하는 일과 각자가 가격에 반응하는 일의 차이는 남는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가격에 담기지 않은 비용도 있다
        </h2>
        <ShortExplainer spec={PRICE_OUTSIDE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            각자 흩어져 아는 정보를 가지고도 가격을 보고 결정할 수 있었다. 가격은 소식을 전하고 행동을 바꿀 이유를 주며 물건을 나누는 기준이 된다. 같은 결정을 중앙에서 내리려면 계산에 앞서 자료부터 모아 확인해야 한다.
          </p>

          <p className="leading-7">
            여기까지가 이 책의 2장이다. 3편에서는 가격이 정해지는 과정을, 4편에서는 그 결과를 평가하는 방법을 살폈다. 이번에는 각자가 가진 정보만으로 그 결과에 이를 수 있는 이유를 따졌다.
          </p>

          <p className="leading-7">
            지금까지의 계산에는 한 사람의 결정이 다른 사람의 숫자를 바꾸지 않는다는 가정이 있었다. 각자의 선택을 합치던 식에도 들어간 조건이다.
          </p>

          <p className="leading-7">
            내 결정 때문에 남의 비용이 오르는데 내 장부에 그 돈을 쓰지 않는다면 어떨까? 내가 보는 가격에는 그 비용이 빠져 있다.
          </p>

          <p className="leading-7">
            다음 글부터는 세 경우를 차례로 살핀다. 가격에 담기지 않는 비용이 있거나, 값을 받을 수 없거나, 한쪽만 정보를 알고 있을 때다.
          </p>

          <p className="leading-7">
            가격이 아예 없거나 파는 사람이 혼자서 가격을 정할 수 있는 경우는 여기서 다루지 않는다. 가격이 잘 전달돼도 <Link to="/economics/prices/surplus-and-efficiency#not-fairness">총잉여로 공정을 잴 수 없다는 한계</Link>는 그대로다. 정보가 잘 전해졌다는 사실만으로 좋은 결과라고 판단할 수는 없다.
          </p>
        </div>
      </section>
    </div>
  );
}
