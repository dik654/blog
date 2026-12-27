import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BUYERS, SELLERS, MARKET_GAP, TRADE_SCORE } from "./supply-demand-and-equilibrium/viz/sectionHeads.shorts";
import MarketLadderViz from "./supply-demand-and-equilibrium/viz/MarketLadderViz";
import ShiftVsMoveViz from "./supply-demand-and-equilibrium/viz/ShiftVsMoveViz";

/**
 * 서로의 사정을 몰라도 가격이 정해지는 이유
 *
 * 경제 시리즈 3편. 2편이 남긴 "구간 안 어디로 정해지는가"를 받는다. 두 줄의
 * 정체와 값이 움직이는 이유, 그리고 곡선 이동과 곡선 위 이동의 구분까지가
 * 범위다. 그 결과가 좋은 것인지는 4편의 몫이다.
 */
export default function SupplyDemandAndEquilibriumArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가온과 나루가 거래하던 곳에 사람이 더 오면
        </h2>
        <MarketLadderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            가온과 나루가 케이크 한 개를 빵 1판과 2판 사이에서 바꾸면 둘 다 이득이다. 앞 글의 계산으로는 그중 어느 비율을 택할지 알 수 없었다. 두 사람이면 흥정하면 된다. 상대가 수천 명이라면 어떨까?
          </p>

          <p className="leading-7">
            시장에 나온 수천 명은 서로의 사정을 모른다. 파는 사람은 내가 얼마까지 낼지 모르고 나는 그 물건을 만드는 데 얼마가 드는지 모른다.
          </p>

          <p className="leading-7">
            그래도 첫 그림처럼 같은 물건을 사고팔 때 가격은 한곳으로 모일 수 있다. 한 사람이 나서서 정할 필요도 없다.
          </p>
        </div>

        <ContentBoundary article="supply-demand-and-equilibrium" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>서로의 사정을 모르는 사람들이 어떻게 한 가격에 거래할까?</strong>
          </p>

          <p className="leading-7">
            먼저 어느 가격에서 몇 명이 물건을 사려 하고 몇 명이 팔려 하는지 세어 보자. 양쪽 수가 다르면 누가 가격을 바꾸려 할까? 가격이 달라졌을 때 사람들이 원래 생각하던 금액까지 바뀌었는지도 구별해 보자.
          </p>

          <p className="leading-7">
            가격이 정해지는 과정까지만 살핀다. 그 결과가 좋은지는 다음 글에서 따진다.
          </p>
        </div>
      </section>

      <section id="demand-side" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 가격이 7이면 누가 살까?
        </h2>
        <ShortExplainer spec={BUYERS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            사는 사람마다 물건 하나에 낼 마음이 있는 최대 금액이 있다. 가격이 그보다 높으면 사지 않고 낮으면 산다. 이 예에서는 같은 금액이어도 산다고 정한다.
          </p>

          <p className="leading-7">
            그 금액을 정할 때는 취향과 함께 그 돈을 다른 곳에 쓰면 무엇을 얻을지도 생각한다. 사려고 내놓은 돈으로 누릴 수 있었던 다른 기회가 앞 두 글에서 살핀 기회비용이다.
          </p>

          <p className="leading-7">
            돈을 쓸 다른 곳이 사람마다 다르니 낼 뜻이 있는 금액도 다르다. 여섯 명을 최대 금액이 큰 순서로 세웠더니 10, 9, 8, 7, 6, 5였다고 하자.
          </p>

          <p className="leading-7">
            가격이 7이면 10부터 7까지 네 명이 산다. 8로 올리면 세 명만 남는다. 가격을 높일수록 그만큼 낼 뜻이 있는 사람이 줄어든다.
          </p>

          <p className="leading-7">
            이 줄을 보면 각자 어떤 기회를 얼마나 포기할 수 있는지 알 수 있다. 가격마다 살 뜻이 있는 수량을 세어 나타낸 것이 수요곡선이다.
          </p>
        </div>
      </section>

      <section id="supply-side" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 가격이 7이면 누가 팔까?
        </h2>
        <ShortExplainer spec={SELLERS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            파는 쪽은 한 개를 더 만드는 데 얼마가 드는지 본다. 그보다 더 받으면 만들고 덜 받으면 만들지 않는다. 이 예에서는 비용만큼 받아도 판다고 정한다.
          </p>

          <p className="leading-7">
            첫 글에서 빵을 한 판 더 구울지 따진 방법이다. 장사 전체에서 평균으로 얼마가 남는지와 이번 한 개에서 얼마가 남는지는 다르다. 한 개를 더 만들 때 드는 한계비용을 가격과 견준다.
          </p>

          <p className="leading-7">
            여섯 개를 한계비용이 낮은 순서로 세웠더니 4, 5, 6, 7, 8, 9였다고 하자. 가격이 7이면 비용이 4부터 7까지인 네 개가 나온다. 가격을 6으로 낮추면 세 개만 나온다.
          </p>

          <p className="leading-7">
            이 비용도 기회비용이다. 물건을 만드는 데 쓴 시간과 재료를 다른 곳에 썼다면 얻었을 가치다. 앞 글에서 직접 구울 때 포기한 빵을 세던 것과 같다.
          </p>

          <p className="leading-7">
            사는 쪽과 파는 쪽 모두 기회비용을 따진다. 어느 한쪽의 줄만 봐서는 가격을 알 수 없다.
          </p>
        </div>

        <CitationBlock
          source="Alfred Marshall, Principles of Economics, Vol. I, 3rd ed. (Macmillan, 1895), bk. V ch. III §7, p. 427"
          citeKey={1}
          href="https://archive.org/details/principlesofecon01marsrich"
        >
          무엇이 가격을 정하는지 효용과 생산비를 두고 벌어진 논쟁을 마셜은 가위에 빗댔다. &ldquo;we might as reasonably dispute whether it is the upper or the lower blade of a pair of scissors that cuts a piece of paper&rdquo;라고 썼다. 한쪽 날을 고정한 채 다른 쪽을 움직이면 움직인 날이 종이를 자른 듯 보여도 정확한 설명은 아니라는 단서도 붙였다. 1895년 Macmillan 3판 본문을 Internet Archive 스캔으로 직접 대조했다. 널리 인용하는 &ldquo;under blade&rdquo;는 뒤 판본의 표현이고 3판은 위와 같이 &ldquo;lower blade&rdquo;다.
        </CitationBlock>
      </section>

      <section id="adjustment" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 사려는 사람이 네 명 더 많으면
        </h2>
        <ShortExplainer spec={MARKET_GAP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            사려는 수량에서 팔려는 수량을 빼 보자. 이 차이를 보면 누가 먼저 가격을 바꿀 이유가 있는지 알 수 있다.
          </p>

          <p className="leading-7">
            가격이 5면 여섯 명이 사려는데 물건이 두 개뿐이라 네 명이 사지 못한다. 그중에는 더 낼 뜻이 있는 사람이 있다. 이 사람이 가격을 더 높게 부르면 가격이 올라간다.
          </p>

          <p className="leading-7">
            가격이 9면 물건이 여섯 개나 나와도 사려는 사람은 두 명뿐이라 네 개가 남는다. 물건을 못 판 사람 중에는 가격을 조금 깎아도 이득인 사람이 있다. 이때는 가격이 내려간다.
          </p>

          <p className="leading-7">
            가격이 7이면 사려는 사람도 팔려는 사람도 네 명이다. 못 사서 더 부를 사람도 못 팔아서 깎을 사람도 없다. 가격을 바꿀 이유가 사라진다.
          </p>

          <p className="leading-7">
            이렇게 수요량과 공급량의 차이가 0이 되는 지점을 균형이라고 한다. 이 예에서 눈여겨볼 점은 다른 가격에서 출발해도 다시 그쪽으로 움직인다는 사실이다.
          </p>
        </div>

        <ExplainedFormula
          question="가격은 왜 7로 돌아올까?"
          idea="사려는 수량과 팔려는 수량의 차이가 0이면 가격을 바꿀 이유가 사라진다. 사려는 쪽이 더 많으면 가격이 오르고 팔려는 쪽이 더 많으면 내린다. 가격이 오를수록 수요량이 줄고 공급량이 늘 때는 어느 쪽에서 출발해도 그 차이를 줄이는 방향으로 움직인다."
          formula={String.raw`P^{*} : Q_d(P^{*}) = Q_s(P^{*}), \qquad \Delta P \;\propto\; Q_d(P) - Q_s(P)`}
          annotatedFormula={String.raw`\underbrace{Q_d(P^{*}) = Q_s(P^{*})}_{\text{멈추는 자리}}, \qquad \underbrace{\Delta P \;\propto\; Q_d(P) - Q_s(P)}_{\text{그 자리로 미는 힘}}`}
          mobileFormula={String.raw`\begin{gathered}Q_d(P^*)=Q_s(P^*)\\\Delta P\propto Q_d(P)-Q_s(P)\end{gathered}`}
          operations={[
            {
              expression: String.raw`Q_d(P) - Q_s(P)`,
              annotation: [
                "그 가격에 사려는 수량에서 팔려는 수량을 뺀 값이다. 양수면 못 산 사람이 남고 음수면 못 판 사람이 남는다.",
                "거래하지 못한 쪽에서 가격을 바꿀 이유가 생긴다. 못 산 사람은 더 부를 수 있고 못 판 사람은 깎을 수 있다.",
              ],
            },
            {
              expression: String.raw`\Delta P \;\propto\; Q_d(P) - Q_s(P)`,
              annotation: [
                "가격 변화의 부호가 수요량에서 공급량을 뺀 값의 부호와 같다.",
                "양의 비례 상수는 가격이 움직이는 속도를 바꾼다. 방향이 같아도 시장마다 균형에 닿는 시간은 다를 수 있다.",
              ],
            },
            {
              expression: String.raw`Q_d(P^{*}) = Q_s(P^{*})`,
              annotation: [
                "수량의 차이가 0이어서 가격을 바꿀 이유가 없는 지점이다.",
                "가격이 오를 때 Q_d가 계속 줄고 Q_s가 계속 늘면 이런 P는 많아야 하나다. 차이에 따라 가격을 조금씩 조정하면 그 지점으로 향한다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`Q_d(P)`,
              name: "그 가격에 사려는 수량",
              description:
                "최대 금액이 P 이상인 사람 수다. P가 오르면 줄어든다.",
            },
            {
              symbol: String.raw`Q_s(P)`,
              name: "그 가격에 팔려는 수량",
              description:
                "한 개를 더 만드는 비용이 P 이하인 경우를 센다. P가 오르면 늘어난다.",
            },
            {
              symbol: String.raw`P^{*}`,
              name: "균형 가격",
              description:
                "두 수량이 같아져 어느 쪽도 가격을 바꿀 이유가 없는 가격이다.",
            },
          ]}
          assumptions={[
            "가격이 오를 때 수요량은 줄고 공급량은 는다고 가정한다. 이 방향이 바뀌면 두 곡선이 여러 번 만나거나 가격이 균형에서 더 멀어질 수 있다.",
            "못 산 사람은 가격을 더 부를 수 있고 못 판 사람은 깎을 수 있다고 본다. 규제로 가격을 묶어 두면 수량이 달라도 가격이 움직이지 못한다.",
            "모두 같은 물건을 즉시 거래한다고 본다. 품질이 다르거나 상대를 찾는 데 시간이 걸리면 가격이 하나로 모이지 않고 흩어질 수 있다.",
          ]}
          interpretation="사는 쪽의 최대 금액은 10, 9, 8, 7, 6, 5이고 파는 쪽의 비용은 4, 5, 6, 7, 8, 9다. 가격이 5면 여섯 대 둘이라 차이가 4다. 가격이 올라 6이 되면 다섯 대 셋으로 차이가 2가 된다. 7이면 넷 대 넷이라 차이가 0이다. 9에서 시작해도 둘 대 여섯이라 차이가 −4여서 가격이 7 쪽으로 내려간다. 비례식에서는 차이가 클수록 가격이 더 많이 움직인다. 다만 늘 같은 자리로 모인다는 보장은 없다. 가격이 오를수록 팔려는 수량이 오히려 줄 때는 가격이 균형에서 멀어질 수도 있다."
        />

        <AlgorithmBlock
          title="이 예에서 가격을 한 칸씩 바꿔 균형 찾기"
          input={[
            "사려는 쪽의 최대 금액 목록",
            "파는 쪽의 한 개당 비용 목록",
            "처음 불러 볼 가격 하나",
          ]}
          steps={[
            {
              code: "Qd ← #{최대 금액 ≥ P};  Qs ← #{드는 값 ≤ P}",
              note: "주어진 가격에서 두 줄의 길이를 센다. 각자 그 가격에 거래할지 정하면 되므로 남의 비용을 물을 필요가 없다.",
            },
            {
              code: "if Qd > Qs: P ← P + 1",
              note: "사지 못한 사람 중 더 낼 뜻이 있는 사람이 가격을 높여 부른다.",
            },
            {
              code: "if Qd < Qs: P ← P - 1",
              note: "팔지 못한 사람 중 조금 깎아도 이득인 사람이 가격을 낮춘다.",
            },
            {
              code: "if Qd = Qs: return P",
              note: "가격을 바꿀 이유가 있는 사람이 없다.",
            },
            {
              code: "Qd가 줄고 Qs가 느는지 확인한다",
              note: "방향이 다르면 위 절차가 가격을 균형에서 더 멀어지게 할 수 있다. 그때는 모든 P에서 두 수량의 차이를 확인해야 한다.",
            },
          ]}
          output="두 수량의 차이가 0인 가격과 그때의 거래량"
          repeatUntil="사려는 양과 팔려는 양이 같아질 때까지"
        />

        <ProgressiveDetail
          title="가격과 수량 중 무엇이 먼저 움직일까?"
          preview="마셜은 같은 균형에 이르는 과정을 생산량이 바뀌는 쪽에서 설명했다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              앞의 절차에서는 사려는 수량과 팔려는 수량의 차이에 따라 가격을 바꿨다. 못 산 사람이 가격을 올리고 못 판 사람이 가격을 내렸다.
            </p>

            <p className="leading-7">
              마셜은 한 수량에서 두 가격을 견줬다. 사는 쪽이 낼 가격이 파는 쪽이 받아야 할 가격보다 크면 생산량이 늘고 작으면 줄어드는 힘이 작용한다. 두 가격이 같으면 &ldquo;더 늘어나려는 경향도 줄어들려는 경향도 없다&rdquo;고 썼다.
            </p>

            <p className="leading-7">
              이 예처럼 가격이 오를 때 수요량은 줄고 공급량은 늘면 두 설명이 가리키는 균형은 같다. 같은 가격에서 두 수량이 일치하는 점과 같은 수량에서 두 가격이 일치하는 점이 겹치기 때문이다.
            </p>

            <p className="leading-7">
              만드는 데 시간이 오래 걸려 가격이 먼저 뛰고 수량이 나중에 따라오면 두 설명이 그리는 경로가 달라진다. 여기서는 이런 경우까지 다루지 않는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="shift-vs-move" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 똑같이 8이 돼도 한쪽만 유지되는 이유
        </h2>
        <ShiftVsMoveViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            가격이 오르면 사는 양이 줄어든다. 한편 사람들이 더 사려 하면 가격이 오른다. 둘을 섞어 쓰면 가격이 오른 까닭을 가격이 올랐다는 말로 설명하게 된다.
          </p>

          <p className="leading-7">
            먼저 줄 자체가 바뀌었는지 보자. 가격만 바뀌면 같은 줄에서 몇 명이 들어오고 나간다. 사람들이 낼 금액이나 만드는 비용이 바뀌면 줄 전체가 옮겨 간다.
          </p>

          <p className="leading-7">
            처음에는 가격 7에 네 개가 거래됐다. 다른 조건은 그대로 두고 가격만 8로 올리면 사려는 쪽은 셋이고 팔려는 쪽은 다섯이다. 두 개를 못 파니 가격은 다시 7로 내려간다.
          </p>

          <p className="leading-7">
            이번에는 모두가 2씩 더 낼 마음이 생겼다고 하자. 사려는 줄 전체가 올라간다. 새 균형은 가격 8에 다섯 개다. 이때는 8이 유지된다.
          </p>

          <p className="leading-7">
            반대로 만드는 비용이 모두 2씩 낮아지면 팔려는 줄이 내려간다. 새 균형은 가격 6에 다섯 개다. <strong>두 경우 모두 다섯 개가 거래됐지만 가격은 8과 6으로 반대 방향으로 움직였다.</strong> 어느 줄이 움직였는지 알려면 가격과 수량을 함께 봐야 한다.
          </p>
        </div>

        <TermBreakdown
          title="가격과 거래량을 나란히 보면"
          description="둘 중 한 줄만 움직였다면 가격과 거래량이 어느 방향으로 바뀌었는지 살펴 그 줄을 찾을 수 있다."
          items={[
            {
              term: "값이 오르고 양도 늘었다",
              description: "사려는 줄이 위로 옮겨 간 경우다.",
              example:
                "모두 2씩 더 낼 뜻이 생겨 가격 7에 네 개에서 가격 8에 다섯 개로 바뀐다.",
              boundary:
                "두 줄이 동시에 움직일 수도 있다. 여기서는 한쪽만 움직였다고 가정한다.",
            },
            {
              term: "값이 내리고 양은 늘었다",
              description: "팔려는 줄이 아래로 옮겨 간 경우다.",
              example:
                "비용이 2씩 내려가 가격 7에 네 개에서 가격 6에 다섯 개로 바뀐다.",
              boundary:
                "거래량은 앞의 경우와 똑같이 다섯 개다. 수량만 보면 둘을 가려낼 수 없다.",
            },
            {
              term: "값만 바뀌었다",
              description:
                "누군가 다른 가격을 불렀을 뿐 두 줄은 그대로다.",
              example:
                "가격을 8로 부르면 사려는 사람이 셋, 팔려는 사람이 다섯이라 두 개가 남는다.",
              boundary:
                "못 판 사람이 깎으면 원래 가격으로 돌아온다. 가격을 묶어 두면 팔지 못한 물건이 계속 남는다.",
            },
          ]}
        />
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가격이 7로 정해지면 누가 이득일까?
        </h2>
        <ShortExplainer spec={TRADE_SCORE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            사려는 사람은 많이 낼 순서로, 팔려는 사람은 만드는 비용이 적게 드는 순서로 섰다. 두 줄의 길이가 같아지면 가격이 멈춘다. 가격만 바뀌어 줄에서 몇 명이 빠지는 일과 줄 전체가 옮겨 가는 일은 구분해야 한다.
          </p>

          <p className="leading-7">
            앞 글에서 남은 질문에 이제 답할 수 있다. 어떤 비율로 바꿀지는 두 줄의 모양이 정한다. 서로의 사정을 알거나 마주 앉아 흥정할 필요도 없다.
          </p>

          <p className="leading-7">
            가격 7에 네 개가 거래된 결과는 좋다고 할 수 있을까? 무엇을 기준으로 판단할까? 7을 낼 뜻이 없어 사지 못한 두 사람은 어떻게 봐야 할까?
          </p>

          <p className="leading-7">
            다음 글에서는 거래로 생긴 이득이 얼마인지, 그 이득을 누가 가져갔는지 계산한다. 가격을 묶어 두면 그 몫이 어떻게 달라지는지도 살핀다.
          </p>

          <p className="leading-7">
            여기서는 모두가 같은 물건을 사고팔고 가격을 함께 안다고 가정했다. 물건이 서로 다르거나 한쪽만 아는 정보가 있으면 이야기가 달라진다. 그 경우는 뒤에서 따로 다룬다. 파는 사람이 한 명뿐이라 가격을 정할 수 있을 때도 이 절차를 그대로 쓸 수는 없다.
          </p>
        </div>
      </section>
    </div>
  );
}
