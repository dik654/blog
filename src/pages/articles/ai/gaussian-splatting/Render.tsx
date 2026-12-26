import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GAUSSIAN_COMPOSITE_SHORT } from "./viz/composite.shorts";
import { GAUSSIAN_FRAME_SHORT } from "./viz/frame.shorts";
import ProjectViz from "./viz/ProjectViz";
import OrderViz from "./viz/OrderViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: project(투영 60×20px) → composite(세 조각 합성, 조각 단위 정렬) → tiles(16×16 타일과 한 번의 정렬). 숫자는 ../gaussian-splatting.tsx 머리 주석. */
export default function Render() {
  return (
    <>
      <section id="project" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 3D 타원체를 화면에 던지면 타원이 된다</h2>
        <ProjectViz />
        <div className={PROSE}>
          <p className="leading-7">
            그리려면 먼저 3D 타원체가 화면에서 어떤 타원이 되는지 알아야 한다. 조각 중심이 카메라 앞 깊이 Z에 있고 초점 거리가 f 픽셀이면 가로 방향 퍼짐 σ는 화면에서 f·σ/Z 픽셀이 된다. 멀어질수록 반비례로 작아지는 원근의 식이다.
          </p>
          <p className="leading-7">
            타원체 전체로는 공분산을 옮긴다. 투영은 비선형이라 조각 중심 근처에서 선형으로 근사하고, 그 선형 근사가 자코비안 J다(<Link to="/cs/ai/math-gradients-jacobians#jacobian">자코비안</Link>은 입력이 조금 변할 때 출력이 얼마나 변하는지를 모은 행렬이다). 화면 공분산은 Σ′ = J·W·Σ·Wᵀ·Jᵀ이고, W는 월드에서 카메라로 가는 회전이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 원반이 화면에 만드는 타원"
          question="초점 거리 1000px인 카메라 앞 5m에 원반(퍼짐 0.30m, 0.10m, 0.02m)이 마주 보고 있으면 화면 타원은 얼마인가?"
          scope="설명용 가정이다. 원반 중심이 카메라 축 위(X=Y=0)에 있고 카메라를 마주 본다. 화면 공분산은 J·Σ·Jᵀ의 위쪽 2×2 부분이고, 회전 W는 단위 행렬로 둔다."
          steps={[
            {
              label: "투영의 선형 근사",
              expression: "J = [[f/Z, 0, 0], [0, f/Z, 0]] = [[200, 0, 0], [0, 200, 0]]",
              result: "f/Z = 1000/5 = 200",
              reason: "축 위의 점이라 X, Y에 대한 기울기 항이 0이다. 가로 1m 이동이 화면 200px 이동이 된다.",
            },
            {
              label: "3D 공분산",
              expression: "Σ = diag(0.30², 0.10², 0.02²)",
              result: "diag(0.09, 0.01, 0.0004)",
              reason: "퍼짐을 제곱한 값이 공분산의 대각선이다.",
            },
            {
              label: "화면 공분산",
              expression: "Σ′ = 200² × diag(0.09, 0.01)",
              result: "diag(3,600, 400)",
              reason: "깊이 방향 성분은 J의 셋째 열이 0이라 사라진다. 얇은 두께 0.02m는 이 시점에서 영향이 없다.",
            },
            {
              label: "화면 퍼짐",
              expression: "√3,600, √400",
              result: "60px, 20px",
              reason: "f·σ/Z = 1000 × 0.30 / 5 = 60과 같은 값이다. 깊이 10m면 30 × 10px, 2.5m면 120 × 40px이다.",
            },
          ]}
          conclusion="3D 퍼짐 0.30m와 0.10m가 5m에서 화면 퍼짐 60px와 20px의 타원이 된다."
          caveats={[
            "원반이 비스듬히 놓이면 W가 단위 행렬이 아니고 타원이 기운다.",
            "조각이 화면 가장자리에 있으면 J의 셋째 열이 0이 아니어서 깊이 방향 두께도 섞인다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이제 픽셀 하나가 이 조각에서 받는 불투명도는 α = o × exp(−½·d²)이다. d는 픽셀이 타원 중심에서 몇 퍼짐 떨어졌는지(마할라노비스 거리)를 뜻한다. o = 0.8인 조각에서 가로로 60px, 곧 1퍼짐 떨어진 픽셀이면 α = 0.8 × 0.607 = 0.49다.
          </p>
          <p className="leading-7">
            가로 60px에 세로 20px 떨어진 픽셀은 d² = 1 + 1 = 2라 α = 0.8 × 0.368 = 0.29다. 한 조각이 닿는 픽셀 하나하나에 이런 값이 생기고, 다음 절은 그 값들을 겹치는 방법이다.
          </p>
        </div>
      </section>

      <section id="composite" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 겹친 조각은 앞에서 뒤로 반투명하게 쌓는다</h2>
        <ShortExplainer spec={GAUSSIAN_COMPOSITE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            한 픽셀을 여러 조각이 덮으면 가까운 것부터 차례로 색을 쌓는다. 픽셀 색 = Σ cᵢ·αᵢ·Tᵢ이고, Tᵢ = Π(1 − αⱼ)는 앞의 조각들을 지나고도 남은 빛(도달 비율)이다. NeRF 글의 합성식과 같은 모양이며, 달라진 점은 표본을 광선 위 일정 간격이 아니라 그 픽셀을 실제로 덮는 조각에서만 가져온다는 것이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 세 조각의 합성"
          question="한 픽셀을 가까운 순서로 빨강, 초록, 파랑 조각이 덮고 α가 0.5, 0.6, 0.9이면 픽셀 색은 얼마인가?"
          scope="설명용 가정이다. 색은 각각 (1,0,0), (0,1,0), (0,0,1)이고 α는 앞 절의 식으로 이미 계산된 값이라고 둔다."
          steps={[
            {
              label: "첫째(빨강)",
              expression: "T₁ = 1, 기여 = 1 × 0.5",
              result: "(0.50, 0, 0)",
              reason: "맨 앞이라 빛이 전부 도달한다.",
            },
            {
              label: "둘째(초록)",
              expression: "T₂ = 1 − 0.5 = 0.5, 기여 = 0.5 × 0.6",
              result: "(0, 0.30, 0)",
              reason: "빨강이 절반을 막은 뒤 남은 빛 0.5가 초록에 닿는다.",
            },
            {
              label: "셋째(파랑)",
              expression: "T₃ = 0.5 × (1 − 0.6) = 0.2, 기여 = 0.2 × 0.9",
              result: "(0, 0, 0.18)",
              reason: "두 조각을 지나고 남은 빛이 0.2다.",
            },
            {
              label: "합과 남은 빛",
              expression: "0.2 × (1 − 0.9)",
              result: "색 (0.50, 0.30, 0.18), 남은 빛 0.02",
              reason: "넷째 조각이 있어도 최대 0.02만 기여하므로 이 픽셀은 여기서 멈춰도 된다.",
            },
          ]}
          conclusion="픽셀 색은 (0.50, 0.30, 0.18)이고, 앞 조각이 빛을 막을수록 뒤 조각의 기여가 작아진다."
          caveats={["순서를 바꾸면 결과가 달라진다. 파랑, 빨강, 초록 순서로 쌓으면 같은 α로도 (0.05, 0.03, 0.90)에 가까운 전혀 다른 색이 된다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            마지막 주의가 정렬이 필요한 이유다. 반투명 합성은 순서에 민감하므로 조각을 카메라에서 가까운 순서로 줄 세워야 하고, 이 일이 비싸서 구현의 핵심이 된다.
          </p>
          <p className="leading-7">
            아래 3D 그림이 같은 문제를 그림 안에서 보여 준다. 같은 조각 30개를 거리순으로 그릴 때와 순서를 고정해 그릴 때를 번갈아 보면, 그림을 돌릴수록 고정한 쪽에서만 색이 틀어진다. three.js는 투명 물체를 중심까지의 거리로 줄 세우는데, 조각 단위 정렬이라 다음 절의 구현과 같은 종류의 근사를 쓰는 셈이다.
          </p>
        </div>
        <OrderViz />
      </section>

      <section id="tiles" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 타일로 나누고 정렬은 한 번만 한다</h2>
        <ShortExplainer spec={GAUSSIAN_FRAME_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            픽셀마다 자기 조각 목록을 따로 정렬하면 200만 번의 정렬이 필요하다. 원 논문은 화면을 16×16 픽셀 타일로 나눠서 이를 피한다. 조각은 자기가 닿는 타일마다 한 번씩 복제되고, 복제마다 64비트 키가 붙는데 위쪽 비트는 타일 번호이고 아래쪽 32비트는 투영한 깊이다.
          </p>
          <p className="leading-7">
            이 키 전체를 GPU 기수 정렬 한 번으로 정렬하면 타일별로 묶이고, 타일 안에서는 가까운 조각이 앞에 놓인다. 타일마다 목록의 시작과 끝만 찾으면 되고, 타일 하나를 스레드 블록 하나가 맡아 목록을 앞에서 뒤로 훑는다(2026-12-24에 논문 본문을 열어 확인).
          </p>
          <p className="leading-7">
            숫자로 감을 잡아 보자. 1920×1080은 16×16 타일로 120 × 68 = 8,160칸이고, 조각 300만 개가 평균 4칸에 닿는다고 가정하면 키는 1,200만 개다(가정 값이다). 픽셀별 정렬 200만 번을 키 1,200만 개의 한 번 정렬로 바꾼 것이다.
          </p>
          <p className="leading-7">
            누적 불투명도가 거의 1이 된 픽셀은 목록을 더 읽지 않고 멈춘다. 역전파는 같은 정렬 목록을 뒤에서 앞으로 한 번 더 훑어 조각별 경사를 모으므로, 픽셀별 목록을 저장하지 않아 경사를 받을 수 있는 조각 수에 상한이 없다.
          </p>
          <p className="leading-7">
            대가는 정렬이 조각 단위라는 점이다. 같은 타일의 모든 픽셀이 같은 순서를 쓰므로 엄밀한 픽셀별 순서와 다를 수 있고, 시점을 움직일 때 큰 조각의 순서가 갑자기 뒤바뀌는 현상(popping)과 이어질 것으로 읽힌다. 논문은 큰 조각이 생길 때의 popping을 한계로 적고 원인의 일부를 렌더러의 가장자리 제외 처리로 설명하므로, 정렬 근사와의 관계는 이 글의 해석이다.
          </p>
        </div>
      </section>
    </>
  );
}
