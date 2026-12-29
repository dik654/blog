import SceneShell from "./SceneShell";

/**
 * 본문 대응: #blob-migration 제목(blob schema·counter·migration receipt를 먼저 설계)과
 * stages의 SEAL·UNSEAL/MIGRATE, details의 AEAD metadata·Migration 카드, release gate 실패 표.
 * counter 1·2, 세대 g1·g2는 그림을 위한 가정 값이다. Crash 지점도 가정이다.
 * 재조정(reconcile) 규칙 자체는 본문이 정하지 않으므로 그림도 결과를 정하지 않는다.
 */
const SCENES = [
  { label: "봉인한 자료 한 묶음", summary: "암호문과 부가 정보를 함께 인증", kind: "envelope", note: "일회용 값과 암호문, 인증 태그에 식별 정책과 용도, 형식의 세대, 카운터 같은 부가 정보를 더해 한꺼번에 저장한다. 인증 태그로 암호문과 부가 정보를 함께 확인한다." },
  { label: "용도만 바뀐 경우", summary: "인증 태그 불일치 → 개봉 거부", kind: "swap", note: "암호문이 유효해도 용도나 버전이 다른 자료로 잘못 받아들이지 않도록 부가 정보까지 인증한다. 여기서는 용도가 바뀌어 인증 태그가 맞지 않는다. 봉인을 풀지 않아 평문도 나오지 않는다." },
  { label: "예전 자료를 다시 읽은 경우", summary: "인증 태그 일치 · 카운터 불일치 → 복귀 거부", kind: "replay", note: "예전에 정상적으로 봉인한 자료도 인증 태그 검사를 통과한다. 카운터나 세대가 정책에서 기대한 값과 다르면 과거 상태로의 복귀를 거부한다." },
  { label: "기존 자료를 열고 검증", summary: "기존 자료 복호화 → 검증", kind: "m1", note: "새 버전으로 자료를 옮기려면 먼저 허가받은 원본 프로그램이 기존 자료(g1)를 열어 정책과 태그를 검사한다. 평문은 인클레이브 안에서 꼭 필요한 시간만 쓴다." },
  { label: "새 자료를 쓰다 중단", summary: "g1 완전 · g2 불완전", kind: "m2", note: "새 식별값에 맞춰 자료(g2)를 봉인해 쓰던 중 멈췄다. 디스크에는 완전한 g1과 불완전한 g2가 함께 남는다. g1을 함부로 지우지 않고 어느 세대 자료를 쓸지 다시 확인한다." },
  { label: "두 세대와 이전 기록", summary: "기존 자료 복호화 → 검증 → 새로 봉인", kind: "m3", note: "g2까지 다 쓰면 디스크에 두 세대가 남는다. 어떤 자료를 어디로 옮기려 했는지 식별값과 함께 기록한다. 중단 뒤에는 이 기록을 보고 어느 세대의 자료를 쓸지 정한다." },
] as const;

const box = "min-w-0 rounded-lg border bg-background p-2 text-center text-[11px] leading-4 sm:text-xs";

function Envelope({ purpose, counter, swapped }: { purpose: string; counter: string; swapped: "none" | "purpose" | "old" }) {
  const meta = [
    ["식별 정책", "MRSIGNER"],
    ["용도", purpose],
    ["형식", "g1"],
    ["카운터", counter],
  ] as const;
  return (
    <div className="min-w-0 [overflow-wrap:anywhere]">
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,2.2fr)]">
        <div className={`${box} border-border`}><p className="font-semibold">일회용 값</p></div>
        <div className={`${box} border-border`}><p className="font-semibold">암호문</p><p className="text-muted-foreground">급여 서명 키</p></div>
        <div className={`${box} ${swapped === "purpose" ? "border-amber-600" : "border-border"}`}>
          <p className="font-semibold">인증 태그</p>
          <p className={swapped === "purpose" ? "font-bold text-amber-700 dark:text-amber-400" : "text-muted-foreground"}>{swapped === "purpose" ? "≠ 불일치" : "검사"}</p>
        </div>
        <div className="col-span-3 grid grid-cols-2 gap-1 rounded-lg border border-dashed border-primary/60 p-1 sm:col-span-1">
          {meta.map(([name, value]) => {
            const hit = (swapped === "purpose" && name === "용도") || (swapped === "old" && name === "카운터");
            return (
              <div key={name} className="min-w-0 rounded border border-border bg-background px-0.5 py-1 text-center text-[10px] leading-4">
                <p className="text-muted-foreground">{name}</p>
                <p className={hit ? "font-bold text-amber-700 dark:text-amber-400" : "font-semibold"}>{value}</p>
              </div>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-[11px] leading-5 text-muted-foreground">점선 안의 부가 정보도 암호문과 함께 태그로 인증한다.</p>
    </div>
  );
}

function Disk({ g2, receipt, plaintext, step, crashed = false }: { g2: "none" | "partial" | "done"; receipt: string; plaintext: boolean; step: string; crashed?: boolean }) {
  return (
    <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
      <div className="min-w-0 rounded-lg border border-border p-2">
        <p className="text-[11px] font-semibold text-muted-foreground">인클레이브 메모리</p>
        <div className={`${box} mt-2 ${plaintext ? "border-amber-600" : "border-dashed border-border/60"}`}>
          <p className={plaintext ? "font-semibold text-amber-700 dark:text-amber-400" : "text-muted-foreground/70"}>{plaintext ? (crashed ? "중단 시점까지 평문 사용" : "최소 시간만 평문 사용") : "평문 사용 끝 (가정)"}</p>
        </div>
        <p className="mt-2 text-[11px] leading-4 text-muted-foreground">{step}</p>
      </div>
      <div className="min-w-0 rounded-lg border border-border p-2">
        <p className="text-[11px] font-semibold text-muted-foreground">디스크</p>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          <div className={`${box} border-border`}><p className="font-semibold">자료 g1</p><p className="text-muted-foreground">이전 식별값</p><p>완전</p></div>
          <div className={`${box} ${g2 === "none" ? "border-dashed border-border/60 text-muted-foreground/60" : g2 === "partial" ? "border-dashed border-amber-600" : "border-border"}`}>
            <p className="font-semibold">자료 g2</p>
            <p className="text-muted-foreground">새 식별값</p>
            <p className={g2 === "partial" ? "font-bold text-amber-700 dark:text-amber-400" : ""}>{g2 === "none" ? "아직 없음" : g2 === "partial" ? "쓰는 중 ✕" : "완전"}</p>
          </div>
          <div className={`${box} border-primary/60`}>
            <p className="font-semibold">이전 기록</p>
            <p className="text-muted-foreground">{receipt}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlobMigrationViz() {
  return (
    <SceneShell
      eyebrow="봉인과 자료 이전"
      title="태그는 내용과 용도를, 카운터와 이전 기록은 쓸 세대를 확인한다"
      description="앞 세 장면은 봉인한 자료 한 묶음의 내용이다. 뒤 세 장면은 새 버전으로 자료를 옮길 때의 메모리와 디스크 상태다. 카운터 1과 2, 세대 g1과 g2, 중단과 이전 시도를 기록하는 시점은 예시로 정했다."
      ariaLabel="부가 정보 인증과 이전 세대의 자료 거부, 자료 이전 도중 중단과 복구 기록"
      scenes={SCENES}
      render={(active) => {
        const kind = SCENES[active].kind;
        if (kind === "envelope") return <Envelope purpose="급여 서명" counter="2" swapped="none" />;
        if (kind === "swap") return <Envelope purpose="다른 용도" counter="2" swapped="purpose" />;
        if (kind === "replay")
          return (
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <Envelope purpose="급여 서명" counter="1" swapped="old" />
              <p className="mt-2 text-xs font-semibold text-amber-700 dark:text-amber-400">태그 유효 · 카운터 1 ≠ 기대값 2 → 이전 상태로 복귀 거부</p>
            </div>
          );
        if (kind === "m1") return <Disk g2="none" receipt="시도" plaintext step="g1 열기 → 정책과 태그 검증" />;
        if (kind === "m2") return <Disk g2="partial" receipt="시도" plaintext crashed step="g2 봉인과 저장 중 중단된 예 · g1 삭제 금지" />;
        return <Disk g2="done" receipt="g1·g2·시도" plaintext={false} step="기존 자료 복호화 → 검증 → 새로 봉인" />;
      }}
    />
  );
}
