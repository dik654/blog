import SceneShell from "./SceneShell";

/**
 * 본문 대응: #profiler-states — 명령을 내지 못한 warp를 네 갈래로 나눈다.
 * 후보였으나 밀림(not selected) / 입력 대기(long·short scoreboard, wait) / pipe 대기(math pipe throttle) / 별도 원인.
 */
const BRANCHES = [
  { head: "명령을 낼 수 있었음", sub: "다른 워프가 선택됨", leaves: [{ name: "Not selected", def: "후보였지만 이번 클록에 밀림" }] },
  {
    head: "입력 결과를 기다림",
    sub: "앞 결과에 대한 의존",
    leaves: [
      { name: "Long scoreboard", def: "L1TEX 경로의 로컬·전역·표면·텍스처 연산 결과" },
      { name: "Short scoreboard", def: "L1TEX가 아닌 MIO 연산. 공유 메모리가 흔한 원인이나 다른 명령도 포함될 수 있음" },
      { name: "Wait", def: "고정 지연을 가진 실행 의존과 연결" },
    ],
  },
  { head: "실행 경로를 기다림", sub: "입력은 모두 와도", leaves: [{ name: "Math pipe throttle", def: "해당 경로가 사용 가능해지기를 기다림" }] },
  { head: "그 밖의 별도 원인", sub: "위 갈래와 따로 읽음", leaves: [{ name: "Barrier 대기", def: "동기화 지점에서 기다림" }, { name: "명령 공급", def: "명령을 가져오지 못한 상태" }] },
] as const;

const SCENES = [
  { label: "후보였지만 미선택", summary: "클록 1의 B, C, D", note: "입력은 이미 준비됐지만 다른 워프가 선택됐다. 클록 1에 A가 선택되면서 B, C, D가 이 상태가 된다." },
  { label: "입력 대기", summary: "클록 6의 워프 네 개", note: "클록 6에는 다음 입력이 준비되지 않았다. 대기 사유 세 가지 중 어느 것인지는 모형에서 정하지 않았다. long scoreboard 비율만으로 특정 읽기의 클록 수나 HBM의 지연을 알 수 없다." },
  { label: "실행 경로 대기", summary: "입력이 와도 발행 보류", note: "모든 입력이 와도 한 실행 경로에 일이 몰리면 발행이 막힐 수 있다. 이 상태를 발행 뒤 대기열의 길이로 해석할 수는 없다." },
  { label: "그 밖의 원인", summary: "동기화와 명령 공급", note: "동기화 지점에서 기다리거나 명령을 가져오지 못한 경우도 따로 있다. 대상 GPU와 도구의 정의를 확인한다." },
] as const;

export default function StallBranchViz() {
  return (
    <SceneShell
      eyebrow="명령을 내지 못한 워프"
      title="워프가 명령을 내지 못한 이유는 무엇일까?"
      description="굵은 글자는 멈춘 이유이고 고정폭 글씨는 프로파일러에 있는 항목이다. L1TEX는 L1과 텍스처 캐시다. MIO는 메모리 입출력의 약자로 공유 메모리와 특수 수학, 동적 분기 명령 등을 맡는다."
      ariaLabel="워프가 명령을 내지 못한 네 가지 이유와 해당 프로파일러 항목"
      scenes={SCENES}
      render={(index) => (
        <div className="space-y-2">
          {BRANCHES.map((branch, row) => {
            const on = row === index;
            return (
              <div key={branch.head} className={`grid gap-x-3 gap-y-1 rounded-lg border p-3 sm:grid-cols-[10.5rem_minmax(0,1fr)] ${on ? "border-primary bg-primary/10" : "border-border/60 opacity-60"}`}>
                <div>
                  <p className={`text-sm ${on ? "font-bold" : "font-semibold"}`}>{on ? "▶ " : ""}{branch.head}</p>
                  {on && <p className="text-xs leading-5 text-muted-foreground">{branch.sub}</p>}
                </div>
                {on ? (
                  <ul className="space-y-1">
                    {branch.leaves.map((leaf) => (
                      <li key={leaf.name} className="text-xs leading-5">
                        <span className="font-mono font-bold">{leaf.name}</span>
                        <span className="text-muted-foreground"> · {leaf.def}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-mono text-xs leading-5">{branch.leaves.map((leaf) => leaf.name).join(" · ")}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    />
  );
}
