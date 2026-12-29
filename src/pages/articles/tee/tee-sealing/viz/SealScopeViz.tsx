import SceneShell from "./SceneShell";

/**
 * 본문 대응: #identity-policy MRENCLAVE·MRSIGNER 카드와 #blob-migration의 K_s = KDF(K_root, I‖p‖v‖u‖g).
 * 같은 platform(같은 K_root)에서 v1 enclave가 급여 서명 키를 봉인했다고 두고(가정),
 * 후보 enclave마다 context 칸 I·p·v·u·g 중 무엇이 달라지는지 비교한다.
 * 결과 문구는 본문 카드와 실패 표("Unapproved signer or lower SVN → key derivation 또는 policy appraisal 거부")를 따른다.
 */
type Mark = "same" | "diff" | "ok";
type Field = readonly [string, string, Mark];

const FIELD_NAMES = [
  ["I", "식별"],
  ["p", "제품"],
  ["v", "SVN"],
  ["u", "용도"],
  ["g", "세대"],
] as const;

const SCENES = [
  {
    label: "MRENCLAVE · v1 재부팅",
    summary: "다섯 칸 그대로 → 열림",
    policy: 0,
    candidate: "v1 인클레이브를 봉인할 때와 같은 빌드로 실행",
    fields: [["v1 측정값", "v1 측정값", "same"], ["P", "P", "same"], ["최소 SVN", "최소 SVN", "same"], ["급여 서명", "급여 서명", "same"], ["g1", "g1", "same"]] as readonly Field[],
    verdict: "열 수 있음",
    good: true,
    note: "같은 플랫폼을 재부팅한 뒤 같은 빌드로 요청했다. 봉인할 때와 다섯 칸이 같아 같은 봉인 키 K_s를 얻는다.",
  },
  {
    label: "MRENCLAVE · v1.1",
    summary: "I가 바뀌면 → 다른 K_s",
    policy: 0,
    candidate: "v1.1 인클레이브에서 코드나 설정을 조금 바꿈",
    fields: [["v1 측정값", "v1.1 측정값", "diff"], ["P", "P", "same"], ["최소 SVN", "최소 SVN", "same"], ["급여 서명", "급여 서명", "same"], ["g1", "g1", "same"]] as readonly Field[],
    verdict: "열지 못할 수 있음",
    good: false,
    note: "MRENCLAVE는 특정 인클레이브의 측정값이다. 코드나 설정을 조금만 고쳐도 측정값이 바뀔 수 있다. 그러면 I가 달라져 다른 봉인 키 K_s가 나온다. 조건이 엄격한 만큼 업데이트가 어렵다.",
  },
  {
    label: "MRSIGNER · v1.1",
    summary: "서명자·제품 일치, SVN ≥ 최소",
    policy: 1,
    candidate: "v1.1 인클레이브도 같은 서명자 S와 같은 제품",
    fields: [["signer S", "signer S", "same"], ["P", "P", "same"], ["최소 SVN", "SVN ≥ 최소", "ok"], ["급여 서명", "급여 서명", "same"], ["g1", "g1", "same"]] as readonly Field[],
    verdict: "열 수 있음",
    good: true,
    note: "MRSIGNER를 쓰면 I에 서명자 식별값이 들어간다. 코드를 고쳐도 같은 서명자와 제품이고 SVN이 허용한 최솟값 이상이면 정책이 허용하는 버전에서 자료를 열 수 있다.",
  },
  {
    label: "MRSIGNER · 낮은 SVN",
    summary: "SVN < 최소 → 거부",
    policy: 1,
    candidate: "같은 서명자 S가 서명한 낮은 SVN의 빌드",
    fields: [["signer S", "signer S", "same"], ["P", "P", "same"], ["최소 SVN", "SVN < 최소", "diff"], ["급여 서명", "급여 서명", "same"], ["g1", "g1", "same"]] as readonly Field[],
    verdict: "거부",
    good: false,
    note: "서명자가 같아도 SVN이 최솟값보다 낮으면 키 파생이나 정책 검사 단계에서 거부한다. 최소 SVN을 정해 과거 버전으로 돌아갈 수 있는 범위를 제한한다.",
  },
  {
    label: "MRSIGNER · 다른 제품",
    summary: "p가 다름 → 다른 K_s",
    policy: 1,
    candidate: "같은 서명자 S의 다른 제품",
    fields: [["signer S", "signer S", "same"], ["P", "Q", "diff"], ["최소 SVN", "SVN ≥ 최소", "ok"], ["급여 서명", "급여 서명", "same"], ["g1", "g1", "same"]] as readonly Field[],
    verdict: "다른 키",
    good: false,
    note: "제품 식별값 p는 같은 서명자가 서명한 여러 제품을 구별한다. 서명자가 같아도 p가 다르면 입력이 달라져 다른 봉인 키 K_s가 나온다.",
  },
  {
    label: "MRSIGNER · 다른 서명자",
    summary: "I가 다름 → 거부",
    policy: 1,
    candidate: "다른 서명자 T의 인클레이브",
    fields: [["signer S", "signer T", "diff"], ["P", "P", "same"], ["최소 SVN", "SVN ≥ 최소", "ok"], ["급여 서명", "급여 서명", "same"], ["g1", "g1", "same"]] as readonly Field[],
    verdict: "거부",
    good: false,
    note: "승인하지 않은 서명자는 키 파생이나 정책 검사 단계에서 거부한다. 다른 칸이 모두 맞아도 I가 다르면 같은 키를 얻지 못한다.",
  },
  {
    label: "개봉 범위 비교",
    summary: "한 빌드와 같은 서명자의 여러 버전 비교",
    policy: 2,
    candidate: "",
    fields: [] as readonly Field[],
    verdict: "",
    good: true,
    note: "MRENCLAVE를 쓰면 특정 빌드만 자료를 열 수 있다. MRSIGNER를 쓰면 같은 서명자가 서명한 여러 버전 중 허용한 범위로 대상이 넓어진다. 그만큼 서명 키와 SVN 정책을 안전하게 관리하는 일이 중요하다.",
  },
] as const;

const MARK_TEXT: Record<Mark, string> = { same: "= 같음", ok: "✓ 허용", diff: "≠ 다름" };

const SCOPE = [
  ["v1 봉인 당시 빌드", true, true],
  ["v1.1 같은 서명자·제품, SVN ≥ 최소", false, true],
  ["SVN < 최소인 빌드", false, false],
  ["같은 서명자의 다른 제품", false, false],
  ["다른 서명자", false, false],
] as const;

export default function SealScopeViz() {
  return (
    <SceneShell
      eyebrow="봉인한 급여 서명 키"
      title="봉인 때와 다시 열 때의 다섯 가지 조건을 비교한다"
      description="같은 플랫폼에서 v1 인클레이브가 급여 서명 키를 봉인했다고 하자. TEE 하드웨어가 보호하는 루트 키에 I(식별 조건), p(제품), v(최소 보안 버전 번호인 SVN), u(용도), g(자료 세대)를 반영해 봉인 키 K_s를 만든다. 하나라도 다른 값을 넣으면 같은 키를 얻지 못한다. I는 MRENCLAVE 정책에서는 특정 빌드의 측정값이고 MRSIGNER 정책에서는 서명자 식별값이다. v1.1과 S, T, P, Q는 설명을 위한 이름이다."
      ariaLabel="MRENCLAVE와 MRSIGNER 정책별로 인클레이브마다 달라지는 봉인 키의 조건을 비교한다"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        if (scene.policy === 2) {
          return (
            <div className="min-w-0 overflow-hidden rounded-lg border border-border">
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,.9fr)_minmax(0,.9fr)] gap-2 bg-muted/40 px-3 py-2 text-[11px] font-semibold sm:grid-cols-[minmax(0,1fr)_7rem_7rem]">
                <span>후보 <span className="font-normal text-muted-foreground">v1 이외의 빌드에서 MRENCLAVE 열의 ×는 측정값이 달라진 경우다.</span></span>
                <span className="text-center">MRENCLAVE</span>
                <span className="text-center">MRSIGNER</span>
              </div>
              {SCOPE.map(([name, enclave, signer]) => (
                <div key={name} className="grid grid-cols-[minmax(0,1fr)_minmax(0,.9fr)_minmax(0,.9fr)] items-center gap-2 border-t border-border px-3 py-1.5 text-xs sm:grid-cols-[minmax(0,1fr)_7rem_7rem]">
                  <span className="min-w-0 [overflow-wrap:anywhere]">{name}</span>
                  <span className={`text-center ${enclave ? "font-bold text-primary" : "text-muted-foreground"}`}>{enclave ? "○ 열림" : "× 안 열림"}</span>
                  <span className={`text-center ${signer ? "font-bold text-primary" : "text-muted-foreground"}`}>{signer ? "○ 열림" : "× 안 열림"}</span>
                </div>
              ))}
            </div>
          );
        }
        return (
          <div className="min-w-0 [overflow-wrap:anywhere]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p className="min-w-0 text-xs text-muted-foreground">{["MRENCLAVE", "MRSIGNER"][scene.policy]} 정책 · 후보: <span className="font-semibold text-foreground">{scene.candidate}</span></p>
              <p className={`text-sm font-bold ${scene.good ? "text-primary" : "text-amber-700 dark:text-amber-400"}`}>결과: {scene.verdict}</p>
            </div>
            <div className="mt-2 overflow-hidden rounded-lg border border-border">
              <div className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,.85fr)] gap-2 bg-muted/40 px-2 py-1.5 text-[11px] font-semibold text-muted-foreground sm:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)_4.5rem] sm:px-3">
                <span>칸</span>
                <span>봉인 때</span>
                <span>후보</span>
                <span className="text-right">비교</span>
              </div>
              {FIELD_NAMES.map(([symbol, name], index) => {
                const [sealed, now, mark] = scene.fields[index];
                const diff = mark === "diff";
                return (
                  <div key={symbol} className={`grid grid-cols-[minmax(0,.8fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,.85fr)] items-center gap-2 border-t px-2 py-1 text-xs sm:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)_4.5rem] sm:px-3 ${diff ? "border-amber-600 bg-amber-50 dark:bg-amber-950/30" : "border-border"}`}>
                    <span className="min-w-0 [overflow-wrap:anywhere]"><span className="font-mono font-bold">{symbol}</span> <span className="text-[10px] text-muted-foreground">{name}</span></span>
                    <span className="min-w-0 [overflow-wrap:anywhere]">{sealed}</span>
                    <span className={`min-w-0 [overflow-wrap:anywhere] ${diff ? "font-bold text-amber-700 dark:text-amber-400" : ""}`}>{now}</span>
                    <span className={`text-right text-[11px] font-semibold ${diff ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground"}`}>{MARK_TEXT[mark]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
