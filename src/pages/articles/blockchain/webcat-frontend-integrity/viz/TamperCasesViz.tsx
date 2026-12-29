import SceneShell from "./SceneShell";

/** 같은 응답을 SRI, CSP, WEBCAT의 검사 기준과 대조한다. */
type Check = "pass" | "fail" | "skip";

interface TamperScene {
  label: string;
  summary: string;
  note: string;
  changed: readonly boolean[];
  legacy: { verdict: string; runs: boolean };
  checks: readonly Check[];
}

const CHANGE_SLOTS = ["app.js", "HTML의 SRI 해시", "CSP 헤더", "배포 목록"] as const;
const CHECK_SLOTS = ["E 등록", "M 서명과 증명", "R 파일 해시", "R CSP"] as const;

const SCENES: readonly TamperScene[] = [
  {
    label: "승인본과 일치",
    summary: "둘 다 실행",
    note: "하위 자원 무결성(SRI) 검사는 HTML에 지정된 해시와 실제 파일의 해시를 비교한다. 승인한 파일과 정책이 그대로라면 SRI와 CSP, WEBCAT의 네 항목을 모두 통과한다.",
    changed: [false, false, false, false],
    legacy: { verdict: "실행", runs: true },
    checks: ["pass", "pass", "pass", "pass"],
  },
  {
    label: "파일 불일치",
    summary: "둘 다 막음",
    note: "app.js의 해시가 HTML과 배포 목록에 적힌 값과 모두 다르다. SRI는 해당 스크립트를 거부하고 WEBCAT은 페이지를 실행 전에 차단한다.",
    changed: [true, false, false, false],
    legacy: { verdict: "SRI 불일치로 스크립트 거부", runs: false },
    checks: ["pass", "pass", "fail", "pass"],
  },
  {
    label: "HTML과 배포 목록의 기준이 다름",
    summary: "SRI 통과 · WEBCAT 차단",
    note: "HTML 기준으로는 파일 해시가 일치한다. 그러나 개발자가 서명한 배포 목록과 비교하면 다르다. WEBCAT의 응답 검사 R이 실패하므로 페이지는 열리지 않는다.",
    changed: [true, true, false, false],
    legacy: { verdict: "HTML 기준으로 일치", runs: true },
    checks: ["pass", "pass", "fail", "pass"],
  },
  {
    label: "승인한 실행 정책과 다름",
    summary: "CSP 적용 · WEBCAT 차단",
    note: "CSP는 응답 헤더나 문서에 지정된 정책을 적용한다. WEBCAT은 그 정책을 배포 목록과 다시 비교한다. 일치하지 않으므로 실행을 허용하지 않는다.",
    changed: [false, false, true, false],
    legacy: { verdict: "받은 정책을 적용", runs: true },
    checks: ["pass", "pass", "pass", "fail"],
  },
  {
    label: "배포 목록의 승인 미확인",
    summary: "M 실패 → 차단 (가정)",
    note: "서명 키를 서버와 별도로 관리한다고 가정한다. 이 배포 목록은 등록한 서명자와 공개 기록을 확인하는 M 검사를 통과하지 못한다. 기준으로 쓸 목록이 없으므로 이후 검사 결과는 줄표로 표시한다.",
    changed: [true, true, false, true],
    legacy: { verdict: "HTML 기준으로 일치", runs: true },
    checks: ["pass", "fail", "skip", "skip"],
  },
];

const CHECK_TEXT: Record<Check, string> = { pass: "통과", fail: "실패", skip: "—" };
const CHECK_CLASS: Record<Check, string> = {
  pass: "text-emerald-700 dark:text-emerald-400",
  fail: "text-red-700 dark:text-red-400",
  skip: "text-muted-foreground",
};

export default function TamperCasesViz() {
  return (
    <SceneShell
      eyebrow="승인본과 응답 · 다섯 사례"
      title="서로 다른 기준으로 같은 응답을 검사한 결과"
      description="위에는 승인본과 다른 항목을 표시한다. 아래 왼쪽은 SRI와 CSP, 오른쪽은 WEBCAT의 등록(E), 승인(M), 응답(R) 검사다. 모두 HTTPS 연결에는 성공한 예다."
      note="승인한 코드의 결함과 개발자의 의도까지 알 수는 없다. 마지막 사례에서는 서버와 서명 키를 따로 관리한다고 가정한다."
      ariaLabel="파일과 정책의 일치 여부에 따른 SRI와 CSP, WEBCAT의 검사 결과"
      scenes={SCENES}
      controlLabels={["원본", "app.js", "기준 차이", "CSP", "배포 목록"]}
      render={(active) => {
        const scene = SCENES[active];
        const webcatRuns = scene.checks.every((check) => check === "pass");
        const tamperedRuns = scene.legacy.runs && scene.changed.some(Boolean);
        return (
          <div className="min-w-0 space-y-4">
            <div>
              <p className="mb-1 text-[11px] font-bold text-muted-foreground">승인본과 비교한 항목</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
                {CHANGE_SLOTS.map((slot, index) => {
                  const changed = scene.changed[index];
                  return (
                    <div key={slot} className={`rounded-lg border px-1 py-1.5 text-center text-[11px] leading-4 sm:px-2 sm:text-xs sm:leading-5 ${changed ? "border-red-600" : "border-border"}`}>
                      <span className="block break-keep [overflow-wrap:anywhere] font-semibold">{slot}</span>
                      <span className={changed ? "font-bold text-red-700 dark:text-red-400" : "text-muted-foreground"}>{changed ? "바뀜" : "그대로"}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
              <div className="min-w-0 rounded-lg border border-border p-2 sm:p-3">
                <p className="text-[11px] font-bold text-muted-foreground">SRI·CSP만 있을 때</p>
                <p className="mt-2 break-keep [overflow-wrap:anywhere] text-xs font-semibold sm:text-sm">{scene.legacy.verdict}</p>
                <p className={`mt-2 text-xs font-bold ${tamperedRuns ? "text-red-700 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}>
                  {tamperedRuns ? "받은 응답 실행" : scene.legacy.runs ? "승인본 실행" : "app.js 실행 거부"}
                </p>
              </div>
              <div className="min-w-0 rounded-lg border border-border p-2 sm:p-3">
                <p className="break-keep [overflow-wrap:anywhere] text-[11px] font-bold text-muted-foreground">WEBCAT · E ∧ M ∧ R</p>
                <ul className="mt-2 space-y-0.5 text-[11px] sm:space-y-1 sm:text-xs">
                  {CHECK_SLOTS.map((slot, index) => {
                    const check = scene.checks[index];
                    return (
                      <li key={slot} className="flex items-center justify-between gap-2">
                        <span className="break-keep [overflow-wrap:anywhere]">{slot}</span>
                        <span className={`font-mono font-bold ${CHECK_CLASS[check]}`}>{CHECK_TEXT[check]}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className={`mt-2 text-xs font-bold ${webcatRuns ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`}>
                  {webcatRuns ? "승인본 실행" : "실행 전 페이지 차단"}
                </p>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
