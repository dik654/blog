const cases = [
  ["검사값 일치", "상대의 다음 번호가 0이거나 내 최신 블록 높이보다 큰가?", "호환 가능"],
  ["원격이 과거", "상대의 검사값과 다음 번호가 내 과거 일정과 모두 맞는가?", "원격 동기화 중"],
  ["원격이 미래", "내가 아는 미래의 변경을 적용하면 상대의 검사값이 나오는가?", "로컬 동기화 중"],
  ["설명 불가", "상대가 보낸 두 값에 맞는 지점이 내 일정에 없는가?", "연결 거절"],
] as const;

export function ForkIdMatrixViz() {
  return (
    <figure className="not-prose my-8 border-y border-border py-5">
      <figcaption className="mb-4 text-sm font-semibold">
        두 노드의 변경 이력을 대조하는 네 가지 경우
      </figcaption>
      <div className="grid gap-px bg-border p-px sm:grid-cols-2">
        {cases.map(([title, question, result], index) => (
          <div key={title} className="min-w-0 bg-background p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="break-keep text-sm font-bold">{title}</p>
              <span className="font-mono text-xs font-bold text-primary">{index + 1}</span>
            </div>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">{question}</p>
            <p className="mt-3 border-l-2 border-primary/45 pl-3 text-xs font-bold text-foreground">{result}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function ForkHashTraceViz() {
  const items = [
    ["genesis", "G", "CRC32(genesis)"],
    ["fork 5 통과", "H₅", "CRC32(G ∥ BE₈(5))"],
    ["fork 10 예정", "next=10", "아직 검사값에 넣지 않음"],
  ] as const;

  return (
    <figure className="not-prose my-8 border-y border-border py-5">
      <figcaption className="mb-4 text-sm font-semibold">head 9에서 만드는 Fork ID · RLP([H₅, 10])</figcaption>
      <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1fr)] md:items-stretch">
        {items.map(([title, value, detail], index) => (
          <div key={title} className="contents">
            <div className={`min-w-0 border p-4 ${index < 2 ? "border-primary/45 bg-primary/[0.045]" : "border-border bg-background"}`}>
              <p className="text-xs font-black text-primary">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-2 break-keep text-sm font-bold">{title}</p>
              <p className="mt-2 font-mono text-xs font-semibold">{value}</p>
              <p className="mt-1 break-keep text-[11px] leading-5 text-muted-foreground">{detail}</p>
            </div>
            {index < items.length - 1 ? (
              <span className="hidden items-center justify-center text-muted-foreground md:flex" aria-hidden>→</span>
            ) : null}
          </div>
        ))}
      </div>
      <p className="mt-4 border-l border-border pl-4 text-xs leading-5 text-muted-foreground">
        같은 높이에서 여러 규칙이 바뀌어도 번호는 한 번만 넣는다. 각 번호를 uint64 빅 엔디언 8바이트로 바꿔 순서대로 계산한다.
      </p>
    </figure>
  );
}

export function ForkBoundaryViz() {
  const boundaries = [
    ["head 4", "G", "next 5", "fork 5 직전"],
    ["head 5", "H₅", "next 10", "fork 5 포함"],
    ["head 9", "H₅", "next 10", "다음 fork 대기"],
    ["head 10", "H₁₀", "next 0", "fork 10 포함"],
  ] as const;

  return (
    <figure className="not-prose my-8 border-y border-border py-5">
      <figcaption className="mb-4 text-sm font-semibold">경계 블록은 그 높이부터 FORK_HASH에 포함된다</figcaption>
      <div className="grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
        {boundaries.map(([head, hash, next, note]) => (
          <div key={head} className="min-w-0 bg-background p-4">
            <p className="font-mono text-xs font-bold text-primary">{head}</p>
            <p className="mt-2 font-mono text-sm font-bold">({hash}, {next})</p>
            <p className="mt-2 break-keep text-[11px] leading-5 text-muted-foreground">{note}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
