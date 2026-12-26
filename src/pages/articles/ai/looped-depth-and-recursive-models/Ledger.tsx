import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { LOOP_COST_SHORT, LOOP_COUNT_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const ROWS = [
  { loops: 1, passes: 78 },
  { loops: 2, passes: 106 },
  { loops: 3, passes: 134 },
  { loops: 4, passes: 162 },
] as const;

/** 본문 대응: ledger(3절) → count(4절). 숫자는 ../looped-depth-and-recursive-models.tsx 머리 주석. */
export default function Ledger() {
  return (
    <>
      <section id="ledger" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 손으로 따라가는 장부: 메모리는 78, 연산은 106</h2>
        <ShortExplainer spec={LOOP_COST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            설정 파일의 숫자로 장부를 써 보자. 층마다 크기가 같다고 단순화하면(설명용 가정, 실제로는 앞 몇 층이 다른 종류다) 메모리는 가중치를 가진 층 수로, 연산은 입력이 지나가는 층 수로 센다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 78층을 106번 지나갈 때"
          question="앞 26층, 가운데 28층(2바퀴), 뒤 24층이면 저장하는 층과 계산하는 층은 각각 몇 개이고, 106층을 따로 쌓은 모델과 비교하면 어떨까?"
          scope="(가정) 모든 층의 크기가 같다. 설정 파일의 층 수와 바퀴 수만 쓴다."
          steps={[
            { label: "저장하는 층", expression: "26 + 28 + 24", result: "78층", reason: "가운데 28층은 가중치가 한 벌뿐이라 바퀴 수와 상관없이 한 번만 센다." },
            { label: "지나가는 층", expression: "26 + 28 × 2 + 24", result: "106번", reason: "가운데 28층을 두 바퀴 돌아서 28이 두 번 들어간다." },
            { label: "106층 따로 쌓은 모델 대비 메모리", expression: "78 ÷ 106", result: "0.736", reason: "같은 깊이를 내는 데 층 가중치를 약 26퍼센트 덜 저장한다." },
            { label: "78층 일반 모델 대비 연산", expression: "106 ÷ 78", result: "1.359", reason: "토큰 하나를 처리하는 계산이 약 36퍼센트 늘어난다." },
          ]}
          conclusion="줄어드는 것은 가중치 메모리이고 토큰당 연산은 오히려 늘어난다. 같은 층 수의 일반 모델보다 빠른 구조가 아니라, 같은 메모리로 더 깊게 계산하는 구조다."
          caveats={[
            "층 크기를 같게 둔 단순화다. 이 모델은 앞 3층이 다른 종류이고 전문가 구조도 있어 실제 파라미터 비율은 다르다.",
            "추론 때 KV 캐시(앞 토큰의 키·값 기록)를 바퀴마다 따로 쌓는지는 모델 카드에서 확인하지 못했다. 따로 쌓는다면 KV 메모리는 78층분이 아니라 106층분에 가까워진다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            바퀴 수를 바꾸면 같은 가중치로 계산량을 바꿀 수 있다는 점이 이 구조의 매력이고, 설정 파일의 구성(26, 28, 24)에서 바퀴 수만 달리하면 층 통과 횟수는 아래 표처럼 달라진다. 모델이 1~4바퀴를 모두 지원한다는 뜻은 아니고 식을 확인하려는 가정이다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-base">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4">바퀴 수(가정)</th>
                <th className="py-2 pr-4">지나가는 층</th>
                <th className="py-2">78층 일반 모델 대비 연산</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.loops} className="border-b border-border/50">
                  <td className="py-2 pr-4">{r.loops}</td>
                  <td className="py-2 pr-4">{r.passes}</td>
                  <td className="py-2">{(r.passes / 78).toFixed(2)}배</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="count" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 몇 바퀴 돌지는 누가 정하나</h2>
        <ShortExplainer spec={LOOP_COUNT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            바퀴 수를 입력마다 다르게 쓰려면 모델이 스스로 멈출 때를 배워야 한다. 루프 언어 모델을 처음부터 학습한 한 연구는 입력마다 쓸 깊이를 학습하도록 엔트로피(선택지가 얼마나 흩어져 있는지)를 규제항으로 넣은 목적 함수를 썼다고 밝혔고, 14억과 26억 파라미터 모델이 최대 120억 파라미터 모델에 맞먹는다고 주장한다(저자 평가, 초록만 읽음).
          </p>
          <p className="leading-7">
            같은 저자들은 그 이득이 더 많은 지식을 담아서가 아니라 지식을 더 잘 다루기 때문이라고 해석한다(같은 초록). 가중치를 되풀이해 쓰면 저장하는 정보량은 그대로이니 자연스러운 해석이지만, 어떤 벤치마크에서 어떤 크기 비교였는지는 본문을 열지 못했으므로 표로 옮기지 않는다.
          </p>
          <p className="leading-7">
            2026년 말의 개관 글은 반복이 하는 일을 둘로 나눈다. 한 단계가 다음 단계의 재료가 되는 조립형과, 단계마다 답 추정치를 직접 고쳐 가는 정제형이다. 모든 바퀴를 최종 정답에 맞춰 감독하면 정제에는 도움이 되지만 더 긴 연산 사슬로의 일반화는 해칠 수 있다고 지적하고, 사슬 길이와 바퀴 수를 따로 바꿔 가며 시험하자고 제안한다(저자 평가, 초록만 읽음).
          </p>
          <p className="leading-7">
            바퀴를 늘릴수록 생성 토큰이 줄어 전체가 싸진다는 공급자 주장도 있지만, 수치와 조건을 확인하지 못해 쓰지 않는다. 바퀴당 비용이 선형으로 늘고 정확도는 어디선가 포화한다는 모양만 확실하니, 값은 <Link to="/cs/ai/cost-per-solved-task">과제 하나의 값</Link>에서 쓰는 방식 그대로 과제당 비용으로 재야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
