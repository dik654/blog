const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: sources(확인한 것과 확인하지 못한 것) → prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 글의 숫자(0.99와 −0.14, 네 칸과 여덟 칸의 진폭, 게이트 3개와 13개, 연결성 예의 10개)는 모두 설명용으로 구성했고 손으로 다시 계산해 맞췄습니다. 실측값이 아닙니다.
          </p>
          <p className="leading-7">
            2026-12-24에 직접 연 자료는 하나입니다. 임의 z축 회전의 Clifford+T 근사에서 T가 약 3·log₂(1/ε)개 든다는 결과는 해당 연구의 초록에서 확인했습니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것이 있습니다. Clifford 회로를 고전 컴퓨터가 효율적으로 따라 계산한다는 정리는 이 정리를 처음 낸 연구의 초록을 열었지만 그 문장이 없어 교과서 지식으로만 적었습니다. Toffoli가 T 일곱 개로 분해된다는 점과 보조 큐비트로 더 줄이는 구성의 개수도 원문을 열지 못했습니다.
          </p>
          <p className="leading-7">
            장치별 기본 2큐비트 게이트(초전도 CZ 계열, 이온, 중성 원자)는 2026년 12월 기준의 흔한 구성이라는 일반 설명이며 특정 장치의 사양을 열어 확인한 것이 아닙니다. 어느 장치를 쓰는지에 따라 달라질 수 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            (0.8, 0.6)에 H를 걸면 두 진폭은 얼마일까요? (답: (0.99, 0.14), 2절)
          </p>
          <p className="leading-7">
            네 입력 AND를 보조 줄로 계산하면 Toffoli는 몇 개일까요? (답: 2 × (4 − 2) + 1 = 5개, 4절)
          </p>
          <p className="leading-7">
            역계산을 건너뛰면 H를 두 번 건 큐비트가 0일 확률은 얼마일까요? (답: 1이 아니라 0.5, 4절)
          </p>
          <p className="leading-7">
            보조 줄이 (0.71, −0.71)이 아니라 0이면 같은 판정 회로가 입력에 무엇을 할까요? (답: 보조 줄에 답이 적히고 입력 부호는 그대로입니다, 5절)
          </p>
          <p className="leading-7">
            T를 쓰지 않고 H, S, CNOT만 쓴 회로는 왜 우위를 못 낼까요? (답: 고전이 효율적으로 따라 계산합니다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
