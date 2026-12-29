import SceneShell from "./SceneShell";

/**
 * 본문 대응: #deletion-derived-data 첫 문단 — 요청·deadline event → manifest → idempotent command → typed receipt.
 * 사본 목록은 글 첫머리의 가정(원본 DB·검색 index·analytics table·feature store·backup·support export)입니다.
 * 각 사본에 붙인 receipt 값은 receipt 종류를 보이려는 가정입니다.
 */
type Receipt = "deleted" | "not found" | "held" | "failed" | "backup";

const ARTIFACTS = ["원본", "검색 색인", "분석용 표", "특성 저장소", "백업", "상담용 파일"] as const;
const RECEIPTS: readonly Receipt[] = ["deleted", "deleted", "failed", "not found", "backup", "held"];

const SCENES = [
  {
    label: "대상 확인",
    summary: "삭제 요청이나 기한 도래",
    note: "요청을 접수하거나 보유 기한이 되면 파기해야 하는 자료를 가린다. 아직 사본이 어디에 있는지는 확인하지 않은 단계다.",
  },
  {
    label: "저장 위치 목록",
    summary: "원본을 포함해 여섯 곳",
    note: "원본을 따라가며 생긴 자료를 모아 목록을 만든다. 이 예에서는 검색 색인과 분석용 표, 특성 저장소, 백업, 상담용 파일까지 확인한다.",
  },
  {
    label: "처리 요청",
    summary: "여섯 곳의 자료에 같은 번호를 붙인다",
    note: "같은 요청을 여러 번 보내도 결과는 같아야 한다. 이미 지운 자료라면 그 사실을 확인한다. 별도 보존이 필요한 항목은 일반 삭제 대상과 구분한다.",
  },
  {
    label: "결과 대조",
    summary: "처리 결과를 위치별로 확인한다",
    note: "분석용 표를 지우는 데 실패했고 백업은 따로 처리해야 한다. 대상을 찾지 못한 곳도 조회 조건을 확인해야 한다. 각각 어떤 조치가 남았는지 기록한다.",
  },
  {
    label: "원본만 조회한 경우",
    summary: "한 곳을 조회해도 나머지 다섯 곳은 모른다",
    note: "원본을 조회했을 때 404 응답이 왔다. 검색 조건이나 조회 권한 때문일 수도 있어 응답만으로는 파기를 확인할 수 없다. 삭제에 실패한 곳과 따로 보존하는 파일, 백업도 확인한다.",
  },
] as const;

const LABEL: Record<Receipt, string> = {
  deleted: "삭제 완료",
  "not found": "대상 없음",
  held: "별도 보존",
  failed: "실패",
  backup: "별도 절차",
};
const TONE: Record<Receipt, string> = {
  deleted: "text-emerald-700 dark:text-emerald-400",
  "not found": "text-amber-700 dark:text-amber-400",
  held: "text-amber-700 dark:text-amber-400",
  failed: "text-red-700 dark:text-red-400",
  backup: "text-amber-700 dark:text-amber-400",
};
const MARK: Record<Receipt, string> = { deleted: "●", "not found": "◐", held: "◐", failed: "✕", backup: "◐" };

export default function DeletionFanoutViz() {
  return (
    <SceneShell
      eyebrow="파기 결과 대조"
      title="한 사람의 자료가 남은 여섯 곳을 살핀다"
      description="이력서를 저장한 곳과 가공한 곳을 함께 본다. 검은 원은 완료, 반원은 확인이 필요한 곳, 가위표는 실패한 곳이다."
      ariaLabel="삭제 요청을 받은 뒤 여섯 곳의 처리 결과를 모아 확인하는 과정"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <div className={`mx-auto max-w-sm rounded-lg border px-3 py-2 text-center text-xs sm:text-sm ${active === 0 ? "border-primary bg-primary/[0.06]" : "border-border bg-background"}`}>
            <p className="font-semibold">파기 대상 확인</p>
            <p className="text-muted-foreground">요청 접수 또는 기한 도래</p>
          </div>
          <p className="my-1.5 text-center text-xs text-muted-foreground" aria-hidden>{active >= 3 ? "↑ 처리 결과" : active >= 1 ? "↓ 저장 위치" : "·"}</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ARTIFACTS.map((name, index) => {
              const shown = active >= 1;
              const focusPrimary = active === 4;
              const receipt = RECEIPTS[index];
              const dim = focusPrimary && index !== 0;
              return (
                <div
                  key={name}
                  className={`min-w-0 rounded-lg border px-3 py-2 text-xs transition-opacity sm:text-sm ${shown ? "border-border bg-background" : "border-dashed border-border/50"} ${dim ? "opacity-60" : ""}`}
                >
                  <p className={`break-keep font-semibold ${shown ? "" : "text-muted-foreground/50"}`}>{shown ? name : "?"}</p>
                  <p className="mt-0.5 break-keep font-mono text-[11px] sm:text-xs">
                    {active < 2 ? (
                      <span className="text-muted-foreground">{shown ? "사본 있음" : "아직 모름"}</span>
                    ) : active === 2 ? (
                      <span className="text-primary">→ 처리 요청</span>
                    ) : focusPrimary && index === 0 ? (
                      <span className={TONE["not found"]}>◐ 404 응답</span>
                    ) : (
                      <span className={TONE[receipt]}>{MARK[receipt]} {LABEL[receipt]}</span>
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    />
  );
}
