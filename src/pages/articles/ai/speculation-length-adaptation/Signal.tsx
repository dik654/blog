import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TermBreakdown from "@/components/articles/term-breakdown";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: signal → per-request → batch-cap. 숫자는 ../../speculation-length-adaptation.tsx 머리 주석의 공유 숫자. */
export default function Signal() {
  return (
    <>
      <section id="signal" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 미리 보는 신호는 약하고, 검증 뒤에 얻는 신호는 늦지만 안정을 알려 줍니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            후보를 쓰기 전에 알 수 있는 신호부터 떠올리게 됩니다. 초안 모델이 다음 토큰을 얼마나 확신하는지(엔트로피)가 낮으면 맞을 가능성이 높다고 볼 수 있습니다. 그런데 DSDE의 저자들이 한 데이터셋에서 재 보니 엔트로피와 수락의 상관계수가 온도 0에서 −0.339, 온도 1에서 −0.235로 약했습니다(저자 평가).
          </p>
          <p className="leading-7">
            그래서 이 방법은 후보가 이미 검증된 뒤에 얻는 값을 씁니다. 검증하는 동안 대상 모델이 각 위치의 확률 분포를 어차피 계산하므로, 초안 모델이 쓴 분포와 얼마나 다른지를 한 숫자로 줄이는 데 추가 계산이 거의 들지 않습니다. 이 숫자가 KL 발산입니다.
          </p>
          <p className="leading-7">
            KL 발산은 두 분포가 같으면 0이고 다를수록 커지는 값입니다. 대상 분포가 (0.9, 0.1)이고 초안 분포가 (0.5, 0.5)이면 0.9 × ln(0.9÷0.5) + 0.1 × ln(0.1÷0.5) ≈ 0.37이고, 둘 다 (0.7, 0.3)이면 0입니다. (가정한 두 토큰 분포이고 논문이 어느 쪽을 기준으로 계산하는지는 요약에서 확인하지 못했습니다.)
          </p>
          <p className="leading-7">
            다만 이 값 자체를 길이로 바꾸지는 않습니다. 논문의 관찰은 평균 KL 발산도 토큰 하나의 수락을 잘 맞히지 못한다는 것입니다(온도 0에서 −0.164). 저자들은 이 신호를 토큰 하나를 맞히는 예측기가 아니라, 지금 구간이 안정적인지 아닌지를 알리는 진단으로 씁니다.
          </p>
          <p className="leading-7">
            안정을 어떻게 재는지가 다음 질문입니다. 값이 높다는 것은 두 모델이 늘 다르다는 뜻일 수 있지만, 값이 갑자기 출렁인다는 것은 이야기가 어려운 구간으로 들어섰다는 뜻입니다. 그래서 값의 크기보다 최근의 분산을 봅니다.
          </p>
        </div>
      </section>

      <section id="per-request" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 요청마다 최근의 출렁임으로 K를 깎아 정합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            요청 하나의 KL 발산 기록에서 짧은 창(최근 10회)과 긴 창(최근 30회)의 분산을 각각 구해 짧은 쪽을 긴 쪽으로 나눕니다. 이 비를 WVIR이라 부르고, 1보다 크면 최근이 평소보다 더 출렁인다는 뜻입니다. 분산은 최근 값에 더 큰 가중치를 줍니다(가중치는 한 걸음 지날 때마다 0.85배).
          </p>
          <p className="leading-7">
            가중치가 빨리 줄어서 긴 창도 최근에 쏠립니다. 가중치의 합이 10회 창에서는 약 5.35이고 30회 창에서는 약 6.62이므로, 긴 창의 가중치 중 약 81퍼센트가 이미 최근 10회에 있습니다. WVIR이 1에서 크게 벗어나려면 최근 10회가 그 앞의 20회와 확실히 달라야 합니다.
          </p>
        </div>
        <TermBreakdown
          title="길이 갱신식의 구성 요소"
          items={[
            { term: "WVIR", description: "최근 10회 가중 분산 ÷ 최근 30회 가중 분산. 1보다 크면 불안정해지는 중입니다." },
            { term: "SF", description: "직전 KL 발산의 평균 μ로 만든 보정 계수 e^(2μ) − 1. 두 모델이 어긋나 있을수록 벌점을 키웁니다." },
            { term: "K_min, K_max", description: "길이의 아래·위 한계. 논문은 K_min을 2로 고정하고, K_max는 이미 처리한 구간의 값으로 정합니다. 여기서는 K_max를 8로 둡니다(가정)." },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            요청별 길이는 (1 − SF × WVIR) × (K_max − K_min) + K_min입니다. SF × WVIR이 1을 넘으면 길이는 K_min으로 떨어집니다. 안정하면 K_max에 가깝게 길고, 흔들릴수록 선형으로 줄다가 어느 선을 넘으면 최소로 내려가는 구조입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 세 요청의 K"
          question="WVIR과 직전 KL 발산 평균이 다른 요청 셋의 K는 각각 얼마일까요?"
          scope="K_min=2, K_max=8로 두고 아래 WVIR과 μ는 설명용 가정입니다(논문의 측정값이 아닙니다)."
          steps={[
            { label: "잔잔한 요청", expression: "WVIR 1.0, μ 0.1 → SF = e^0.2 − 1 = 0.2214", result: "(1 − 0.2214) × 6 + 2 ≈ 6.7", reason: "안정해서 K_max에 가깝게 길게 추측합니다." },
            { label: "중간 요청", expression: "WVIR 1.2, μ 0.2 → SF = e^0.4 − 1 = 0.4918", result: "SF × WVIR = 0.590 → (1 − 0.590) × 6 + 2 ≈ 4.5", reason: "출렁임이 늘어 절반쯤으로 줄입니다." },
            { label: "급변한 요청", expression: "WVIR 1.5, μ 0.3 → SF = e^0.6 − 1 = 0.8221", result: "SF × WVIR = 1.233 > 1 → K = 2", reason: "1을 넘으면 식을 쓰지 않고 최소로 내립니다." },
          ]}
          conclusion="같은 서버의 세 요청이 K 약 6.7, 약 4.5, 2로 갈립니다."
          caveats={["식을 정수로 어떻게 바꾸는지는 요약에서 확인하지 못했습니다. 다음 절은 올림해서 쓰고 상한 4를 둔다고 가정합니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 방법은 학습이 필요 없고, 추측 디코딩이 이미 하는 검증 위에 길이 조절 부분만 얹습니다. 그러나 신호가 검증 뒤에 나오므로 급변이 한 걸음 늦게 반영됩니다. 요청별 길이가 나왔으니 이제 한 배치 안의 요청들을 어떻게 한 번에 돌릴지가 남았습니다.
          </p>
        </div>
      </section>

      <section id="batch-cap" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 요청별 길이를 그대로 쓰면 가장 긴 요청이 나머지를 붙잡습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            배치 안에서 요청마다 K가 다르면 초안 모델의 후보 쓰기가 가장 긴 K에 맞춰 이어지고 짧은 요청은 그동안 기다립니다. 논문은 이를 배치 안의 지각생 문제라 부르고, 요청별 길이의 산술 평균을 배치 공통 상한으로 두어 푼다고 적습니다. 평균은 상한과 각 예측의 제곱 오차 합을 최소로 만드는 값입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 상한이 있을 때와 없을 때"
          question="요청 넷의 K가 7, 5, 2, 2이면 평균 상한 4는 시간을 얼마나 줄일까요?"
          scope="수락 확률 α는 요청마다 0.9, 0.8, 0.5, 0.5, 후보 한 개 0.1, 검증 1.2이고, 초안 쓰기는 요청들이 한 걸음씩 나란히 진행해 가장 긴 K만큼 걸린다고 둡니다(모두 가정)."
          steps={[
            { label: "평균 상한", expression: "(6.7 + 4.5 + 2 + 2) ÷ 4", result: "3.8, 올림해 4", reason: "정수 처리 방식은 가정입니다." },
            { label: "상한 없음", expression: "초안 0.1 × 7 + 검증 1.2", result: "회차 1.9, 확정 5.70+3.69+1.75+1.75 = 12.89", reason: "가장 긴 K=7에 모두가 맞춥니다." },
            { label: "상한 4", expression: "K = 4, 4, 2, 2 → 0.1 × 4 + 1.2", result: "회차 1.6, 확정 4.10+3.36+1.75+1.75 = 10.96", reason: "긴 요청의 후보가 4개에서 잘립니다." },
            { label: "시간당 확정", expression: "12.89 ÷ 1.9 대 10.96 ÷ 1.6", result: "6.78 대 6.85", reason: "이 단순 모형에서는 거의 같습니다." },
          ]}
          conclusion="상한은 회차를 16퍼센트 줄이는 대신 가장 잘 맞는 요청의 확정 수를 깎아, 이 모형의 처리량은 거의 그대로입니다."
          caveats={["이 모형은 대기·패딩·GPU 스케줄링 비용을 세지 않습니다. 상한의 효과는 그 비용이 클수록 커지고, 실제 효과는 같은 부하에서 재야 합니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 장부가 말하는 것은 상한이 공짜 이득이 아니라는 점입니다. 긴 요청의 이득을 일부 내놓고 회차를 줄이는 거래이며, 평균을 쓴 근거는 처리량 최적이 아니라 예측과의 오차를 줄인다는 유도입니다. 어느 거래가 나은지는 배포 환경에서 재야 합니다.
          </p>
        </div>
      </section>
    </>
  );
}
