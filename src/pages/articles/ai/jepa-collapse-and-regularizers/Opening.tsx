import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { JEPA_COLLAPSE_SHORT } from "./viz/collapse.shorts";
import { TABLE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const Z_ROWS = [
  ["조각 1", "(1.2, 0.6)", "(1.0, 0.8)", "0.04 + 0.04", "0.08"],
  ["조각 2", "(0.6, 1.2)", "(0.8, 1.0)", "0.04 + 0.04", "0.08"],
  ["조각 3", "(−0.6, −1.2)", "(−0.8, −1.0)", "0.04 + 0.04", "0.08"],
  ["조각 4", "(−1.2, −0.6)", "(−1.0, −0.8)", "0.04 + 0.04", "0.08"],
];

/** 본문 대응: overview → collapse-table. 숫자는 ../jepa-collapse-and-regularizers.tsx 머리 주석(설명용 가정). */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 손실이 0.000까지 내려갔는데 표현이 쓸모없다</h2>
        <ShortExplainer spec={JEPA_COLLAPSE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            가린 조각의 표현을 맞히는 모델을 학습시키다 보면 손실 곡선이 한 시간 만에 0.000 근처로 떨어지는 날이 있다. 성공처럼 보이지만 이 표현으로 선형 분류기를 얹어 보면 정확도가 찍어 맞히는 수준이고, 어떤 조각을 넣어도 인코더가 내놓는 벡터가 거의 같다.
          </p>
          <p className="leading-7">
            표현을 맞히는 학습은 목표도 같은 인코더 계열이 만든다는 점에서 문제가 생긴다. 목표 표현을 만드는 쪽이 모든 입력을 같은 벡터로 보내 버리면 예측기도 그 벡터 하나만 내면 되므로, 오차를 줄이는 가장 싼 길이 아무것도 배우지 않는 것이 된다. 이 해를 붕괴라고 부른다.
          </p>
          <p className="leading-7">
            왜 가린 조각을 픽셀이 아니라 표현으로 맞히게 하는지, 상자 넷이 어떻게 이어지는지는 <Link to="/cs/ai/jepa-predict-representations">이 묶음의 첫 글</Link>이 다룬다. 그 구조의 가장 큰 함정인 붕괴가 왜 생기고 무엇으로 막히는지가 이 글의 몫이다. 붕괴가 손실 0이라는 사실은 <Link to="/cs/ai/world-model-latent-planning#comparison">월드모델 계획</Link>의 9절에서 예 하나로 이미 봤으므로, 여기서는 그 예를 작은 표로 넓혀 센다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            순서는 이렇다. 먼저 붕괴가 왜 손실로는 최고의 해인지 네 조각짜리 표로 확인한다. 그다음 막는 방법을 신호별로 나눠 느린 복사본 교사, 분산·공분산 규제, 분포 규제, 인코더 고정을 차례로 본다. 끝에서 방법별 비용과, 막아지는 이유를 어디까지 증명했는지를 가른다.
          </p>
          <p className="leading-7">
            픽셀을 복원하는 쪽(<Link to="/cs/ai/denoising-masked-autoencoders">가림 복원 오토인코더</Link>)은 목표가 입력 그림 자체라서 이 문제가 없다. 증강한 두 장면의 표현을 가깝게 하는 쪽(<Link to="/cs/ai/simclr-infonce">SimCLR</Link>)은 다른 이미지를 밀어내는 음의 예시가 붕괴를 막아 주었다. 표현을 맞히는 방식에는 그 둘의 안전장치가 모두 없으니 새 장치가 필요한 셈이다.
          </p>
        </div>
      </section>

      <section id="collapse-table" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 네 조각으로 직접 세어 보는 오차 0</h2>
        <ShortExplainer spec={TABLE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가장 작은 경우로 확인한다(설명용 가정). 가린 조각 네 개가 있고, 표현은 2차원이며, 학습이 잘된 인코더가 목표 표현을 아래 표의 두 번째 열처럼 만들었다고 하자. 예측기가 낸 값은 세 번째 열이다.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="my-4 min-w-[560px] w-full text-left text-base">
            <thead>
              <tr>
                <th className="p-2">조각</th>
                <th className="p-2">목표 표현</th>
                <th className="p-2">예측</th>
                <th className="p-2">차원별 제곱 오차</th>
                <th className="p-2">조각별 합</th>
              </tr>
            </thead>
            <tbody>
              {Z_ROWS.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} className="p-2">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            모든 칸의 차이가 ±0.2라서 제곱하면 0.04이고, 여덟 칸의 평균 제곱 오차는 0.04다. 예측기가 틀린 곳은 있지만 네 조각을 서로 다른 점으로 구별하고 있다는 점에서 이 표현은 살아 있다.
          </p>
          <p className="leading-7">
            이제 인코더가 입력과 목표 모두를 (0, 0)으로 보내도록 바뀌었다고 하자. 목표 열이 네 줄 전부 (0, 0)이 되고 예측기가 (0, 0)을 내면 모든 칸의 차이가 0이다. 평균 제곱 오차는 0이다. 0.04와 0 중에서 손실은 0을 고른다.
          </p>
          <p className="leading-7">
            (0, 0)에 특별한 것이 없다는 점도 짚어 둔다. 모든 입력을 (1, 1)이나 (−3, 5)로 보내도 오차는 똑같이 0이다. 상수라면 무엇이든 해가 되고, 그 상수는 입력에 대한 정보를 하나도 싣지 못한다. 막는 방법들은 이 평평한 해에 벌을 주거나 도달하지 못하게 하는 장치로 읽으면 된다.
          </p>
          <p className="leading-7">
            붕괴가 꼭 상수 하나로만 오지는 않는다. 여러 차원이 같은 정보를 되풀이하는 부분 붕괴도 있고, VICReg 논문은 이를 상수 붕괴와 구분해 공분산 항으로 따로 겨냥한다. 표의 극단 사례는 가장 단순한 모양일 뿐이다.
          </p>
        </div>
      </section>
    </>
  );
}
