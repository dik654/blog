import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TokenGridViz from "./viz/TokenGridViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function TokenBudget() {
  return (
    <section id="token-budget" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">대상이 잠재 공간에서 몇 칸을 차지하는지가 결과를 정합니다</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          잠재 확산은 픽셀을 직접 다루지 않습니다. 오토인코더가 이미지를 가로세로 f배 줄인 잠재 표현으로 바꾸고 확산은 그 공간에서 일어납니다. Rombach 등의 잠재 확산 논문은 이 압축이 복잡도와 세부 보존 사이의 균형점을 찾는 일이라고 설명합니다.
        </p>
        <p className="leading-7">
          트랜스포머 계열 확산 모델은 잠재를 다시 p×p 패치로 쪼개 토큰으로 씁니다. Peebles와 Xie의 DiT 논문은 입력 토큰이 많아 연산량이 늘면 FID가 일관되게 낮아진다고 보고합니다. 대상이 받는 토큰 수가 많을수록 모델이 그 대상에 쓰는 정보도 늘어난다는 뜻으로 읽을 수 있습니다.
        </p>
        <p className="leading-7">
          그래서 화면의 픽셀 수가 아니라 대상이 차지하는 토큰 수가 실제 예산입니다. 남길 원본이 몇 칸뿐이면 노이즈 비율을 낮춰도 얼굴을 특정하기에 부족하고, 빈자리는 모델이 학습으로 가진 분포가 채웁니다.
        </p>
      </div>

      <TokenGridViz />

      <CalculationWalkthrough
        title="계산 장부 · 얼굴이 받는 토큰 수"
        question="같은 얼굴이 프레임 안에서 96픽셀일 때와 잘라 키운 320픽셀일 때 토큰을 몇 개 받나요?"
        scope="모두 설명용 가정입니다. 축소 배율 f = 8, 패치 한 변 p = 2로 놓았고 실제 값은 모델마다 다릅니다."
        steps={[
          {
            label: "잠재에서 한 변의 칸 수",
            expression: "96 ÷ 8, 320 ÷ 8",
            result: "12칸, 40칸 (가정)",
            reason: "픽셀 수를 축소 배율 f로 나누면 잠재 공간에서 대상 한 변의 칸 수입니다.",
          },
          {
            label: "패치로 묶은 한 변의 토큰 수",
            expression: "12 ÷ 2, 40 ÷ 2",
            result: "6개, 20개 (가정)",
            reason: "p×p 칸이 토큰 하나가 되므로 한 변 칸 수를 p로 나눕니다.",
          },
          {
            label: "면적 토큰 수 N = (s ÷ (f·p))²",
            expression: "6², 20²",
            result: "36개, 400개 (가정)",
            reason: "정체성이 담기는 곳은 한 변이 아니라 면적이므로 제곱합니다.",
          },
          {
            label: "비율",
            expression: "400 ÷ 36",
            result: "약 11배 (가정)",
            reason: "한 변이 3.3배 커지면 면적은 제곱으로 늘어 열 배를 넘습니다. 프레임 해상도를 4배로 올려도 얼굴이 그대로 작으면 이 비율은 거의 늘지 않습니다.",
          },
        ]}
        conclusion="성패를 가르는 단위는 프레임 해상도가 아니라 대상 해상도입니다."
        caveats={[
          "토큰이 많다고 정체성이 반드시 보존되는 것은 아니므로 필요 조건에 가깝고 충분 조건이 아닙니다.",
          "f와 p는 모델 구현에서 확인할 값입니다. 이 글의 36개와 400개는 관계를 보이는 값이며 어떤 모델의 한계 값도 아닙니다.",
        ]}
      />

      <div className={PROSE}>
        <h3 className="mt-8 text-xl font-semibold">직접 재야 하는 것</h3>
        <p className="leading-7">
          "몇 토큰부터 괜찮은가"는 문헌에 없으므로 내 모델에서 재야 합니다. 같은 얼굴, 같은 프롬프트, 같은 시드, 같은 노이즈 비율을 고정하고 대상의 픽셀 크기만 단계적으로 바꿔 편집합니다. 크기마다 여러 인물과 시드로 반복합니다.
        </p>
        <p className="leading-7">
          각 결과에서 얼굴 인식 임베딩 유사도를 편집 전후로 재고, 크기를 가로축에 놓은 곡선을 그립니다. 유사도가 임계값 아래로 떨어지는 크기가 그 모델의 최소 토큰 수에 해당합니다. 임계값은{" "}
          <Link to="/cs/ai/generative-measurement-controls#threshold-choice">계측기 검증</Link>에서 같은 사람 쌍과 다른 사람 쌍으로 정합니다.
        </p>
        <p className="leading-7">
          조건을 하나만 바꿔야 비교가 성립합니다. 프레임 해상도를 올리는 실험과 대상만 키우는 실험을 나란히 돌리면, 프레임을 키우는 것이 아니라 대상이 커진 것이 효과의 원인인지 갈립니다. 잠재 공간의 압축 비율 자체는{" "}
          <Link to="/cs/ai/latent-diffusion-guidance#compression">잠재 확산</Link>이 소유합니다.
        </p>
      </div>
    </section>
  );
}
