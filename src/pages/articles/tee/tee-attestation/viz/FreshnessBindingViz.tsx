import SceneShell from "./SceneShell";

// 일회용 값과 확인한 통신 상대를 따로 판정한다. 짧은 값은 설명용 표기다.
type Verdict = "ok" | "bad";

const SCENES = [
  {
    label: "이번 요청",
    summary: "서명된 값 7f3a 일치",
    note: "급여 키를 관리하는 서비스가 일회용 값 7f3a를 발급했다. 증명자는 그 값을 보고서에 넣고 서명했다. 검증자는 서명 범위 안의 값이 이번 요청의 값과 일치하는지 확인한다.",
    issued: "7f3a (새로 발급)",
    signedNonce: "7f3a",
    loose: null,
    compared: "서명 범위 안의 값",
    result: "7f3a = 7f3a · 일치",
    verdict: "ok",
    appData: "—",
    key: 0,
  },
  {
    label: "불일치",
    summary: "서명된 값 19c0은 이전 값",
    note: "서명 범위 밖의 7f3a만 보면 이번 요청과 같다고 잘못 판정한다. 검증자는 서명된 보고서의 19c0을 대조한다. 이번 값 7f3a와 다르므로 키를 지급하지 않는다.",
    issued: "7f3a (새로 발급)",
    signedNonce: "19c0 (이전 값)",
    loose: "7f3a (판정에서 제외)",
    compared: "서명 범위 안의 값",
    result: "19c0 ≠ 7f3a · 거부",
    verdict: "bad",
    appData: "—",
    key: 0,
  },
  {
    label: "재사용",
    summary: "19c0은 이미 쓴 값",
    note: "서명된 값과 발급 기록이 모두 19c0이다. 두 값의 일치만으로는 최신성을 판단할 수 없다. 이미 사용한 값이므로 거부하고 새 요청을 확인한다.",
    issued: "19c0 (재사용)",
    signedNonce: "19c0 (이전 값)",
    loose: null,
    compared: "서명된 값과 사용 기록",
    result: "19c0 = 19c0 · 재사용 거부",
    verdict: "bad",
    appData: "—",
    key: 0,
  },
  {
    label: "수신자 미확인",
    summary: "통신 상대 확인 전에는 지급 보류",
    note: "보고서가 이번 요청과 일치한다. 하지만 평문 HTTP 응답으로는 급여 키의 수신자가 검증받은 프로그램인지 알 수 없으므로 키를 보내지 않는다.",
    issued: "7f3a (새로 발급)",
    signedNonce: "7f3a",
    loose: null,
    compared: "서명 범위 안의 값",
    result: "7f3a = 7f3a · 일치",
    verdict: "ok",
    appData: "—",
    key: 1,
  },
  {
    label: "수신자 일치",
    summary: "공개키 pk_W와 TLS 통신 상대 확인",
    note: "서명된 보고서의 애플리케이션 데이터에 프로그램의 공개키 pk_W가 있다. 실제 TLS 세션에서도 같은 공개키를 확인한다. 다른 요건도 모두 충족했다면 이 세션으로만 키를 전달한다.",
    issued: "7f3a (새로 발급)",
    signedNonce: "7f3a",
    loose: null,
    compared: "서명 범위 안의 값",
    result: "7f3a = 7f3a · 일치",
    verdict: "ok",
    appData: "pk_W",
    key: 2,
  },
] as const;

const COLOR: Record<Verdict, string> = { ok: "#16a34a", bad: "#dc2626" };
const MUTED = "#64748b";
const LINE = "#94a3b8";
const ACCENT = "#2563eb";

export default function FreshnessBindingViz() {
  return (
    <SceneShell
      eyebrow="최신성과 통신 상대"
      title="이번 요청의 값과 키를 받을 상대를 차례로 확인한다"
      description="실선은 서명한 영역이고 점선은 서명 밖이다. 일회용 값은 요청마다 새로 발급하며 예측하기 어려워야 한다. 7f3a와 19c0, 공개키 이름 pk_W는 설명용 가정이다."
      ariaLabel="서명된 일회용 값의 일치와 재사용 여부, 통신 상대의 확인 결과에 따른 급여 키 지급 판단"
      scenes={SCENES}
      render={(active) => {
        const s = SCENES[active];
        const verdictColor = COLOR[s.verdict];
        const keyColor = s.key === 2 ? COLOR.ok : COLOR.bad;
        return (
          <div className="min-w-0 space-y-3 text-sm" role="img" aria-label={`${s.label}: ${s.summary}`}>
            <p className="text-xs text-muted-foreground">
              이번 요청의 일회용 값{" "}
              <span className="font-mono font-bold" style={{ color: s.issued.includes("재사용") ? COLOR.bad : ACCENT }}>{s.issued}</span>
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <div className="min-w-0">
                <p className="mb-1 text-xs font-bold">실행 환경의 증거</p>
                <div className="rounded-lg px-3 py-2" style={{ border: `1.25px solid ${ACCENT}` }}>
                  <p className="text-[11px]" style={{ color: ACCENT }}>서명된 영역</p>
                  <p className="font-mono text-xs leading-6">실행 환경 측정값</p>
                  <p className="font-mono text-xs leading-6">일회용 값 {s.signedNonce}</p>
                  <p className="font-mono text-xs leading-6" style={s.appData === "pk_W" ? { color: ACCENT, fontWeight: 700 } : undefined}>앱 데이터 {s.appData}</p>
                </div>
                <div className="mt-2 rounded-md px-3 py-1 font-mono text-xs" style={{ border: `1px dashed ${s.loose ? COLOR.bad : LINE}`, color: s.loose ? COLOR.bad : MUTED, opacity: s.loose ? 1 : 0.7 }}>
                  서명 범위 밖 {s.loose ?? "없음"}
                </div>
              </div>
              <div className="min-w-0">
                <p className="mb-1 text-xs font-bold">검증자의 판정</p>
                <div className="rounded-lg border border-border px-3 py-2 text-xs leading-6">
                  <p className="text-muted-foreground">비교에 쓴 값</p>
                  <p className="font-bold" style={{ color: verdictColor }}>{s.compared}</p>
                  <p className="mt-1 text-muted-foreground">결과</p>
                  <p className="font-mono font-bold" style={{ color: verdictColor }}>{s.result}</p>
                </div>
              </div>
            </div>
            <div className="border-t border-border pt-3">
              <p className="mb-1.5 text-xs font-bold">급여 키 전달</p>
              {s.key === 0 ? (
                <p className="py-2 text-xs text-muted-foreground">{s.verdict === "bad" ? "최신성 확인 실패 · 지급 거부" : "최신성 확인 · 수신자 확인 전"}</p>
              ) : (
                <div className="grid grid-cols-1 items-center gap-2 text-center text-xs sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                  <span className="rounded-md border border-border px-2 py-1.5">키 관리 서비스</span>
                  <span className="min-w-0 text-center">
                    <span className="block break-words leading-5" style={{ color: keyColor }}>{s.key === 2 ? "pk_W · TLS 세션" : "평문 HTTP · 전송 중단"}</span>
                    {s.key === 2 && <span className="block sm:hidden" aria-hidden>↓</span>}
                    {s.key === 2 && <span className="hidden items-center sm:flex" aria-hidden>
                      <span className="h-0 min-w-0 flex-1" style={{ borderTop: `1.25px solid ${keyColor}` }} />
                      <svg viewBox="0 0 8 10" className="h-2.5 w-2 shrink-0">
                        <path d="M1 1 L7 5 L1 9" fill="none" stroke={keyColor} strokeWidth={1.25} />
                      </svg>
                    </span>}
                  </span>
                  <span className="rounded-md px-2 py-1.5 font-bold" style={{ border: `1px ${s.key === 1 ? "dashed" : "solid"} ${keyColor}`, color: keyColor }}>
                    {s.key === 2 ? "검증한 앱이 수신" : "수신자 미확인"}
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      }}
    />
  );
}
