import SceneShell from "./SceneShell";

/**
 * #dynamic-schema-cache에서 토크나이저만 달라져도 H=0이 되는 예를 든다.
 * 토큰 번호 17과 42, 각 번호가 가리키는 글자와 현재 상태는 가정이다.
 */
type Row = { id: number; text: string };

const T1: readonly Row[] = [
  { id: 17, text: "\"" },
  { id: 42, text: "}" },
];
const T2: readonly Row[] = [
  { id: 17, text: "}" },
  { id: 42, text: "\"" },
];
const ALLOWED_TEXT = "\"";

const SCENES = [
  {
    label: "처음 표를 만들 때",
    summary: "T₁에서 17번 허용",
    note: "토크나이저는 글자 조각마다 번호를 붙인다. 전이표와 마스크에는 글자를 적지 않고 이 번호를 쓴다. T₁에서 문자열을 여는 큰따옴표가 17번이라면 이 자리에는 17번만 허용한다(가정).",
  },
  {
    label: "같은 표를 쓸 때",
    summary: "세 조건 일치 → H=1",
    note: "스키마와 토크나이저, 엔진 버전이 모두 같다. 17번은 여전히 큰따옴표를 가리키니 표를 다시 컴파일할 필요가 없다.",
  },
  {
    label: "토크나이저만 바꾸면?",
    summary: "옛 표를 쓰면 } 통과",
    note: "T₂에서는 17번이 닫는 중괄호를 가리킨다(가정). 스키마가 같다는 이유로 옛 표를 쓰면 문자열을 열어야 할 자리에 닫는 중괄호가 들어간다.",
  },
  {
    label: "T₂로 표를 다시 만들면",
    summary: "H=0 → 새 표에서 42번 허용",
    note: "토크나이저 버전을 비교하면 옛 표를 걸러 낼 수 있다. T₂로 다시 컴파일하면 큰따옴표인 42번만 허용한다. 문법을 만들고 읽는 방식도 달라질 수 있어 엔진 버전까지 확인한다.",
  },
] as const;

function Table({ title, rows, allowedId, wrong, dim, blank = false }: { title: string; rows: readonly Row[]; allowedId: number; wrong: boolean; dim: boolean; blank?: boolean }) {
  return (
    <div className={`min-w-0 rounded-lg border px-3 py-2 ${dim ? "border-dashed border-border/60 opacity-50" : wrong ? "border-red-600" : "border-border"}`}>
      <p className="text-sm font-semibold">{title}</p>
      <div className="mt-1.5 grid grid-cols-[auto_auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
        <span className="text-xs text-muted-foreground">번호</span>
        <span className="text-xs text-muted-foreground">글자</span>
        <span className="text-xs text-muted-foreground">마스크</span>
        {rows.map((row) => {
          const allowed = row.id === allowedId;
          const bad = allowed && row.text !== ALLOWED_TEXT;
          return (
            <div key={row.id} className="contents">
              <span>{blank ? "·" : row.id}</span>
              <span className="font-bold">{blank ? "·" : row.text}</span>
              <span className={allowed ? (bad ? "font-bold text-red-700 dark:text-red-400" : "font-bold text-emerald-700 dark:text-emerald-400") : "text-muted-foreground"}>
                {blank ? "·" : allowed ? (bad ? "잘못 허용" : "허용") : "막음"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TokenizerMismatchViz() {
  return (
    <SceneShell
      eyebrow="전이표를 다시 쓸 조건"
      title="큰따옴표를 쓰려면 17번과 42번 중 무엇을 골라야 할까?"
      description="지금은 문자열을 여는 큰따옴표만 쓸 수 있다. 17번과 42번이 가리키는 글자는 예로 든 값이다(가정)."
      ariaLabel="토크나이저가 바뀌면 17번이 가리키는 글자와 허용할 번호가 어떻게 바뀌는지 보여 주는 표"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <div className="mb-3 grid grid-cols-3 gap-1 text-center text-xs leading-5 sm:gap-2 sm:text-sm">
            {[
              { k: "스키마", same: true },
              { k: "토크나이저", same: active !== 2 && active !== 3 },
              { k: "엔진", same: true },
            ].map((item) => (
              <div
                key={item.k}
                className={`min-w-0 rounded-md border px-0.5 py-1.5 ${active === 0 ? "border-border" : item.same ? "border-emerald-600" : "border-red-600"}`}
              >
                <p className="text-muted-foreground">{item.k}</p>
                <p className="font-mono font-bold">{active === 0 ? "기록" : item.same ? "같음 1" : "다름 0"}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Table
              title={active >= 2 ? "T₂에서 옛 표를 쓴 경우" : "T₁로 만든 표"}
              rows={active >= 2 ? T2 : T1}
              allowedId={17}
              wrong={active === 2}
              dim={active === 3}
            />
            <Table
              title={active === 3 ? "T₂로 새로 만든 표" : "새 표를 만들기 전"}
              rows={T2}
              allowedId={42}
              wrong={false}
              dim={active !== 3}
              blank={active !== 3}
            />
          </div>
        </div>
      )}
    />
  );
}
