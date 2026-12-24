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
            이 글의 진폭과 확률은 모두 손으로 계산한 설명용 값입니다. 경로 넷의 합, 여덟 칸의 부호 무늬 + − + − − + − +, Simon의 네 칸 계산을 각각 다시 따라가며 맞췄고 실험 측정값은 쓰지 않았습니다.
          </p>
          <p className="leading-7">
            2026-12-24에 상수·균형 판별과 Simon 문제의 질문 횟수(2^(n−1)+1 대 1, 오류를 허용하면 몇 번이면 충분함, 2^(n/2) 이상 대 약 n번)를 백과 설명 두 쪽으로 대조했습니다. 세 알고리즘을 처음 낸 원 논문과 교과서는 열지 못했습니다.
          </p>
          <p className="leading-7">
            구조 없는 탐색이 제곱근보다 빠를 수 없다는 증명의 원문도 열지 못했습니다. 이 글은 그 사실을 한 문장으로만 쓰고 자세한 내용은 쓰지 않았으며, 2026-12 기준으로 이 세 알고리즘이 실제 장비에서 어떻게 실행됐는지의 기록도 조사하지 않았습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            H, Z, H를 건 큐비트를 재면 무엇이 나올까요? (답: 항상 1, 1절)
          </p>
          <p className="leading-7">
            f=1−x인 균형 함수를 3절 회로에 넣으면 측정은 무엇일까요? (답: 1, 마지막 H 뒤 (0, −1), 3절)
          </p>
          <p className="leading-7">
            s=110일 때 x=011을 넣은 상자의 답은 얼마일까요? (답: 겹침이 둘째 자리 하나라 1, 4절)
          </p>
          <p className="leading-7">
            Simon에서 y=00이 나오면 s에 대해 무엇을 알게 될까요? (답: 아무것도 모릅니다. 다시 돌립니다, 5절)
          </p>
          <p className="leading-7">
            숨은 비트열 회로를 어느 상자 안에 넣으려면 그 상자의 회로는 무엇을 알고 있어야 할까요? (답: s 자체. 이득은 질문 횟수 모형 안에서만입니다, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
