import HeliosSceneShell from "./HeliosSceneShell";

/**
 * 본문 대응: #validation-boundary — 검증 함수가 확인하는 순서와 실패 시 즉시 종료, 성공 시 Ok(()) 반환.
 * 관문 순서는 본문 문장 그대로다. 실패 위치(확정 기록의 경로)와 participation bit 8칸은 설명용 가정이다.
 */
const GATES = [
  "참여자가 0명보다 많은가?",
  "실행 증명",
  "시간 순서",
  "위원회 기간",
  "확정 기록의 경로",
  "다음 위원회 경로",
  "참여자 공개 키와 BLS 서명",
] as const;
const GATE_COUNT = GATES.length;

/** 예시 participation bit 8칸(가정). 1인 칸의 public key만 모은다. */
const PARTICIPATION: readonly number[] = [1, 1, 0, 1, 1, 0, 1, 1];

type GateState = "wait" | "pass" | "fail" | "check" | "skip";

const SCENES = [
  {
    label: "일곱 가지를 차례로",
    summary: "앞에서부터 하나씩",
    passed: 0,
    fail: -1,
    checking: -1,
    note: "검증 함수는 GenericUpdate 하나를 받아 위에서 아래로 확인한다. 아직 검사를 시작하지 않았다. LightClientStore는 그대로다.",
  },
  {
    label: "중간에서 하나가 틀리면",
    summary: "확정 기록의 경로 실패 → 오류",
    passed: 4,
    fail: 4,
    checking: -1,
    note: "확정 기록의 루트가 맞지 않는다고 가정하자. 즉시 오류를 돌려준다. 다음 위원회 경로와 서명은 확인하지 않으며 검증된 후보도 남지 않는다.",
  },
  {
    label: "마지막 서명 검사",
    summary: "참여 비트가 1인 키만 모아 확인",
    passed: 6,
    fail: -1,
    checking: 6,
    note: "U1422의 서명 슬롯은 위원회 기간 1,422에 속한다. 참여 비트가 1인 위원들의 공개 키만 모은다. 서명 슬롯에서 1을 뺀 슬롯이 일렉트라 구간이면 포크 버전은 0x05000000이다. 이 버전과 최초 검증인 집합의 루트를 반영한 도메인에서 집계 서명을 확인한다.",
  },
  {
    label: "모두 통과",
    summary: "Ok(()) → 이 update가 후보",
    passed: 7,
    fail: -1,
    checking: -1,
    note: "일곱 묶음의 검사를 통과하면 함수는 Ok(())를 돌려준다. 입력으로 받은 GenericUpdate가 검증된 후보다. LightClientStore는 읽기 전용이므로 잠정 헤더와 확정 헤더, 위원회를 바꿀지는 다음 단계에서 정한다.",
  },
] as const;

const STYLE: Record<GateState, { mark: string; text: string; box: string }> = {
  wait: { mark: "대기", text: "text-muted-foreground", box: "border-border" },
  pass: { mark: "통과", text: "text-[#16a34a]", box: "border-border" },
  fail: { mark: "실패", text: "text-[#dc2626]", box: "border-[#dc2626]" },
  check: { mark: "확인 중", text: "text-[#2563eb]", box: "border-[#2563eb]" },
  skip: { mark: "안 함", text: "text-muted-foreground/60", box: "border-dashed border-border" },
};

export default function VerifyGatesViz() {
  return (
    <HeliosSceneShell
      eyebrow="verify 순서"
      title="모두 맞아도 검증 함수는 저장 상태를 바꾸지 않는다"
      description="위에서 한 줄씩 검사한다. 다른 칸에서는 서명에 쓸 공개 키와 검사 결과, 저장 상태를 확인할 수 있다."
      note="실패할 항목과 참여 비트 8칸은 예로 들었다. 실제 위원회 크기나 U1422의 실제 참여 기록을 나타내지 않는다."
      ariaLabel="일곱 묶음의 검사에서 실패하면 중단하고 모두 통과하면 검증된 후보가 남는다"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const states = GATES.map((_, index): GateState => {
          if (index === scene.fail) return "fail";
          if (index === scene.checking) return "check";
          if (index < scene.passed) return "pass";
          if (scene.fail >= 0 && index > scene.fail) return "skip";
          return "wait";
        });
        const failed = scene.fail >= 0;
        const done = scene.passed === GATE_COUNT;
        const sigActive = scene.checking === 6 || done;
        const selected = PARTICIPATION.reduce<number>((sum, bit) => sum + bit, 0);
        return (
          <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <ol className="grid min-w-0 gap-1.5">
              {GATES.map((gate, index) => {
                const s = STYLE[states[index]];
                return (
                  <li key={gate} className={`flex min-w-0 items-center justify-between gap-2 rounded-lg border px-3 py-1 text-xs ${s.box}`}>
                    <span className="min-w-0 break-keep">
                      <span className="mr-2 font-mono text-muted-foreground">{index + 1}</span>
                      {gate}
                    </span>
                    <span className={`shrink-0 font-mono font-bold ${s.text}`}>{s.mark}</span>
                  </li>
                );
              })}
            </ol>
            <div className="grid min-w-0 content-start gap-3">
              <div className={`rounded-lg border px-3 py-2 text-xs ${sigActive ? "border-[#2563eb]" : "border-dashed border-border"}`}>
                <p className="font-bold text-muted-foreground">참여 비트 → 공개 키 (8칸 가정)</p>
                <div className="mt-2 grid grid-cols-8 gap-1">
                  {PARTICIPATION.map((bit, index) => (
                    <span
                      key={index}
                      className={`rounded-sm border py-1 text-center font-mono text-[11px] ${
                        sigActive && bit === 1 ? "border-[#2563eb] font-bold text-[#2563eb]" : "border-border text-muted-foreground"
                      }`}
                    >
                      {bit}
                    </span>
                  ))}
                </div>
                <p className={`mt-2 break-keep ${sigActive ? "text-foreground" : "text-muted-foreground"}`}>
                  공개 키 {selected}개와 서명 도메인(최초 루트와 포크 버전) → 집계 서명 확인
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-lg border px-3 py-2 text-xs ${failed ? "border-[#dc2626]" : done ? "border-[#16a34a]" : "border-border"}`}>
                <p className="font-bold text-muted-foreground">검증 결과</p>
                <p className={`mt-1 font-bold ${failed ? "text-[#dc2626]" : done ? "text-[#16a34a]" : "text-muted-foreground"}`}>
                  {failed ? "오류 반환 · 후보 없음" : done ? "Ok(()) · GenericUpdate가 후보" : "아직 없음"}
                </p>
              </div>
              <div className="rounded-lg border border-border px-3 py-2 text-xs">
                <p className="font-bold text-muted-foreground">LightClientStore</p>
                <p className="mt-1 font-bold">변경 없음</p>
              </div>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
