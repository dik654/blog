import ShortExplainer from "@/components/viz/ShortExplainer";
import { VICREG_HEAD_SHORT, SIGREG_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SLICES = [
  ["가로축 (1, 0)", "1.2, 0.6, −0.6, −1.2", "1.20", "0.594", "0.0002"],
  ["대각선 (1, 1)", "±1.273 (둘씩)", "2.16", "0.294", "0.098"],
  ["반대 대각선 (1, −1)", "±0.424 (둘씩)", "0.24", "0.911", "0.093"],
  ["붕괴(모두 0)", "0, 0, 0, 0", "0", "1.000", "0.155"],
];

/** 본문 대응: vicreg, sigreg. 숫자는 ../jepa-collapse-and-regularizers.tsx 머리 주석의 설명용 가정. */
export default function Regularizers() {
  return (
    <>
      <section id="vicreg" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 배치의 분산과 공분산에 직접 값을 매긴다</h2>
        <ShortExplainer spec={VICREG_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            두 번째 방법은 교사 없이 붕괴라는 해 자체에 점수를 매긴다. 배치 하나(네 조각 같은 묶음)의 표현을 쌓아 놓고 차원마다 값이 얼마나 퍼져 있는지, 두 차원이 서로 닮았는지를 재서 손실에 더한다. VICReg가 이 방식의 대표이고, 이름 그대로 분산(Variance), 불변(Invariance), 공분산(Covariance)의 세 항으로 이루어진다.
          </p>
          <p className="leading-7">
            불변 항은 두 표현의 거리다. 앞 절의 평균 제곱 오차가 하는 일이고 혼자서는 붕괴를 막지 못한다. 분산 항이 첫 번째 안전장치로, 각 차원의 표준편차가 기준 1보다 작을 때만 모자란 만큼 벌을 준다. 분산에 아주 작은 값 0.0001을 더한 뒤 제곱근을 씌우므로 완전히 붕괴한 차원의 표준편차는 0이 아니라 0.01로 센다.
          </p>
          <p className="leading-7">
            공분산 항은 두 번째 안전장치다. 차원이 모두 퍼져 있어도 같은 정보를 여러 차원이 되풀이할 수 있으니, 배치 공분산 행렬의 대각이 아닌 칸을 제곱해 더한다. 서로 상관이 있을수록 벌이 커져 차원들이 각자 다른 정보를 싣게 된다. 논문이 ImageNet 사전학습에 쓴 가중치는 불변 25, 분산 25, 공분산 1이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="VICReg 세 항을 네 조각 표로 센다 (가정)"
          question="2절의 살아 있는 표현과 붕괴한 표현에 VICReg 손실은 각각 얼마를 매기는가?"
          scope="2절 표의 목표 열 Z와 예측 열 P를 두 갈래(branch)로 보고 γ=1, ε=0.0001, 가중치 25·25·1을 쓴다. 논문은 expander 출력에 손실을 걸지만 여기서는 네 조각의 2차원 값에 바로 건다."
          steps={[
            {
              label: "Z의 표준편차",
              expression: "분산 (1.44+0.36+0.36+1.44)÷3 = 1.2, 표준편차 √1.2001",
              result: "1.095",
              reason: "1보다 크므로 hinge가 0이고 분산 항은 벌을 주지 않는다. P의 표준편차는 1.046으로 마찬가지다.",
            },
            {
              label: "붕괴한 표현의 표준편차",
              expression: "√(0 + 0.0001)",
              result: "0.01",
              reason: "분산이 0이라 ε만 남고, 두 차원의 hinge가 각각 1 − 0.01 = 0.99다.",
            },
            {
              label: "공분산 (Z)",
              expression: "(0.72 × 4) ÷ 3 = 0.96, 항은 0.96²",
              result: "0.9216",
              reason: "두 차원의 상관이 강해(0.96 ÷ 1.2 = 0.8) 대각이 아닌 두 칸의 제곱이 더해진다. 2로 나눠 평균을 낸다.",
            },
            {
              label: "공분산 (P)",
              expression: "(0.8 × 4) ÷ 3 = 1.0667, 항은 1.0667²",
              result: "1.1378",
              reason: "예측 쪽도 같은 방식으로 센다.",
            },
            {
              label: "불변 항",
              expression: "조각별 0.08의 평균 0.08에 가중치 25",
              result: "2.0",
              reason: "조각마다 두 차원의 제곱 오차 0.04 + 0.04가 0.08이라서 평균도 0.08이다.",
            },
            {
              label: "합계",
              expression: "살아 있는 쪽 2.0 + 0 + 0.9216 + 1.1378, 붕괴 쪽 0 + 25 × 1.98 + 0",
              result: "4.06 대 49.5",
              reason: "붕괴 쪽은 불변 항이 0이지만 두 branch의 분산 hinge가 합쳐 1.98이고 여기에 25가 곱해진다.",
            },
          ]}
          conclusion="평균 제곱 오차만 보면 붕괴가 0, 살아 있는 쪽이 0.04로 붕괴가 이기지만 VICReg 손실로는 붕괴가 49.5, 살아 있는 쪽이 4.06이라 순위가 뒤집힌다."
          caveats={["가중치와 기준 γ는 논문 값이고 네 조각 2차원의 숫자는 설명용이라 학습 결과가 아니다.", "표준편차를 분산 대신 쓰는 이유(분산은 평균 근처에서 기울기가 거의 없다)는 원문이 적은 설계 선택이고 이 표로는 보이지 않는다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            규제가 켜진 뒤의 모습도 작은 숫자로 본다(설명용 가정). 네 점을 위·아래·왼쪽·오른쪽 ±1.3에 두면 한 차원의 값이 1.3, 0, −1.3, 0이라 분산이 (1.69 + 1.69) ÷ 3 = 1.127이고 표준편차는 1.06이다. 기준 1을 넘으니 분산 항의 hinge는 0이다.</p>
          <p className="leading-7">
            두 차원의 곱의 합도 0이라 공분산이 0이고 공분산 항도 0이 된다. 점 구름이 한 점에 모이지도, 한 방향으로 길게 쏠리지도 않고 둥글게 퍼진 모양이 이 규제가 가리키는 바닥이다. 다만 점들이 이 자리에 놓인다고 해서 각 점이 알맞은 입력의 표현이라는 보장은 없고, 그것은 불변 항이 맞춘다.
          </p>
          <p className="leading-7">
            이 설계가 막는 곳은 정확히 둘이다. 표준편차가 1 미만으로 눌리는 것(상수 붕괴)과 차원 사이 선형 상관(중복 붕괴). 반면 평균이 어디 있는지, 분포의 모양이 어떤지에는 아무 말도 하지 않는다. 논문은 교사의 EMA, 기울기 차단, 음의 예시, 두 branch의 가중치 공유가 필수가 아니라고 적었다.
          </p>
          <p className="leading-7">
            비용은 공분산 행렬이다. 표현 차원이 d면 d×d 행렬이 생기는데, 논문의 expander 출력 8192차원이면 67,108,864칸이다(8192의 제곱). 배치가 작으면 이 행렬의 추정이 흔들리고, 가중치 세 개와 기준 1이 모두 조절 값으로 남는다. 이 글이 원문을 열어 확인한 것은 VICReg 자체이고, 이 규제를 마스크 예측 구조에 얹은 후속의 성능은 읽지 못했다.
          </p>
        </div>
      </section>

      <section id="sigreg" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 분포 전체를 가우시안에 맞춘다: 무작위 방향으로 자르는 검사</h2>
        <ShortExplainer spec={SIGREG_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            분산과 공분산은 분포의 두 번째 통계량만 건드린다. 세 번째 방법은 분포 모양 전체를 하나의 목표, 곧 등방성 가우시안(방향마다 같은 정규분포)에 맞추려 한다. LeJEPA가 이 아이디어와 규제 이름 SIGReg(무작위 방향으로 자르는 등방성 가우시안 규제)를 내놓았고, 같은 규제를 끝까지 학습하는 작은 월드 모델이 가져다 썼다.
          </p>
          <p className="leading-7">
            고차원 분포를 가우시안과 직접 견주기는 어렵다. 그래서 무작위 단위 방향을 여러 개 뽑아 표현을 그 방향으로 투영한다. 얻은 1차원 값들이 표준정규분포와 얼마나 어긋나는지를 Epps–Pulley 검정 통계량으로 재고, 방향 전체에서 평균을 낸다. 그 통계량은 표본의 특성함수를 가우시안의 특성함수와 견주는 거리다. 값 x마다 cos(t·x)를 평균한 것이 표본 쪽이고, 아래 표본은 0을 가운데로 대칭이라 사인 부분이 없다.
          </p>
          <p className="leading-7">
            특성함수의 작동을 한 점 t=1에서 손으로 본다(설명용 가정, 4절과 같은 Z). 표준정규의 특성함수는 t=1에서 e의 −1/2제곱, 약 0.607이고, 표본의 값은 투영 값 각각의 cos(1×값)을 평균한 수다. 실제 통계량은 t 전체를 가중 적분하지만 여기서는 t=1 한 점의 차이만 제곱해 방향마다 어긋난 정도를 감 잡는다. 한 점만 보면 가우시안이 아닌 분포가 우연히 0.607을 맞출 수도 있어서, 아래 값은 통계량 자체가 아니라 그 작동의 간이 판이다.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="my-4 min-w-[600px] w-full text-left text-base">
            <thead>
              <tr>
                <th className="p-2">투영 방향</th>
                <th className="p-2">투영 값 넷</th>
                <th className="p-2">분산</th>
                <th className="p-2">cos 평균</th>
                <th className="p-2">(cos 평균 − 0.607)²</th>
              </tr>
            </thead>
            <tbody>
              {SLICES.map((r) => (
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
            가로축 방향은 분산 1.2에 cos 평균 0.594라서 표준정규에 거의 맞고 어긋남이 0.0002에 그치지만, 두 차원이 닮아서 대각선으로 자르면 분산 2.16으로 크게 퍼지고, 반대 대각선으로 자르면 0.24로 좁아져 어긋남이 0.098과 0.093으로 커진다. 붕괴(모두 0)는 어느 방향으로 잘라도 cos 평균이 1이어서 어긋남이 0.155로 일정하다.
          </p>
          <p className="leading-7">
            그래서 축 방향만 재는 분산 규제는 놓치고 무작위 방향의 평균은 잡아내는 것이 있다. 방향을 매 스텝 새로 뽑으므로 학습이 한 방향에 맞춰지지도 않는다. 표본이 네 개뿐이라 값이 이산적으로 튀는 점은 실제 학습처럼 배치가 크면 줄어든다.
          </p>
          <p className="leading-7">
            LeJEPA의 주장은 이론과 실험으로 나뉜다. 이론에서 저자들은 임베딩 분포가 등방성 가우시안일 때 선형 프로브(릿지 회귀)와 반경 기반 kNN·커널 회귀의 편향·분산이 일정한 조건에서 최소라고 정리했다.
          </p>
          <p className="leading-7">
            실험에서는 교사·기울기 차단·예측기 없이 손실 하나만 더하고, λ가 사실상 유일한 조절 값(권장 0.05)이며 코드가 약 50줄이라고 주장한다. 고정한 ViT-H/14로 ImageNet-1k 선형 프로브 79%를 얻었다는 것도 저자 평가다.
          </p>
          <p className="leading-7">
            끝까지 학습하는 작은 월드 모델(LeWorldModel)은 예측 손실에 같은 규제를 λ=0.1, 방향 1024개로 더한다. 기울기 차단·EMA·그 밖의 안정화 장치는 쓰지 않는다고 적었다. 이 저자들은 조절할 손실 값이 여섯에서 하나로 줄었다고 주장한다. 규제를 뺀 대조 실험의 결과는 읽은 범위에서 확인하지 못했다.
          </p>
          <p className="leading-7">
            비용은 방향의 수다. 표현이 d차원이고 방향이 M개면 투영 행렬이 d×M칸이다. d=8192, M=1024이면 8,388,608칸으로 VICReg의 공분산 행렬(67,108,864칸)의 8분의 1쯤이다. 반대로 d=192면 192×1024로 196,608칸이라 공분산 행렬의 36,864칸보다 크다. 어느 쪽이 싼지는 표현 차원에 달렸다. 정리는 편향·분산 같은 특정 읽기 도구에 대한 것이라 모든 하류 과제까지 늘려 읽을 수는 없다.
          </p>
        </div>
      </section>
    </>
  );
}
