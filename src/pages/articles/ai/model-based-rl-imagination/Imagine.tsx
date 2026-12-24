import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: short-imagine → compounding → latent-why. 숫자는 ../model-based-rl-imagination.tsx 머리 주석. */
export default function Imagine() {
  return (
    <>
      <section id="short-imagine" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 짧게 상상하고 끝은 가치망에 맡깁니다: 5.39를 손으로 구해 봅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            상상 궤적을 학습 데이터로 쓰면 상태를 받아 행동을 내는 정책망과, 상태에서 앞으로 받을 수익을 추정하는 가치망을 함께 배울 수 있습니다. 상상은 길게 못 하므로 짧게 굴리고, 끝에서 가치망의 추정으로 이어 붙입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 3스텝 상상 수익"
          question="할인율 0.9에서 상상 보상이 (−1, −1, +9)이고 끝 상태 가치 추정이 0일 때와 4일 때 수익은 얼마인가요?"
          scope="설명용 가정입니다. 할인율 0.9, 상상 길이 3스텝. 끝 상태 가치는 가치망이 낸 추정이라고 봅니다."
          steps={[
            {
              label: "첫 보상",
              expression: "1 × (−1)",
              result: "−1",
              reason: "첫 스텝은 할인하지 않습니다.",
            },
            {
              label: "둘째 보상",
              expression: "0.9 × (−1)",
              result: "−0.9",
              reason: "먼 보상일수록 할인율을 한 번 더 곱합니다.",
            },
            {
              label: "셋째 보상",
              expression: "0.81 × 9",
              result: "7.29",
              reason: "0.9 × 0.9 = 0.81을 곱합니다.",
            },
            {
              label: "끝 가치가 0일 때 수익",
              expression: "−1 − 0.9 + 7.29 + 0.729 × 0",
              result: "5.39",
              reason: "끝 상태가 목표라서 이어 붙일 값이 없을 때입니다.",
            },
            {
              label: "끝 가치가 4일 때 수익",
              expression: "5.39 + 0.729 × 4 = 5.39 + 2.916",
              result: "약 8.31",
              reason: "목표가 아니고 가치망이 여기서 앞으로 4쯤 더 받는다고 하면 그 값을 0.729배로 할인해 더합니다.",
            },
          ]}
          conclusion="짧은 상상에 끝 가치를 이어 붙이면 먼 미래를 직접 굴리지 않고도 수익을 얻습니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            짧은 상상과 끝의 가치라는 짝은 Dreamer와 TD-MPC 계열이 공통으로 씁니다. 상상이 길어질수록 다음 절의 오차가 불어나서, 몇 스텝만 믿고 나머지는 학습된 가치에 맡기는 것이 이 짝의 이유입니다.
          </p>
          <p className="leading-7">
            이 방식에서 상상 수익의 기울기를 모델을 거슬러 구할 수도 있습니다. 전이 모델이 미분 가능한 신경망이면 행동을 조금 바꿀 때 상상 수익이 얼마나 바뀌는지를 역전파로 얻고, 이것이 아래 Dreamer 설명의 핵심입니다.
          </p>
        </div>
      </section>

      <section id="compounding" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 오차는 스텝마다 불어납니다: 한 스텝 0.1이 열 스텝에 2.292가 됩니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            물체가 속도 1에서 출발해 매 스텝 일정 비율로 느려진다고 합시다. 실제 비율은 0.8인데 모델은 0.9로 배웠습니다. 한 스텝의 속도 오차 0.1은 작아 보입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">스텝</th>
                <th className="py-2 pr-3">모델 위치</th>
                <th className="py-2 pr-3">실제 위치</th>
                <th className="py-2">위치 오차</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">1</td><td className="py-2 pr-3">0.900</td><td className="py-2 pr-3">0.800</td><td className="py-2">0.100</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2</td><td className="py-2 pr-3">1.710</td><td className="py-2 pr-3">1.440</td><td className="py-2">0.270</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">3</td><td className="py-2 pr-3">2.439</td><td className="py-2 pr-3">1.952</td><td className="py-2">0.487</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">10</td><td className="py-2 pr-3">5.862</td><td className="py-2 pr-3">3.570</td><td className="py-2">2.292</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            오차는 단순히 더해지는 것이 아닙니다. 틀린 상태가 다음 예측의 입력이 되어 다음 오차를 키웁니다. 한 스텝 0.100이 열 스텝 뒤 2.292가 되며, 이 숫자는 모두 설명을 위한 가정입니다.
          </p>
          <p className="leading-7">
            두 번째 원인은 배울 때와 쓸 때의 입력이 다르다는 것입니다. 학습 때 모델은 늘 진짜 이전 상태를 받고 다음을 맞힙니다. 쓸 때는 자기가 낸 이전 상태를 받는데, 자기 출력에는 학습 때 못 본 흐림이나 찌그러짐이 있고 모델은 그런 입력에서 어떻게 할지 배운 적이 없습니다.
          </p>
          <p className="leading-7">
            줄이는 방법은 다섯 갈래입니다. 자주 다시 관측하기, 학습 때 여러 스텝을 굴린 결과에도 손실 걸기, 입력에 일부러 잡음을 넣고 그 양을 알려 주기, 자기 출력을 이어 먹게 학습하기, 짧게 상상하고 끝을 가치에 맡기기입니다.
          </p>
          <p className="leading-7">
            자주 다시 관측하기는 기존 글이, 짧은 상상과 끝 가치는 앞 절이 다룹니다. 잡음 주입과 자기 출력 학습은 영상을 이어 그리는 모델의 방법이라 이 블로그에 아직 전용 글이 없습니다. <Link to="/cs/ai/world-model-five-meanings#who-fixes">닫힌 고리와 열린 줄</Link>도 같은 숫자를 씁니다.
          </p>
        </div>
      </section>

      <section id="latent-why" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 화면에서 굴리면 안 되는 이유는 12,288개 대 수십 개입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            64×64 컬러 화면은 12,288개의 숫자입니다. 이것을 15스텝씩 수천 갈래로 굴리려면 매 스텝 화면을 새로 그려야 합니다. 화면을 수십 개 숫자로 줄인 잠재 벡터에서 굴리면 한 스텝이 작은 행렬 연산 몇 번이 됩니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 화면에서 굴릴 때와 잠재에서 굴릴 때"
          question="후보 1,000개를 15스텝씩 상상할 때 매 스텝 만들어야 하는 숫자는 화면 대 잠재 64개에서 각각 몇 개인가요?"
          scope="설명용 가정입니다. 후보 1,000개, 15스텝, 화면 64×64×3, 잠재 64개. 연산 시간이 아니라 만들어야 하는 숫자 수만 비교합니다."
          steps={[
            {
              label: "상상 스텝 수",
              expression: "1,000 × 15",
              result: "15,000",
              reason: "후보마다 15스텝을 굴립니다.",
            },
            {
              label: "화면에서 굴릴 때",
              expression: "15,000 × 12,288",
              result: "184,320,000개",
              reason: "매 스텝 화면 한 장분의 숫자를 새로 만듭니다.",
            },
            {
              label: "잠재에서 굴릴 때",
              expression: "15,000 × 64",
              result: "960,000개",
              reason: "매 스텝 잠재 벡터만 만듭니다.",
            },
            {
              label: "비율",
              expression: "12,288 ÷ 64",
              result: "192배",
              reason: "스텝 수와 후보 수가 같으므로 숫자 수의 비율이 곧 차이입니다.",
            },
          ]}
          conclusion="화면을 그리는 일은 학습할 때만 하고 상상할 때는 잠재만 굴리면 숫자 수가 192분의 1이 됩니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            부수 효과가 하나 있습니다. 잠재가 잘 배워지면 배경 무늬처럼 결과와 무관한 것을 예측하느라 용량을 쓰지 않습니다. 다만 보장은 아닙니다. 복원 손실은 화면의 넓은 면적을 먼저 맞추려 해서 작은 공 하나를 놓칠 수 있습니다.
          </p>
          <p className="leading-7">
            이 약점이 뒤에 화면을 아예 복원하지 않는 갈래와 표현 예측 갈래가 나온 이유입니다. 이 글은 복원하는 쪽까지만 다루고, 복원 없는 쪽은 별도 글이 맡습니다. 표현이 어떤 정보를 보존해야 하는지는 <Link to="/cs/ai/visual-representation-tokenizers">시각 표현 토크나이저</Link>의 마지막 절에서 이어집니다.
          </p>
        </div>
      </section>
    </>
  );
}
