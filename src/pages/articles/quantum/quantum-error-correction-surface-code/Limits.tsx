const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "arXiv 2408.13687, 표면 부호 문턱 아래 실험", href: "https://arxiv.org/abs/2408.13687", note: "초록. Λ=2.14±0.02, 거리 7(101큐비트)에서 주기당 0.143%, 최고 물리 큐비트의 2.4배 수명, 주기 1.1 µs, 거리 5 실시간 디코딩 평균 63 µs(100만 주기), 반복 부호는 거리 29까지" },
  { label: "arXiv 2505.15917, RSA-2048 추정서(Gidney)", href: "https://arxiv.org/html/2505.15917", note: "초록과 HTML 본문 앞부분. 물리 오류 0.1%, Toffoli 65억 개, 거리 25, 2(25+1)²=1,352, 목표 10⁻¹⁵, 논리 1,537개, 물리 897,864개, 보관용 약 430개, 공장 6개. 본문 뒷부분 75,000자는 읽지 않음" },
  { label: "arXiv 2308.07915, qLDPC 고문턱 저부담 메모리", href: "https://arxiv.org/abs/2308.07915", note: "초록. 288 물리 큐비트에 논리 12개, 물리 오류 0.1%, 문턱 약 0.8%, 표면 부호는 거의 3,000개 필요. 거리 값은 초록에 없음" },
  { label: "arXiv 2610.24077, 이온 색 부호 거리 3·5·7", href: "https://arxiv.org/abs/2610.24077", note: "초록. 논리 오류 5(+4/−2)×10⁻⁶, Λ=12(+3/−2), 거리 5 논리 2큐비트 Clifford당 7×10⁻⁵. 큐비트 수는 초록에 없음. 저자 소속사 장치" },
];

/** 본문 대응: 7(overhead) → 8(misreading) → 9(sources) → review(prediction-questions). 숫자는 ../quantum-error-correction-surface-code.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="overhead" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 논리 큐비트 하나의 크기는 조건에 따라 수십에서 수천 개입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            묻는 사람들이 가장 자주 하는 질문이 논리 큐비트 하나에 물리 큐비트가 몇 개냐는 것이고 답은 가정에 따라 달라집니다. 같은 부호 계열 안에서도 목표 오류율과 물리 오류율이 바뀌면 10배씩 움직입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">가정</th>
                <th className="py-2 pr-3">목표(주기당 논리 오류)</th>
                <th className="py-2 pr-3">거리</th>
                <th className="py-2">논리 1개당 물리</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">물리 10⁻³, 표면 부호(추정서)</td>
                <td className="py-2 pr-3">10⁻¹⁵</td>
                <td className="py-2 pr-3">25</td>
                <td className="py-2">1,352</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">같은 추정서, 쉬는 논리 큐비트를 묶어 저장</td>
                <td className="py-2 pr-3">10⁻¹⁵</td>
                <td className="py-2 pr-3">-</td>
                <td className="py-2">약 430</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2024년 실험(Λ=2.14)을 연장한 손계산</td>
                <td className="py-2 pr-3">10⁻¹²</td>
                <td className="py-2 pr-3">63</td>
                <td className="py-2">7,937</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">qLDPC 부호 한 종, 물리 10⁻³</td>
                <td className="py-2 pr-3">논문 조건</td>
                <td className="py-2 pr-3">초록에 없음</td>
                <td className="py-2">24(288개로 12개)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            같은 추정서의 합계는 논리 1,537개에 물리 897,864개이므로 평균은 약 584배입니다. 논리 하나당 1,352개보다 작은 이유는 쉬는 큐비트를 묶어 저장하는 방식으로 일부를 약 430개로 줄였기 때문입니다.
          </p>
          <p className="leading-7">
            2025년 추정서의 논리 큐비트는 표 5가 1,399, 본문 합계가 1,537(활성 최댓값 1,409)이며, 이 글은 쉬는 패치까지 센 본문 합계 1,537을 씁니다.
          </p>
          <p className="leading-7">
            qLDPC는 검사 하나가 건드리는 큐비트 수를 작게 유지하되 평면 이웃이 아닌 먼 큐비트도 묶어 한 덩어리에 논리 큐비트를 여럿 넣는 부호입니다. 논문의 초록은 288개 물리 큐비트에 논리 12개, 표면 부호로 같은 일을 하려면 약 3,000개라고 적습니다. 대가는 먼 큐비트를 잇는 결합이라 평면 이웃만 되는 칩에 바로 얹을 수 없다는 점입니다.
          </p>
        </div>
      </section>

      <section id="misreading" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 흔한 오해 셋: 상수, 개수, 가정</h2>
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 논리 큐비트 하나가 물리 1,000개라는 상수는 없습니다. 위 표에서 보듯 조건에 따라 24부터 7,937까지 움직이므로 이 숫자를 쓰는 글은 어떤 물리 오류율과 목표를 가정했는지부터 밝혀야 합니다.
          </p>
          <p className="leading-7">
            둘째, 논리 큐비트 N개라는 발표는 단위가 같지 않습니다. 부호 거리가 얼마인지(거리 2 이하면 오류를 고치지 못하고 틀린 실행을 버리는 검출뿐입니다), 보관인지 연산인지, 논리 오류율이 거리가 커질 때 실제로 줄었는지를 차례로 물어야 같은 줄에 놓을 수 있습니다.
          </p>
          <p className="leading-7">
            최근 실험도 이 틀로 읽힙니다. 2026년의 한 이온 실험은 색 부호의 거리 3, 5, 7에서 Λ=12를 보고했는데, 저자의 소속사 장치라는 점과 거리 7에서는 실패 건수가 적어 오차 막대가 크다는 점을 함께 읽어야 합니다. 이 글이 확인한 가장 낮은 논리 오류는 5×10⁻⁶대이고, 추정서의 목표 10⁻¹⁵와는 자릿수가 여전히 크게 다릅니다.
          </p>
          <p className="leading-7">
            셋째, 문턱 정리는 오류가 서로 독립이고 국소적이라는 가정 위에 있습니다. 칩 전체에 걸쳐 한꺼번에 오류를 내는 사건이나 큐비트가 0과 1 밖의 상태로 새는 누설, 시간에 따른 드리프트는 이 가정을 깨서 논리 오류에 바닥을 만들 수 있습니다. 실험이 바닥을 따로 재는 이유입니다.
          </p>
          <p className="leading-7">
            마지막으로 검사 값을 해석하는 고전 계산도 큐비트만큼 빨라야 합니다. 표면 부호 실험에서 거리 5의 디코더는 평균 63 마이크로초 지연으로 100만 주기를 실시간 처리했는데, 이 지연이 계산에 어떤 한계를 주는지는 부호 위에서 게이트를 거는 다음 글에서 다룹니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 모두 2026-12-24에 직접 열어 확인한 것이고, 초록만 읽은 것은 그렇게 적었습니다. 수치는 2026-12 기준 논문 저자들이 보고한 값입니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것이 있습니다. 표면 부호 실험의 오류 바닥 수치와 시간당 한 번꼴이라는 상관 사건의 빈도, 이온 색 부호 논문의 큐비트 수와 거리 7의 실패 건수, qLDPC 논문의 부호 거리, 물리 80개로 논리 30개를 얽었다는 2026-09 발표, 2026-10 초전도 칩의 매직 상태 실험은 원문을 열지 못해 쓰지 않았습니다.
          </p>
          <p className="leading-7">
            손계산 연장은 Λ가 일정하다는 가정에 의존하는 설명용 숫자입니다. 추정서의 비교값은 2025년 논문의 가정이며 이후 추정서들은 다른 부호와 가정으로 이 값을 더 낮췄다고 보고하지만 이 글은 그것을 확인하지 않았습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            물리 오류가 0.5%이면 3큐비트 반복 부호의 실패 확률은 얼마일까요? (답: 3×(0.005)²×0.995 + 0.005³ ≈ 7.5×10⁻⁵, 3절)
          </p>
          <p className="leading-7">
            거리 9 표면 부호에는 물리 큐비트가 몇 개 필요하고, 같은 실험 조건이면 주기당 논리 오류는 얼마일까요? (답: 2×81−1=161개, 0.143%÷2.14≈0.067%, 6절)
          </p>
          <p className="leading-7">
            위상 뒤집힘이 비트 패리티 검사에 보이지 않는 이유는 무엇일까요? (답: 두 덩어리 모두 이웃 비트가 같아서 부호만 바뀌고 패리티는 그대로이기 때문, 4절)
          </p>
          <p className="leading-7">
            Λ가 1보다 작으면 격자를 키울수록 어떻게 될까요? (답: 틀릴 부품만 늘어 논리 오류가 커집니다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
