/** 장면 끝에 붙는 근거 표시: 지어낸 칸과 실제 사례에 기댄 칸을 나눠 적는다. 긴 글은 문장 경계에서 문단으로 나눈다. */
function chunks(text: string, max = 230): string[] {
  const sentences = text.split(/(?<=[다요]\.)\s+/);
  const out: string[] = [];
  for (const s of sentences) {
    const last = out[out.length - 1];
    if (last !== undefined && last.length + s.length + 1 <= max) out[out.length - 1] = `${last} ${s}`;
    else out.push(s);
  }
  return out;
}

export default function SceneBasis({ invented, real, kind }: { invented: string; real: string; kind: string }) {
  return (
    <div className="my-5 rounded-md border bg-muted/30 p-4 text-base leading-7">
      <p>
        <span className="font-semibold">지어낸 부분</span>
        <span className="text-muted-foreground"> · </span>
        {invented}
      </p>
      {chunks(real).map((c, i) => (
        <p key={i} className="mt-2">
          {i === 0 && (
            <>
              <span className="font-semibold">실제 사례에 기댄 부분</span>
              <span className="text-muted-foreground"> · </span>
            </>
          )}
          {c}
        </p>
      ))}
      <p className="mt-2 text-muted-foreground">출처의 성격: {kind}</p>
    </div>
  );
}
