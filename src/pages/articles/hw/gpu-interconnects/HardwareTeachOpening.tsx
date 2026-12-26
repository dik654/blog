import type { ReactNode } from "react";
import type { HardwareTeachCase } from "../HardwareTeachOpening";

/**
 * ../HardwareTeachOpening의 평서체 사본이다(다른 HW 글과 함께 쓰는 원본은 고치지 않는다).
 * 사건 → 이름 없는 경로 → 작은 수치를 먼저 열고, 뒤의 본문이 표준 이름과 구현을 붙인다.
 */
export default function HardwareTeachOpening({
  data,
  namesVisual,
  whyVisual,
  incidentVisual,
  numbersVisual,
  pathVisual,
}: {
  data: HardwareTeachCase;
  /** 절 제목 바로 아래, 문단 앞에 놓을 그림 */
  namesVisual?: ReactNode;
  /** 절 제목 바로 아래, 문단 앞에 놓을 그림 */
  whyVisual?: ReactNode;
  /** 절 제목 바로 아래, 문단 앞에 놓을 그림 */
  incidentVisual?: ReactNode;
  /** 선택: 경로 절 제목 바로 아래, 문단 앞에 놓을 Viz. 없으면 기존과 같게 렌더합니다. */
  pathVisual?: ReactNode;
  /** 선택: 숫자 절 제목 바로 아래, 문단 앞에 놓을 Viz. 없으면 기존과 같게 렌더합니다. */
  numbersVisual?: ReactNode;
}) {
  return (
    <div className="mb-16 space-y-14">
      <section id="incident" data-teach-level="S" className="scroll-mt-20" aria-labelledby="case-first-incident">
        <p className="text-sm font-semibold text-primary">먼저 실제로 실패한 장면</p>
        <h2 id="case-first-incident" className="mt-2 text-3xl font-bold tracking-tight">
          {data.incidentTitle}
        </h2>
        {incidentVisual}
        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          {data.incident.map((paragraph) => <p key={paragraph} className="leading-8">{paragraph}</p>)}
        </div>
      </section>

      <section id="path" data-teach-level="B" className="scroll-mt-20" aria-labelledby="case-first-path">
        <p className="text-sm font-semibold text-primary">부품 이름은 아직 붙이지 않는다</p>
        <h2 id="case-first-path" className="mt-2 text-2xl font-bold tracking-tight">
          {data.pathTitle}
        </h2>
        {pathVisual}
        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          {data.path.map((paragraph) => <p key={paragraph} className="leading-8">{paragraph}</p>)}
        </div>
      </section>

      <section id="number" data-teach-level="0" className="scroll-mt-20" aria-labelledby="case-first-number">
        <p className="text-sm font-semibold text-primary">같은 사건에 숫자 넣기</p>
        <h2 id="case-first-number" className="mt-2 text-2xl font-bold tracking-tight">
          {data.numberTitle}
        </h2>
        {numbersVisual}
        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          {data.numbers.map((paragraph) => <p key={paragraph} className="leading-8">{paragraph}</p>)}
        </div>
        <p className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{data.next}</p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20" aria-labelledby="case-first-picture">
        <p className="text-sm font-semibold text-primary">이름 없는 경로를 한 번 더</p>
        <h2 id="case-first-picture" className="mt-2 text-2xl font-bold tracking-tight">
          한 작업이 차례로 통과하는 세 관문
        </h2>
        <figure className="not-prose mt-6 border-y border-border py-5" data-viz="hardware-teach-path">
          <ol className="grid gap-4 lg:grid-cols-3">
            {data.steps.map((step, index) => (
              <li key={step.role} className="min-w-0 border-l border-border pl-4">
                <p className="text-xs font-bold text-primary">관문 {index + 1}</p>
                <p className="mt-1 font-semibold text-foreground">{step.role}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.result}</p>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      <section id="why" data-teach-level="2" className="scroll-mt-20" aria-labelledby="case-first-why">
        <p className="text-sm font-semibold text-primary">왜 세 관문을 따로 둘까</p>
        <h2 id="case-first-why" className="mt-2 text-2xl font-bold tracking-tight">
          앞 관문이 성공해도 뒤 관문은 실패할 수 있다
        </h2>
        {whyVisual}
        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          {data.whyParts.map((paragraph) => <p key={paragraph} className="leading-8">{paragraph}</p>)}
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20" aria-labelledby="case-first-names">
        <p className="text-sm font-semibold text-primary">앞에서 본 역할에 이름 붙이기</p>
        <h2 id="case-first-names" className="mt-2 text-2xl font-bold tracking-tight">
          역할 하나에 표준 이름 하나
        </h2>
        {namesVisual}
        <dl className="not-prose mt-6 divide-y divide-border border-y border-border">
          {data.terms.map((term) => (
            <div key={term.name} className="py-5">
              <dt className="font-semibold text-foreground">{term.role} — {term.name}</dt>
              <dd className="mt-2 text-sm leading-7 text-muted-foreground">{term.boundary}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
