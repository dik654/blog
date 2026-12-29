import SceneShell from "./SceneShell";

/**
 * 본문 대응: #derivation-heads — sequencer가 먼저 보인 block 120을 op-node가 L1에서 다시 만들고,
 * op-reth가 parent 119 위에서 실행해 payload·receipt·state root를 기준 node와 비교한다. 다르면 safe head를 전진시키지 않는다.
 */
const ROWS = [
  { who: "시퀀서", input: "거래 T", output: "블록 120 먼저 배포" },
  { who: "op-node", input: "L1 데이터 · 프레임 · 롤업 규칙", output: "페이로드 P120" },
  { who: "op-reth", input: "직전 상태 S119 · P120", output: "영수증과 상태 루트" },
  { who: "기준 노드와 비교", input: "같은 L1에서 얻은 페이로드, 영수증, 상태 루트", output: "같으면 safe 전진" },
] as const;

const SCENES = [
  { label: "먼저 보인 블록", summary: "unsafe · 교체될 수 있음", note: "사용자에게 빨리 보이는 블록이다. 아직 다른 갈래로 바뀔 수 있는 이 위치가 unsafe 헤드다." },
  { label: "L1 입력으로 재구성", summary: "순서와 규칙을 해석", note: "op-node가 L1 블록, 영수증, 비콘 데이터와 거래 묶음의 프레임(L2 거래 조각)을 롤업 규칙대로 읽어 페이로드를 만든다." },
  { label: "EVM으로 실행한다", summary: "S119 + P120 → S120", note: "op-reth가 직전 상태에서 EVM으로 페이로드를 실행한다. 영수증은 실행 결과를 기록하고 상태 루트는 실행 뒤 상태를 해시값으로 나타낸다." },
  { label: "결과가 같을 때만 전진한다", summary: "다르면 safe 전진 금지", note: "safe 헤드는 L1 거래 묶음에서 재구성한 위치다. 세 값 중 하나라도 기준 노드와 다르면 이 위치를 앞당기지 않는다." },
] as const;

export default function DerivationPathViz() {
  return (
    <SceneShell
      eyebrow="같은 block으로 가는 두 길"
      title="블록 120을 L1 입력에서 다시 만들어 맞춰 본다"
      description="한 칸이 한 단계다. 굵은 이름은 처리 주체를 나타낸다. 화살표 뒤가 결과이고 아랫줄이 입력이다."
      ariaLabel="시퀀서, op-node, op-reth, 기준 노드와 비교로 이어지는 block 120 재현 단계"
      scenes={SCENES}
      render={(active) => (
        <div className="space-y-1.5">
          {ROWS.map((row, index) => {
            const lit = index === active;
            const done = index < active;
            return (
              <div key={row.who}>
                {index === 1 && <p className="mb-1 text-xs text-muted-foreground">┄ L1 입력에서 다시 만드는 길</p>}
                <div className={`rounded border px-2 py-1 text-sm leading-5 ${lit ? "border-primary bg-background" : "border-border/50"} ${lit || done ? "" : "opacity-40"}`}>
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <strong className={lit ? "text-primary" : ""}>{row.who}</strong>
                    <span aria-hidden="true" className="text-muted-foreground">→</span>
                    <span className="font-semibold">{row.output}</span>
                  </p>
                  <p className="mt-0.5 break-keep text-xs text-muted-foreground">입력: {row.input}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    />
  );
}
