import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { JEPA_AC_TRAIN_SHORT } from "./viz/train.shorts";
import { INPUT_HEAD_SHORT, OVERVIEW_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → two-stages → input-sequence. 숫자는 ../jepa-action-conditioned-planning.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 사진 한 장만 주면 처음 보는 연구실의 로봇 팔이 컵을 집을까</h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            로봇 팔 앞에 컵이 놓여 있고, 사람은 컵을 집어 든 모습을 찍은 사진 한 장을 건넨다. 이 과제를 위한 보상 함수도, 이 연구실에서 모은 학습 데이터도 없다. 모델이 하는 일은 지금 사진이 목표 사진에 가까워지도록 손끝을 어디로 옮길지 고르는 것뿐이다.
          </p>
          <p className="leading-7">
            이 장면을 실험한 모델이 V-JEPA 2-AC다. 논문 저자들(Meta 소속)이 만든 것으로, 영상만 보고 배운 인코더 위에 행동을 받는 예측기를 얹었다. 이 글에서 하나하나 따져 볼 것은 그 예측기가 무엇을 입력으로 받고 어떻게 배우는지, 목표 사진까지 가는 행동을 어떻게 고르는지, 그리고 성공률이 어떤 조건에서 나왔는지다.
          </p>
          <p className="leading-7">
            앞 글 <Link to="/cs/ai/jepa-predict-representations">픽셀 대신 표현을 맞힌다</Link>에서 가리고 맞히는 사전학습을, <Link to="/cs/ai/jepa-collapse-and-regularizers">붕괴와 규제</Link>에서 표현이 한 점으로 무너지는 문제와 막는 방법들을 보았다. 이 모델은 그 가운데 인코더를 얼려 두는 길을 택했으므로, 가리기와 붕괴는 다시 설명하지 않는다.
          </p>
          <p className="leading-7">
            <Link to="/cs/ai/world-model-five-meanings">월드 모델의 다섯 갈래</Link>의 세 축으로 놓으면 위치가 분명해진다. 출력은 픽셀이 아니라 표현 벡터이고, 행동은 사전학습에는 없고 뒤에 붙인 예측기에만 들어가며, 틀린 예측은 매 스텝 새로 찍는 사진이 고친다. 행동 입력 시험은 그래서 이 예측기를 두고 치러야 한다.
          </p>
          <p className="leading-7">
            행동 후보를 표본으로 뽑아 비교하는 CEM의 절차는 <Link to="/cs/ai/world-model-latent-planning#mechanism">월드모델 계획</Link> 글 7절에서 작은 숫자로 손으로 따라가 보았다. 여기서는 그 절차를 다시 풀지 않고, 이 모델이 쓴 설정값과 그 값이 낳은 결과에 집중한다.
          </p>
        </div>
      </section>

      <section id="two-stages" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 얼려 둔 인코더 위에 예측기만 새로 배운다</h2>
        <ShortExplainer spec={JEPA_AC_TRAIN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습은 두 번으로 나뉜다. 첫 번째는 사전학습으로, 인터넷 영상 100만 시간 넘게로 가리고 맞히기를 해서 인코더(폭 1408, 40층의 ViT-g)를 만드는 것이며 행동은 한 번도 나오지 않는다. 두 번째는 행동 학습으로, 이 인코더를 얼리고 그 위에 예측기를 새로 붙여 로봇 영상으로 훈련한다.
          </p>
          <p className="leading-7">
            행동 학습의 데이터는 작다. 공개 로봇 데이터셋(DROID)에서 성공과 실패를 가리지 않고 모은 궤적 2만 3천 개, 4초보다 짧은 영상을 버리고 남은 62시간 미만이다. 보상도 과제 이름도 성공 여부도 쓰지 않는다. 행동 값은 라벨이 아니라 인접한 두 프레임 사이 손끝 상태의 차이로 계산한다.
          </p>
          <p className="leading-7">
            인코더를 얼리는 데는 이유가 있다. 인코더가 학습 중이면 예측 오차를 줄이려고 표현을 한 점으로 뭉치는 지름길이 열리는데, 얼려 둔 인코더는 값이 바뀌지 않는 정답지라서 이 길이 없다. 붕괴를 막는 별도 장치가 필요 없고, 앞 글에서 짚은 네 번째 방법이 바로 이것이다.
          </p>
          <p className="leading-7">
            대가도 분명하다. 사전학습에서 얻은 표현이 로봇 과제에 필요한 것을 담고 있지 않아도 행동 학습에서는 고칠 방법이 없다. 이 논문은 그 표현이 로봇 제어에 충분하다고 주장하지만, 충분하지 않은 과제는 실험에 들어 있지 않다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 순서대로 입력 열은 다음 절에서, 두 손실은 4절에서 풀어 본다. 한 가지만 먼저 기억해 두면 된다. 이 학습에서 값이 바뀌는 것은 예측기 하나뿐이다.
          </p>
        </div>
      </section>

      <section id="input-sequence" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 입력 열에는 행동, 손끝 상태, 프레임 표현이 번갈아 선다</h2>
        <ShortExplainer spec={INPUT_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            프레임 한 장은 인코더를 지나 16×16 칸에 칸마다 1408개의 숫자를 가진 표현 z가 된다. 로봇의 상태 s는 7개의 숫자(손끝 위치 3, 회전 3, 그리퍼 열림 1)이고, 행동 a도 같은 7개의 숫자로 인접 프레임 사이에서 이 상태가 바뀐 양이다. 시점마다 이 셋을 행동, 상태, 표현 순으로 늘어놓은 것이 입력 열이다.
          </p>
          <p className="leading-7">
            세 종류는 크기가 다르므로 각각 따로 학습하는 선형 변환으로 예측기의 폭(1024)에 맞춘다. 예측기는 24층, 약 3억 매개변수의 트랜스포머이며, 프레임 표현의 칸에는 공간과 시간 위치를 모두 주고, 행동과 상태 토큰에는 시간 위치만 준다.
          </p>
          <p className="leading-7">
            어텐션은 블록 인과 방식이다. 한 시점의 칸은 같은 시점과 이전 시점의 칸·행동·상태를 볼 수 있고, 이후 시점은 볼 수 없다. 그래서 15개 시점의 다음 표현을 한 번의 계산으로 전부 예측해도 미래를 훔쳐보지 못한다.
          </p>
          <p className="leading-7">
            행동이 정말 효과를 내는지는 이 구조만으로 알 수 없다. 저자들은 따로 학습한 영상 복원기로 예측 표현을 그려 보이며, 같은 행동 열에서 그리퍼가 열려 있으면 컵의 위치가 변하지 않는 것을 보였다고 한다. 같은 그림에서 마지막 프레임의 컵 위치가 실제보다 조금 낮게 나오는 오차 누적도 인정했는데, 정성적인 그림 몇 장이어서 행동 입력 시험의 정량 결과는 이 글에서 확인하지 못했다.
          </p>
          <p className="leading-7">
            손끝 상태에는 한 가지 눈여겨볼 점이 있다. 공개 저장소의 계획용 보조 코드는 다음 손끝 상태를 신경망에서 꺼내지 않고 현재 상태에 행동을 더해 계산한다. 예측기가 맞히는 것은 프레임 표현뿐이고, 상태는 산수로 이어 붙인다.
          </p>
        </div>
      </section>
    </>
  );
}
