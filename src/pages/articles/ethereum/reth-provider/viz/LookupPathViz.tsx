import SceneShell from "./SceneShell";

/**
 * 본문 대응: #overlay·#history — key 하나를 읽는 갈림길.
 * Overlay에 값 → 그 값(A = 7). Overlay에서 삭제된 account → None, DB로 내려가지 않음.
 * Overlay에 기록 없음 → history evidence 또는 현재 DB 상태(K = 5).
 * 정상 결과: NotYetWritten · InChangeset · InPlainState. 읽을 수 없음: StateAtBlockPruned · changeset 행 누락.
 */
type Node = "hit" | "deleted" | "miss" | "notYet" | "changeset" | "plain" | "pruned" | "missing";

const SCENES = [
  { label: "계정 A", summary: "바뀐 값 7", note: "계정 A는 변경분에 있는 7이 답이다. 디스크의 10을 쓰지 않는다.", path: ["hit"] },
  { label: "계정 삭제", summary: "None으로 끝", note: "계정을 지웠다고 가정하면 None이 답이다. 디스크의 예전 계정을 다시 찾지 않는다.", path: ["deleted"] },
  { label: "저장 칸 K", summary: "변경 없음 → 5", note: "저장 칸 K는 아래 두 경로 중 하나로 5를 얻는다. 어느 곳에서 나온 값인지는 이 예에서 정하지 않았다.", path: ["miss", "changeset", "plain"] },
  { label: "정리한 이력", summary: "StateAtBlockPruned", note: "필요한 이력을 이미 정리해 읽을 수 없다면 StateAtBlockPruned 오류가 난다.", path: ["miss", "pruned"] },
  { label: "변경 내역 누락", summary: "별도 오류", note: "필요한 변경 내역의 행이 없으면 별도의 오류가 난다.", path: ["miss", "missing"] },
] as const;

function Box({ id, path, title, body, tone }: { id: Node; path: readonly string[]; title: string; body?: string; tone: "ok" | "err" | "step" }) {
  const on = path.includes(id);
  const border = !on ? "border-border" : tone === "err" ? "border-red-600" : "border-blue-600";
  const head = !on ? "text-muted-foreground" : tone === "err" ? "text-red-700 dark:text-red-400" : "text-blue-700 dark:text-blue-400";
  return (
    <div className={`min-w-0 rounded-lg border bg-background px-2 py-1.5 ${border} ${on ? "" : "opacity-60"}`}>
      <strong className={`block break-keep text-[10px] [overflow-wrap:anywhere] sm:text-[11px] leading-4 ${head}`}>{title}</strong>
      {body ? <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{body}</span> : null}
    </div>
  );
}

export default function LookupPathViz() {
  return (
    <SceneShell
      eyebrow="키 하나 읽기"
      title="값을 바로 찾을 때와 이력을 더 봐야 할 때"
      description="위부터 아래로 답을 찾는다. 파란색은 값이나 None을 돌려주는 정상 경로다. 빨간색은 확인할 자료가 없는 오류다."
      note="A의 잔액 7과 K의 값 5는 예시다. 이력에서 어느 경로를 택할지에 관한 세부 조건은 생략했다."
      ariaLabel="실행 결과와 이력 또는 상태 표를 차례로 확인하며 지운 이력과 누락된 변경 내역을 오류로 구분하는 그림"
      scenes={SCENES}
      render={(active) => {
        const path: readonly string[] = SCENES[active].path;
        const missOn = path.includes("miss");
        return (
          <div className="min-w-0 space-y-1.5 sm:space-y-2">
            <strong className="block text-center text-xs">H1000의 변경분에 해당 키가 있는가?</strong>
            <div className="grid grid-cols-3 gap-2">
              <Box id="hit" path={path} tone="ok" title="값 있음 → A의 잔액 7" />
              <Box id="deleted" path={path} tone="ok" title="계정 삭제 → None" />
              <Box id="miss" path={path} tone="step" title="기록 없음 → 아래로" />
            </div>
            <p className={`text-center text-[10px] font-bold ${missOn ? "text-blue-700 dark:text-blue-400" : "text-muted-foreground/60"}`}>↓ 이력이나 현재 상태 표</p>
            <div className={`space-y-2 rounded-lg border border-dashed p-2 ${missOn ? "border-blue-600/60" : "border-border"}`}>
              <div className="grid grid-cols-3 gap-2">
                <Box id="notYet" path={path} tone="ok" title="아직 생성 전" />
                <Box id="changeset" path={path} tone="ok" title="변경 전 값" />
                <Box id="plain" path={path} tone="ok" title="현재 상태 표" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Box id="pruned" path={path} tone="err" title="정리한 이력" />
                <Box id="missing" path={path} tone="err" title="변경 내역 누락" />
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
