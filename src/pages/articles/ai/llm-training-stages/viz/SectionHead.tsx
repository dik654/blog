import type { ReactNode } from "react";

/**
 * 본문 대응: 절 머리. LessonHeader와 같은 모양에 절 머리 그림(figure)을 h2 바로 아래, 첫 문단 앞에 끼운다.
 * 그림이 절의 흐름을 먼저 보이고, 이어서 도입 문단이 읽힌다.
 */
export default function SectionHead({
  number,
  eyebrow,
  title,
  figure,
  children,
}: {
  number: string;
  eyebrow: string;
  title: string;
  figure: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="space-y-3">
      <p className="text-xs font-black tracking-[0.18em] text-primary">
        {number} · {eyebrow}
      </p>
      <h2 className="text-2xl font-black leading-tight sm:text-3xl">{title}</h2>
      <div className="not-prose my-4">{figure}</div>
      <div className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">{children}</div>
    </header>
  );
}
