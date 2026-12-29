import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMPARE } from "./viz/sectionHeads.shorts";
const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Wikipedia, Bloch sphere",
    href: "https://en.wikipedia.org/wiki/Bloch_sphere",
    note: "2026-12-24에 요약 도구로 상태를 θ와 φ로 적는 식과 전역 위상을 제외한 상대 위상의 의미를 확인했다. 구 표면은 순수 상태, 안쪽은 혼합 상태에 해당한다. 보충 자료로만 사용했고 1차 자료는 확인하지 못했다.",
  },
];

/** 본문 대응: 6(mistakes) → 7(sources) → review(prediction-questions). 숫자는 ../qubit-amplitude-phase-measurement.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="mistakes" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 흔한 오해 여섯 개</h2>
        <ShortExplainer spec={COMPARE} />

        <div className={PROSE}>
          <p className="leading-7">
            흔히 하는 말 여섯 가지를 앞에서 계산한 결과와 비교했다. 오른쪽 열에는 직접 확인한 결과를 적었다.
          </p>
        </div>
        <div className="my-6 min-w-0 [overflow-wrap:anywhere]">
          <table className="w-full table-fixed border-collapse text-[13px] leading-5 sm:table-auto sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-1.5 sm:pr-3">흔한 말</th>
                <th className="py-2 pr-1.5 sm:pr-3">어디가 틀리나</th>
                <th className="py-2">계산으로 본 사실</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">0과 1을 동시에 가진다</td>
                <td className="py-2 pr-1.5 sm:pr-3">위상이 빠진다</td>
                <td className="py-2">반반인 상태가 무한히 많고 H 뒤에 갈린다(3·4절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">진폭은 음수인 확률이다</td>
                <td className="py-2 pr-1.5 sm:pr-3">확률은 크기를 제곱해 구한다</td>
                <td className="py-2">부호는 다음 연산에서 더해질지 지워질지를 정한다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">위상이 달라지면 항상 구별된다</td>
                <td className="py-2 pr-1.5 sm:pr-3">전역 위상은 안 보인다</td>
                <td className="py-2">(−, −)는 (+, +)와 같은 상태다(5절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">블로흐 구에 큐비트 여럿을 그린다</td>
                <td className="py-2 pr-1.5 sm:pr-3">한 큐비트용 그림이다</td>
                <td className="py-2">얽힌 둘은 구 두 개로 그릴 수 없다(6절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">재면 상태를 알 수 있다</td>
                <td className="py-2 pr-1.5 sm:pr-3">한 번에 비트 하나다</td>
                <td className="py-2">N번 준비해 재야 확률을 어림한다(7절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">의식이 상태를 바꾼다</td>
                <td className="py-2 pr-1.5 sm:pr-3">장치와의 상호작용이다</td>
                <td className="py-2">환경과 얽히는 것도 같은 효과다(8절)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 계산으로 확인한 내용과 자료의 한계</h2>
        <div className={PROSE}>
          <p className="leading-7">
            숫자는 손으로 검산할 수 있게 정한 가정이다. 장치에서 직접 측정한 값은 없다. 중심 내용은 양자정보 입문 교재에서 공통으로 다루는 원리다.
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
            교재 원문이나 공급자 문서는 열어 보지 못했다. 장치 공급자의 판독 충실도 같은 수치도 사용하지 않았다. 에너지 완화 시간과 위상 결맞음 시간의 수치는 별도 장치 글에서 확인한 뒤 다룬다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 측정 결과는 어떻게 달라질까?</h2>
        <ol className="my-4 list-decimal space-y-2 pl-6 text-base leading-7">
          <li>(0.8, 0.6)을 바로 재면 0과 1이 나올 확률은 각각 얼마일까? (3절) 0은 64%, 1은 36%다.</li>
          <li>(0.6, 0.8)에 H 게이트를 적용하고 재면 0은 몇 퍼센트 나올까? (3절) 약 98%다.</li>
          <li>두 진폭의 크기가 같고 둘째 진폭의 각도가 120도라면 H를 거친 뒤 0이 나올 확률은 얼마일까? (4절) cos²60도 = 25%다.</li>
          <li>(−1÷√2, −1÷√2)와 (1÷√2, 1÷√2)는 서로 다른 상태일까? (5절) 전역 위상만 달라 구별할 수 없는 같은 상태다.</li>
          <li>북극에서 60도 내려온 점을 100번 새로 준비해 북남 축으로 재면 0은 몇 번쯤 나올까? (7절) 75번 안팎이다.</li>
        </ol>
      </section>
    </>
  );
}
