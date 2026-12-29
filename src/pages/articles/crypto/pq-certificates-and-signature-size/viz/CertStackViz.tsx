import { useState } from "react";
import ChoiceButtons from "@/components/viz/ChoiceButtons";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: bytes(인증서 사슬이 시작 규칙에 부딪히는 곳). 서명 5개와 공개키 2개가 쌓이는 순서와 길이를 한 축에 나란히 그린다.
 * 크기는 본문과 같다: Ed25519 서명 64·키 32, ML-DSA-44 2,420·1,312, ML-DSA-65 3,309·1,952(RFC 9881 표).
 * 한도: QUIC 첫 응답 3 × 1,200 = 3,600, TCP 초기 창 10 × 1,460 = 14,600(모두 본문 가정).
 */
const W = 320;
const X0 = 6;
const AXIS_MAX = 21000;
const QUIC = 3600;
const TCP = 14600;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const RED = "#dc2626";

interface Algo {
  name: string;
  sig: number;
  key: number;
}
const ALGOS: readonly Algo[] = [
  { name: "Ed25519", sig: 64, key: 32 },
  { name: "ML-DSA-44", sig: 2420, key: 1312 },
  { name: "ML-DSA-65", sig: 3309, key: 1952 },
];

const STEPS = [
  { value: 1, label: "리프 인증서", add: ["sig", "key"] },
  { value: 2, label: "+ 중간 인증서", add: ["sig", "key"] },
  { value: 3, label: "+ 로그 증거 2", add: ["sig", "sig"] },
  { value: 4, label: "+ 핸드셰이크 서명", add: ["sig"] },
] as const;

function segments(algo: Algo, step: number): { kind: "sig" | "key"; len: number }[] {
  const out: { kind: "sig" | "key"; len: number }[] = [];
  for (const s of STEPS) {
    if (s.value > step) break;
    for (const kind of s.add) out.push({ kind, len: kind === "sig" ? algo.sig : algo.key });
  }
  return out;
}

const fmt = (n: number) => n.toLocaleString("en-US");
const px = (bytes: number) => ((W - 2 * X0) * bytes) / AXIS_MAX;

export default function CertStackViz() {
  const [step, setStep] = useState<number>(1);
  const rows = ALGOS.map((a) => {
    const segs = segments(a, step);
    return { algo: a, segs, total: segs.reduce((n, s) => n + s.len, 0) };
  });
  const big = rows[1].total;
  const note =
    big > TCP
      ? `ML-DSA-44는 ${fmt(big)}바이트로 TCP 초기 창 ${fmt(TCP)}를 ${fmt(big - TCP)}바이트 넘고, QUIC 첫 응답 한도 ${fmt(QUIC)}의 ${(big / QUIC).toFixed(1)}배다.`
      : big > QUIC
        ? `ML-DSA-44는 ${fmt(big)}바이트로 QUIC 첫 응답 한도 ${fmt(QUIC)}를 ${fmt(big - QUIC)}바이트 넘지만 TCP 초기 창 ${fmt(TCP)}보다는 작다.`
        : `ML-DSA-44는 ${fmt(big)}바이트로 두 한도 안에 들어간다.`;

  return (
    <VizFrame
      eyebrow="첫 전송 한도와 비교"
      title="어떤 서명을 더할 때 첫 전송 한도를 넘을까?"
      description="버튼으로 어디까지 더할지 고른다. 세 경우를 같은 눈금으로 그려서 Ed25519의 막대가 아주 짧다."
    >
      <div className="space-y-3">
        <ChoiceButtons options={STEPS} value={step} onChange={setStep} ariaLabel="전송량에 더할 항목" />
        <svg viewBox={`0 0 ${W} 200`} className="mx-auto h-auto w-full max-w-[520px] text-foreground" role="img" aria-label="Ed25519, ML-DSA-44, ML-DSA-65의 인증서 사슬 바이트 누적 막대와 QUIC·TCP 한도">
          <line x1={X0 + px(QUIC)} y1={26} x2={X0 + px(QUIC)} y2={192} stroke={RED} strokeWidth={1} strokeDasharray="3 3" />
          <line x1={X0 + px(TCP)} y1={26} x2={X0 + px(TCP)} y2={192} stroke={RED} strokeWidth={1} strokeDasharray="3 3" />
          <text x={X0 + px(QUIC)} y={14} textAnchor="middle" fontSize={11} fill={RED}>QUIC 3,600</text>
          <text x={X0 + px(TCP)} y={14} textAnchor="middle" fontSize={11} fill={RED}>TCP 14,600</text>
          {rows.map((row, i) => {
            const y = 56 + i * 52;
            let x = X0;
            return (
              <g key={row.algo.name}>
                <text x={X0} y={y - 8} fontSize={12} fontWeight={700} fill="currentColor">{row.algo.name}</text>
                <text x={W - X0} y={y - 8} textAnchor="end" fontSize={12} fill="currentColor">{fmt(row.total)} B</text>
                <rect x={X0} y={y} width={W - 2 * X0} height={22} rx={3} fill="currentColor" fillOpacity={0.06} />
                {row.segs.map((seg, j) => {
                  const w = px(seg.len);
                  const rect = <rect key={j} x={x} y={y} width={Math.max(w, 0.8)} height={22} fill={seg.kind === "sig" ? BLUE : AMBER} stroke="#ffffff" strokeWidth={0.5} />;
                  x += w;
                  return rect;
                })}
              </g>
            );
          })}
        </svg>
        <p className="min-h-[3.5rem] text-sm leading-6 text-muted-foreground" aria-live="polite">{note}</p>
        <p className="text-xs leading-5 text-muted-foreground">파랑은 서명, 주황은 공개키다. 이름과 확장은 뺐다. QUIC은 주소 확인 전 받은 양이 1,200바이트, TCP는 MSS가 1,460바이트이고 초기 창이 10세그먼트라고 가정한다.</p>
      </div>
    </VizFrame>
  );
}
