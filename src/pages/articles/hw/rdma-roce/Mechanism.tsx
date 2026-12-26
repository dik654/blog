import type { ReactNode } from "react";
import type { HardwareTeachCase } from "../HardwareTeachOpening";

/** 이름 붙이기 뒤 내부 구조 절. 큰 그림 감사가 절 순서를 읽도록 default export 파일로 나눴다. */
export default function HardwareTeachMechanism({
  data,
  visual,
  children,
}: {
  data: HardwareTeachCase;
  /** 절 제목 바로 아래, 문단 앞에 놓을 그림 */
  visual?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id="mechanism" data-teach-level="4" className="min-w-0 space-y-10" aria-labelledby="case-first-mechanism">
      <header className="border-t border-border pt-10">
        <p className="text-sm font-semibold text-primary">04 · 이제 내부를 연다</p>
        <h2 id="case-first-mechanism" className="mt-2 text-2xl font-bold tracking-tight">
          세 관문은 실제 부품과 소프트웨어에서 어떻게 움직일까?
        </h2>
        {visual}
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
          {data.next} 아래 본문은 새 사례를 꺼내지 않고, 같은 판단을 내부 구조·계산·구성으로 한 층씩 내려간다.
        </p>
      </header>
      {children}
    </section>
  );
}
