import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ACTION_INPUT_HEAD_SHORT, FIVE_MAP_HEAD_SHORT, WHO_FIXES_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: action-input → who-fixes → five-map. 절마다 h2 바로 아래에 절 머리 그림(viz/sectionHeads.shorts.ts). 숫자는 ../world-model-five-meanings.tsx 머리 주석. */
export default function Axes() {
  return (
    <>
      <section id="action-input" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 둘째 축은 행동이 입력에 있느냐다: 영상을 잘 만드는 것과 결과를 아는 것은 다르다</h2>
        <ShortExplainer spec={ACTION_INPUT_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            영상만 받아 다음 화면을 그리는 모델에는 컵을 어느 쪽으로 밀지 알려 줄 방법이 없다. 다음 장면을 그럴듯하게 그려도 내가 고른 행동의 결과를 보여 주기는 어렵다.
          </p>
          <p className="leading-7">
            컵을 밀면 그 방향으로 움직이는 장면을 고른다. 시작 장면과 다른 조건은 고정하고 미는 방향만 왼쪽과 오른쪽으로 바꿔 본다. 두 결과에서 컵의 위치가 같다면 이 예에서는 행동에 따른 차이를 보여 주지 못한 셈이다. 이 한 번의 비교로 모델에 행동 입력이 없다고 단정할 수는 없다.
          </p>
          <p className="leading-7">
            강화학습의 전이 모델과 조작형 영상 모델은 설계부터 행동을 입력으로 받는다. 반면 표현 예측 갈래는 사전 학습에서 행동을 받지 않고 뒤에 붙이는 예측기에서만 받는다. 그래서 표현이 좋다는 것과 행동의 결과를 안다는 것이 갈린다.
          </p>
        </div>
      </section>

      <section id="who-fixes" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 셋째 축, 틀렸을 때 누가 고치나: 닫힌 고리와 열린 줄</h2>
        <ShortExplainer spec={WHO_FIXES_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            모든 월드 모델은 틀린다. 차이는 틀린 것을 누가 언제 고치느냐에 있다. 로봇 제어처럼 예측하고 실행한 뒤 다시 관측하는 고리가 닫혀 있으면, 새 관측이 들어올 때마다 쌓인 오차가 지워진다.
          </p>
          <p className="leading-7">
            긴 영상을 만들 때처럼 다시 관측하지 않고 자기 출력을 다음 입력으로 계속 쓰는 경우를 여기서는 열린 줄이라고 부른다. 고쳐 줄 관측이 없어 오차가 입력으로 되먹임되며 커진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 오차가 지워지느냐 쌓이느냐"
          question="한 스텝 속도 오차가 0.1인 모델을, 3스텝마다 다시 관측하는 경우와 10스텝을 그냥 굴리는 경우로 견주면 위치 오차는 얼마가 될까?"
          scope="설명용 가정이다. 위치 0, 속도 1에서 출발한다. 매 스텝 속도에 실제로는 0.8을, 모델에서는 0.9를 곱한 뒤 그 속도를 위치에 더한다. 계산을 마친 뒤 소수 셋째 자리까지 반올림한다."
          steps={[
            {
              label: "1스텝 뒤 위치 오차",
              expression: "0.9 − 0.8",
              result: "0.100",
              reason: "모델 위치 0.9, 실제 위치 0.8이다. 한 스텝만 보면 작아 보인다.",
            },
            {
              label: "3스텝 뒤 위치 오차",
              expression: "(0.9 + 0.81 + 0.729) − (0.8 + 0.64 + 0.512) = 2.439 − 1.952",
              result: "0.487",
              reason: "틀린 속도가 다음 스텝의 입력이 되므로 오차가 더해지는 정도보다 빠르게 커진다.",
            },
            {
              label: "10스텝 뒤 위치 오차",
              expression: "5.862 − 3.571",
              result: "2.291",
              reason: "열린 줄에서는 이 값이 그대로 남는다.",
            },
            {
              label: "3스텝마다 재관측",
              expression: "최대 오차 = 3스텝 뒤 값",
              result: "0.487",
              reason: "3스텝마다 위치와 속도를 정확히 관측한다고 가정한다. 첫 3스텝 뒤에는 속도가 더 작아져 다음 3스텝 동안 쌓이는 오차도 작다. 최대 오차가 10스텝 값 2.291의 약 5분의 1에 묶인다.",
            },
          ]}
          conclusion="같은 모델이어도 고리가 닫혀 있으면 오차 최대 0.487, 열려 있으면 2.291이다. 갈래를 비교할 때는 모델보다 고리가 닫혀 있는지를 먼저 본다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 표의 값이 어떻게 나오고 줄이는 방법이 무엇인지는 <Link to="/cs/ai/model-based-rl-imagination#compounding">상상 속에서 배운다</Link>의 오차 누적 절에서 다룬다.
          </p>
        </div>
      </section>

      <section id="five-map" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 다섯 갈래를 세 축에 놓은 지도</h2>
        <ShortExplainer spec={FIVE_MAP_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            앞 세 절에서 축을 설명했으니 이제 표로 모아 견준다. 표는 읽는 길을 보여 줄 뿐이고, 갈래가 나뉘는 이유는 위 문단에 있다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">갈래</th>
                <th className="py-2 pr-3">무엇을 내나</th>
                <th className="py-2 pr-3">행동이 입력에 있나</th>
                <th className="py-2 pr-3">누가 쓰나</th>
                <th className="py-2">이 블로그에서</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">강화학습의 전이 모델</td>
                <td className="py-2 pr-3">작은 잠재 상태와 보상(필요하면 복원용 화면)</td>
                <td className="py-2 pr-3">있음(필수)</td>
                <td className="py-2 pr-3">계획기, 정책 학습</td>
                <td className="py-2"><Link to="/cs/ai/model-based-rl-imagination">상상 속에서 배운다</Link></td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">표현 예측(JEPA 계열)</td>
                <td className="py-2 pr-3">다른 시점·가린 부분의 표현 벡터</td>
                <td className="py-2 pr-3">사전 학습에는 없고 뒤에 붙인 예측기에만</td>
                <td className="py-2 pr-3">계획기</td>
                <td className="py-2"><Link to="/cs/ai/world-model-latent-planning">월드모델 계획</Link></td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">조작할 수 있는 영상 생성</td>
                <td className="py-2 pr-3">다음 프레임의 픽셀</td>
                <td className="py-2 pr-3">있음(키, 마우스, 글, 카메라)</td>
                <td className="py-2 pr-3">사람 눈, 에이전트 훈련장</td>
                <td className="py-2">29.8절 조작 영상</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">3D 장면 생성</td>
                <td className="py-2 pr-3">점 구름·메시, 또는 자세가 붙은 프레임</td>
                <td className="py-2 pr-3">카메라 이동만</td>
                <td className="py-2 pr-3">제작 도구, 게임 엔진</td>
                <td className="py-2">전용 글이 아직 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">언어 모델 속 암묵적 표현</td>
                <td className="py-2 pr-3">다음 토큰(세계 상태는 내부에서 찾음)</td>
                <td className="py-2 pr-3">해당 없음(행동도 토큰)</td>
                <td className="py-2 pr-3">연구자</td>
                <td className="py-2">전용 글이 아직 없음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            한 가지만 짚자. 각 칸은 갈래의 대표 설계이고 예외가 있다. 같은 모델이 영상과 행동을 함께 내기도 해서 갈래 사이 경계는 계속 옮겨 간다. 그래서 갈래 이름보다 세 질문이 오래 쓰인다.
          </p>
        </div>
      </section>
    </>
  );
}
