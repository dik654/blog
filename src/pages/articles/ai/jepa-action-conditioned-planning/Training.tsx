import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CODECHECK_HEAD_SHORT, LOSSES_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const TH = "p-3 text-left align-bottom";
const TD = "p-3 align-top";

/** 본문 대응: losses → code-check. 숫자(손실 0.5, 1.5, 평균 1.0, 굴린 뒤 2.0)는 ../jepa-action-conditioned-planning.tsx 머리 주석. */
export default function Training() {
  return (
    <>
      <section id="losses" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 손실이 둘인 이유: 정답을 넣고 맞히는 것만으로는 계획 때의 입력을 못 배운다</h2>
        <ShortExplainer spec={LOSSES_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫 손실은 정답을 넣고 한 스텝을 맞히는 것이다. 예측기에 시점 k까지의 행동·상태·진짜 프레임 표현을 넣고, 나오는 다음 표현을 인코더가 만든 시점 k+1의 진짜 표현과 L1 거리로 견준다. 15개 시점의 평균을 내며, 모든 시점의 입력이 진짜 표현이라 앞의 틀림이 뒤로 번지지 않는다.
          </p>
          <p className="leading-7">
            이것만 배우면 계획할 때 문제가 생긴다. 후보 행동을 두 스텝 이상 굴리면 둘째 스텝의 입력은 예측기가 직접 낸 표현인데, 학습 중에는 그런 입력을 한 번도 본 적이 없다. 언어 모델과 영상 생성에서 말하는 교사 강제와 같은 불일치이고, 세 가지 학습 방식의 비교는 <Link to="/cs/ai/interactive-video-world-models#forcing">조작형 영상 모델</Link> 글에 있다.
          </p>
          <p className="leading-7">
            그래서 둘째 손실이 자기 출력을 다시 먹인다. 첫 프레임의 표현에서 출발해 행동 두 개를 차례로 넣고, 첫 스텝의 출력을 둘째 스텝의 입력으로 쓴 뒤, 두 스텝 뒤 표현을 진짜와 견준다. 실제 학습은 굴리는 길이를 2로 두어 한 번의 재귀만 미분하고, 총 손실은 두 손실의 합이다.
          </p>
          <p className="leading-7">
            작은 숫자로 따라가 보자. 표현이 숫자 두 개짜리이고 진짜 표현이 z1=(1, 0), z2=(2, 1), z3=(3, 3)이라고 가정한다. 이 값들은 모두 설명용 가정이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 두 손실 합치기"
          question="진짜 표현 z1=(1,0), z2=(2,1), z3=(3,3)에서 한 스텝 손실과 두 스텝 굴리기 손실은 각각 얼마이고, 합은 얼마인가?"
          scope="설명용 가정이다. 표현은 숫자 두 개이고 예측값은 손으로 정했다. L1 거리는 차이의 절댓값을 더한 값이며, 공개 코드는 이 합 대신 원소 평균을 쓰지만 모든 항에 같은 상수가 곱해질 뿐이다."
          steps={[
            {
              label: "한 스텝, 시점 1",
              expression: "예측 (1.5, 1) 대 진짜 (2, 1): |1.5−2| + |1−1|",
              result: "0.5",
              reason: "진짜 z1에서 출발해 z2를 예측한 값이 첫 성분에서 0.5 모자랐다.",
            },
            {
              label: "한 스텝, 시점 2",
              expression: "예측 (3.5, 2) 대 진짜 (3, 3): |3.5−3| + |2−3|",
              result: "1.5",
              reason: "진짜 z2를 넣어 z3을 예측한 값이다. 입력이 진짜라서 이 오차는 이 스텝에서 새로 생긴 것이다.",
            },
            {
              label: "한 스텝 손실",
              expression: "(0.5 + 1.5) ÷ 2",
              result: "1.0",
              reason: "시점 둘의 평균이다. 실제 학습은 시점 15개의 평균을 낸다.",
            },
            {
              label: "굴린 뒤 손실",
              expression: "굴린 입력 (1.5, 1)에서 예측 (4, 2) 대 진짜 (3, 3): |4−3| + |2−3|",
              result: "2.0",
              reason: "첫 스텝 출력 (1.5, 1)이 이미 0.5 어긋난 채 둘째 스텝의 입력이 되어 오차가 1.5에서 2.0으로 커졌다(예측값은 가정).",
            },
            {
              label: "총 손실",
              expression: "1.0 + 2.0",
              result: "3.0",
              reason: "두 손실의 합을 줄이도록 예측기만 고친다.",
            },
          ]}
          conclusion="굴린 뒤의 손실(2.0)이 한 스텝 손실(1.0)보다 크다. 정답만 넣고 배우면 보이지 않던 오차가 둘째 손실에서 드러나 학습 신호가 된다."
          caveats={["예측값 (4, 2)는 오차가 커지는 모양을 보이려고 정한 값이며 모델 출력이 아니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 설계에는 짚어 둘 한계가 있다. 굴리는 길이가 2라서 학습이 보는 오차 누적은 한 번의 재귀가 전부다. 계획에서 스텝을 더 길게 굴리면 학습한 적 없는 길이의 오차가 쌓이고, 저자들도 긴 계획의 첫째 장애로 이 누적을 꼽았다.
          </p>
        </div>
      </section>

      <section id="code-check" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 공개 저장소를 열어 보면 논문의 식과 다른 곳이 몇 군데 있다</h2>
        <ShortExplainer spec={CODECHECK_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            식으로만 읽으면 놓치기 쉬운 부분이 있어서 공개 저장소(MIT 라이선스)의 학습 스크립트와 설정 파일을 열어 대조했다. 코드는 옮기지 않고 파일과 함수 이름만 적는다. 학습 스크립트는 <code>app/vjepa_droid/train.py</code>, 설정은 <code>configs/train/vitg16/droid-256px-8f.yaml</code>이다.
          </p>
          <p className="leading-7">
            글의 설명과 맞는 부분부터 보면, 표적 표현을 만드는 <code>forward_target</code>이 기울기 없는 구간에서 도는 것이 확인된다. 예측기만 갱신하고 인코더는 건드리지 않는다는 설명 그대로다. 손실은 정답을 넣은 한 번의 호출과 자기 출력을 이어 붙인 호출을 따로 계산해 더하며, 설정의 <code>auto_steps</code>가 2다.
          </p>
          <p className="leading-7">
            다른 곳도 있다. 첫째, 굴리기 손실을 논문은 마지막 프레임 하나로 적었지만 코드를 읽은 바로는 굴린 결과의 두 프레임, 곧 정답에서 출발한 첫 프레임과 자기 출력에서 이어진 둘째 프레임을 함께 평균한다. 둘째, 코드는 표적과 예측에 층 정규화를 먼저 건다(<code>normalize_reps</code>가 참). 논문 본문에서 이 정규화는 찾지 못했다.
          </p>
          <p className="leading-7">
            셋째, 공개 설정은 클립당 프레임 수가 8이고(<code>dataset_fpcs</code>), 논문 본문은 16프레임 클립에 시점 15개를 쓴다고 적는다. 어느 쪽이 논문의 결과를 낸 설정인지는 확인하지 못했다. 넷째, 프레임을 한 장씩 따로 인코딩하는데, 인코더가 두 프레임짜리 입력을 받으므로 같은 프레임을 두 번 복제해 넣는다.
          </p>
          <p className="leading-7">
            계획 쪽은 차이가 더 크다. 저장소의 CEM은 노트북용 보조 코드(<code>notebooks/utils/mpc_utils.py</code>의 <code>cem</code>)이고 기본값이 표본 100개, 반복 100번, 행동 크기 제한 0.05다. 논문이 적은 800개·10번·0.075와 다르다. 저장소의 평가 폴더에는 분류와 행동 예측만 있고 로봇 계획 평가는 없어서, 논문의 로봇 실험을 이 코드로 재현할 수 있는지는 확인하지 못했다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="min-w-[640px] w-full text-base leading-7">
            <caption className="mb-2 text-left text-sm text-muted-foreground">논문 본문과 공개 코드의 대조(내가 코드를 읽은 해석)</caption>
            <thead>
              <tr className="border-b border-border">
                <th className={TH}>항목</th>
                <th className={TH}>논문 본문</th>
                <th className={TH}>공개 코드와 설정</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70"><td className={TD}>굴리기 손실의 대상</td><td className={TD}>마지막 프레임 하나</td><td className={TD}>굴린 두 프레임의 평균</td></tr>
              <tr className="border-b border-border/70"><td className={TD}>표현 정규화</td><td className={TD}>본문에서 찾지 못함</td><td className={TD}>층 정규화를 건 뒤 비교</td></tr>
              <tr className="border-b border-border/70"><td className={TD}>클립 프레임 수</td><td className={TD}>16프레임, 시점 15개</td><td className={TD}>설정 파일은 8프레임</td></tr>
              <tr className="border-b border-border/70"><td className={TD}>CEM 표본·반복·행동 제한</td><td className={TD}>800개, 10번, 0.075</td><td className={TD}>보조 코드 기본값 100개, 100번, 0.05</td></tr>
              <tr><td className={TD}>손끝 상태</td><td className={TD}>입력 열의 일부</td><td className={TD}>계획 때는 행동을 더해 계산</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 대조의 결론은 코드가 틀렸다거나 논문이 틀렸다는 것이 아니다. 같은 이름의 모델이라도 논문 표의 숫자를 낸 설정과 공개된 설정이 같다고 가정할 수 없다는 뜻이다. 다음 절의 계획 설정은 코드가 아니라 논문이 적은 값을 기준으로 읽는다.
          </p>
        </div>
      </section>
    </>
  );
}
