import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { JEPA_HORIZON_SHORT } from "./viz/horizon.shorts";
import { DETOUR_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const TABLE_CLS = "w-full min-w-[520px] border-collapse text-left text-base";
const CELL = "border-b border-border px-3 py-2 align-top";

/** 본문 대응: horizon → detour. 숫자는 모두 계획 범위 연구(독립 연구진)의 저자 보고값. */
export default function Horizon() {
  return (
    <>
      <section id="horizon" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 몇 스텝 앞 목표까지 순위를 믿을 수 있나</h2>
        <ShortExplainer spec={JEPA_HORIZON_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            예측 오차가 작은 월드 모델이 계획도 잘할까? 계획기가 실제로 쓰는 것은 예측 하나하나의 정확도가 아니라 후보 행동을 굴려 끝 표현과 목표의 거리를 잰 뒤 매긴 순위다. 그 순위가 믿을 만한지를 직접 잰 연구가 있다. 기존 <Link to="/cs/ai/world-model-latent-planning#limits">월드모델 계획</Link> 글이 이 논문을 한 문단으로 요약했고, 여기서는 지표와 비교 조건까지 열어 본다.
          </p>
          <p className="leading-7">
            세 낱말을 먼저 정한다. 굴린 길이 K는 모델이 후보마다 미래를 몇 스텝 펼치느냐이고(한 스텝은 환경 행동 두 개), 목표 거리 L은 전문가 시연에서 L스텝 뒤의 관측을 목표로 삼았을 때의 L이다. 계획 가능 범위는 전문가의 행동열이 후보 순위에서 상위 10% 안에 드는(무작위면 50% 근처) 가장 먼 L로 정의했다.
          </p>
          <p className="leading-7">
            시험 대상은 얼린 ViT-L 인코더 다섯이다(V-JEPA 2, V-JEPA 2.1, VideoMAEv2, VideoPrism, DINOv2). 각각에 행동 조건 예측기(약 375만 매개변수)를 붙였다. 폐루프 결과는 Meta-World의 로봇 팔 16개 과제에서 냈고, BridgeData의 실로봇 영상 2,958개 에피소드는 성공 라벨 없이 오프라인 지표에만 썼다. 저자 명단이 V-JEPA 2.1 논문과 겹치지 않는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            결과의 첫 줄은 이렇다. 5스텝 굴림(학습 길이)에서 순위를 믿을 만한 목표는 5에서 10스텝 앞까지였고, 인코더별로는 V-JEPA 2.1과 DINOv2가 10, 나머지 셋이 5였다. 시연 길이는 16에서 53스텝, 보통 33스텝이라 가장 넓은 범위도 시연의 약 30%만 덮는다.
          </p>
          <p className="leading-7">
            범위를 넓히려고 해 볼 만한 것을 저자들이 하나씩 시험했다. 예측기를 81배 키워도 범위는 그대로였고, 학습 때 굴리는 길이를 1스텝에서 5스텝으로 늘리면 5에서 10으로 넓어졌지만 20스텝까지 늘려도 더 넓어지지 않았다. 반면 계획할 때 굴리는 길이를 목표 거리와 같게 잡으면 시험한 가장 먼 20스텝까지 순위가 유지된 것이다. 20이 시험의 끝이므로 실제 한계는 그보다 먼 곳에 있을지 모른다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 범위가 시연의 몇 분의 몇인가"
          question="범위 10스텝과 5스텝은 보통 시연(33스텝)의 어느 정도이고, 5스텝 굴림은 20스텝 목표의 얼마를 덮나?"
          scope="시연 길이와 범위는 계획 범위 연구의 보고값이다. 한 스텝은 환경 행동 두 개다."
          steps={[
            { label: "가장 넓은 범위", expression: "10 ÷ 33", result: "약 0.30", reason: "V-JEPA 2.1과 DINOv2의 범위가 시연의 30%다." },
            { label: "좁은 범위", expression: "5 ÷ 33", result: "약 0.15", reason: "나머지 세 인코더는 시연의 15%만 덮는다." },
            { label: "5스텝 굴림과 20스텝 목표", expression: "5 ÷ 20", result: "0.25", reason: "굴린 끝이 목표까지의 4분의 1에서 멈춘다." },
            { label: "환경 행동으로 센 시연", expression: "33 × 2", result: "약 66개", reason: "보통 시연 하나가 환경 행동 66개쯤이고 굴림 5스텝은 그 가운데 10개다." },
          ]}
          conclusion="순위가 믿을 만한 구간은 보통 시연의 15에서 30%이고, 굴림은 목표 길이의 4분의 1에서 멈춘다."
          caveats={["범위는 거리 점수, 상위 10% 기준, 시험한 L 값에 따라 달라지는 진단 지표이고 최적화기와 무관한 한계가 아니다.", "일부 범위는 20에서 잘려(우측 검열) 하한으로 읽는다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            다음은 같은 16개 과제에서 목표 사진 하나만 주고 폐루프로 돌린 성공률이다. 두 가지가 눈에 띈다. 다시 관측하며 재계획하면 성공률이 같은 K에서 23%에서 30%, 36%에서 52%로 올랐다. 그리고 굴림을 30스텝으로 늘리되 후보 수를 줄여 계산 예산을 5스텝일 때와 같게 맞춘 경우도 47%로, 5스텝 굴림의 30%를 앞섰다.
          </p>
        </div>
        <div className="my-4 overflow-x-auto">
          <table className={TABLE_CLS}>
            <caption className="pb-2 text-left text-base text-muted-foreground">저자 평가 (Meta-World 16개 과제, 과제당 짝 에피소드 20개, 시뮬레이션).</caption>
            <thead>
              <tr>
                <th className={CELL}>방식</th>
                <th className={CELL}>굴린 길이</th>
                <th className={CELL}>다시 관측</th>
                <th className={CELL}>목표</th>
                <th className={CELL}>성공</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={CELL}>굴리기만</td><td className={CELL}>5</td><td className={CELL}>없음</td><td className={CELL}>사진</td><td className={CELL}>23%</td></tr>
              <tr><td className={CELL}>굴리기만</td><td className={CELL}>30</td><td className={CELL}>없음</td><td className={CELL}>사진</td><td className={CELL}>36%</td></tr>
              <tr><td className={CELL}>재계획</td><td className={CELL}>5</td><td className={CELL}>매 스텝</td><td className={CELL}>사진</td><td className={CELL}>30%</td></tr>
              <tr><td className={CELL}>재계획(5스텝과 같은 계산량)</td><td className={CELL}>30</td><td className={CELL}>매 스텝</td><td className={CELL}>사진</td><td className={CELL}>47%</td></tr>
              <tr><td className={CELL}>재계획</td><td className={CELL}>30</td><td className={CELL}>매 스텝</td><td className={CELL}>사진</td><td className={CELL}>52%</td></tr>
              <tr><td className={CELL}>재계획 + 전문가 하위목표</td><td className={CELL}>5</td><td className={CELL}>매 스텝</td><td className={CELL}>5스텝 앞 장면</td><td className={CELL}>76%</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            마지막 줄의 76%는 하위목표를 같은 에피소드의 전문가 롤아웃에서 꺼낸 값이다. 방법의 성능이라기보다 쓸 수 있는 정보를 다 줬을 때의 상한에 가깝고, 전문가 영상 없이 하위목표를 만드는 일을 저자들도 열린 문제로 남겼다. 닫힌 고리의 가치는 <Link to="/cs/ai/world-model-five-meanings#who-fixes">닫힌 고리와 열린 줄</Link>의 오차 계산과 같은 이야기다.
          </p>
        </div>
      </section>

      <section id="detour" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 완벽한 시뮬레이터도 떨어지는 이유는 점수 규칙이다</h2>
        <ShortExplainer spec={DETOUR_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 연구에서 가장 많이 인용될 값은 아마 92%에서 41%일 것이다. 학습된 예측기 대신 실제 시뮬레이터가 각 후보의 결과를 정확히 알려 주도록 바꿔도, 굴림 5스텝에 목표가 5스텝 앞일 때 성공 92%가 20스텝 앞에서는 41%로 떨어졌다. 학습된 모델은 20스텝에서 40%로 시뮬레이터와 거의 같았다.
          </p>
          <p className="leading-7">
            그렇다면 예측기가 병목이 아니다. 저자들의 설명은 점수 규칙이다. 후보를 시뮬레이터로 굴려 궤적 중 목표에 가장 가까워진 거리로 점수를 매기는데, 이 점수는 좋은 행동이 늘 목표에 가까워진다고 가정한다. 물체를 집으려면 그리퍼를 먼저 옮겨야 하는 것처럼 우회가 필요하면 처음에는 목표에서 멀어지므로 오히려 낮은 점수를 받는다.
          </p>
          <p className="leading-7">
            목표가 굴림 안에 있으면 우회도 굴림 안에서 끝나 점수가 제대로 매겨지지만, 굴림 밖에 있으면 좋은 후보와 나쁜 후보가 비슷한 거리에서 끝나 구분이 안 된다. 코사인 거리를 유클리드 거리로 바꿔도 범위는 넓어지지 않았다. 설정은 CEM의 후보 100개, 엘리트 10개, 반복 3회, 길이 5였다.
          </p>
          <p className="leading-7">
            이 값을 월드 모델은 먼 목표를 못 푼다로 읽으면 과하다. 같은 논문이 굴림을 목표까지 늘리면 20스텝까지 순위가 유지된다고 보였으므로, 보인 것은 짧게 굴리고 거리로만 점수를 매기는 계획기의 한계다. 그 한계가 모델 크기에서도 학습 길이에서도 풀리지 않았다는 점에서 새로운 정보가 있다. 월드 모델 일반의 한계는 이 실험이 시험하지 않았고, 저자들도 다른 모델 계열은 평가하지 않았다고 적었다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 완벽한 시뮬레이터에서도 남는 하락"
          question="목표 거리를 5스텝에서 20스텝으로 늘렸을 때 성공 하락은 얼마이고 과제 묶음마다 어떻게 다른가?"
          scope="계획 범위 연구 부록의 표 값이다. 굴림은 모두 5스텝, 시뮬레이터가 후보를 평가한다. 소수는 성공 비율이다."
          steps={[
            { label: "전체 16개 과제", expression: "0.922 → 0.406", result: "51.6점 하락", reason: "초록이 말한 92%와 41%의 정확한 값이다." },
            { label: "학습에 쓴 과제", expression: "0.973 → 0.477", result: "49.6점 하락", reason: "익숙한 과제도 절반 가까이 떨어진다." },
            { label: "처음 보는 과제", expression: "0.700 → 0.100", result: "60.0점 하락", reason: "예측이 완벽해도 점수 규칙은 새 과제에서 더 크게 흔들린다." },
            { label: "남은 비율", expression: "0.406 ÷ 0.922", result: "약 0.44", reason: "20스텝에서 5스텝일 때의 44%만 성공한다." },
          ]}
          conclusion="예측 오차가 0이어도 성공이 절반 이하로 떨어진다. 병목이 예측기라면 설명할 수 없는 값이라 점수 규칙을 의심하게 된다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            쓸모 있는 쪽의 결과도 같은 논문에서 나온다. 행동 정책이 낸 후보 8개 가운데 월드 모델이 하나를 고르게 하면 16개 과제 성공률이 65%에서 77%로 올랐고 어느 과제도 나빠지지 않았다. 다만 새 물체나 새 동작이 필요한 과제에서는 두 방식 모두 0 근처에 머물렀고, 저자들도 시연 없이 돌아가는 제어기는 아직 아니라고 적었다. 후보 고르기가 쓸모 있는 곳은 범위 안의 일뿐이다.
          </p>
        </div>
      </section>
    </>
  );
}
