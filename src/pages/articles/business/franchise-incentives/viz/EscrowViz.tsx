import SceneShell from "./SceneShell";

/**
 * 본문 대응: #comparison — 가맹사업법 제6조의5 제1항의 가맹금 예치와 제15조의2 피해보상보험계약 등의 예외.
 * 3천만 원은 본문의 가맹비 가정이고 월매출 사례와 다른 돈이다.
 */
const SCENES = [
  { label: "돈을 낸 뒤의 원칙", summary: "가맹비 3천만 원(가정) → 예치기관", note: "점주가 내는 가맹금은 원칙적으로 본부 계좌가 아니라 대통령령으로 정한 예치기관으로 갑니다. 이 3천만 원은 앞 사례의 월매출과 다른 돈입니다." },
  { label: "예치의 예외", summary: "피해보상보험계약 등을 맺은 경우", note: "본부가 제15조의2의 가맹점사업자피해보상보험계약 등을 맺은 경우에만 예외가 됩니다." },
] as const;

export default function EscrowViz() {
  return (
    <SceneShell
      eyebrow="돈을 낸 뒤"
      title="낸 가맹금은 먼저 예치기관에 맡겨 둡니다"
      description="금액은 본문의 가정입니다. 한국 가맹사업법 2026-10-02 시행본, 2026-10-09 확인 기준입니다."
      ariaLabel="가맹금이 원칙적으로 예치기관으로 가고, 예외일 때만 본부 계좌로 가는 경로"
      scenes={SCENES}
      render={(active) => {
        const toEscrow = active === 0;
        const toHq = active === 1;
        return (
          <svg viewBox="0 0 360 96" className="mx-auto h-auto w-full max-w-[520px] text-foreground" role="img" aria-label={SCENES[active].summary}>
            <rect x={4} y={28} width={104} height={40} rx={8} fill="none" stroke="#94a3b8" />
            <text x={56} y={45} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">점주의 가맹금</text>
            <text x={56} y={60} textAnchor="middle" fontSize={11} fill="#64748b">3천만 원(가정)</text>
            <rect x={236} y={4} width={120} height={36} rx={8} fill="none" stroke={toEscrow ? "#2563eb" : "#94a3b8"} />
            <text x={296} y={27} textAnchor="middle" fontSize={12} fontWeight={700} fill={toEscrow ? "#2563eb" : "currentColor"}>예치기관</text>
            <rect x={236} y={56} width={120} height={36} rx={8} fill="none" stroke={toHq ? "#d97706" : "#94a3b8"} />
            <text x={296} y={79} textAnchor="middle" fontSize={12} fontWeight={700} fill={toHq ? "#d97706" : "currentColor"}>본부 계좌</text>
            <path d="M 108 42 L 228 24" fill="none" stroke={toEscrow ? "#2563eb" : "#94a3b8"} strokeWidth={toEscrow ? 1.25 : 1} />
            <path d="M 228 24 L 220 22 L 222 30 Z" fill={toEscrow ? "#2563eb" : "#94a3b8"} />
            <text x={160} y={24} textAnchor="middle" fontSize={11} fontWeight={700} fill={toEscrow ? "#2563eb" : "#64748b"}>원칙</text>
            <path d="M 108 56 L 228 72" fill="none" stroke={toHq ? "#d97706" : "#94a3b8"} strokeWidth={toHq ? 1.25 : 1} strokeDasharray="4 3" />
            <path d="M 228 72 L 222 66 L 220 74 Z" fill={toHq ? "#d97706" : "#94a3b8"} />
            <text x={160} y={84} textAnchor="middle" fontSize={11} fontWeight={700} fill={toHq ? "#d97706" : "#64748b"}>예외일 때만</text>
          </svg>
        );
      }}
    />
  );
}
