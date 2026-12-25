/** 장면마다 출처의 성격과 날짜를 한 줄로 밝힌다(참조용 한 줄이라 본문 설명 뒤에 둔다). */
export default function SourceLine({ kind, children }: { kind: string; children: React.ReactNode }) {
  return (
    <p className="my-3 text-base leading-7 text-muted-foreground">
      <span className="font-semibold">출처 성격: {kind}.</span> {children}
    </p>
  );
}
