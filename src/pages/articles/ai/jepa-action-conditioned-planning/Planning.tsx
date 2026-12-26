import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { JEPA_AC_PLAN_SHORT } from "./viz/plan.shorts";
import { COST_HEAD_SHORT, RESULTS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const TH = "p-3 text-left align-bottom whitespace-nowrap";
const TD = "p-3 align-top whitespace-nowrap";

const ROWS: readonly (readonly string[])[] = [
  ["Octo", "연구실 1", "100", "20", "0", "20", "70", "20", "10"],
  ["Octo", "연구실 2", "100", "10", "0", "10", "70", "10", "10"],
  ["Octo", "평균", "100", "15", "0", "15", "70", "15", "10"],
  ["V-JEPA 2-AC", "연구실 1", "100", "70", "30", "90", "80", "80", "80"],
  ["V-JEPA 2-AC", "연구실 2", "100", "60", "20", "60", "70", "80", "50"],
  ["V-JEPA 2-AC", "평균", "100", "65", "25", "75", "75", "80", "65"],
];

/** 본문 대응: planning → results → cost. 숫자는 ../jepa-action-conditioned-planning.tsx 머리 주석. */
export default function Planning() {
  return (
    <>
      <section id="planning" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 목표 표현과의 거리를 줄이는 행동을 고르고, 첫 행동만 실행한다</h2>
        <ShortExplainer spec={JEPA_AC_PLAN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            계획이 줄이려는 값은 에너지라 부르는 거리 하나다. 현재 표현 z_k에서 시작해 후보 행동을 예측기에 넣어 얻은 마지막 표현과, 목표 사진의 표현 z_g 사이의 L1 거리를 16×16 칸 전체에서 잰다. 거리가 작을수록 상상한 미래가 목표 사진과 닮았다는 뜻이다.
          </p>
          <p className="leading-7">
            후보를 고르는 방법은 CEM이다. 행동의 각 성분을 평균 0, 분산 1인 가우시안에서 뽑고, 거리가 가장 작은 상위 몇 개의 평균과 분산으로 분포를 고쳐 같은 일을 되풀이한 뒤 마지막 평균을 돌려준다. 이 되풀이를 손으로 따라간 계산은 <Link to="/cs/ai/world-model-latent-planning#mechanism">월드모델 계획</Link>의 7절에 있다.
          </p>
          <p className="leading-7">
            논문이 적은 설정은 후보 800개, 되풀이 10번, 분포를 고치는 상위 10개, 계획 길이 1이다. 행동은 L1 반지름 0.075인 공 안으로 잘라 한 번에 손끝이 약 13cm를 넘지 않게 한다. 실행은 첫 행동 하나뿐이고, 로봇이 움직인 뒤 새로 찍은 사진에서 처음부터 다시 계획한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            계획 길이가 1이라는 점이 중요하다. 후보 하나는 행동 하나이고 예측기는 후보마다 한 번만 불린다. 그러면 앞 절의 굴리기 손실이 길러 준 능력, 곧 자기 출력을 다시 먹고도 버티는 힘은 이 실험의 계획에서는 쓰이지 않는다. 논문은 더 긴 계획도 어느 정도 잘 되었다고만 적었고, 굴리기 손실을 빼고 비교한 결과는 이 글에서 확인하지 못했다.
          </p>
          <p className="leading-7">
            그럼 긴 과제는 어떻게 풀었을까. 집어서 놓기는 목표 사진 한 장으로는 한 스텝씩 가까워지는 길이 이어지지 않아서, 사진 세 장을 순서대로 준다. 물체를 쥔 모습이 첫째, 목표 위치 근처가 둘째, 최종 모습이 셋째이고, 계획은 첫째 사진을 4스텝, 둘째를 10스텝, 셋째를 4스텝 동안 기준으로 삼는다. 사람이 중간 목표를 정해 준 셈이다.
          </p>
          <p className="leading-7">
            이 점이 성공률 표를 읽는 첫 조건이다. 같은 표 안에서 뻗기와 집기는 사진 한 장, 집어서 놓기는 사진 세 장이 주어졌다. 저자들도 과제들이 비교적 근시안적(greedy)이라 짧은 계획으로 충분했다고 적고, 중간 사진 없이 집어서 놓기를 푸는 것은 긴 계획이 필요한 앞으로의 과제로 남겼다.
          </p>
        </div>
      </section>

      <section id="results" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 성공률 표는 두 연구실, 처음 보는 환경, 10번씩이라는 조건과 함께 읽는다</h2>
        <ShortExplainer spec={RESULTS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            시험 조건부터 적는다. 서로 다른 두 연구실의 로봇 팔(Franka Emika Panda, RobotiQ 그리퍼)에 같은 가중치와 같은 추론 코드를 올렸고, 두 연구실 모두 학습 데이터에 없는 환경이다. 카메라는 보정하지 않은 저해상도 단안 RGB 한 대이며, 과제마다 물체 위치와 시작 자세를 바꿔 10번씩 시도했다.
          </p>
          <p className="leading-7">
            비교 대상은 두 가지다. Octo는 목표 사진을 받는 행동 복제 방식의 로봇 정책으로, 저자들이 같은 로봇 데이터에 목표 사진을 붙여 미세조정한 것이다. 둘째는 영상 생성 모델 기반 월드 모델로, 같은 CEM 계획에 넣어 계획 시간까지 비교했다. 이 비교의 설계와 평가는 모두 논문 저자들이 했고, 독립 재현은 이 글에서 확인하지 못했다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="min-w-[720px] w-full text-base leading-7">
            <caption className="mb-2 text-left text-sm text-muted-foreground">성공률(%), 과제마다 10번 시도. 저자 평가의 표 2.</caption>
            <thead>
              <tr className="border-b border-border">
                <th className={TH}>방법</th>
                <th className={TH}>연구실</th>
                <th className={TH}>뻗기</th>
                <th className={TH}>집기 컵</th>
                <th className={TH}>집기 상자</th>
                <th className={TH}>쥔 채 뻗기 컵</th>
                <th className={TH}>쥔 채 뻗기 상자</th>
                <th className={TH}>집어 놓기 컵</th>
                <th className={TH}>집어 놓기 상자</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.join("-")} className={row[1] === "평균" ? "border-b border-border font-semibold" : "border-b border-border/70"}>
                  {row.map((cell, i) => (
                    <td key={`${row[0]}-${row[1]}-${i}`} className={TD}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            숫자를 읽을 때 걸리는 곳이 몇 군데 있다. 뻗기는 두 방법 모두 100%라서 둘을 가르지 못하고, 상자를 쥔 채 뻗기는 70% 대 75%로, 두 연구실을 합친 20번 중 14번 대 15번이니 한 번 차이다. 상자 집기도 25%여서, 쉽지 않은 과제에서는 네 번에 한 번만 성공한다는 뜻이다.
          </p>
          <p className="leading-7">
            시행이 연구실마다 10번이라 한 번의 성공이 10점이다. 같은 모델이 연구실에 따라 상자 집어 놓기에서 80%와 50%로 갈리는데, 3번 차이라서 10번 시행으로는 우연과 가르기 어렵다. 반면 컵 집기 65% 대 15%, 집어 놓기 컵 80% 대 15%처럼 크게 벌어진 곳은 시행이 적어도 방향이 분명하다. Octo가 DROID로 미세조정한 뒤 같은 두 연구실에 그대로 올려진 정책이라는 조건도 함께 읽어야 한다.
          </p>
          <p className="leading-7">
            영상 생성형과의 비교는 표 3에 따로 있고 연구실 2만 쓴다. 영상 생성형은 뻗기 80%, 컵 집기 0%, 상자 집기 20%, 집어 놓기 0%와 0%였고, 같은 연구실의 V-JEPA 2-AC는 100%, 60%, 20%, 80%, 50%였다. 표본 수가 80개 대 800개로 다르고 두 모델의 구조도 다르므로, 표현 공간이 낫다는 결론을 이 표 하나에서 끌어내기는 이르다.
          </p>
        </div>
      </section>

      <section id="cost" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 행동 하나를 고르는 데 16초 대 4분이 걸린 이유를 나눠 본다</h2>
        <ShortExplainer spec={COST_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            논문 저자들은 같은 GPU(RTX 4090 한 장)에서 CEM으로 계획할 때 영상 생성형이 행동 하나에 4분, V-JEPA 2-AC가 16초 걸렸다고 주장한다. 다만 표본 수가 영상 생성형 80개, V-JEPA 2-AC 800개로 달라서 같은 일을 시킨 시간이 아니다. 영상 생성형으로는 집어서 놓기 한 번이 한 시간을 넘는다는 것이다. 집어 놓기는 앞서 본 대로 4스텝, 10스텝, 4스텝을 합쳐 18번의 계획으로 이뤄지므로 4분씩이면 72분이 된다.
          </p>
          <p className="leading-7">
            이 차이가 어디서 오는지 후보 하나의 평균 비용으로 나눠 본다. 계산은 논문의 표 3 값에서 직접 나눈 것이고, GPU가 후보를 묶어서 처리하는 탓에 실제로는 후보마다 그만큼 걸리는 것이 아니다. 비교용 환산이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 후보 하나의 평균 비용"
          question="표 3의 설정으로 후보 하나를 평가하는 평균 시간은 두 모델에서 얼마나 다른가?"
          scope="논문 표 3(연구실 2)의 값을 쓴 환산이다. 후보 수는 표본 수와 되풀이 횟수의 곱이고, 계획 길이는 둘 다 1이다. GPU의 병렬 처리를 무시한 평균이라 실제 후보 하나의 지연이 아니다."
          steps={[
            {
              label: "V-JEPA 2-AC의 후보 수",
              expression: "800 × 10",
              result: "8,000",
              reason: "행동 하나를 정하려고 평가하는 후보의 총수다.",
            },
            {
              label: "V-JEPA 2-AC의 후보당 시간",
              expression: "16초 ÷ 8,000",
              result: "2밀리초",
              reason: "16초를 후보 수로 나눈 평균이다.",
            },
            {
              label: "영상 생성형의 후보 수",
              expression: "80 × 10",
              result: "800",
              reason: "표본이 10배 적어 후보 수도 10배 적다.",
            },
            {
              label: "영상 생성형의 후보당 시간",
              expression: "240초 ÷ 800",
              result: "300밀리초",
              reason: "4분은 240초다.",
            },
            {
              label: "후보당 시간의 비",
              expression: "300 ÷ 2",
              result: "150배",
              reason: "후보를 10배 적게 평가하고도 총 시간이 15배 길었으니, 후보 하나의 평균 비용은 150배 차이가 난다.",
            },
          ]}
          conclusion="후보 하나를 평가하는 평균 비용은 영상 생성형이 약 150배 크다. 영상을 만들지 않고 표현만 내는 선택이 계획의 비용 구조를 바꾼다는 근거이되, 두 모델의 크기와 구현 차이를 분리하지 못한 값이다."
          caveats={["영상 생성형은 잡음 제거를 여러 번 부르는 모델이고, 예측기와 단위가 같은 호출이 아니다.", "16초도 실시간이 아니다. 저자들은 표본·반복 수를 줄이거나 정책으로 계획을 초기화하는 방법을 앞으로의 과제로 적었다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            영상 생성형의 구조가 왜 비싼지는 <Link to="/cs/ai/interactive-video-world-models">조작형 영상 모델</Link> 글이 다룬다. 여기서 얻을 결론은 하나다. 계획기가 소비하는 출력에는 화면이 필요 없으므로, 화면을 만들지 않는 모델은 같은 하드웨어에서 후보를 훨씬 많이 훑을 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
