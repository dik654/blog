import PayloadSceneShell from "../../reth-payload-builder/viz/PayloadSceneShell";

/**
 * 본문 대응: #ownership — Base와 candidate가 같은 txpool·payload registry를 함께 수정하면 비교가 오염되므로
 * 독립 process·독립 data directory를 쓰고 fixture 공급자만 공유한다. 검증기는 기록만 하고 상태를 고치지 않는다.
 * 숫자 없음. 배치만 보여 준다.
 */
const SCENES = [
  {
    label: "함께 쓰면",
    summary: "대기열과 작업 목록을 공유하면 비교하기 어렵다",
    note: "두 판이 거래 대기열이나 작업 목록에 함께 쓰면 한쪽에서 바꾼 값을 다른 쪽이 읽는다. 결과가 달라도 구현 때문인지 공유한 자료 때문인지 구분할 수 없다.",
  },
  {
    label: "시험 입력만 공유",
    summary: "별도 프로세스와 데이터 디렉터리",
    note: "두 노드가 대기열과 작업 목록을 따로 관리한다. 부모 블록과 속성, 거래 묶음과 시간표를 주는 곳만 공유한다.",
  },
  {
    label: "검증기는 기록만",
    summary: "읽기 화살표만 · 되쓰기 없음",
    note: "최선의 후보는 BasicPayloadJob이 바꾼다. 검증기는 Better와 Aborted, Freeze가 나온 시점만 기록한다. 기록하는 프로그램이 복구를 직접 실행하지 않는다.",
  },
] as const;

function Box({ title, body, tone = "plain" }: { title: string; body: string; tone?: "plain" | "accent" | "bad" | "muted" }) {
  const cls =
    tone === "accent"
      ? "border-primary bg-primary/5"
      : tone === "bad"
        ? "border-dashed border-red-600 text-red-700 dark:text-red-400"
        : tone === "muted"
          ? "border-border text-muted-foreground"
          : "border-border";
  return (
    <div className={`min-w-0 rounded-md border px-2 py-2 text-center ${cls}`}>
      <strong className="block break-keep text-xs">{title}</strong>
      <span className="mt-0.5 block break-keep text-[10px] leading-4 text-muted-foreground">{body}</span>
    </div>
  );
}

function Arrow({ label, tone = "#2563eb" }: { label?: string; tone?: string }) {
  return (
    <div className="flex items-center justify-center gap-1 py-1 text-[10px]" style={{ color: tone }}>
      <svg width="10" height="14" viewBox="0 0 10 14" aria-hidden>
        <path d="M5 0 V11 M1 8 L5 12 L9 8" fill="none" stroke={tone} strokeWidth={1.25} />
      </svg>
      {label && <span>{label}</span>}
    </div>
  );
}

function Node({ name, own, highlight }: { name: string; own: boolean; highlight: boolean }) {
  return (
    <div className={`min-w-0 rounded-md border p-2 ${highlight ? "border-primary" : "border-border"}`}>
      <strong className="block text-center text-xs">{name}</strong>
      <span className="block text-center text-[10px] text-muted-foreground">{own ? "별도 프로세스와 저장소" : "프로세스"}</span>
      <div className="mt-2 grid gap-1">
        {own ? (
          <>
            <Box title="거래 대기열" body={`${name} 전용`} tone="accent" />
            <Box title="작업 목록" body={`${name} 전용`} tone="accent" />
          </>
        ) : (
          <>
            <Box title="거래 대기열" body="아래 공유" tone="muted" />
            <Box title="작업 목록" body="아래 공유" tone="muted" />
          </>
        )}
      </div>
    </div>
  );
}

export default function IsolatedPairViz() {
  return (
    <PayloadSceneShell
      eyebrow="시험 노드 두 대의 배치"
      title="같은 시험 입력을 받고 상태를 각자 기록한다"
      description="위에서 아래로 같은 입력을 보낸다. 전용 칸은 각 노드만 쓰는 상태다. 빨간 점선은 두 노드가 함께 바꾸는 상태를 표시한다."
      ariaLabel="두 판이 상태까지 공유하는 경우와 시험 입력만 공유하는 경우 비교"
      scenes={SCENES}
      render={(active) => {
        const shared = active === 0;
        const observing = active === 2;
        return (
          <div className="min-w-0">
            <Box title="시험 자료 공급" body="부모와 속성, 거래와 시간표" tone={active === 1 ? "accent" : "plain"} />
            <div className="grid grid-cols-2 gap-3">
              <Arrow label="같은 입력" />
              <Arrow label="같은 입력" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Node name="기준판" own={!shared} highlight={!shared} />
              <Node name="변경판" own={!shared} highlight={!shared} />
            </div>
            {shared ? (
              <div className="mt-2">
                <Box title="함께 쓰는 대기열과 작업 목록" body="두 판이 함께 써서 차이의 원인을 가리기 어렵다" tone="bad" />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Arrow label={observing ? "결과만 읽음" : undefined} tone={observing ? "#2563eb" : "#94a3b8"} />
                <Arrow label={observing ? "결과만 읽음" : undefined} tone={observing ? "#2563eb" : "#94a3b8"} />
              </div>
            )}
            <div className={shared ? "mt-2" : ""}>
              <Box
                title="결과를 읽고 비교하는 검증기"
                body={observing ? "상태 변화와 루트, 영수증만 기록하고 복구는 맡지 않는다." : "두 결과를 기록하고 비교"}
                tone={observing ? "accent" : "muted"}
              />
            </div>
          </div>
        );
      }}
    />
  );
}
