import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHECK } from "./viz/sectionHeads.shorts";
const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "IBM Quantum Learning, Quantum teleportation",
    href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation",
    note: "2026-12-24에 요약 도구로 확인했다. 보내는 쪽이 CNOT과 H를 차례로 걸고 두 큐비트를 잰 뒤 고전 2비트를 보낸다. 받는 쪽은 벨 쌍 반쪽의 결과가 1이면 X를, 옮길 큐비트의 결과가 1이면 Z를 건다. 네 결과의 확률은 각각 1/4이다.",
  },
  {
    label: "Wikipedia, No-cloning theorem",
    href: "https://en.wikipedia.org/wiki/No-cloning_theorem",
    note: "2026-12-24에 요약 도구로 읽은 보충 자료다. 내적이 보존되므로 겹침의 크기가 0 또는 1이어야 한다는 증명, 1982년 발표 사실, 근사 복제의 충실도 5/6을 확인했다. 1차 논문은 열지 못했다.",
  },
];

/** 본문 대응: 7(limits) → review(prediction-questions). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 흔한 오해와 자료로 확인하지 못한 수치</h2>
        <ShortExplainer spec={CHECK} />

        <div className="my-6 min-w-0 [overflow-wrap:anywhere]">
          <table className="w-full table-fixed border-collapse text-[13px] leading-5 sm:table-auto sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-1.5 sm:pr-3">흔한 말</th>
                <th className="py-2 pr-1.5 sm:pr-3">빠진 조건</th>
                <th className="py-2">계산으로 확인한 사실</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">상관이 있으면 얽힘이다</td>
                <td className="py-2 pr-1.5 sm:pr-3">봉투 모형도 두 값이 같다</td>
                <td className="py-2">방향을 바꿔 재면 일치 확률이 다르다(6절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">얽힘으로 즉시 소식을 보낸다</td>
                <td className="py-2 pr-1.5 sm:pr-3">벨 쌍의 한쪽만 재면 반반이다</td>
                <td className="py-2">고전 통신으로 기록을 비교해야 한다(7절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">큐비트는 복사할 수 없다</td>
                <td className="py-2 pr-1.5 sm:pr-3">준비법을 알면 다시 만들 수 있다</td>
                <td className="py-2">임의의 입력을 모두 정확히 복사할 수는 없다(8절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">텔레포테이션은 순간 이동이다</td>
                <td className="py-2 pr-1.5 sm:pr-3">2비트를 받아야 보정할 수 있다</td>
                <td className="py-2">두 비트가 오기 전에는 반반이다(9절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-1.5 sm:pr-3">2ⁿ개 진폭은 저장 용량이다</td>
                <td className="py-2 pr-1.5 sm:pr-3">한 번에 n비트를 읽는다</td>
                <td className="py-2">2ⁿ은 표 전체를 흉내 낼 때 필요한 칸 수다(2절)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            예제의 수치는 설명을 위해 정하고 손으로 검산했다. 복제 불가를 증명한 논문과 텔레포테이션을 제안한 논문, 교재 원문은 열지 못했다. 아래 두 보충 자료는 요약 도구로 읽었다.
          </p>
          <p className="leading-7">
            CHSH 검사의 고전 한계와 양자 최댓값은 싣지 않았다. 두 큐비트 게이트의 오류율과 근사 복제의 충실도 5/6은 원문과 대조하지 못했다.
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
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과가 어떻게 달라질까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐비트가 20개라면 진폭은 몇 개일까? 2²⁰ = 1,048,576개다(2·3절).
          </p>
          <p className="leading-7">
            표 (½, ½, ½, −½)을 두 상태의 곱으로 쓸 수 있을까? ad − bc = −½이므로 얽힌 상태다(4절).
          </p>
          <p className="leading-7">
            벨 상태 (00 + 11)÷√2에서 양쪽 모두 H를 걸고 재면 두 값이 같을 확률은 얼마일까? 벨 쌍은 100%, 여기서 가정한 봉투 모형은 50%다(6절).
          </p>
          <p className="leading-7">
            앨리스가 측정 방향을 바꾸면 밥이 0을 볼 확률도 바뀔까? 여전히 ½이다(7절).
          </p>
          <p className="leading-7">
            복사기에 (0.71, 0.71)을 넣으면 출력이 원하는 복사본과 일치하는지 검사해 맞을 확률은 얼마일까? 겹침의 크기를 제곱하면 0.5가 나온다(8절).
          </p>
          <p className="leading-7">
            텔레포테이션에서 공동 측정 결과가 10이면 받는 쪽은 어떻게 보정할까? 첫 비트만 1이므로 Z만 건다(9절).
          </p>
        </div>
      </section>
    </>
  );
}
