const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "IBM Quantum Learning, Quantum teleportation",
    href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation",
    note: "2026-12-24 요약 도구로 확인. 보내는 쪽이 CNOT 뒤에 H를 걸고 두 큐비트를 재며, 고전 2비트를 보내고, 받는 쪽은 반쪽의 결과가 1이면 X, 옮긴 큐비트의 결과가 1이면 Z를 걸고, 네 결과가 각각 1/4",
  },
  {
    label: "Wikipedia, No-cloning theorem",
    href: "https://en.wikipedia.org/wiki/No-cloning_theorem",
    note: "2026-12-24 요약 도구로 확인. 내적 보존으로 겹침이 0 또는 1이어야 한다는 증명, 1982년 발표, 근사 복제 충실도 5/6. 보충 읽기이며 1차 논문은 열지 못했습니다",
  },
];

/** 본문 대응: 7(limits) → review(prediction-questions). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 흔한 오해와 확인하지 못한 것</h2>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">흔한 말</th>
                <th className="py-2 pr-3">어디가 틀리나</th>
                <th className="py-2">계산으로 본 사실</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">상관이 있으면 얽힘이다</td>
                <td className="py-2 pr-3">봉투 모형도 상관이 있다</td>
                <td className="py-2">방향을 바꿔 재면 갈린다(6절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">얽힘으로 즉시 소식을 보낸다</td>
                <td className="py-2 pr-3">한쪽의 통계는 늘 반반</td>
                <td className="py-2">고전 채널로 맞대야 보인다(7절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">큐비트는 복사할 수 없다</td>
                <td className="py-2 pr-3">아는 상태는 다시 만든다</td>
                <td className="py-2">모르는 상태만 안 된다(8절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">텔레포테이션은 순간 이동이다</td>
                <td className="py-2 pr-3">2비트가 도착해야 끝난다</td>
                <td className="py-2">보정 전에는 반반이다(9절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2ⁿ개 진폭은 저장 용량이다</td>
                <td className="py-2 pr-3">꺼내는 것은 n비트다</td>
                <td className="py-2">2ⁿ은 흉내 낼 때 드는 비용이다(2절)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 글의 숫자는 설명을 위해 구성한 가정이고 손으로 검산했습니다. 원논문(복제 불가 증명과 텔레포테이션 제안)과 교재 원문은 열지 못했고, 위 두 자료는 요약 도구로 읽은 보충 읽기입니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 있습니다. CHSH 검사의 수치(고전 한계와 양자 최댓값)는 쓰지 않았고, 두 큐비트 게이트의 오류율 수치와 근사 복제의 충실도 5/6는 원문으로 대조하지 못했습니다.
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
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐비트가 20개면 진폭은 몇 개일까요? (답: 2²⁰ = 1,048,576개, 2·3절)
          </p>
          <p className="leading-7">
            표 (½, ½, ½, −½)은 쪼개질까요? (답: ad − bc = −½이므로 쪼개지지 않고 얽힘입니다, 4절)
          </p>
          <p className="leading-7">
            벨 상태 (00 + 11)÷√2에서 둘 다 H를 걸고 재면 결과가 같을 확률은 얼마일까요? (답: 100%, 봉투 모형은 50%, 6절)
          </p>
          <p className="leading-7">
            앨리스가 벨 쌍을 재는 방향을 바꾸면 밥의 0 비율이 바뀔까요? (답: 바뀌지 않고 늘 ½입니다, 7절)
          </p>
          <p className="leading-7">
            복사기에 (0.71, 0.71)을 넣으면 원하던 복사본과 일치할 확률은? (답: 0.5, 8절)
          </p>
          <p className="leading-7">
            텔레포테이션에서 공동 측정 결과가 10이면 받는 쪽은 어떤 보정을 할까요? (답: 첫 비트가 1이므로 Z만, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
