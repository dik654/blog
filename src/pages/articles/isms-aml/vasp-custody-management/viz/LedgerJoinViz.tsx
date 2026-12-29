import SceneShell from "./SceneShell";

/**
 * 본문 대응: #asset-liability-control 첫째 문단.
 * Liability ledger(고객별 돌려줄 수량)와 Asset inventory(주소·custodian별 자산)는 서로 다른 원장이다.
 * 둘은 stable asset ID와 cutoff time으로 맞추고, omnibus 주소 잔액을 특정 고객 소유로 바로 읽지 않는다.
 * 민지 2 BTC만 글의 숫자이고, 나머지 행과 주소 구성은 설명용 가정이다.
 */
const LIABILITIES = [
  ["민지", "2 BTC"],
  ["고객 B (가정)", "수량 생략"],
  ["고객 C (가정)", "수량 생략"],
] as const;

const ASSETS = [
  ["주소 1", "여러 고객의 자산을 함께 보관"],
  ["주소 2", "키 사용 권한과 버전 기록"],
  ["외부 수탁", "수탁자와 거래 확정 기준 기록"],
] as const;

const SCENES = [
  {
    label: "고객별 장부",
    summary: "민지에게 돌려줄 수량은 2 BTC",
    note: "고객별로 입금과 거래, 수수료와 출금을 기록해 사업자가 돌려줘야 할 수량을 계산한다. 민지가 2 BTC를 맡긴 뒤 거래가 없었다면 장부에는 2 BTC가 남는다.",
  },
  {
    label: "보관 목록",
    summary: "주소와 수탁자별 기록",
    note: "이번에는 자산이 있는 곳을 기준으로 목록을 만든다. 네트워크와 주소, 수탁자, 키 사용 권한과 자산을 옮긴 기록을 확인한다.",
  },
  {
    label: "같은 시점의 같은 자산",
    summary: "기준 시각 T에 기록한 BTC끼리 비교",
    note: "고객 장부와 보관 목록에서 자산 종류와 기준 시각을 맞춘다. 그사이 자산이 이동했다면 어느 시점의 어느 장소에 포함했는지 확인한다.",
  },
  {
    label: "여러 명이 함께 쓰는 주소",
    summary: "주소 잔액으로 고객 몫을 정할 수 없다",
    note: "주소 1에는 여러 고객이 맡긴 자산이 섞여 있다. 고객별로 얼마가 남았는지 보려면 각각의 입출금과 거래를 기록한 장부가 필요하다.",
  },
] as const;

function Panel({ title, rows, lit, dim }: { title: string; rows: readonly (readonly [string, string])[]; lit: boolean; dim: boolean }) {
  return (
    <div className={`min-w-0 rounded-lg border p-3 ${lit ? "border-primary" : "border-border"} ${dim ? "opacity-40" : ""}`}>
      <p className="text-xs font-bold text-primary">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {rows.map(([name, value]) => (
          <li key={name} className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 rounded-md border border-border bg-background px-2 py-1.5 text-xs leading-5">
            <span className="font-semibold">{name}</span>
            <span className="text-muted-foreground">{value}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] leading-4 text-muted-foreground">모든 기록의 자산은 BTC, 기준 시각은 T</p>
    </div>
  );
}

export default function LedgerJoinViz() {
  return (
    <SceneShell
      eyebrow="두 원장"
      title="민지의 잔액은 어느 장부에서 찾을까?"
      description="고객별 장부와 자산을 보관한 곳의 목록을 대조한다. 민지 외의 고객과 보관 장소는 예시로 넣었다."
      ariaLabel="같은 시점의 BTC를 비교한 뒤 여러 고객이 함께 쓰는 주소의 잔액과 민지의 몫을 구분한다"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_6.5rem_minmax(0,1fr)] sm:items-center">
            <Panel title="고객에게 돌려줄 수량" rows={LIABILITIES} lit={active === 0} dim={active === 1} />
            <div className={`rounded-md border px-2 py-2 text-center text-[11px] leading-4 ${active === 2 ? "border-primary font-bold text-primary" : active === 3 ? "border-dashed border-red-600 text-red-700 dark:text-red-400" : "border-dashed border-border text-muted-foreground"}`}>
              {active === 3 ? "주소 1에는 여러 고객의 몫이 있다" : active === 2 ? "시각 T의 BTC끼리 대조" : "아직 맞추지 않음"}
            </div>
            <Panel title="보관한 곳" rows={ASSETS} lit={active === 1 || active === 3} dim={active === 0} />
          </div>
        </div>
      )}
    />
  );
}
