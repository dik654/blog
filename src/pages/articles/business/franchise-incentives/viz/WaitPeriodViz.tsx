import SceneShell from "./SceneShell";

/**
 * 본문 대응: #comparison — 가맹사업법 제7조 제3항·제11조 제1항의 14일(자문 시 7일). 가맹금 예치(제6조의5)는 EscrowViz가 맡는다.
 * 칸 하나는 기간 하루의 길이이며, 초일 계산 방식을 본문이 정하지 않아 허용되는 첫 날짜는 적지 않는다.
 */
const SCENES = [
  { label: "문서를 받은 날부터 기다립니다", summary: "정보공개서: 14일", days: 14, second: false, blocked: false, note: "등록된 정보공개서와 인근 가맹점 현황 문서를 받은 날이 11월 2일(가정)입니다. 14일이 지나기 전에는 본부가 가맹금을 받거나 계약을 맺을 수 없습니다." },
  { label: "바로 다음 날 계약금을 받으면", summary: "11월 3일 → 금지에 걸립니다", days: 14, second: false, blocked: true, note: "표시한 칸이 그다음 날입니다. 첫날을 어떻게 세든 14일 안쪽입니다. 계약을 서두르자는 말보다 이 기간이 먼저입니다." },
  { label: "자문을 받은 경우", summary: "14일 → 7일", days: 7, second: false, blocked: false, note: "변호사나 가맹거래사(같은 법 제27조의 자격을 갖춘 가맹사업 자문인)의 자문을 받았다면 기간이 7일로 줄어듭니다." },
  { label: "계약서 문서에도 같은 기간", summary: "계약서 내용 문서: 14일(자문 시 7일)", days: 14, second: true, blocked: false, note: "가맹계약서 내용을 담은 문서에도 같은 기간이 적용됩니다. 그림은 두 문서를 같은 날 받았다고 놓은 가정이며, 어떤 날짜부터 허용되는지까지 계산해 적지는 않았습니다." },
] as const;

function DayStrip({ label, days, blocked, dim }: { label: string; days: number; blocked: boolean; dim: boolean }) {
  return (
    <div className={dim ? "opacity-30" : ""}>
      <p className="text-xs font-semibold">{label}</p>
      <div className="mt-1 grid gap-[2px]" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
        {Array.from({ length: 14 }, (_, index) => {
          const on = index < days;
          const stop = blocked && index === 0;
          return (
            <div
              key={index}
              className={`flex h-6 items-center justify-center rounded-sm border text-[11px] font-bold ${on ? "" : "border-dashed border-border"}`}
              style={on ? { backgroundColor: stop ? "#dc2626" : "#fde68a", borderColor: stop ? "#dc2626" : "#d97706", color: stop ? "#ffffff" : "#92400e" } : undefined}
            >
              {stop ? "✕" : ""}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function WaitPeriodViz() {
  return (
    <SceneShell
      eyebrow="서명 전의 순서"
      title="서명 전에는 정해진 기간을 기다립니다"
      description="칸 하나가 기간의 하루입니다. 날짜는 본문의 가정입니다. 한국 가맹사업법 2026-10-02 시행본, 2026-10-09 확인 기준입니다."
      ariaLabel="문서 제공 뒤 14일 또는 자문 시 7일의 대기 기간"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <DayStrip label="정보공개서·인근 가맹점 현황 문서" days={scene.days} blocked={scene.blocked} dim={false} />
            <DayStrip label="가맹계약서 내용 문서" days={scene.days} blocked={false} dim={!scene.second} />
          </div>
        );
      }}
    />
  );
}
