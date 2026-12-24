const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Wikipedia, Bloch sphere",
    href: "https://en.wikipedia.org/wiki/Bloch_sphere",
    note: "2026-12-24 요약 도구로 확인. 상태를 θ와 φ로 쓰는 식, 전역 위상을 제거하면 상대 위상만 의미가 있다는 서술, 표면은 순수 상태이고 안쪽은 혼합 상태. 보충 읽기이며 1차 자료가 아닙니다",
  },
];

/** 본문 대응: 6(mistakes) → 7(sources) → review(prediction-questions). 숫자는 ../qubit-amplitude-phase-measurement.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="mistakes" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 흔한 오해 여섯 개</h2>
        <div className={PROSE}>
          <p className="leading-7">
            앞 절들에서 끝낸 설명을 비교용 표로 다시 모았습니다. 오른쪽 열이 이 글에서 계산으로 확인한 내용입니다.
          </p>
        </div>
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
                <td className="py-2 pr-3">0과 1을 동시에 가진다</td>
                <td className="py-2 pr-3">위상이 빠진다</td>
                <td className="py-2">반반인 상태가 무한히 많고 H 뒤에 갈린다(3·4절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">진폭은 음수인 확률이다</td>
                <td className="py-2 pr-3">확률은 끝에서만 나온다</td>
                <td className="py-2">부호는 다음 연산에서 더해질지 지워질지를 정한다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">위상이 달라지면 항상 구별된다</td>
                <td className="py-2 pr-3">전역 위상은 안 보인다</td>
                <td className="py-2">(−, −)는 (+, +)와 같은 상태다(5절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">블로흐 구에 큐비트 여럿을 그린다</td>
                <td className="py-2 pr-3">한 큐비트용 그림이다</td>
                <td className="py-2">얽힌 둘은 구 두 개로 그릴 수 없다(6절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">재면 상태를 알 수 있다</td>
                <td className="py-2 pr-3">한 번에 비트 하나다</td>
                <td className="py-2">N번 준비해 재야 확률을 어림한다(7절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">의식이 상태를 바꾼다</td>
                <td className="py-2 pr-3">장치와의 상호작용이다</td>
                <td className="py-2">환경과 얽히는 것도 같은 효과다(8절)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 글의 숫자는 모두 설명을 위해 구성한 가정이고 손으로 검산했으며 장치에서 측정한 값이 아닙니다. 중심 내용은 양자정보 입문 교재에 공통으로 실리는 표준 내용입니다.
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
            확인하지 못한 것이 있습니다. 교재 원문이나 공급자 문서는 열지 못했고, 장치 공급자의 판독 충실도 같은 수치는 쓰지 않았습니다. 에너지 완화 시간과 위상 결맞음 시간의 구체 수치도 하드웨어 글에서 확인한 뒤 다룹니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            상태 (0.8, 0.6)을 바로 재면 0과 1의 확률은 얼마일까요? (답: 64%와 36%, 3절)
          </p>
          <p className="leading-7">
            (0.6, 0.8)에 H 게이트를 걸고 재면 0은 몇 퍼센트일까요? (답: 약 98%, 3절)
          </p>
          <p className="leading-7">
            둘째 진폭의 각도가 120도인 상태를 H 뒤에 재면 0의 확률은 얼마일까요? (답: cos²60도 = 25%, 4절)
          </p>
          <p className="leading-7">
            (−1÷√2, −1÷√2)와 (1÷√2, 1÷√2)는 다른 상태일까요? (답: 같은 상태입니다. 전역 위상이라 구별되지 않습니다, 5절)
          </p>
          <p className="leading-7">
            북극에서 60도 내려온 점을 북남 축으로 100번 재면 0은 몇 번쯤 나올까요? (답: 75번 안팎, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
