import { Link } from "react-router-dom";
import IntervalViz from "./viz/IntervalViz";
import PairedGridViz from "./viz/PairedGridViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EVAL_INTERVAL_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: ladder(3절) → interval(4절) → paired(5절). 숫자는 ../finetune-evaluation-and-acceptance.tsx 머리 주석의 공유 숫자. */
export default function Compare() {
  return (
    <>
      <section id="ladder" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 미세조정 앞에 세울 기준선 다섯 줄</h2>
        <IntervalViz />
        <div className={PROSE}>
          <p className="leading-7">
            미세조정 결과 표가 한 줄뿐이면 학습이 값을 했는지 알 수 없다. 학습 없이도 점수를 올리는 방법이 있기 때문인데, 그 방법들을 같은 평가셋에서 먼저 재 두어야 학습이 더한 몫만 따로 떼어 볼 수 있다. 결과 표는 아래 다섯 줄로 만든다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">줄</th>
                <th className="py-2 pr-3">무엇을 재나</th>
                <th className="py-2">이 줄이 없으면</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">① 기반 + 지시문</td>
                <td className="py-2 pr-3">아무것도 학습하지 않은 출발점</td>
                <td className="py-2">개선 폭의 바닥을 모른다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">② + 예시 몇 개</td>
                <td className="py-2 pr-3">프롬프트만 다듬은 점수</td>
                <td className="py-2">학습 대신 프롬프트로 얻을 이득을 학습의 몫으로 센다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">③ + 검색</td>
                <td className="py-2 pr-3">근거를 붙인 점수</td>
                <td className="py-2">지식을 넣는 일을 학습의 몫으로 센다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">④ 미세조정</td>
                <td className="py-2 pr-3">③과 같은 조건에서 학습만 더한 점수</td>
                <td className="py-2">이 글이 판정하려는 대상</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">⑤ 큰 모델(있으면)</td>
                <td className="py-2 pr-3">기대할 수 있는 상한</td>
                <td className="py-2">작은 모델로 바꾼 값을 못 잰다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            ④를 ①이 아니라 ③과 견주는 것이 요점이다. 같은 평가셋 200문항에서 다섯 줄을 하나씩 쌓아 가며 점수에 오차 막대를 붙인 것이 위 그림이고, 점수는 모두 설명용 가정이다.
          </p>
        </div>
      </section>

      <section id="interval" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 평가셋이 몇 건이어야 차이가 보일까</h2>
        <ShortExplainer spec={EVAL_INTERVAL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            정답률이 p이고 평가셋이 n건일 때 95% 신뢰구간의 반폭은 정규 근사로 1.96 × √(p(1−p)/n)이다. p가 0.8이면 100건에서 ±7.8점, 200건에서 ±5.5점, 400건에서 ±3.9점, 1,000건에서 ±2.5점이어서 건수를 4배로 늘려야 오차가 절반이 된다. p가 0이나 1에 가까우면 이 근사가 무너지므로 그때는 다른 구간 공식을 써야 한다.
          </p>
          <p className="leading-7">
            앞의 ③과 ④로 돌아가면 0.74 ± 6.1은 67.9에서 80.1이고 0.78 ± 5.7은 72.3에서 83.7이라 두 구간이 크게 겹친다. 4점의 이득을 말하려면 오차 막대가 그만큼 좁아져야 하는데, 같은 점수에 평가셋이 1,000문항이면 반폭이 ±2.7과 ±2.6이 되어 겹침이 거의 사라진다. 평가셋을 늘릴 수 없다면 4점이 아니라 더 큰 차이만 판정할 수 있다고 인정해야 한다.
          </p>
          <p className="leading-7">
            다만 구간이 겹친다고 두 모델이 같다는 뜻은 아니다. 두 모델이 같은 문항을 풀었다면 문항의 난이도는 양쪽에 똑같이 작용하므로 더 날카로운 비교가 가능한데, 그것이 다음 절의 짝 비교다.
          </p>
        </div>
      </section>

      <section id="paired" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 같은 문항을 두 모델이 푼 짝 비교</h2>
        <PairedGridViz />
        <div className={PROSE}>
          <p className="leading-7">
            짝 비교는 두 모델이 둘 다 맞히거나 둘 다 틀린 문항을 버리고 한쪽만 맞힌 문항만 센다. 어느 쪽도 낫지 않다면 엇갈린 문항이 어느 쪽으로 가든 반반일 테니 동전을 던져 앞면이 나오는 횟수를 세는 것과 같고, 이것이 이항 검정이다. 엇갈린 문항이 6개이고 전부 한 모델 쪽이면 양측 확률은 2 × (1/2)^6 = 0.031이라 이만큼 치우친 것을 우연이라고 보기는 어렵다.
          </p>
          <p className="leading-7">
            200문항에서 ③은 맞히고 ④는 틀린 문항이 12개, 반대로 ④만 맞힌 문항이 20개라고 하자. ④가 8문항 앞서 4점 이득이지만 엇갈린 32문항에서 20 대 12는 양측 확률이 0.215라 우연으로 설명된다. ④만 맞힌 문항이 24개, ③만 맞힌 문항이 8개라면 8점 이득에 확률 0.007이 되어 구분된다. 두 사례를 네 칸으로 나눠 보면 위 그림과 같다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            100건짜리 평가셋에서도 마찬가지다. 엇갈린 문항이 26개이고 한쪽만 맞힌 것이 18 대 8이면 양측 확률이 0.076이라 아직 우연일 수 있고, 19 대 7이어야 0.029로 5% 선을 넘는다. 이 계산은 같은 문항을 두 모델에 모두 넣어야 성립하므로 평가 결과를 문항별로 저장해 두는 일이 비교의 전제다. 원리와 설계는 <Link to="/cs/ai/paired-experiment-design">짝 비교 실험 글</Link>에 있다.
          </p>
        </div>
      </section>
    </>
  );
}
