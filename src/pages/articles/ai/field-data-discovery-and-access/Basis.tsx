/** 장면 끝에 붙는 근거 표시: 지어낸 칸과 실제 사례에 기댄 칸을 나눠 적는다. */
export function SourceLine({ kind, children }: { kind: string; children: React.ReactNode }) {
  return (
    <p className="my-3 text-base leading-7 text-muted-foreground">
      <span className="font-semibold">출처 성격: {kind}.</span> {children}
    </p>
  );
}

export function Invented({ children }: { children: React.ReactNode }) {
  return (
    <p className="my-3 text-base leading-7 text-muted-foreground">
      <span className="font-semibold">지어낸 부분:</span> {children}
    </p>
  );
}
