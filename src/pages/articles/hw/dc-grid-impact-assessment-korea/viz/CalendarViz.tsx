/**
 * 100MW 센터의 달력을 사용 예정일(T)에서 거꾸로 그린 막대표.
 * 본문 대응: 3(calendar). 파랑은 조문이 정한 기한(상한), 주황은 설명용 가정이다.
 * 가로축은 사용 예정일 36개월 전(왼쪽)에서 사용 예정일(오른쪽)까지다.
 */
type Row = { label: string; from: number; to: number; kind: "law" | "assume"; note: string };

const ROWS: readonly Row[] = [
  { label: "사전 공급 요청 시한", from: 36, to: 36, kind: "law", note: "사용 3년 전" },
  { label: "한전 기술검토 회신(상한)", from: 36, to: 33, kind: "law", note: "접수 뒤 90일 안" },
  { label: "평가서 심의와 통보(상한)", from: 33, to: 30, kind: "law", note: "접수 뒤 3개월 안" },
  { label: "건축허가 등 인허가 처리", from: 30, to: 27, kind: "assume", note: "(가정) 3개월" },
  { label: "건물 공사", from: 27, to: 3, kind: "assume", note: "(가정) 24개월" },
  { label: "시운전과 수전 준비", from: 3, to: 0, kind: "assume", note: "(가정) 3개월" },
  { label: "통보서가 유효한 기간", from: 30, to: 18, kind: "law", note: "발급 뒤 1년, 안에 사용 신청" },
];

const COLOR = { law: "#2563eb", assume: "#d97706", track: "#cbd5e1", text: "#0f172a", sub: "#475569" } as const;

export default function CalendarViz() {
  const total = 36;
  return (
    <figure className="my-6 rounded-lg border border-border p-4" aria-label="100MW 센터의 사용 예정일 거꾸로 달력">
      <figcaption className="mb-3 text-base font-bold">사용 예정일(T)에서 거꾸로 센 100MW 센터의 달력</figcaption>
      <div className="mb-3 flex flex-wrap gap-4 text-base">
        <span className="flex items-center gap-2"><span className="inline-block h-3 w-6 rounded" style={{ background: COLOR.law }} />조문의 기한</span>
        <span className="flex items-center gap-2"><span className="inline-block h-3 w-6 rounded" style={{ background: COLOR.assume }} />설명용 가정</span>
      </div>
      <ul className="space-y-3">
        {ROWS.map((row) => {
          const left = ((total - row.from) / total) * 100;
          const width = Math.max(((row.from - row.to) / total) * 100, 1.5);
          return (
            <li key={row.label}>
              <p className="text-base leading-6">
                {row.label} <span className="text-muted-foreground">· {row.note}</span>
              </p>
              <div className="relative mt-1 h-3 rounded" style={{ background: COLOR.track }}>
                <div className="absolute top-0 h-3 rounded" style={{ left: `${left}%`, width: `${width}%`, background: COLOR[row.kind] }} />
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 flex justify-between text-base text-muted-foreground">
        <span>T−36개월</span>
        <span>T−18</span>
        <span>T(전기 사용 예정일)</span>
      </div>
    </figure>
  );
}
