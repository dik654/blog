import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TransmissionViz from "./viz/TransmissionViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function ShapeSurvival() {
  return (
    <section id="shape-survival" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">입력의 형태 차이가 결과에 얼마나 전달됐는지 전달률로 재는 법</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          메쉬가 맞게 렌더되어도 사진으로 바꾸는 단계에서 차이가 줄어들 수 있습니다. 이 감쇠를 눈대중으로 부분 성공이라 부르지 않으려면 입력과 출력을 같은 지표로 재서 비율로 적어야 합니다.
        </p>
        <p className="leading-7">
          ControlNet은 깊이·윤곽·분할·포즈 같은 공간 조건을 사전 학습 모델에 붙이는 방법이고, 조건이 모델에 닿는 세기는 설정으로 조절됩니다. 세기를 올리면 조건을 더 따르지만 이미지 품질이 떨어질 수 있어서 한 값이 아니라 여러 세기에서 재야 합니다.
        </p>
        <p className="leading-7">
          원본 이미지에 노이즈를 섞어 그 지점에서 되돌리는 방식(SDEdit)도 같은 구조의 교환을 가집니다. 노이즈를 적게 섞으면 입력에 충실하지만 사진 같지 않고, 많이 섞으면 사진에 가깝지만 입력의 형태가 풀립니다. 중간이 균형이라는 보장은 없습니다.
        </p>
        <p className="leading-7">
          지표는 변동 계수(표준편차를 평균으로 나눈 값)로 하나를 고릅니다. 예를 들어 얼굴의 가로 대 세로 비를 입력 메쉬들과 결과 이미지들에서 각각 재고 나눕니다.
        </p>
      </div>
      <TransmissionViz />

      <CalculationWalkthrough
        title="계산 장부 · 형태 신호 전달률"
        question="입력 형태 네 개의 변동 계수가 60퍼센트(가정)이고 결과 네 장에서 6퍼센트(가정)이면 전달률은 얼마인가요?"
        scope="설명용 가정입니다. 지표는 가로 대 세로 비 하나이고 표본 네 개라 편차 추정이 거칠어 자릿수만 읽습니다."
        steps={[
          { label: "입력의 변동 계수", expression: "CV_in = σ_in / μ_in", result: "0.60 (가정)", reason: "형태를 일부러 크게 벌려 둔 값입니다." },
          { label: "출력의 변동 계수", expression: "CV_out = σ_out / μ_out", result: "0.06 (가정)", reason: "같은 지표를 결과 이미지에서 다시 잰 값입니다." },
          { label: "전달률", expression: "η = CV_out / CV_in", result: "0.10", reason: "입력 차이의 10퍼센트(가정)만 결과에 남았다는 뜻입니다." },
        ]}
        conclusion="η가 1에 가까우면 형태가 전달된 것이고 0에 가까우면 모델이 평균으로 되돌린 것입니다. η가 시드 바꾸기만으로 나오는 값과 같다면 제어가 아닙니다(다음 절)."
        caveats={["이 지표 하나가 형태 전체를 대표하지 못합니다. 지표를 바꾸면 η도 바뀝니다."]}
      />
      <div className={PROSE}>
        <p className="leading-7">
          얼굴 임베딩으로도 같은 질문을 합니다. 결과들의 쌍 유사도의 최솟값이 판정 임계값보다 높으면 결과 전부가 같은 사람으로 등록됩니다. 합격 기준을 모두 서로 다른 사람으로 정했다면 이는 부분 성공이 아니라 기준 미달입니다.
        </p>
        <p className="leading-7">
          조잡한 메쉬와 다듬은 메쉬를 비교할 때도 같은 η로 재야 합니다. 다듬을수록 모델의 사전이 개입할 여지가 커져서 오히려 평균으로 끌릴 수 있고, 극단적 실루엣이 선택지를 줄여 형태를 더 보존할 수 있다는 가설은 직접 재야 하는 것입니다.
        </p>
        <p className="leading-7">
          원본 픽셀에서 출발시키는 방식의 중간 강도가 균형인지 절벽인지는 모델 종류에 따라 다릅니다. 이 파라미터의 성질은 <Link to="/cs/ai/roi-resolution-identity-budget#denoise-window">해상도 예산</Link>에서 다룹니다.
        </p>
      </div>
    </section>
  );
}
