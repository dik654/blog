import SceneShell from "./SceneShell";

/**
 * 본문 대응: #node-envelope — 여섯 입력을 묶은 G를 두 node가 비교한다. 하나라도 다르면 새 generation.
 * 값 91342, op-node v1.19.5, op-reth v2.3.3은 본문. G₁·G₂는 실제 digest가 아닌 설명용 이름.
 */
const ROWS = [
  { key: "chain", name: "chain ID", base: "91342", other: "91342" },
  { key: "genesis", name: "genesis(시작 상태)", base: "같은 파일", other: "같은 파일" },
  { key: "rollup", name: "롤업 설정", base: "기준 규칙", other: "다른 규칙" },
  { key: "l1", name: "L1 원천", base: "Sepolia", other: "Sepolia" },
  { key: "node", name: "op-node", base: "v1.19.5", other: "이전 버전" },
  { key: "reth", name: "op-reth", base: "v2.3.3", other: "v2.3.3" },
] as const;

const SCENES = [
  { label: "여섯 칸이 모두 같다", summary: "G₁ = G₁ · 같은 세대", diff: "", digest: "G₁", note: "두 노드가 같은 실행 세대를 쓴다. 요약값이 같아도 L1 접속 지점이 믿을 만한 응답을 보낸다거나 실행 파일에 결함이 없다는 증거는 아니다." },
  { label: "롤업 설정만 다르다", summary: "G₁ ≠ G₂ · 새 세대", diff: "rollup", digest: "G₂", note: "체인 ID와 초기 상태가 같아도 L1 거래 묶음으로 L2 페이로드를 만드는 규칙이 다르면 새 세대다. 프로세스가 작동하는지와 체인 이름만 보고는 구분할 수 없다." },
  { label: "op-node 버전만 다르다", summary: "G₁ ≠ G₂ · 새 세대", diff: "node", digest: "G₂", note: "이전 op-node는 Glamsterdam 뒤 새 필드가 생긴 L1 헤더를 검증하지 못한다. L1 기록에서 페이로드를 재구성하는 과정이 멈추면 safe와 finalized 헤드도 전진하지 못할 수 있다." },
] as const;

export default function GenerationCompareViz() {
  return (
    <SceneShell
      eyebrow="두 node 비교"
      title="여섯 입력 중 한 칸만 달라도 실행 세대가 다르다"
      description="왼쪽은 기준 노드, 오른쪽은 비교할 노드다. G₁과 G₂는 입력에서 얻은 요약값에 설명용으로 붙인 이름이다."
      ariaLabel="두 노드에서 여섯 입력을 한 칸씩 대조해 세대별 요약값을 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="text-xs">
            <div className="grid grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1fr)] gap-x-2 gap-y-0.5">
              <span />
              <span className="font-bold">기준 node</span>
              <span className="font-bold">비교 node</span>
              {ROWS.map((row) => {
                const differs = scene.diff === row.key;
                return (
                  <div key={row.key} className="contents">
                    <span className="self-center break-keep text-muted-foreground">{row.name}</span>
                    <span className="rounded border border-border/70 bg-background px-2 py-0.5">{row.base}</span>
                    <span className={`rounded border px-2 py-0.5 ${differs ? "border-red-600 font-bold text-red-700 dark:text-red-400" : "border-border/70 bg-background"}`}>
                      {differs ? `${row.other} ≠` : row.base}
                    </span>
                  </div>
                );
              })}
              <span className="mt-1 self-center font-bold">digest G</span>
              <span className="mt-1 rounded border border-primary px-2 py-0.5 font-mono font-bold text-primary">G₁</span>
              <span className={`mt-1 rounded border px-2 py-0.5 font-mono font-bold ${scene.diff ? "border-red-600 text-red-700 dark:text-red-400" : "border-primary text-primary"}`}>{scene.digest}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
