import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LEARNED_SPARSE_SCORE_SHORT } from "./viz/score.shorts";
import { LEARNED_SPARSE_TRAIN_SHORT } from "./viz/train.shorts";
import { LEARNED_SPARSE_SMALL_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(scoring) → 4(indexer-small) → 5(training). 숫자는 ../learned-sparse-attention.tsx 머리 주석의 공유 숫자. */
export default function Scoring() {
  return (
    <>
      <section id="scoring" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 과거 8칸 중 2칸을 손으로 고르기</h2>
        <ShortExplainer spec={LEARNED_SPARSE_SCORE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            DeepSeek-V3.2의 기술 보고서(2025년 12월 공개)가 정의한 점수식은 짧다. 쿼리 토큰 t가 과거 칸 s에 매기는 점수는 인덱서 헤드마다 쿼리와 키의 내적에 ReLU를 씌우고, 헤드별 가중치를 곱해 더한 값이다. ReLU는 음수를 0으로 눌러 주는 함수이며, 보고서는 이 선택의 이유로 처리량을 든다.
          </p>
          <p className="leading-7">
            숫자로 따라가 보자. 인덱서 헤드가 2개이고 가중치가 1.0과 0.5이며(설명용 가정이다) 8칸에 대한 헤드별 내적이 아래 표와 같다면, 점수는 칸마다 한 줄씩 계산된다.
          </p>
        </div>
        <div className="my-6">
          <table className="w-full border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">칸</th>
                <th className="py-2 pr-3">헤드 A 내적</th>
                <th className="py-2 pr-3">헤드 B 내적</th>
                <th className="py-2">점수 = 1.0·ReLU(A) + 0.5·ReLU(B)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">1번</td>
                <td className="py-2 pr-3">0.2</td>
                <td className="py-2 pr-3">−0.4</td>
                <td className="py-2">0.20</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2번</td>
                <td className="py-2 pr-3">−0.5</td>
                <td className="py-2 pr-3">0.8</td>
                <td className="py-2">0.40</td>
              </tr>
              <tr className="border-b font-semibold">
                <td className="py-2 pr-3">3번</td>
                <td className="py-2 pr-3">0.9</td>
                <td className="py-2 pr-3">0.5</td>
                <td className="py-2">1.15</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">4번</td>
                <td className="py-2 pr-3">0.1</td>
                <td className="py-2 pr-3">−0.3</td>
                <td className="py-2">0.10</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">5번</td>
                <td className="py-2 pr-3">−0.2</td>
                <td className="py-2 pr-3">0.1</td>
                <td className="py-2">0.05</td>
              </tr>
              <tr className="border-b font-semibold">
                <td className="py-2 pr-3">6번</td>
                <td className="py-2 pr-3">0.6</td>
                <td className="py-2 pr-3">0.7</td>
                <td className="py-2">0.95</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">7번</td>
                <td className="py-2 pr-3">0.0</td>
                <td className="py-2 pr-3">0.2</td>
                <td className="py-2">0.10</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">8번</td>
                <td className="py-2 pr-3">0.3</td>
                <td className="py-2 pr-3">−0.6</td>
                <td className="py-2">0.30</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            상위 2칸은 3번(1.15)과 6번(0.95)이다. 최근 2칸 창이었다면 7번과 8번(점수 0.10과 0.30)을 읽어 정작 필요한 두 칸을 놓쳤겠지만, 배운 점수기는 먼 곳에 있는 3번과 6번을 집어낸다.
          </p>
          <p className="leading-7">
            점수는 고르는 데만 쓰인다. 본 어텐션은 고른 두 칸에서 쿼리와 키를 다시 곱해 소프트맥스를 하므로, 인덱서의 점수 크기가 최종 가중치가 되지는 않는다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 8칸 중 2칸 고르고 읽기"
          question="표의 점수로 2칸을 고른 뒤, 본 어텐션의 출력은 어떻게 만들어질까?"
          scope="설명용 가정이다. 인덱서 헤드 2개(가중치 1.0, 0.5), 본 어텐션이 고른 두 칸에서 계산한 점수 2.0과 1.0, 3번과 6번의 값 벡터는 (1, 0)과 (0, 1)이라고 둔다."
          steps={[
            {
              label: "칸마다 헤드 점수",
              expression: "3번: 1.0 × 0.9 + 0.5 × 0.5",
              result: "1.15",
              reason: "헤드 A의 0.9와 헤드 B의 0.5가 모두 양수라 그대로 더해진다. 2번은 A가 −0.5라 0으로 눌리고 0.5 × 0.8 = 0.40만 남는다.",
            },
            {
              label: "상위 2칸",
              expression: "top-2 of (0.20, 0.40, 1.15, 0.10, 0.05, 0.95, 0.10, 0.30)",
              result: "3번, 6번",
              reason: "나머지 6칸은 이 층에서 읽지 않으므로 값 벡터를 메모리에서 가져오지도 않는다.",
            },
            {
              label: "고른 칸끼리 소프트맥스",
              expression: "e² ÷ (e² + e¹) = 7.389 ÷ 10.107",
              result: "0.731과 0.269",
              reason: "소프트맥스는 고른 두 칸 안에서만 합이 1이 된다. 고르지 않은 칸은 가중치 0으로 취급한 셈이다.",
            },
            {
              label: "출력",
              expression: "0.731 × (1, 0) + 0.269 × (0, 1)",
              result: "(0.731, 0.269)",
              reason: "8칸을 다 읽었다면 8개를 가중합했을 값을 2개로 대신했다. 6칸의 가중치가 원래 작았다면 차이도 작다.",
            },
          ]}
          conclusion="점수기가 3번과 6번을 맞게 고르면 읽는 칸이 4분의 1인데도 출력은 거의 같고, 틀리게 고르면 그 칸의 정보는 이 층에서 통째로 사라진다."
          caveats={[
            "점수와 내적은 모두 가정이며, 실제 점수는 학습된 인덱서가 칸마다 하나씩 낸다.",
            "실제 모델은 헤드가 여러 개이고 가중치도 쿼리마다 달라진다. 위 표는 구조만 보이는 축소판이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            맥락이 1,048,576칸이고 k가 2,048이면 같은 일이 큰 숫자로 벌어진다. 읽는 칸의 비율은 2,048 ÷ 1,048,576 ≈ 0.195%여서 100만 칸 가운데 2,048칸만 본 어텐션으로 간다. 다만 인덱서가 모든 칸을 훑으므로 층이 읽는 바이트가 0.2%라는 뜻은 아닌데, 그 계산은 6절에서 한다.
          </p>
        </div>
      </section>

      <section id="indexer-small" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 점수기는 왜 작고 거칠어도 될까</h2>
        <ShortExplainer spec={LEARNED_SPARSE_SMALL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            인덱서가 하는 일은 순위를 매기는 것이지 값을 만드는 것이 아니다. 상위 2,048칸 안에만 들면 되므로 점수가 조금 흔들려도 경계 근처의 칸만 바뀌며, 이 여유 덕분에 인덱서는 본 어텐션보다 훨씬 작게 지을 수 있다.
          </p>
          <p className="leading-7">
            DeepSeek-V3.2의 공개 설정에서 인덱서는 헤드 64개, 헤드 차원 128이고 고를 칸 수는 2,048이다. 보고서는 이 인덱서가 FP8로 구현될 수 있다고 적었고, 식을 보면 키는 헤드마다 따로 두지 않고 칸마다 하나만 둔다. 본 어텐션 쪽은 잠재 압축 어텐션을 쓰되 모든 쿼리 헤드가 같은 잠재 키·값 한 벌을 공유하는 형태로 돌리며, 보고서가 드는 이유는 커널 효율이다.
          </p>
          <p className="leading-7">
            잠재 압축 어텐션이 칸마다 512개 값에 위치용 64개를 더해 저장한다는 사실은 <Link to="/cs/ai/multi-head-latent-attention-mechanics">MLA 글</Link>이 풀었다. 그 칸 하나가 576바이트(8비트 저장 가정)이고 인덱서 키가 128바이트이니, 점수기가 칸 하나를 읽는 값은 본 어텐션의 약 4분의 1이다. 6절 계산이 이 비율에서 출발한다.
          </p>
          <p className="leading-7">
            V3.2 보고서가 밝힌 것은 여기까지이고, V4 보고서는 한 걸음 더 나가 인덱서의 어텐션 계산을 FP4로 돌린다고 적었다. 다만 현재 하드웨어에서는 FP4와 FP8의 곱 처리량이 FP8끼리의 곱과 같아서 그 이득이 아직 실현되지 않는다고 덧붙인다. 4비트 형식 자체는 <Link to="/cs/ai/block-scaled-fp4-formats">값 하나에 4비트 글</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="training" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 점수기를 어떻게 가르칠까: 본 어텐션을 따라 하게 한다</h2>
        <ShortExplainer spec={LEARNED_SPARSE_TRAIN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            고를 칸을 알려 주는 정답표는 없다. 그래서 V3.2 보고서는 밀집 어텐션이 이미 만들어 내는 분포를 정답으로 삼는다. 처음에는 밀집 어텐션을 그대로 두고 인덱서만 학습하며, 인덱서의 점수 분포가 본 어텐션의 분포와 가까워지도록 KL 손실(두 분포가 얼마나 다른지 재는 값)을 줄인다.
          </p>
          <p className="leading-7">
            이 준비 구간은 학습률 10⁻³으로 1,000스텝을 돌고 스텝마다 시퀀스 16개를 먹이니 시퀀스가 1,000 × 16 = 16,000개이며, 시퀀스 하나가 128K(131,072토큰)라서 약 21억 토큰이다. 이어서 칸 선택을 실제로 켜고 모든 파라미터를 학습하는데, 학습률은 7.3×10⁻⁶으로 낮추고 쿼리마다 2,048칸만 고른다.
          </p>
          <p className="leading-7">
            15,000스텝에 스텝마다 시퀀스 480개이니 시퀀스가 15,000 × 480 = 720만 개이고, 같은 길이로 약 9,437억 토큰이어서 준비 구간의 450배쯤 된다. 이 구간에서 인덱서의 입력은 모델의 나머지 계산 그래프에서 끊어(detach) 둔다. 인덱서는 본 어텐션을 흉내 내는 손실로만 배우고, 모델 본체는 인덱서가 고른 칸을 읽으며 언어 모델링 손실로만 배운다는 뜻이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그러니 희소 어텐션은 추론할 때 끼워 넣는 장치가 아니다. 점수기를 가르치는 학습이 따로 들어가고 그 비용이 위에서 센 대로 수십억에서 수천억 토큰이어서, 이미 학습된 밀집 모델에 코드만 바꿔 얹는다고 이득이 생기지 않는다. 창 같은 규칙형 희소와 가장 크게 갈리는 곳이 여기다.
          </p>
        </div>
      </section>
    </>
  );
}
