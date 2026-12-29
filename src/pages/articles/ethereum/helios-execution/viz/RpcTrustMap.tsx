const ROWS = [
  {
    method: "잔액과 논스",
    input: "계정 증명",
    anchor: "상태 루트 R",
    local: "계정 항목 반환",
    boundary: "블록 H의 계정",
  },
  {
    method: "저장값과 코드",
    input: "슬롯 증명과 바이트코드",
    anchor: "저장소 루트와 코드 해시",
    local: "값과 해시 대조",
    boundary: "블록 H의 슬롯과 코드",
  },
  {
    method: "eth_call과 estimateGas",
    input: "검증된 상태",
    anchor: "H와 환경, 포크, T와 대체 상태",
    local: "revm 실행",
    boundary: "모의실행 결과",
  },
  {
    method: "영수증과 로그",
    input: "영수증 바이트",
    anchor: "영수증 루트",
    local: "루트와 로그 포함 여부 확인",
    boundary: "검증된 블록의 영수증",
  },
  {
    method: "sendRawTransaction",
    input: "서명한 거래 바이트",
    anchor: "제출 시점에는 없음",
    local: "요청 전달과 해시 응답",
    boundary: "전파 요청에 대한 응답만",
  },
] as const;

export default function RpcTrustMap() {
  return (
    <figure
      data-viz
      className="not-prose my-8 min-w-0 overflow-hidden border-y border-border bg-background py-4 sm:py-5"
    >
      <figcaption className="px-1 sm:px-2">
        <p className="font-mono text-xs font-black tracking-[0.14em] text-primary">
          요청마다 어떤 값을 근거로 삼을까?
        </p>
        <p className="mt-2 max-w-3xl break-keep [overflow-wrap:anywhere] text-xs leading-5 text-muted-foreground">
          서버에서 받는 자료와 기준이 되는 값, 로컬에서 확인하는 일과 결론을 비교한다.
        </p>
      </figcaption>

      <div className="mt-4 hidden overflow-hidden border border-border lg:block">
        <div className="grid grid-cols-[1.05fr_1.05fr_1.1fr_1.15fr_1.2fr] bg-muted/25 font-mono text-xs font-black text-muted-foreground">
          {['요청', '받은 자료', '기준', '로컬 확인', '확인한 범위'].map((label) => (
            <div key={label} className="border-r border-border px-3 py-2 last:border-r-0">{label}</div>
          ))}
        </div>
        {ROWS.map((row, index) => (
          <div
            key={row.method}
            className={`grid grid-cols-[1.05fr_1.05fr_1.1fr_1.15fr_1.2fr] border-t border-border text-xs leading-4 ${index === ROWS.length - 1 ? "bg-amber-500/[0.035]" : "bg-background"}`}
          >
            <strong className="break-keep [overflow-wrap:anywhere] border-r border-border px-3 py-3">{row.method}</strong>
            <span className="break-keep [overflow-wrap:anywhere] border-r border-border px-3 py-3 text-muted-foreground">{row.input}</span>
            <span className="break-keep [overflow-wrap:anywhere] border-r border-border px-3 py-3">{row.anchor}</span>
            <span className="break-keep [overflow-wrap:anywhere] border-r border-border px-3 py-3 text-muted-foreground">{row.local}</span>
            <span className="break-keep [overflow-wrap:anywhere] px-3 py-3 font-semibold">{row.boundary}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 lg:hidden">
        {ROWS.map((row, index) => (
          <div key={row.method} className={`border-l-2 px-3 py-3 ${index === ROWS.length - 1 ? "border-amber-500 bg-amber-500/[0.035]" : "border-primary bg-background"}`}>
            <strong className="block break-keep [overflow-wrap:anywhere] text-xs leading-5">{row.method}</strong>
            <div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs leading-4">
              <span className="font-mono font-black text-muted-foreground">ANCHOR</span>
              <span>{row.anchor}</span>
              <span className="font-mono font-black text-muted-foreground">LOCAL</span>
              <span>{row.local}</span>
              <span className="font-mono font-black text-muted-foreground">BOUNDARY</span>
              <span className="font-semibold">{row.boundary}</span>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
