import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { JEPA_CLIP_SHORT } from "./viz/clip.shorts";
import { NOACTION_HEAD_SHORT, COMPARE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: video-masks(토큰 1,568, 157, 복사 지름길, 픽셀 대 표현 표) → no-action(세 축) → compare(세 학습 신호 표). 숫자는 ../jepa-predict-representations.tsx 머리 주석. */
export default function Video() {
  return (
    <>
      <section id="video-masks" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 영상에서는 시간 전체를 가린다</h2>
        <ShortExplainer spec={JEPA_CLIP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            영상으로 넓힌 V-JEPA는 프레임 여러 장을 묶어 시공간 토큰으로 쪼갠다. 논문이 적은 토큰 크기는 시간 2프레임에 공간 16 x 16 픽셀이다. 가리는 블록은 이미지처럼 면적을 정하되 시간 축은 클립 전체를 덮는다.
          </p>
          <p className="leading-7">
            논문은 마스크를 두 종류로 정의한다. 짧은 범위 마스크는 프레임당 15%를 덮는 블록 8개의 합집합이고, 긴 범위 마스크는 프레임당 70%를 덮는 블록 2개의 합집합이다. 평균 가림 비율은 약 90%로, 보이는 토큰이 열에 하나뿐이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 영상 토큰과 보이는 몫"
          question="224 x 224 화면 16프레임이 토큰 몇 개가 되고, 90%를 가리면 몇 개가 남는가?"
          scope="화면 크기와 프레임 수는 설명용 가정이다. 토큰 크기(시간 2, 공간 16 x 16)와 평균 가림 비율 약 90%는 논문이 적은 값이다."
          steps={[
            {
              label: "시간 칸",
              expression: "16 / 2",
              result: "8",
              reason: "프레임 두 장이 한 토큰의 시간 길이라서 16프레임이 8칸이다.",
            },
            {
              label: "공간 칸",
              expression: "(224 / 16) · (224 / 16)",
              result: "196",
              reason: "한 변이 14칸이고 가로세로가 같다.",
            },
            {
              label: "전체 토큰",
              expression: "8 · 196",
              result: "1,568",
              reason: "시간 칸마다 공간 196칸이 있다.",
            },
            {
              label: "보이는 토큰",
              expression: "1,568 · 0.10",
              result: "약 157",
              reason: "90%를 가리면 열에 하나가 남는다. 나머지 약 1,411개의 표현을 이 157개로 맞힌다.",
            },
          ]}
          conclusion="토큰 1,568개 가운데 약 157개만 보고 나머지 약 1,411개의 표현을 맞힌다. 남는 몫이 이렇게 작아서 예측기는 적은 단서로 많은 곳을 채워야 한다."
          caveats={["화면 크기와 프레임 수가 달라지면 토큰 수도 달라진다. 비율 90%만 논문 값이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            왜 시간 전체를 가릴까. 이 글의 해석은 이렇다. 시간 8칸 중 한 시점만 가리면 같은 자리의 나머지 7칸이 보여서, 이웃 시점을 베끼기만 해도 맞는다. 베낄 곳이 없게 하려면 같은 자리를 모든 시점에서 지워야 한다. 논문이 이 이유를 그대로 적었는지는 확인하지 못했다.
          </p>
          <p className="leading-7">
            논문이 보인 것은 결과다. 여러 블록으로 가리는 방식이 무작위 튜브 마스크나 인과적 마스크보다 낫다고 한다. 세 평가(Kinetics-400, Something-Something v2, ImageNet)에서 그렇다는 저자 평가다. 값은 여기에 옮기지 않았다.
          </p>
          <p className="leading-7">
            내려받은 V-JEPA 2 저장소의 설정 파일도 이 구조와 맞는다. 첫째 마스크 생성기가 블록 8개, 공간 비율 0.15, 시간 비율 1.0(전 구간), 가로세로 비율 0.75~1.5다. 둘째 생성기는 열어 보지 않았다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            픽셀 대신 표현을 맞히는 쪽이 낫다는 주장은 같은 모델과 설정으로 둘을 바꿔 가며 비교한 표가 받치고 있다. 얼린 인코더 위에 주의 탐침을 올려 잰 값이다(ViT-L/16, 저자 평가).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">평가</th>
                <th className="py-2 pr-3">표현 예측</th>
                <th className="py-2 pr-3">픽셀 예측</th>
                <th className="py-2">차이(점)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">Kinetics-400</td><td className="py-2 pr-3">73.7</td><td className="py-2 pr-3">68.6</td><td className="py-2">5.1</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Something-Something v2</td><td className="py-2 pr-3">66.2</td><td className="py-2 pr-3">66.0</td><td className="py-2">0.2</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">ImageNet-1K</td><td className="py-2 pr-3">74.8</td><td className="py-2 pr-3">73.3</td><td className="py-2">1.5</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            격차가 평가마다 5.1점에서 0.2점까지 갈린다는 점이 중요하다. 이 글의 해석으로는 Kinetics는 외형으로도 많이 풀리고 Something-Something은 움직임이 중요한 과제인데, 표현으로 맞히는 쪽이 늘 압도한다고 읽을 수는 없다. 시드 반복 같은 불확실성 정보는 확인하지 못했다.
          </p>
          <p className="leading-7">
            규모를 키운 V-JEPA 2는 같은 목표를 영상 100만 시간 넘는 자료(2,200만 표본 혼합)와 3억~10억 매개변수 인코더로 학습한다고 저자들이 적었다. 손실은 가린 조각의 예측에만 걸고, 붕괴를 막으려고 교사의 기울기 차단과 이동 평균을 쓴다고 직접 밝혔다. 같은 논문이 사전학습을 행동 없는 구조로 소개한다는 점은 다음 절로 이어진다.
          </p>
          <p className="leading-7">
            V-JEPA의 가장 큰 모델은 얼린 인코더 위에 탐침을 올려 Kinetics-400 81.9%, Something-Something v2 72.2%를 냈다(저자 평가, 표에는 해상도 384 모델의 값으로 적혀 있다). 다른 방법과의 우열은 평가 조건이 맞는지 확인한 뒤에만 말할 수 있어서 비교는 적지 않았다.
          </p>
        </div>
      </section>

      <section id="no-action" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 이 과정에는 행동이 없다</h2>
        <ShortExplainer spec={NOACTION_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지금까지 본 학습의 입력은 영상 조각뿐이다. 카메라가 비춘 장면이 어떻게 이어지는지를 표현으로 맞힐 뿐, 누가 무엇을 눌렀거나 로봇 팔이 어디로 움직였는지는 들어가지 않는다. 그래서 이 모델은 컵이 떨어지는 장면을 잘 예측해도, 팔을 왼쪽으로 밀면 어떻게 되느냐는 물음에는 입력 자리가 없다.
          </p>
          <p className="leading-7">
            다섯 갈래 지도의 세 축에 놓으면 분명해진다. 출력의 자리는 표현 벡터다. 행동 입력은 사전학습에 없다. 틀렸을 때 누가 고치느냐는 이 과정에 롤아웃이 없어서 물을 일이 없다. <Link to="/cs/ai/world-model-five-meanings#action-input">행동 입력 시험</Link>(같은 장면에 두 행동을 넣어 결과가 갈리는지 보는 일)은 이 모델에는 할 수조차 없다.
          </p>
          <p className="leading-7">
            이것이 한계라기보다 분업이다. 사전학습은 영상에서 쓸 만한 표현을 만들고, 행동을 받는 예측기는 그 위에 따로 붙인다. 뒤의 계획 설정이 어떻게 이어지는지는 <Link to="/cs/ai/jepa-action-conditioned-planning">행동 조건 계획</Link>이, 계획기가 표현 위에서 후보를 고르는 기본 절차는 <Link to="/cs/ai/world-model-latent-planning">월드모델 계획</Link>이 다룬다.
          </p>
          <p className="leading-7">
            조심할 점이 하나 있다. 표현이 좋다는 사실이 행동의 결과를 안다는 뜻은 아니다. 영상 분류 성능이 높은 인코더도 행동을 붙이는 순간 처음부터 검증해야 하고, 그 검증이 뒤 글의 일이다.
          </p>
        </div>
      </section>

      <section id="compare" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 복원, 대조, 표현 맞히기를 나란히 놓으면</h2>
        <ShortExplainer spec={COMPARE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            세 방법은 모두 라벨 없는 자료로 표현을 배우지만 정답을 두는 자리가 다르다. 복원은 정답이 가린 픽셀이라 디코더가 필요하고, 질감까지 맞히려는 압력이 생긴다. 대조는 정답이 같은 원본의 다른 모습이라 증강을 사람이 설계하고, 밀어낼 다른 샘플이 있어야 한다.
          </p>
          <p className="leading-7">
            표현 맞히기는 정답을 교사가 만든 표현에 둔다. 디코더도 증강 짝도 필요 없지만, 정답을 만드는 쪽이 학생과 함께 움직이므로 모든 표현이 같아지는 쉬운 해가 열려 있다. 이 위험을 정답 쪽으로 옮겨 놓았다고 해도 틀리지 않다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">학습 신호</th>
                <th className="py-2 pr-3">정답</th>
                <th className="py-2 pr-3">사람이 정하는 것</th>
                <th className="py-2 pr-3">따로 필요한 것</th>
                <th className="py-2">조심할 실패</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">픽셀 복원</td>
                <td className="py-2 pr-3">가린 조각의 픽셀</td>
                <td className="py-2 pr-3">가리는 규칙과 비율</td>
                <td className="py-2 pr-3">가벼운 디코더</td>
                <td className="py-2">맞힐 수 없는 세부에 용량을 쓰고 결과가 흐려짐</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">증강 대조</td>
                <td className="py-2 pr-3">같은 원본의 다른 모습</td>
                <td className="py-2 pr-3">증강의 종류와 세기</td>
                <td className="py-2 pr-3">밀어낼 다른 샘플들</td>
                <td className="py-2">같은 것을 음성으로 밀어냄(숨은 양성)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">표현 맞히기</td>
                <td className="py-2 pr-3">교사가 만든 가린 위치의 표현</td>
                <td className="py-2 pr-3">가리는 규칙과 비율</td>
                <td className="py-2 pr-3">천천히 따라오는 교사</td>
                <td className="py-2">모든 표현이 같아지는 붕괴</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표는 읽는 길을 안내하는 용도이고 이유는 위 문단에 있다. 대조 쪽의 계산은 <Link to="/cs/ai/simclr-infonce#objective">SimCLR와 NT-Xent</Link>에, 가린 패치의 교사 출력을 맞히는 이웃 방법은 <Link to="/cs/ai/dinov3-self-supervised-backbone#patch-objective">DINOv3 글</Link>에 있다.
          </p>
        </div>
      </section>
    </>
  );
}
