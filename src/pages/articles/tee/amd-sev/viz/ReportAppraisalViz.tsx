import SceneShell from "./SceneShell";

/**
 * 본문 대응: #measurement-attestation — REPORT: REPORT_DATA·measurement·policy·reported TCB를 VCEK/VLEK collateral과 함께 평가.
 * CHECK 1~4(launch measurement·guest policy / reported·committed TCB·mitigation / REPORT_DATA challenge·recipient binding /
 * VCEK·VLEK certificate·revocation·firmware compatibility), 실패 표의 "Old reported TCB → quote signature가 맞아도 deny",
 * identityBoundary(launch identity만 뒷받침, application data·device path·availability·모든 firmware mitigation 적용 여부는 대신 못 함).
 */
type Mark = "ok" | "bad" | "wait";

type Scene = {
  label: string;
  summary: string;
  marks: readonly [Mark, Mark, Mark, Mark];
  detail: readonly [string, string, string, string];
  verdict: string;
  release: boolean;
  boundary: boolean;
  note: string;
};

const CHECKS = [
  "VCEK와 VLEK의 인증서, 폐기 여부와 펌웨어 호환성",
  "시작 시점의 측정값과 게스트 정책",
  "보고된 TCB ≥ 최소 기준",
  "REPORT_DATA에 이번 요청과 수신자가 묶였는지 확인",
] as const;

const SCENES: readonly Scene[] = [
  {
    label: "서명만 확인한 상태",
    summary: "서명 맞음 · 지급 보류",
    marks: ["ok", "wait", "wait", "wait"],
    detail: ["서명 인증 경로 확인", "아직 비교 안 함", "아직 비교 안 함", "아직 비교 안 함"],
    verdict: "키 지급 보류",
    release: false,
    boundary: false,
    note: "VCEK와 VLEK는 AMD 인증서로 확인하는 보고서 서명 키다. 서명이 맞으면 이 보고서가 AMD 하드웨어와 펌웨어에서 나왔다는 근거가 된다. 이 게스트에 급여 키를 줘도 되는지는 아직 알 수 없다.",
  },
  {
    label: "네 검사를 모두 통과",
    summary: "4/4 → 키 지급",
    marks: ["ok", "ok", "ok", "ok"],
    detail: ["서명 인증 경로 확인", "기준과 일치", "최소 이상", "이번 요청과 공개키 일치"],
    verdict: "키 지급",
    release: true,
    boundary: false,
    note: "시작 시점의 측정값과 게스트 정책이 기준에 맞고 보고된 TCB의 펌웨어와 마이크로코드 보안 버전도 최솟값 이상이다. REPORT_DATA에 이번 요청의 확인값과 수신자 공개키까지 묶여 있어 키를 지급한다.",
  },
  {
    label: "보고된 TCB가 낮음",
    summary: "서명이 맞아도 거부",
    marks: ["ok", "ok", "bad", "ok"],
    detail: ["서명 인증 경로 확인", "기준과 일치", "최소 기준 미달", "이번 요청과 공개키 일치"],
    verdict: "키 지급 0회 · 거부",
    release: false,
    boundary: false,
    note: "다른 세 칸이 맞아도 보고된 TCB가 최소 기준에 못 미치면 거부한다. 오래된 펌웨어에서 만든 보고서도 서명은 유효할 수 있다.",
  },
  {
    label: "REPORT_DATA가 이번 요청과 다름",
    summary: "요청 불일치 → 거부",
    marks: ["ok", "ok", "ok", "bad"],
    detail: ["서명 인증 경로 확인", "기준과 일치", "최소 이상", "다른 요청의 보고서"],
    verdict: "키 지급 0회 · 거부",
    release: false,
    boundary: false,
    note: "REPORT_DATA는 게스트가 보고서에 넣어 함께 서명받는 값이다. 여기에 이번 요청의 확인값과 수신자 공개키가 없으면 서명과 측정값이 맞아도 지금 대화하는 상대인지 확인할 수 없어 거부한다.",
  },
  {
    label: "통과한 뒤 따로 확인할 항목",
    summary: "측정값은 시작할 때의 상태를 식별",
    marks: ["ok", "ok", "ok", "ok"],
    detail: ["서명 인증 경로 확인", "기준과 일치", "최소 이상", "이번 요청과 공개키 일치"],
    verdict: "키 지급 · 아래 항목은 별도 확인",
    release: true,
    boundary: true,
    note: "보고서의 측정값은 시작할 때의 게스트를 식별하는 근거다. 이후 응용 프로그램 데이터와 장치 경로, 가용성, 펌웨어의 모든 완화 조치를 적용했는지는 따로 확인해야 한다.",
  },
];

const BOUNDARY = ["시작 이후 응용 프로그램 데이터", "장치 경로", "가용성", "펌웨어의 모든 완화 조치 적용 여부"] as const;

const MARK: Record<Mark, { text: string; cls: string }> = {
  ok: { text: "통과", cls: "text-green-700 dark:text-green-400" },
  bad: { text: "실패", cls: "text-red-700 dark:text-red-400" },
  wait: { text: "대기", cls: "text-muted-foreground" },
};

export default function ReportAppraisalViz() {
  return (
    <SceneShell
      eyebrow="증명 보고서 평가"
      title="서명이 맞는 SNP 보고서도 네 검사 중 하나에 실패하면 키를 받지 못한다"
      description="검증자가 급여 키를 주기 전에 확인하는 네 항목이다. 아래 확인 1~4 카드의 내용을 서명 검사부터 살펴본다. 마지막 칸은 키 지급 여부다."
      ariaLabel="SEV-SNP 증명 보고서의 네 검사 결과와 키 지급 여부"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="min-w-0 overflow-hidden rounded-md border border-border">
              {CHECKS.map((check, index) => {
                const mark = MARK[scene.marks[index]];
                return (
                  <div key={check} className={`grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-2 px-3 py-2 ${index > 0 ? "border-t border-border" : ""}`}>
                    <div className="min-w-0">
                      <p className="[overflow-wrap:anywhere] text-xs font-semibold sm:text-sm">{check}</p>
                      <p className="[overflow-wrap:anywhere] text-[11px] text-muted-foreground sm:text-xs">{scene.detail[index]}</p>
                    </div>
                    <span className={`text-right text-xs font-bold sm:text-sm ${mark.cls}`}>{mark.text}</span>
                  </div>
                );
              })}
            </div>
            <p className={`rounded-md border px-3 py-2 text-sm font-bold ${scene.release ? "border-green-600/60 text-green-700 dark:text-green-400" : scene.marks.includes("bad") ? "border-red-600/60 text-red-700 dark:text-red-400" : "border-border text-muted-foreground"}`}>
              {scene.verdict}
            </p>
            <div className={`rounded-md border border-dashed px-3 py-2 ${scene.boundary ? "border-amber-600/70" : "border-border opacity-40"}`}>
              <p className="text-[11px] font-bold tracking-wide text-amber-700 dark:text-amber-400">시작 시점의 측정값과 별도로 확인할 항목</p>
              <ul className="mt-1 grid gap-x-3 text-xs leading-5 text-muted-foreground sm:grid-cols-2">
                {BOUNDARY.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          </div>
        );
      }}
    />
  );
}
