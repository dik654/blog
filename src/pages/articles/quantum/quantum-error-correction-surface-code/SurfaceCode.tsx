import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { QEC_DISTANCE_SHORT } from "./viz/distance.shorts";
import LatticeViz from "./viz/LatticeViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(two-errors) → 5(lattice) → 6(distance). 숫자는 ../quantum-error-correction-surface-code.tsx 머리 주석의 공유 숫자. */
export default function SurfaceCode() {
  return (
    <>
      <section id="two-errors" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 비트 뒤집힘 말고 위상 뒤집힘도 따로 잡아야 합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐비트가 틀리는 방식은 두 가지입니다. 0과 1이 바뀌는 비트 뒤집힘(X 오류)과, 0은 그대로 두고 1의 부호만 바꾸는 위상 뒤집힘(Z 오류)입니다. 앞 글에서 본 것처럼 위상은 측정 확률에 안 보여도 간섭을 통해 결과를 바꿉니다.
          </p>
          <p className="leading-7">
            3큐비트 반복 부호에 위상 뒤집힘이 생기면 α|000⟩+β|111⟩이 α|000⟩−β|111⟩로 바뀝니다. 두 덩어리 모두에서 이웃 둘은 여전히 같으므로 패리티 검사는 0을 내고, 오류가 있다는 사실조차 알 수 없습니다. 결과로 α와 β의 부호가 틀어진 채 계산이 이어집니다.
          </p>
          <p className="leading-7">
            해법은 대칭을 쓰는 것입니다. 아다마르 게이트를 걸면 비트 뒤집힘과 위상 뒤집힘이 서로 바뀌므로, 위상 뒤집힘을 잡는 반복 부호는 0과 1 대신 +와 −의 기저에서 똑같이 만들면 됩니다. 비트용 검사와 위상용 검사를 둘 다 가진 부호가 필요하고, 그것을 한 줄이 아니라 평면에 깔면 표면 부호가 됩니다.
          </p>
        </div>
      </section>

      <section id="lattice" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 표면 부호는 체스판 위의 데이터 큐비트와 검사 큐비트입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            d×d 격자의 교차점마다 데이터 큐비트 d²개를 두고, 그 사이사이에 검사 큐비트 d²−1개를 체스판 무늬로 둡니다. 합계가 2d²−1이어서 d=3이면 17개, d=5면 49개, d=7이면 97개입니다.
          </p>
          <p className="leading-7">
            검사 큐비트는 두 종류입니다. 한 종류는 둘러싼 데이터 넷의 비트 패리티를, 다른 종류는 위상 패리티를 매 주기 재서 앞 절의 두 오류를 모두 잡습니다. 가장자리의 검사는 둘러싼 데이터가 둘뿐입니다.
          </p>
        </div>
        <LatticeViz />
        <div className={PROSE}>
          <p className="leading-7">
            이 배치가 칩에 맞는 이유는 모든 게이트가 이웃 사이에서만 일어나기 때문입니다. 초전도 칩처럼 평면에서 이웃끼리만 연결되는 장치도 먼 큐비트를 이어 붙일 필요가 없습니다.
          </p>
          <p className="leading-7">
            데이터 하나가 틀리면 그 양옆의 검사가 켜집니다. 오류가 줄지어 생기면 줄의 양 끝에 있는 검사만 켜지고, 가운데는 서로 상쇄되어 보이지 않습니다. 디코더는 켜진 검사들을 가장 그럴듯하게 짝지어 그 사이를 오류로 추정합니다.
          </p>
          <p className="leading-7">
            검사 값은 한 번이 아니라 매 주기 나옵니다. 검사 자체도 틀릴 수 있어서 한 번의 측정이 아니라 직전 주기와 달라진 검사(변화 사건)를 시간 방향까지 포함한 3차원 점들로 놓고 짝짓습니다.
          </p>
        </div>
      </section>

      <section id="distance" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 부호 거리를 2 늘리면 논리 오류가 억제 계수만큼 나뉩니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            논리 오류는 오류의 줄이 격자의 한 변에서 맞은편 변까지 이어질 때 생깁니다. 그 길이가 d이고, 줄의 절반을 넘게 틀리면 디코더가 반대쪽으로 짝지어 줄을 완성시켜 버리므로 d가 클수록 더 많은 오류가 겹쳐야 합니다. d를 부호 거리라 합니다.
          </p>
          <p className="leading-7">
            오류가 하나씩 독립으로 생기고 물리 오류율 p가 문턱 p_th보다 작다면 논리 오류는 대략 (p/p_th)의 (d+1)/2제곱에 비례합니다. 거리를 2 늘릴 때마다 p/p_th가 한 번 더 곱해지고, 그 나눗수를 억제 계수 Λ(람다)라 합니다. Λ가 1보다 크다는 것이 문턱 아래라는 뜻입니다.
          </p>
        </div>
        <ShortExplainer spec={QEC_DISTANCE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            2024년의 한 초전도 실험은 거리 3, 5, 7의 표면 부호를 같은 칩에서 돌려 Λ=2.14±0.02를 보고했습니다. 거리 7(101큐비트 장치)에서 한 주기당 논리 오류 0.143%였고 논리 큐비트의 수명이 가장 좋은 물리 큐비트의 2.4배였으며, 한 주기는 1.1 마이크로초였습니다.
          </p>
          <p className="leading-7">
            이 숫자를 연장하면 필요한 거리가 나옵니다. 아래 계산은 Λ가 2.14로 일정하고 오류의 바닥이 없다는 가정을 두며, 두 가정 모두 실제로는 지켜지는지 검증해야 합니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 논리 큐비트 하나의 크기"
          question="한 주기 오류 10⁻¹²를 목표로 하면 2024년 실험 수준에서 논리 큐비트 하나는 물리 큐비트 몇 개이고, 추정서의 가정과는 얼마나 다른가요?"
          scope="2024년 실험의 보고값(Λ=2.14, d=7에서 0.143%)을 일정하다고 가정해 연장한 손계산입니다. 비교용 값은 2025년 RSA-2048 추정서가 가정한 물리 오류 10⁻³, 목표 10⁻¹⁵입니다."
          steps={[
            {
              label: "필요한 거리 증가 횟수 k",
              expression: "0.143% ÷ 2.14^k = 10⁻¹²",
              result: "2.14^k = 1.43×10⁹, k ≈ 28",
              reason: "ln(1.43×10⁹) ≈ 21.1을 ln 2.14 ≈ 0.76으로 나눈 약 27.7을 올려 28번의 거리 +2가 필요합니다.",
            },
            {
              label: "필요한 거리",
              expression: "7 + 2 × 28",
              result: "d = 63",
              reason: "거리 7에서 시작해 28번 2씩 늘렸습니다.",
            },
            {
              label: "논리 큐비트 하나의 물리 큐비트",
              expression: "2 × 63² − 1",
              result: "7,937개",
              reason: "앞 절의 2d²−1 식에 d=63을 넣었습니다.",
            },
            {
              label: "추정서의 가정",
              expression: "2 × (25 + 1)²",
              result: "1,352개",
              reason: "추정서는 물리 오류 10⁻³에서 거리 25면 한 주기 10⁻¹⁵에 충분하다고 적고, 통로로 쓰는 한 줄을 더해 2(d+1)²개로 셉니다.",
            },
            {
              label: "비교",
              expression: "7,937 ÷ 1,352",
              result: "약 5.9배",
              reason: "목표가 1,000배 더 엄격한데도 오류율이 좋아진 쪽이 큐비트를 약 6분의 1만 씁니다.",
            },
          ]}
          conclusion="실험 수준 그대로면 약 7,900개, 추정서의 가정이면 1,352개입니다."
          caveats={[
            "Λ가 거리에 관계없이 일정하다는 가정이 틀리면 결과가 크게 달라집니다.",
            "추정서의 값은 논리 큐비트 하나의 보관용 패치이고, 계산에 필요한 통로와 매직 상태 공장은 따로 셉니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산에서 나오는 교훈은 큐비트 수 경쟁보다 오류율 개선이 먼저라는 것입니다. 물리 오류가 문턱에서 멀어질수록 Λ가 커지고, 같은 목표에 거리가 짧아지며, 큐비트 수가 거리의 제곱으로 줄어듭니다.
          </p>
        </div>
      </section>
    </>
  );
}
