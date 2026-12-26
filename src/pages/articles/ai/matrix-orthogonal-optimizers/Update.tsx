import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MO_PRACTICE } from "./viz/sections.shorts";
import { ORTHO_SHORT } from "./viz/ortho.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SCALAR = [
  { step: "시작(정규화 뒤)", big: "0.99995", small: "0.0100" },
  { step: "1번", big: "0.7010", small: "0.0344" },
  { step: "2번", big: "1.1136", small: "0.1184" },
  { step: "3번", big: "0.7207", small: "0.4000" },
  { step: "4번", big: "1.0900", small: "1.0931" },
  { step: "5번", big: "0.6965", small: "0.6989" },
] as const;

/** 본문 대응: hand-calc(3절) → practice(4절). 숫자는 ../matrix-orthogonal-optimizers.tsx 머리 주석. */
export default function Update() {
  return (
    <>
      <section id="hand-calc" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 손으로 따라가는 직교화 한 걸음</h2>
      <ShortExplainer spec={ORTHO_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            반복식은 제안자의 블로그에 공개된 뉴턴-슐츠 형태다. 기울기를 프로베니우스 크기(모든 칸의 제곱합의 제곱근)로 나눈 행렬 X에서 시작해, 한 번 돌 때마다 X를 aX + b(XXᵀ)X + c(XXᵀ)²X로 바꾸며(a = 3.4445, b = −4.7750, c = 2.0315) 이를 5번 되풀이한다.
          </p>
          <p className="leading-7">
            이 식은 X의 특잇값 s마다 따로 s를 3.4445s − 4.7750s³ + 2.0315s⁵로 바꾸는 일과 같다. 방향은 건드리지 않고 세기만 1 쪽으로 밀어 올리는 다항식이라서, 큰 특잇값과 작은 특잇값을 각각 이 식에 넣어 가며 따라가 볼 수 있다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 2×2 기울기 행렬의 세 가지 갱신"
          question="기울기가 [[3, 1], [1, 0.5]]일 때 모멘텀 SGD, Adam의 첫 걸음, 직교화는 각각 갱신 행렬의 특잇값을 어떻게 바꿀까?"
          scope="(가정) 기울기 하나와 모멘텀 없는 첫 걸음. 특잇값은 numpy로 계산한 값을 반올림했고 직교화는 블로그의 계수와 5번 반복을 썼다."
          steps={[
            { label: "기울기의 특잇값", expression: "SVD([[3, 1], [1, 0.5]])", result: "3.351과 0.149", reason: "비율이 약 22.5라 모멘텀 SGD의 갱신은 한 방향이 22배 크게 움직인다." },
            { label: "Adam 첫 걸음", expression: "m ÷ √v = g ÷ |g| = 부호 행렬 [[1, 1], [1, 1]]", result: "특잇값 2와 0", reason: "좌표마다 크기를 맞췄지만 행렬이 한 방향으로 접혀 방향 하나가 사라진다." },
            { label: "정규화", expression: "프로베니우스 크기 √(9 + 1 + 1 + 0.25) = 3.354로 나눔", result: "0.999와 0.0445", reason: "비율은 그대로이고 가장 큰 특잇값이 1 근처로 내려와 다항식이 수렴하는 범위에 들어온다." },
            { label: "뉴턴-슐츠 5번", expression: "s ← 3.4445s − 4.7750s³ + 2.0315s⁵ 를 5번", result: "0.80과 0.70", reason: "비율이 22.5에서 1.15로 줄었다. 정확히 1이 되지는 않고 1 근처에 모인다." },
          ]}
          conclusion="직교화는 좌표 크기가 아니라 방향별 세기를 고르게 하며, 5번 반복한 결과는 정확한 UVᵀ가 아니라 특잇값이 0.7~1.2 근처에 모인 근사다."
          caveats={[
            "블로그의 계수와 5번 반복을 그대로 실행해 얻은 값이다. 정확히 1로 수렴하지 않는다는 것은 실행에서 본 관찰이고, 계수를 왜 이렇게 골랐는지는 확인하지 못했다.",
            "실제 학습에서는 기울기가 아니라 모멘텀 누적 행렬을 넣고, 행렬이 크므로 계산은 행렬 곱이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 식을 손으로 따라가기 가장 쉬운 경우는 특잇값이 10과 0.1인 대각 행렬이다. 프로베니우스 크기로 나누면 0.99995와 0.0100이 되고, 두 값을 같은 다항식에 5번 넣으면 아래와 같다. 100배 차이가 나던 두 값이 마지막에는 0.6965와 0.6989로 거의 같아진다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-base">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-4">반복</th>
                <th className="py-2 pr-4">큰 특잇값</th>
                <th className="py-2">작은 특잇값</th>
              </tr>
            </thead>
            <tbody>
              {SCALAR.map((r) => (
                <tr key={r.step} className="border-b border-border/50">
                  <td className="py-2 pr-4">{r.step}</td>
                  <td className="py-2 pr-4">{r.big}</td>
                  <td className="py-2">{r.small}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            작은 값은 처음 세 번 동안 3배 안팎씩 자라다가 따라잡고, 큰 값은 1 위아래를 오가며 내려앉는다. 큰 값이 1을 넘었다가 내려오는 진동은 이 식의 특징이라, 결과는 정확한 직교 행렬이 아니라 거의 직교에 가까운 행렬로 읽어야 한다.
          </p>
        </div>
      </section>

      <section id="practice" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 실제로 쓰려면 붙는 조정들</h2>
        <ShortExplainer spec={MO_PRACTICE} />
        <div className={PROSE}>
          <p className="leading-7">
            한 걸음의 전체 흐름은 이렇다. 모멘텀 행렬을 M ← 0.95M + 기울기로 갱신하고(0.95는 대규모 보고의 설정), 방금 본 반복으로 직교화한 O를 얻은 다음, 가중치를 W ← W − 학습률 × (크기를 맞춘 O + 감쇠 × W)로 고친다. 이 보고는 모멘텀에 네스테로프 변형을 썼다.
          </p>
          <p className="leading-7">
            갱신의 크기가 행렬마다 다르다는 문제도 있다. 모양이 [A, B]인 가득 찬 행렬을 직교화하면 갱신 칸의 제곱평균제곱근(RMS)이 1/√max(A, B)가 되어, 큰 행렬은 너무 작게, 작은 행렬은 너무 크게 움직인다. 보고는 갱신에 0.2 × √max(A, B)를 곱해 행렬 모양과 상관없이 RMS를 0.2로 맞췄다.
          </p>
          <p className="leading-7">
            [4096, 11008] 행렬이라면 원래 RMS는 1/√11008 = 0.00953이고 √11008이 약 20.98이니 곱하면 0.2가 된다. 저자들은 AdamW의 갱신 RMS가 대체로 0.2에서 0.4 사이라서 0.2로 맞추면 AdamW에서 튜닝한 학습률과 감쇠를 그대로 가져다 쓸 수 있다고, 0.2를 고른 까닭을 설명한다.
          </p>
          <p className="leading-7">
            같은 보고는 AdamW식 분리 가중치 감쇠를 더하지 않으면 학습이 길어질수록 가중치와 층 출력의 RMS가 계속 커져 성능이 나빠졌다고 적었다. 그래서 감쇠를 켜는 것도 기본 조정에 들어간다.
          </p>
          <p className="leading-7">
            그렇다고 모든 파라미터를 직교화하는 것은 아니다. 은닉층의 2차원 행렬에만 쓰고 임베딩, 출력 헤드, 정규화 가중치, 편향 같은 나머지는 AdamW로 갱신하는데, 제안자의 블로그는 어텐션의 질의·키·값 행렬도 한 덩어리로 묶지 말고 따로 직교화하는 편이 낫다고 적었다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 직교화가 더하는 연산"
          question="4096×4096 가중치 하나에서 직교화 5번은 한 걸음의 순전파·역전파 연산에 견주면 얼마나 될까?"
          scope="(가정) 정사각 행렬 하나, 한 걸음 토큰 100만 개, 행렬 곱 한 번은 2n³. 반복 한 번에 행렬 곱 세 번(XXᵀ, 그 제곱, 마지막 곱)."
          steps={[
            { label: "행렬 곱 한 번", expression: "2 × 4096³", result: "1.37e11", reason: "정사각 n×n끼리 곱하면 곱하기와 더하기를 합쳐 2n³ 연산이다." },
            { label: "직교화 5번", expression: "15 × 1.37e11", result: "2.06e12", reason: "반복마다 행렬 곱 세 번이고 반복이 다섯 번이라 열다섯 번이다." },
            { label: "그 가중치의 순·역전파", expression: "6 × 1,000,000 × 4096²", result: "1.0e14", reason: "토큰당 가중치 하나의 순전파와 역전파는 가중치 칸 수의 약 6배 연산이다." },
            { label: "비율", expression: "2.06e12 ÷ 1.0e14", result: "약 2.0퍼센트", reason: "토큰이 400만이면 0.5퍼센트로 내려간다. 배치가 클수록 상대 비용이 작아진다." },
          ]}
          conclusion="행렬 하나만 보면 직교화는 한 걸음 연산의 몇 퍼센트이고, 배치가 클수록 작아진다. 제안자는 NanoGPT에서 0.7퍼센트, 4050억 모델 설정에서 0.5퍼센트 미만으로 추정했다(저자 평가)."
          caveats={[
            "어텐션과 임베딩 연산 등 모델 전체를 반영하지 않은 단일 행렬의 설명용 계산이다.",
            "연산량이 작아도 걸음당 시간은 AdamW보다 길다고 제안자도 적었고, 직교화를 여러 가속기에 나눠 분산 학습에서 돌리는 방법은 블로그가 열린 질문으로 남겼다.",
          ]}
        />
      </section>
    </>
  );
}
