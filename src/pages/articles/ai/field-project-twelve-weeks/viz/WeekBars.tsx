/**
 * 본문 대응: week-table(10절). 12주 일정을 시간 막대로 겹쳐 보인다. 값은 10절 주차 표와 같고 모두 저자의 구성(가정)이다.
 * 칸 0은 시작 전 준비(−2~0주차), 칸 n은 n주차. 점선 막대는 일하는 시간이 아니라 기다리는 구간이다.
 */
type Bar = { label: string; from: number; to: number; text: string; wait?: boolean };

const BARS: readonly Bar[] = [
  { label: "요청 좁히기", from: 0, to: 0, text: "통화 30분" },
  { label: "첫 방문·면담", from: 1, to: 1, text: "옆자리 사흘" },
  { label: "범위 한 쪽", from: 1, to: 2, text: "결정 하나로" },
  { label: "접근 협상", from: 1, to: 3, text: "계정 12영업일", wait: true },
  { label: "첫 실데이터", from: 3, to: 4, text: "일치 91%" },
  { label: "예외 유형", from: 4, to: 7, text: "60건 중 22건 오답" },
  { label: "시범 운영", from: 6, to: 8, text: "제안만 먼저" },
  { label: "권한 점검", from: 8, to: 8, text: "켜기 전" },
  { label: "범위 지키기", from: 9, to: 10, text: "본사 답 도착" },
  { label: "인계", from: 11, to: 12, text: "내부 담당이 수정" },
];

const WEEKS = Array.from({ length: 13 }, (_, i) => i);

export default function WeekBars() {
  return (
    <figure className="my-6">
      <div className="overflow-x-auto">
        <div
          className="min-w-[38rem] text-sm"
          role="img"
          aria-label="열 가지 일이 12주 동안 어느 주차에 겹쳐 진행되는지 보이는 시간 막대. 접근 협상은 1주차부터 3주차까지 기다림이고, 3주차 수요일에 계정이 나오면 첫 실데이터 연결이 시작된다."
        >
          <div className="grid items-end border-b pb-1 text-center text-muted-foreground" style={{ gridTemplateColumns: "7.5rem repeat(13, minmax(0, 1fr))" }}>
            <span className="text-left">일</span>
            {WEEKS.map((w) => (
              <span key={w}>{w === 0 ? "준비" : w}</span>
            ))}
          </div>
          {BARS.map((b) => (
            <div key={b.label} className="grid items-center border-b py-1" style={{ gridTemplateColumns: "7.5rem repeat(13, minmax(0, 1fr))" }}>
              <span className="pr-2">{b.label}</span>
              <span
                className={
                  b.wait
                    ? "truncate rounded border border-dashed border-foreground/50 px-1 py-0.5 text-center text-muted-foreground"
                    : "truncate rounded border border-primary/40 bg-primary/15 px-1 py-0.5 text-center"
                }
                style={{ gridColumn: `${b.from + 2} / ${b.to + 3}` }}
                title={b.text}
              >
                {b.text}
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-2 text-base leading-7 text-muted-foreground">
        가로는 주차(왼쪽 끝은 시작 전 준비)이고 점선은 일이 아니라 기다리는 구간입니다. 접근 협상 막대가 끝나는 3주차에 첫 실데이터 막대가 시작하고, 시범 운영과 예외 유형 풀이는 6~7주차에 겹칩니다. 주차 배분은 공개 자료에 없는 저자의 구성이고 숫자는 모두 가정입니다.
      </figcaption>
    </figure>
  );
}
