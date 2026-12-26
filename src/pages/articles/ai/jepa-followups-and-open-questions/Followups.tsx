import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { END_HEAD_SHORT, FROZEN_HEAD_SHORT, RESULT_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const TABLE_CLS = "w-full min-w-[520px] border-collapse text-left text-base";
const CELL = "border-b border-border px-3 py-2 align-top";

/** 본문 대응: visible-result → frozen-features → end-to-end. 표 값은 모두 원문 표에서 읽은 저자 보고값. */
export default function Followups() {
  return (
    <>
      <section id="visible-result" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 집기 성공률 20점은 어느 비교에서 나왔나</h2>
        <ShortExplainer spec={RESULT_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            2.1 논문은 실제 로봇 팔 실험을 표 하나로 보였다. 시험은 실험실의 팔 하나로 손 뻗기, 집기, 집어서 놓기를 각각 10개 과제에서 돌린 결과다. 예측기는 공개 로봇 영상(DROID)으로 학습한 약 3억 매개변수 모델이고, 처음 보는 환경에 그대로 썼으며(저자들이 영점 시험이라 부른다) 인코더만 2.1로 바꿨다. 계획은 목표 사진과의 거리를 줄이는 방식으로 후보를 탐색하는 CEM이다.
          </p>
        </div>
        <div className="my-4 overflow-x-auto">
          <table className={TABLE_CLS}>
            <caption className="pb-2 text-left text-base text-muted-foreground">저자 평가 (논문 표 6). 표본 수·반복·길이는 계획 설정이다.</caption>
            <thead>
              <tr>
                <th className={CELL}>인코더</th>
                <th className={CELL}>표본·반복·길이</th>
                <th className={CELL}>시간</th>
                <th className={CELL}>손 뻗기</th>
                <th className={CELL}>집기</th>
                <th className={CELL}>집어서 놓기</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={CELL}>V-JEPA 2</td><td className={CELL}>800·10·1</td><td className={CELL}>3초</td><td className={CELL}>100%</td><td className={CELL}>60%</td><td className={CELL}>80%</td></tr>
              <tr><td className={CELL}>V-JEPA 2.1</td><td className={CELL}>800·10·1</td><td className={CELL}>3초</td><td className={CELL}>100%</td><td className={CELL}>70%</td><td className={CELL}>80%</td></tr>
              <tr><td className={CELL}>V-JEPA 2.1</td><td className={CELL}>300·15·8</td><td className={CELL}>14초</td><td className={CELL}>100%</td><td className={CELL}>80%</td><td className={CELL}>80%</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            초록과 표 6 캡션은 이 개선을 20% 향상이라고 쓰고, 3.3절 본문은 같은 비교를 10% 개선이라고 쓴다. 논문이 이 차이를 설명하지 않지만 표에서 계산하면 두 값이 모두 나온다. 같은 계획 설정(800·10·1)끼리는 60%에서 70%로 10점이고, 20점은 설정을 길이 8로 바꾼 셋째 줄과 첫 줄을 비교한 값이다.
          </p>
          <p className="leading-7">
            셋째 줄은 계획 시간이 3초에서 14초로 약 4.7배 늘었다. 본문은 V-JEPA 2가 긴 길이에서 오히려 나빠진다고 적었으므로, 첫 줄은 그 모델이 가장 잘 도는 설정이고 셋째 줄은 2.1이 가장 잘 도는 설정이다. 각자의 최선끼리 비교한 값이라 인코더만의 효과로 읽을 수 없다. 인코더만의 효과를 가장 깨끗하게 보는 곳은 둘째 줄과 첫 줄의 10점이다.
          </p>
          <p className="leading-7">
            표본 문제도 있다. 스킬마다 10개 과제의 평균이고 과제당 시행 횟수는 적혀 있지 않다. 과제당 한 번이라면 70% 대 60%는 과제 하나 차이일 수 있어서, 이 값만으로 인코더의 우열을 가린다고 보기 어렵다. 시행 횟수는 열어 확인하지 못했다. 캡션은 집기와 집어서 놓기의 실패가 공간 이해보다 그리퍼 계획에서 주로 났다고 덧붙였다.
          </p>
          <p className="leading-7">
            한 가지 더. 이동용 영상 월드 모델과 견준 표 7에서 2.1은 계획 시간이 103.2초에서 10.6초로 약 10분의 1이 됐다. 경로 오차(ATE) 평균은 3.032 대 2.990으로 거의 같았다. 속도 이득이 실린 표이고 정확도 이득은 아니다. 이 표는 제안자가 고른 비교 대상과 설정 위에서 나온 값이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 숫자가 두 문장이 되는 이유"
          question="표 6의 60%, 70%, 80%로 10%와 20%라는 두 문장을 모두 만들 수 있을까?"
          scope="표 6의 집기 열 값만 쓴다. 단위는 퍼센트 점이다."
          steps={[
            { label: "같은 설정의 차이", expression: "70 − 60", result: "10점", reason: "둘 다 800·10·1이라 인코더만 바뀐 비교다." },
            { label: "최선끼리의 차이", expression: "80 − 60", result: "20점", reason: "2.1의 설정은 300·15·8이고 비교 줄은 800·10·1이다." },
            { label: "상대 증가율", expression: "20 ÷ 60", result: "약 33%", reason: "20점을 비율로 읽으면 33% 증가이고 10점은 약 17% 증가다." },
            { label: "시간", expression: "14 ÷ 3", result: "약 4.7배", reason: "20점을 얻은 설정은 계획이 그만큼 오래 걸린다." },
          ]}
          conclusion="20점은 설정이 바뀐 줄에서 나온 값이고 같은 설정의 순수 비교는 10점이다. 둘 다 시행 횟수를 모른 채 읽어야 한다."
        />
      </section>

      <section id="frozen-features" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 인코더를 얼리고 예측기만 배우는 길</h2>
        <ShortExplainer spec={FROZEN_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            붕괴를 피하는 가장 단순한 방법은 표현을 만드는 쪽이 아예 변하지 못하게 하는 것이다. DINO-WM이 이 길을 택했다. 이미 학습된 DINOv2 인코더를 얼리고, 프레임을 패치 격자(14×14칸)의 특징으로 바꾼 뒤, 그 위에서 예측기만 배운다. 행동은 MLP로 임베딩해 각 패치 벡터에 이어 붙이고, 예측기는 프레임 단위 인과 어텐션을 쓰는 약 1,900만 매개변수의 ViT다.
          </p>
          <p className="leading-7">
            손실은 다음 프레임의 특징을 맞히는 평균 제곱 오차이고 교사 강제로 학습한다. 보상도 종료 신호도 필요 없이 오프라인 궤적만 있으면 된다. 계획은 목표 사진을 같은 인코더로 표현으로 바꿔, 예측한 마지막 표현과의 거리를 CEM으로 줄이는 식이다. 경사하강으로 풀면 더 나빴다고 저자들이 보고했다. 복원 디코더는 시각화용으로 따로 배운다.
          </p>
          <p className="leading-7">
            가장 흥미로운 값은 인코더 비교표다. 같은 DINOv2에서 전체를 한 벡터로 요약한 특징(CLS)을 쓰면 PushT 성공률이 0.44이고, 패치 격자를 그대로 쓰면 0.90이다. 인코더를 얼린다는 사실보다 어떤 모양의 특징을 얹느냐가 승패를 갈랐다는 뜻이고, 2.1이 밀집 특징을 강조한 방향과 같은 곳을 가리킨다.
          </p>
        </div>
        <div className="my-4 overflow-x-auto">
          <table className={TABLE_CLS}>
            <caption className="pb-2 text-left text-base text-muted-foreground">저자 평가 (논문 표 1·2, 성공률 SR, 높을수록 좋음).</caption>
            <thead>
              <tr>
                <th className={CELL}>방법</th>
                <th className={CELL}>PushT</th>
                <th className={CELL}>손 뻗기</th>
                <th className={CELL}>벽 통과</th>
                <th className={CELL}>미로</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={CELL}>IRIS</td><td className={CELL}>0.32</td><td className={CELL}>0.18</td><td className={CELL}>0.04</td><td className={CELL}>0.74</td></tr>
              <tr><td className={CELL}>DreamerV3</td><td className={CELL}>0.30</td><td className={CELL}>0.64</td><td className={CELL}>1.00</td><td className={CELL}>1.00</td></tr>
              <tr><td className={CELL}>TD-MPC2</td><td className={CELL}>0.00</td><td className={CELL}>0.00</td><td className={CELL}>0.00</td><td className={CELL}>0.00</td></tr>
              <tr><td className={CELL}>DINO-WM(패치 격자)</td><td className={CELL}>0.90</td><td className={CELL}>0.92</td><td className={CELL}>0.96</td><td className={CELL}>0.98</td></tr>
              <tr><td className={CELL}>DINO 전체 한 벡터</td><td className={CELL}>0.44</td><td className={CELL}>0.60</td><td className={CELL}>0.58</td><td className={CELL}>0.96</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            읽을 때 주의할 점이 셋 있다. 모두 제안자가 고른 환경에서 제안자가 돌린 비교이고, 미로와 벽 통과에서는 DreamerV3가 오히려 약간 높다(저자들은 비슷하다고 적었다). 둘째, 이 표에는 실제 로봇 결과가 들어 있지 않다. 셋째, 예측기를 학습할 자료에는 정답 행동이 붙어 있어야 하고 상태·행동이 충분히 덮여야 한다는 것이 저자들이 직접 적은 한계다. 행동 라벨이 없는 인터넷 영상으로는 아직 배울 수 없다.
          </p>
          <p className="leading-7">
            제안자가 아닌 쪽의 근거가 하나 있다. 뒤에서 읽을 계획 범위 연구가 얼린 인코더 다섯 개를 같은 조건으로 시험한 연구다. 그 결과 DINOv2가 V-JEPA 2.1과 함께 가장 긴 범위(10스텝)를 보였고, 인코더 셋만 비교한 그림에서는 20스텝 앞 목표에서 가장 좋았다. 범용 특징을 얼려도 계획용 순위를 매기기에 충분할 수 있다는 방증이다. 다만 그 실험은 작은 예측기(약 375만 매개변수)와 시뮬레이션 과제에서 나왔다.
          </p>
        </div>
      </section>

      <section id="end-to-end" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 인코더 없이 끝까지 배우면 무엇이 남나</h2>
        <ShortExplainer spec={END_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            반대 방향의 답이 LeWM이다. 사전학습 인코더 없이 픽셀에서 작은 인코더(약 500만 매개변수)와 예측기를 한꺼번에 배운다. 예측기 크기는 본문 3.1절이 약 1,000만, 부록이 ViT-S 기반이라 적어 두 설명이 어긋난다. 합쳐 약 1,500만 매개변수이고 GPU 한 장(L40S)에서 몇 시간이 걸린다고 저자들이 보고했다.
          </p>
          <p className="leading-7">
            손실은 다음 표현의 제곱 오차와 가우시안 규제 하나다. 공개 코드(MIT 라이선스)의 학습 함수를 열어 보면 목표 표현은 같은 인코더 출력의 시간 조각이고 그 줄에 기울기를 끊는 호출이 없다. 전체 손실은 예측 손실에 규제 항을 더한 값이고 가중의 논문 기본값은 0.1이다.
          </p>
          <p className="leading-7">
            교사와 기울기 차단 없이 규제가 붕괴를 맡는다는 설명과 코드가 맞는다. 규제의 작동은 <Link to="/cs/ai/jepa-collapse-and-regularizers">붕괴와 규제</Link>에서, 계획용 롤아웃과 CEM 코드는 <Link to="/cs/ai/world-model-latent-planning#source">월드모델 계획</Link>에서 이미 다뤘으므로 여기서는 반복하지 않는다.
          </p>
          <p className="leading-7">
            속도 주장은 DINO-WM과의 비교에서 나왔다. 저자들은 전체 계획이 1초 안에 끝나 최대 48배 빠르다고 적었고, 그림 캡션은 50회 평균으로 약 50배라고 적었다. 이 배율의 큰 몫은 프레임당 표현의 크기에서 오는 것이 아닐까? DINO-WM은 프레임마다 패치 196개를 다루고 LeWM은 192차원 표현으로 요약하기 때문이다. 이 해석은 논문이 분해해 보인 것이 아니라 읽는 쪽의 추정이다.
          </p>
          <p className="leading-7">
            성공률은 환경마다 갈렸다. 저자들은 PushT에서 끝까지 학습하는 다른 방법(PLDM)보다 18% 높다고 적었다.
          </p>
          <p className="leading-7">
            그림 캡션에 따르면 PushT와 Reacher에서는 LeWM이 두 비교 대상을 앞섰다. OGBench-Cube에서는 DINO-WM이 약간 앞섰고 Two-Room에서는 PLDM과 DINO-WM이 모두 앞섰다. 선형 탐침으로 물리량을 읽는 시험에서도 블록 위치는 DINO-WM이 더 잘 읽혔다(오차 0.006 대 0.029). 절대 성공률은 그림 안에 있어 읽지 못했다.
          </p>
          <p className="leading-7">
            저자들이 스스로 적은 한계는 넷이다. 계획이 짧은 범위에 머문다. 구조가 단순한 환경에서는 데이터가 다양하지 않아 규제가 오히려 불리하다. 상호작용을 충분히 덮은 오프라인 자료가 필요하고, 미래 상태를 맞히려면 행동 라벨이 있어야 한다. 앞의 DINO-WM이 적은 한계 둘과 겹친다. 끝까지 학습한다고 라벨 문제가 사라지는 것은 아니다.
          </p>
        </div>
      </section>
    </>
  );
}
