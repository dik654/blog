import SceneShell from "./SceneShell";

/**
 * 본문 대응: #release "한 trace로 묶어야 하는 release test" — add·provide queue·후보 발견·P1 timeout·P2 수신·
 * block별 CID 검증·DAG 완성·pin·GC를 같은 trace ID로 잇고, 실패 종류마다 처리 방식을 나눈다.
 * 정책(size·codec·authorization)은 같은 절의 release gate 문단에서 가져왔다.
 */
type Boundary = "queue" | "routing" | "retrieval" | "validation" | "pin·GC" | "Alice";

const EVENTS: readonly { text: string; boundary: Boundary }[] = [
  { text: "Alice가 A·B·C를 add", boundary: "Alice" },
  { text: "provide queue에 넣은 시각", boundary: "queue" },
  { text: "Bob이 후보 P1·P2를 발견", boundary: "routing" },
  { text: "P1에서 timeout", boundary: "retrieval" },
  { text: "P2에서 block 수신", boundary: "retrieval" },
  { text: "block별 CID 검증", boundary: "validation" },
  { text: "DAG 완성 · size·codec·authorization", boundary: "validation" },
  { text: "recursive pin", boundary: "pin·GC" },
  { text: "GC 뒤 A·B·C가 남았는지 확인", boundary: "pin·GC" },
];

const SCENES = [
  { label: "한 trace ID", summary: "9개 사건 · 같은 trace ID", hits: [] as number[], verdict: "모든 사건을 같은 trace ID로 연결", action: "실패하면 어느 경계에서 끊겼는지 찾음", tone: "info", note: "같은 추적 ID에 사건을 시간순으로 남긴다. 제공 API가 성공하고도 수신하지 못했다면 대기열과 경로 탐색, 수신, 검증 중 어디서 멈췄는지 찾는다." },
  { label: "Timeout · stale", summary: "다음 후보로 재시도", hits: [2, 3], verdict: "응답 없음 · 오래된 광고", action: "같은 CID로 다음 후보에 재시도할 수 있음", tone: "retry", note: "제한 시간이 지났거나 제공 기록이 오래됐다면 다음 후보에 같은 CID를 요청한다. 시간 초과는 CID 오류와 구분한다." },
  { label: "Hash mismatch", summary: "손상·악성 응답으로 분리", hits: [5], verdict: "받은 bytes의 hash ≠ 요청 CID", action: "재시도 queue와 섞지 않고 따로 분리", tone: "stop", note: "해시가 다르면 손상됐거나 악의적인 응답일 수 있다. 시간 초과와 구별하고 검증된 결과로 공개하지 않는다." },
  { label: "Partial DAG", summary: "누락 CID 기록", hits: [6], verdict: "A는 받았지만 child 일부가 없음", action: "빠진 CID를 기록 · 완성 전 공개 안 함", tone: "record", note: "루트 A를 검증해도 B나 C가 없으면 DAG가 불완전하다. 빠진 CID를 기록한다." },
  { label: "Authorization 실패", summary: "provider를 바꿔도 안 풀림", hits: [6], verdict: "정책 단계에서 거부", action: "다른 provider를 찾는 것으로 해결되지 않음", tone: "stop", note: "두 번째 확인 단계에서 권한을 검사한다. 권한이 없으면 제공자를 바꿔도 해결되지 않는다." },
  { label: "취소", summary: "열린 자원 닫기", hits: [] as number[], verdict: "요청이 중간에 취소됨", action: "stream·iterator를 닫고 검증 전 임시 결과 삭제", tone: "record", note: "취소하면 열어 둔 스트림과 반복자를 닫고 검증 전의 임시 결과를 지운다." },
] as const;

const TONE: Record<string, { border: string; text: string }> = {
  info: { border: "#2563eb", text: "text-blue-700 dark:text-blue-300" },
  retry: { border: "#d97706", text: "text-amber-700 dark:text-amber-400" },
  stop: { border: "#dc2626", text: "text-red-700 dark:text-red-400" },
  record: { border: "#7c3aed", text: "text-violet-700 dark:text-violet-300" },
};

export default function ReleaseTraceViz() {
  return (
    <SceneShell
      eyebrow="Release trace"
      title="어느 단계에서 실패했는지에 따라 대처가 달라진다"
      description="한 줄은 추적 기록에 남길 사건 하나다. 오른쪽에 그 사건이 속한 단계가 있다. 첫 장면은 정상 흐름이고 뒤에서는 실패 유형과 대처 방법을 살펴본다."
      ariaLabel="release test trace의 사건 순서와 실패 종류별 처리"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const tone = TONE[scene.tone];
        const hits = new Set<number>(scene.hits);
        return (
          <div className="min-w-0">
            <ol className="space-y-1">
              {EVENTS.map((event, index) => {
                const hit = hits.has(index);
                return (
                  <li
                    key={event.text}
                    className="grid grid-cols-[1.5rem_minmax(0,1fr)_4.75rem] items-center gap-2 rounded-md border px-2 py-1 text-xs"
                    style={{ borderColor: hit ? tone.border : "transparent" }}
                  >
                    <span className="font-mono text-muted-foreground">{index + 1}</span>
                    <span className={hit ? `font-semibold ${tone.text}` : ""}>{event.text}</span>
                    <span className="truncate rounded-sm bg-muted/60 px-1.5 py-0.5 text-center font-mono text-[11px] text-muted-foreground">{event.boundary}</span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 grid min-h-[4.5rem] grid-cols-[3rem_minmax(0,1fr)] gap-x-2 gap-y-1 rounded-md border px-3 py-2 text-xs" style={{ borderColor: tone.border }}>
              <span className="text-muted-foreground">판정</span>
              <span className="font-semibold">{scene.verdict}</span>
              <span className="text-muted-foreground">처리</span>
              <span className={`font-semibold ${tone.text}`}>{scene.action}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
