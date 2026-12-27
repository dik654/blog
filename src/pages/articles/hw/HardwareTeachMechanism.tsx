import type { ReactNode } from "react";
import type { HardwareTeachCase } from "./HardwareTeachOpening";

export default function HardwareTeachMechanism({
  data,
  children,
  visual,
}: {
  data: HardwareTeachCase;
  children: ReactNode;
  /** 선택: 절 제목 바로 아래에 놓을 그림. 없으면 기존과 같게 렌더합니다. */
  visual?: ReactNode;
}) {
  return (
    <section id="mechanism" data-teach-level="4" className="min-w-0 scroll-mt-20 space-y-10" aria-labelledby="case-first-mechanism">
      <header className="border-t border-border pt-10">
        <p className="text-sm font-semibold text-primary">04 · 부품과 소프트웨어</p>
        <h2 id="case-first-mechanism" className="mt-2 text-2xl font-bold tracking-tight">
          실제 부품과 소프트웨어에서 각 조건을 어떻게 확인할까?
        </h2>
        {visual}
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
          {data.next} 같은 사례를 부품의 동작과 계산, 시스템 구성으로 나눠 살펴보자.
        </p>
      </header>
      {children}
    </section>
  );
}
