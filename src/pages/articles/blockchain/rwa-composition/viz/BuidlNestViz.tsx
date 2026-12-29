import SceneShell from "./SceneShell";

/**
 * 본문 대응: #source — 2024-03-20 출시 발표 기준. 투자자가 쥔 것은 펀드 지분, 펀드가 현금·미국 국채·환매조건부채권을 보유.
 * 운용 BlackRock Financial Management, 수탁·관리 BNY Mellon, 토큰화·명의개서 Securitize.
 */
const SCENES = [
  { label: "무엇을 쥐었나", summary: "토큰 = 펀드 지분", note: "지갑의 토큰은 펀드 지분을 나타낸다. 개별 국채는 펀드가 가진 자산이다. 투자자가 어떤 권리를 갖는지는 지분 발행 문서에서 확인한다." },
  { label: "누가 맡나", summary: "운용 · 수탁 · 명의개서", note: "2절에서 본 운용과 보관, 보유자 기록은 기관별로 나누어 맡았다." },
  { label: "1달러 목표의 뜻", summary: "목표 가치 ≠ 원금 보장", note: "발표는 1달러를 안정적으로 유지한다는 목표와 일별 수익을 매달 토큰으로 더 지급하는 방식을 설명한다. 가상 펀드의 1.02와는 사례가 다르며 목표 가치가 원금 보장을 뜻하지도 않는다." },
  { label: "누가 옮길 수 있나", summary: "사전 승인 투자자 간", note: "발표에는 사전 승인 투자자 간 이전과 Rule 506(c), Investment Company Act 3(c)(7)에 따른 발행 구조가 나온다. 최소 투자액 500만 달러는 출시 조건이므로 현재 모든 종류의 지분에 그대로 적용하지 않는다." },
] as const;

function Tag({ who, role, on }: { who: string; role: string; on: boolean }) {
  return (
    <p className={`rounded-md border px-2 py-0.5 text-xs leading-5 ${on ? "border-primary bg-primary/5" : "border-border/40 text-muted-foreground/60"}`}>
      <span className="font-bold">{role}</span> <span className="break-words">{who}</span>
    </p>
  );
}

export default function BuidlNestViz() {
  return (
    <SceneShell
      eyebrow="BUIDL 출시 발표 기준"
      title="투자자는 펀드 지분을 갖고 펀드는 국채 등을 보유한다"
      description="2024-03-20 출시 발표를 기준으로 그렸다. 원고에서 자료를 확인한 날은 2026-10-04다. 현재 청약 조건은 최신 발행 문서로 확인해야 한다."
      ariaLabel="BUIDL 토큰, 펀드, 기초 자산의 중첩 구조와 역할"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <div className={`rounded-xl border p-2.5 ${active === 0 || active === 2 || active === 3 ? "border-primary" : "border-border"}`}>
            <p className="text-xs font-bold">투자자 지갑의 토큰 = 펀드 지분</p>
            <p className="mt-1 min-h-10 text-xs leading-5 text-muted-foreground">
              {active === 3 ? "사전 승인 투자자끼리 이전 · 출시 당시 최소 500만 달러" : active === 2 ? "목표 1달러 · 수익은 일별 발생, 월별 추가 토큰" : "지갑에는 펀드 지분이 표시된다"}
            </p>
            <div className={`mt-2 rounded-xl border p-2.5 ${active === 0 ? "border-primary" : "border-border"}`}>
              <p className="text-xs font-bold">펀드</p>
              <div className={`mt-2 rounded-xl border p-2.5 ${active === 0 ? "border-primary bg-primary/5" : "border-border"}`}>
                <p className="text-xs font-bold">펀드가 보유한 자산</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">현금 · 미국 국채 · 환매조건부채권(나중에 되사고 되파는 조건을 붙여 거래하는 채권)</p>
              </div>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-1 gap-1">
            <Tag role="운용" who="BlackRock Financial Management" on={active === 1} />
            <Tag role="수탁·관리" who="BNY Mellon" on={active === 1} />
            <Tag role="토큰화·명의개서" who="Securitize" on={active === 1} />
          </div>
        </div>
      )}
    />
  );
}
