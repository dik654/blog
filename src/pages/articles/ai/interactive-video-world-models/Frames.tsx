import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NEXTFRAME_HEAD_SHORT, DRIFT_HEAD_SHORT, LATENTACTION_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(next-frame) → 4(drift) → 5(latent-action). 숫자는 ../interactive-video-world-models.tsx 머리 주석의 공유 숫자. */
export default function Frames() {
  return (
    <>
      <section id="next-frame" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 가장 단순한 형태: 지난 프레임과 지난 행동을 받아 다음 한 장을 낸다</h2>
        <ShortExplainer spec={NEXTFRAME_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            게임 엔진을 신경망으로 흉내 낸 연구(2024-08, 논문)가 구조를 가장 쉽게 보여 준다. 모델은 지난 프레임 64장과 지난 행동 64개를 받아 다음 프레임 한 장을 낸다. 새 구조를 만든 것이 아니라 기존 이미지 확산 모델을 고쳐 쓴 것이다.
          </p>
          <p className="leading-7">
            고친 곳은 두 군데다. 글 조건이 들어가던 자리에는 키 입력을 학습한 임베딩(숫자 벡터로 바꾼 표)으로 넣고, 지난 프레임은 잡음 낀 현재 프레임에 채널 방향으로 이어 붙인다. 논문은 후자를 인코딩한 잠재 공간에서 한다고 적는다.
          </p>
          <p className="leading-7">
            학습 데이터는 강화학습 에이전트가 게임을 하며 남긴 기록이다. 사람이 플레이한 기록이 없어도 여러 상황이 나오고 키 입력이 함께 저장되어 있다는 장점이 있다.
          </p>
          <p className="leading-7">
            속도는 잡음 제거 횟수에서 나온다. 저자들은 4번과 20번 이상 사이에 품질 차이를 보지 못했다고 적고 한 번만 하면 품질이 떨어진다고 한다. 1번으로 증류한 판은 초당 약 50장이지만 품질을 일부 잃어서 4번을 택했다고 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 프레임 하나의 시간 예산"
          question="초당 20장을 내려면 프레임 하나에 쓸 수 있는 시간과 잡음 제거 한 번의 몫은 얼마인가?"
          scope="논문이 밝힌 초당 20장, 잡음 제거 4번, 지난 프레임 64장을 쓴다. 인코더·복원기·화면 출력 시간은 따로 재지 않고 한 번의 몫에 섞어 둔다."
          steps={[
            {
              label: "프레임 하나의 시간",
              expression: "1,000ms ÷ 20",
              result: "50ms",
              reason: "다음 프레임이 이 안에 나와야 초당 20장이 유지된다.",
            },
            {
              label: "잡음 제거 한 번의 몫",
              expression: "50ms ÷ 4",
              result: "12.5ms 이하",
              reason: "4번이 이 안에 들어와야 하고 인코더와 복원기 시간도 이 안에서 나눠 쓰므로 실제 몫은 더 작다.",
            },
            {
              label: "모델이 보는 과거의 길이",
              expression: "64프레임 ÷ 20fps",
              result: "3.2초",
              reason: "논문도 3초를 조금 넘는 과거만 접근한다고 한계에 적는다.",
            },
            {
              label: "20번으로 하면",
              expression: "50ms ÷ 20",
              result: "2.5ms",
              reason: "같은 시간 예산이면 한 번의 몫이 5배 작아져서 모델이나 해상도를 줄여야 한다. 4번으로 줄일 수 있다는 관찰이 속도의 열쇠다.",
            },
          ]}
          conclusion="초당 20장은 프레임 하나 50ms, 잡음 제거 한 번 12.5ms 이하라는 예산이고, 과거는 3.2초뿐이다."
          caveats={[
            "4번으로 충분한 이유로 저자들은 출력 공간이 좁고 지난 프레임 조건이 강하다는 점을 든다. 게임 하나에 맞춘 값이라 일반 영상에서는 성립하지 않을 수 있다.",
            "성능은 TPU 한 대 기준이고 같은 조건의 다른 모델과 비교한 값이 아니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            평가는 두 방식으로 본다. 다음 프레임 하나를 맞히는 PSNR(원본과 얼마나 같은지 재는 값)은 29.4로, 저자들은 손실 압축 이미지 수준이라고 적는다. 사람 평가자에게 진짜 게임과 모델 출력을 고르게 한 결과는 1.6초 클립에서 58퍼센트, 3.2초 클립에서 60퍼센트가 진짜를 맞혔다.
          </p>
          <p className="leading-7">
            모델이 5~10분 동안 자기 출력을 이어 먹은 뒤에는 50퍼센트, 곧 우연과 같았다. 다만 저자들 스스로 한계를 아는 사람은 몇 초 플레이로 구분할 수 있다고 적었으니, 이 숫자는 짧은 클립 판정의 결과다.
          </p>
          <p className="leading-7">
            과거가 3초뿐이라는 한계는 구조에서 나온다. 저자들은 현재 구조에서 맥락을 늘려도 이득이 작았다고 하고, 더 오래된 게임 상태는 체력·탄약 표시처럼 화면에 남은 흔적으로 이어진다고 설명한다.
          </p>
        </div>
      </section>

      <section id="drift" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 자기 출력을 먹으면 뭉개지므로 입력에 일부러 잡음을 섞는다</h2>
        <ShortExplainer spec={DRIFT_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습할 때 지난 프레임은 진짜 게임 화면이지만 쓸 때는 모델이 만든 화면이다. 모델이 만든 프레임에는 작은 흠이 있고, 그것을 입력으로 다음 프레임을 내면 흠이 커지는 되먹임이 생긴다. 이 입력 분포의 차이를 <Link to="/cs/ai/on-policy-distillation#state-mismatch">자기 출력 분포의 불일치</Link>라고 부른다.
          </p>
          <p className="leading-7">
            처방은 학습 때 지난 프레임에 일부러 가우시안 잡음을 섞고, 섞은 세기를 모델에 함께 알려 주는 것이다. 논문은 세기를 최대 0.7까지 뽑아 10개 구간의 임베딩으로 전달한다고 적는다. 모델은 입력이 얼마나 더러운지 알고 그만큼 믿는 정도를 조절하는 법을 배운다.
          </p>
          <p className="leading-7">
            효과는 대조 실험으로 보였다. 잡음을 섞지 않은 모델은 10~20프레임 정도 뒤부터 정답과의 LPIPS 거리가 빠르게 벌어지고, 섞은 모델은 유지된다. 모델이 입력의 흠을 고치는 방법을 배웠다는 해석이다.
          </p>
          <p className="leading-7">
            이 처방은 흠을 줄이는 것이 아니라 흠이 있는 입력에 익숙해지게 하는 것이다. 그래서 입력의 흠이 학습 때 흔히 본 종류일 때만 효과가 있고, 처음 보는 종류의 오류는 여전히 쌓일 수 있다.
          </p>
        </div>
      </section>

      <section id="latent-action" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 키 기록이 없는 영상에서는 두 프레임의 차이를 번호 하나로 설명하게 한다</h2>
        <ShortExplainer spec={LATENTACTION_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            인터넷의 게임 영상에는 그때 무슨 키를 눌렀는지가 없다. 이 문제를 푼 초기 모델(2024-02, 약 110억 매개변수, 저자들은 파운데이션 월드 모델이라 부른다)은 행동 표지 없이 영상만으로 학습했고, 핵심은 변화를 아주 작은 이산 코드 하나로 설명하게 강제한 것이다.
          </p>
          <p className="leading-7">
            구성은 이렇다. 잠재 행동 인코더가 연속한 두 프레임을 보고 코드 하나를 고르고, 복원기는 지난 프레임과 그 코드만으로 다음 프레임을 만든다. 코드북 크기가 8이므로 코드 하나는 3비트가 된다.
          </p>
          <p className="leading-7">
            왜 조작이 담길까. 복원기는 지난 프레임을 이미 보므로 배경처럼 예측 가능한 것은 코드 없이도 채울 수 있고, 3비트로는 다음 프레임 전체를 전할 수 없다. 남은 3비트는 지난 프레임으로 알 수 없는 변화에 쓰이는데, 2D 게임에서 그것이 대개 조작이다.
          </p>
          <p className="leading-7">
            쓸 때는 인코더와 복원기를 버리고 코드북만 남긴다. 다음 프레임은 그 번호를 받도록 따로 학습한 동역학 모델이 만들고, 사용자가 0부터 7 중 하나를 고르면 그것이 행동이다. 번호가 어느 방향인지는 몇 번 눌러 봐야 아는데, 새 조종기의 버튼을 익히는 것과 같다.
          </p>
          <p className="leading-7">
            정보량으로 한계도 읽을 수 있다. 학습 영상이 초당 10프레임이라면 행동은 초당 최대 3비트 × 10 = 30비트이고 행동 종류는 8개가 전부다. 논문은 이 모델의 기억을 16프레임, 속도를 약 초당 1프레임으로 적어 실시간과 거리가 멀었음을 스스로 밝혔다.
          </p>
          <p className="leading-7">
            이 방향은 이후에도 이어졌다. 최근 연구는 행동 표지가 있는 데이터는 적게 쓰고 나머지를 표지 없는 영상으로 채우는 쪽으로 가며, 로봇 영상 생성에서는 만든 영상에서 가짜 행동 표지를 거꾸로 뽑아 정책 학습에 쓰는 시도도 있다(초록만 확인).
          </p>
        </div>
      </section>
    </>
  );
}
