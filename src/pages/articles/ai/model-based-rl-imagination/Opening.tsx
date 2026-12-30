import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IMAGINATION_SHORT } from "./viz/imagine.shorts";
import { OVERVIEW_HEAD_SHORT, STATE_HEAD_SHORT, GRID_HEAD_SHORT, EXPLOSION_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → not-state → transition → explosion. 숫자는 ../model-based-rl-imagination.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 한 판에 몇 분이 걸리고 로봇은 넘어진다: 실제로 해 보는 것이 비싸다</h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            게임 하나를 잘하도록 배우는 에이전트가 수백만 판을 해야 한다고 하자. 한 판이 몇 분이면 판 수만큼 시간이 들고, 로봇이라면 한 번 실패할 때마다 기계가 넘어지거나 부서진다.
          </p>
          <p className="leading-7">
            환경이 어떻게 반응하는지 흉내 내는 모델이 있으면 그 안에서 값싸게 시도해 볼 수 있다. 이 글의 주제는 그 모델, 곧 전이 모델과 그 안에서 연습해 배우는 방법이다.
          </p>
          <p className="leading-7">
            <Link to="/cs/ai/world-model-five-meanings">입구 글</Link>이 나눈 다섯 갈래 가운데 첫째 갈래이고, 쓰임은 둘로 갈린다. 행동하기 전에 후보를 굴려 고르는 계획이 하나이고, 상상 궤적으로 행동을 내는 망을 배우는 정책 학습이 다른 하나이다.
          </p>
        </div>
        <ShortExplainer spec={IMAGINATION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림이 보여 주는 것은 세 가지다. 모델 안에서 굴리면 진짜 환경을 건드리지 않고 후보를 비교할 수 있고, 모델이 틀린 곳에서는 오차가 불어나며, 화면 대신 작은 숫자 묶음에서 굴려야 계산이 된다.
          </p>
          <p className="leading-7">
            이어지는 절은 이 세 가지를 숫자로 푼다. 표현을 예측해 후보를 고르는 방법은 <Link to="/cs/ai/world-model-latent-planning">월드모델 계획</Link>에서 한 예로 끝까지 따라갔으므로 여기서는 되풀이하지 않는다.
          </p>
        </div>
        <ContentBoundary article="model-based-rl-imagination" />
      </section>

      <section id="not-state" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 화면 한 장은 상태가 아니다: 공의 속도는 한 장에 없다</h2>
        <ShortExplainer spec={STATE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            상태란 다음에 일어날 일을 정하는 데 충분한 정보를 말한다. 공 한 장면만 봐서는 공이 어느 쪽으로 얼마나 빨리 가는지 알 수 없으니 화면 한 장은 보통 상태가 아니다.
          </p>
          <p className="leading-7">
            그래서 관측과 상태를 나눠 부른다. 관측은 카메라가 준 화면 같은 입력이고, 상태는 지난 관측들을 요약해 다음을 정하기에 충분하도록 만든 것이다. 모델은 관측이 아니라 이 요약 위에서 굴린다.
          </p>
          <p className="leading-7">
            전이 모델은 상태와 행동을 받아 다음 상태를 내고, 보상 모델은 같은 입력에서 보상을 낸다. 모델을 쓰지 않는 강화학습은 실제 경험만으로 이 상태에서 이 행동이 얼마나 좋은지를 배우는 반면, 모델을 쓰는 쪽은 이 두 모델을 먼저 배운 뒤 그 안에서 경험을 더 만들어 낸다.
          </p>
          <p className="leading-7">
            궤적, 수익, 정책 같은 강화학습의 기본 낱말은 <Link to="/cs/ai/rl-foundations-for-llm-post-training">강화학습 기초</Link>에서 다룬다. 여기서는 한 걸음 더 나아가 환경의 반응을 모델로 흉내 내는 쪽을 본다.
          </p>
        </div>
      </section>

      <section id="transition" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 격자에서 3스텝을 상상해 행동을 고르면 +7짜리 길이 보인다</h2>
        <ShortExplainer spec={GRID_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            3×3 격자에서 말이 (0,0)에서 시작하고 목표는 (2,1), 함정은 (1,0)이라고 하자(설명용 가정). 한 칸 이동마다 −1, 목표에 들어가면 +10, 함정에 들어가면 −10을 받고 끝난다. 배운 전이 모델은 행동한 방향으로 한 칸 가고, 벽이면 제자리에 둔다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">후보(3스텝)</th>
                <th className="py-2 pr-3">모델이 상상한 경로</th>
                <th className="py-2">상상 수익</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">→ → ↑</td>
                <td className="py-2 pr-3">(1,0) 함정에서 끝남</td>
                <td className="py-2">−1 −10 = −11</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">↑ → →</td>
                <td className="py-2 pr-3">(0,1), (1,1), (2,1) 목표</td>
                <td className="py-2">−1 −1 −1 +10 = +7</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">→ ↑ →</td>
                <td className="py-2 pr-3">(1,0) 함정에서 끝남</td>
                <td className="py-2">−11</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">↑ ↑ →</td>
                <td className="py-2 pr-3">(0,1), (0,2), (1,2)</td>
                <td className="py-2">−3</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            가장 좋은 것은 둘째다. 실제로는 첫 행동 ↑만 실행하고 다시 관측하는데, 이 재관측 부분은 기존 글이 이미 다루었다. 이 글이 새로 보탤 것은 후보가 폭발하는 문제와 모델이 틀린 경우, 둘이다.
          </p>
          <p className="leading-7">
            모델이 틀린 경우부터 보자. 실제 격자에서 (0,1)과 (1,1) 사이에 벽이 있는데 모델은 그것을 모른다고 하면, 모델은 둘째 후보에 +7을 주지만 실제 말은 (0,1)에 멈춘다.
          </p>
          <p className="leading-7">
            여기서 계획기의 성질이 드러난다. 점수가 가장 높은 후보를 고르는 절차는 과대평가된 후보를 고르기 쉬워서, 모델이 낙관적으로 틀린 곳을 일부러 찾아가는 셈이 된다. 뒤에 나오는 꿈속 꼼수와 같은 뿌리의 약점이다.
          </p>
        </div>
      </section>

      <section id="explosion" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 후보가 폭발하면 계획을 그만두고 정책을 배운다</h2>
        <ShortExplainer spec={EXPLOSION_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            행동이 4개이고 3스텝이면 후보는 4³ = 64개라 다 셀 수 있다. 15스텝이면 4¹⁵ = 1,073,741,824개, 약 10.7억 개라 모든 후보의 수익을 하나씩 계산하기 어렵다.
          </p>
          <p className="leading-7">
            그래서 길이 셋으로 갈린다. 후보를 표본으로 뽑아 좋은 쪽으로 좁히는 방법(기존 글의 CEM), 트리에서 유망한 갈래만 넓히는 방법, 그리고 아예 계획을 그만두고 상상 궤적으로 정책을 배우는 방법이다.
          </p>
          <p className="leading-7">
            계획은 행동할 때마다 후보를 굴려야 하니 매번 비싸다. 정책은 상태를 받아 행동을 내는 망 하나를 미리 배워 두고, 쓸 때는 그 망을 한 번만 부른다. 비용을 배울 때 한 번 치르고 쓸 때는 싸게 쓰는 교환이다.
          </p>
          <p className="leading-7">
            이 교환이 Dreamer 계열의 핵심이다. 다음 절은 상상 궤적으로 정책을 배우되, 오차가 쌓이지 않도록 상상을 짧게 끊는 방법을 풀어 본다.
          </p>
        </div>
      </section>
    </>
  );
}
