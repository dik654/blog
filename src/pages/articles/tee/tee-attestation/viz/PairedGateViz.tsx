import SceneShell from "./SceneShell";

// 세 번째 장면은 만료된 보조 자료를 잘못 허용했다고 가정한다.
const CASES = [
  "정상",
  "서명 오류",
  "일회용 값 재사용",
  "측정값 불일치",
  "오래된 TCB",
  "디버그 설정",
  "보조 자료 만료",
  "알 수 없는 제조사 항목",
] as const;

const FAIL_CASE = 6;

const SCENES = [
  {
    label: "입력 고정",
    summary: "8건을 같은 조건에서 비교",
    note: "증거 원문과 신뢰 기준점, 시각, 정책이 같은 상태에서 여덟 가지 표본을 준비한다. 정상 자료 한 건만 허용해야 한다. 나머지 일곱 건은 허용할 수 없다.",
    run: false,
    fail: false,
    rollback: false,
  },
  {
    label: "후보 시험",
    summary: "잘못된 허용 0건 · 통과",
    note: "후보 프로그램에 같은 여덟 건을 입력한다. 판정과 사유, 원문의 요약값, 해석 프로그램과 정책의 버전, 판정 시간을 비교한다. 거부하거나 보류해야 할 일곱 건을 모두 걸러냈다.",
    run: true,
    fail: false,
    rollback: false,
  },
  {
    label: "잘못된 허용",
    summary: "잘못된 허용 1건 · 실패",
    note: "보조 자료가 만료된 표본 하나를 잘못 허용했다고 가정한다. 다른 일곱 건의 판정이 모두 맞아도 잘못된 허용이 0건이어야 한다는 배포 기준을 충족하지 못한다.",
    run: true,
    fail: true,
    rollback: false,
  },
  {
    label: "복구",
    summary: "기존 구성의 세 항목을 복구",
    note: "표에는 실패한 후보의 시험 기록을 남긴다. 이전 검증 프로그램의 실행 파일과 기준값 목록, 보조 자료의 사본을 함께 복구한다.",
    run: true,
    fail: true,
    rollback: true,
  },
] as const;

const OK = "#16a34a";
const BAD = "#dc2626";
const MUTED = "#64748b";

export default function PairedGateViz() {
  return (
    <SceneShell
      eyebrow="기존 구성과 배포 후보 비교"
      title="잘못 허용한 자료가 한 건이라도 있으면 배포를 멈춘다"
      description="각 줄에서 예상한 판정과 배포 후보의 판정을 비교한다. 장면 3에서 보조 자료가 만료된 표본을 잘못 허용한 것은 설명용 가정이다."
      ariaLabel="여덟 건을 같은 조건으로 시험하고 잘못 허용한 사례가 있으면 이전 구성을 복구하는 과정"
      scenes={SCENES}
      render={(active) => {
        const s = SCENES[active];
        const falseAccepts = s.run && s.fail ? 1 : 0;
        return (
          <div className="min-w-0 space-y-3">
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {["증거 원문", "신뢰 기준점", "시각", "정책"].map((item) => (
                <span key={item} className="rounded border border-border px-2 py-0.5 font-mono text-muted-foreground">{item} 고정</span>
              ))}
            </div>
            <div className="rounded-lg border border-border text-xs">
              <div className="grid grid-cols-[minmax(0,1fr)_3rem_3rem] sm:grid-cols-[minmax(0,1fr)_5.5rem_6rem] gap-2 border-b border-border px-2 py-1.5 sm:px-3 font-semibold text-muted-foreground">
                <span>표본</span>
                <span>예상</span>
                <span>후보</span>
              </div>
              {CASES.map((name, index) => {
                const expectedAllow = index === 0;
                const gotAllow = s.run ? expectedAllow || (s.fail && index === FAIL_CASE) : null;
                const wrong = gotAllow !== null && gotAllow !== expectedAllow;
                return (
                  <div key={name} className={`grid grid-cols-[minmax(0,1fr)_3rem_3rem] sm:grid-cols-[minmax(0,1fr)_5.5rem_6rem] items-center gap-2 px-2 py-1 sm:px-3 ${wrong ? "bg-red-500/10" : ""}`}>
                    <span className="min-w-0 break-words font-mono">{name}</span>
                    <span style={{ color: expectedAllow ? OK : MUTED }}>{expectedAllow ? "허용" : "미허용"}</span>
                    <span className="font-semibold" style={{ color: gotAllow === null ? MUTED : wrong ? BAD : gotAllow ? OK : MUTED }}>
                      {gotAllow === null ? "—" : wrong ? "허용 ✕" : gotAllow ? "허용" : "미허용"}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-border px-3 py-2">
                <span className="block text-muted-foreground">잘못된 허용</span>
                <span className="font-mono text-base font-bold" style={{ color: !s.run ? MUTED : falseAccepts ? BAD : OK }}>
                  {s.run ? `${falseAccepts}건` : "—"}
                </span>
              </div>
              <div className="rounded-lg border border-border px-3 py-2">
                <span className="block text-muted-foreground">{s.rollback ? "되돌린 구성" : "배포 기준 0건"}</span>
                <span className="block font-semibold leading-5" style={{ color: !s.run ? MUTED : s.fail ? BAD : OK }}>
                  {!s.run ? "시험 전" : s.rollback ? "실행 파일 · 기준값 목록 · 보조 자료 사본" : s.fail ? "실패 · 배포 중단" : "통과"}
                </span>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
