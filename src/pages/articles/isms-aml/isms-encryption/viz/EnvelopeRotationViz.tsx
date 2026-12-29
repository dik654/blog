import SceneShell from "./SceneShell";

/**
 * 본문 대응: #key-lifecycle 수식 C = AEAD_{K_D}(M, A), W = Wrap_{K_E}(K_D).
 * KEK만 교체 → 검증한 DEK를 새 KEK로 rewrap(C 그대로).
 * DEK compromise·crypto policy 변경 → data ciphertext까지 다시 암호화.
 * v1·v2 버전 표기는 그림을 위한 가정이다.
 */
type Box = { kd: string; ke: string; c: string; w: string; changed: readonly string[] };

const SCENES = [
  { label: "계좌번호와 자료용 키를 각각 보호한다", summary: "자료는 DEK로, DEK는 KEK로", kd: "v1", ke: "v1", c: "K_D v1", w: "K_E v1", changed: [] as string[], redo: "처음 저장한 C와 W", note: "자료용 키로 계좌번호를 암호화해 C를 만든다. 자료용 키 자체를 관리용 키로 감싼 결과가 W다. 두 키의 버전은 모두 1판으로 시작한다." },
  { label: "관리용 키만 정기 교체한다", summary: "C는 유지하고 W를 새로 만든다", kd: "v1", ke: "v2", c: "K_D v1", w: "K_E v2", changed: ["ke", "w"], redo: "다시 저장할 값은 W", note: "자료용 키가 안전하다고 확인한 정기 교체다. 관리용 키를 2판으로 바꾸고, 기존 자료용 키를 새 관리용 키로 다시 감싸 W를 갱신한다. 계좌번호를 암호화한 C는 그대로 둔다." },
  { label: "자료용 키가 노출됐다", summary: "C와 W를 모두 갱신한다", kd: "v2", ke: "v1", c: "K_D v2", w: "K_E v1", changed: ["kd", "c", "w"], redo: "다시 저장할 값은 C와 W", note: "처음 상태에서 이번에는 자료용 키가 노출됐다고 가정한다. 관리용 키의 안전성을 확인하고 새 자료용 키로 계좌 자료를 다시 암호화한다. 새 자료용 키도 감싸서 보관하고 이전 키의 사용을 중지한다." },
] as const;

const BLUE = "#2563eb";
const AMBER = "#b45309";

function Node({ x, y, w, h, title, sub, extra, hot }: { x: number; y: number; w: number; h: number; title: string; sub: string; extra?: string; hot: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={hot ? "#fef3c7" : "#ffffff"} stroke={hot ? AMBER : "#64748b"} strokeWidth={hot ? 1.25 : 1} />
      <text x={x + w / 2} y={y + (extra ? 17 : h / 2 - 2)} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0f172a">{title}</text>
      <text x={x + w / 2} y={y + (extra ? 32 : h / 2 + 13)} textAnchor="middle" fontSize={10} fill={hot ? "#92400e" : "#475569"}>{sub}</text>
      {extra && <text x={x + w / 2} y={y + 47} textAnchor="middle" fontSize={10} fill={hot ? "#92400e" : "#475569"}>{extra}</text>}
    </g>
  );
}

function Arrow({ x, y1, y2, label, anchor }: { x: number; y1: number; y2: number; label: string; anchor: "start" | "end" }) {
  return (
    <g>
      <line x1={x} x2={x} y1={y1} y2={y2 - 6} stroke={BLUE} strokeWidth={1.25} />
      <path d={`M ${x - 4} ${y2 - 7} L ${x} ${y2} L ${x + 4} ${y2 - 7} Z`} fill={BLUE} />
      <text x={anchor === "start" ? x + 7 : x - 7} y={(y1 + y2) / 2 - 3} textAnchor={anchor} fontSize={10} fill="#1e3a8a">{label}</text>
    </g>
  );
}

export default function EnvelopeRotationViz() {
  return (
    <SceneShell
      eyebrow="봉투 암호화"
      title="자료용 키를 바꿔야 할 때는 계좌 자료도 다시 보호한다"
      description="DEK는 자료를 직접 암호화하는 키다. KEK는 그 DEK를 감싸는 키로 키 관리 서비스나 하드웨어 보안 모듈에서 관리한다."
      ariaLabel="관리용 키만 정기 교체할 때와 자료용 키까지 바꿀 때의 차이"
      scenes={SCENES}
      render={(active) => {
        const s: Box = SCENES[active];
        const hot = (k: string) => s.changed.includes(k);
        return (
          <svg viewBox="0 0 360 214" className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={92} y={14} textAnchor="middle" fontSize={10} fill="#64748b">계좌 자료</text>
            <text x={270} y={14} textAnchor="middle" fontSize={10} fill="#64748b">키 보관</text>
            <Node x={12} y={22} w={160} h={40} title="M + A" sub="계좌번호와 부가 정보" hot={false} />
            <Arrow x={92} y1={62} y2={100} label="AEAD (K_D로)" anchor="start" />
            <Node x={12} y={100} w={160} h={58} title="C" sub="논스 · 암호문 · 태그 · 키 번호" extra={`(${s.c}로 암호화)`} hot={hot("c")} />
            <Node x={196} y={22} w={72} h={40} title="K_D" sub={`DEK ${s.kd}`} hot={hot("kd")} />
            <Arrow x={232} y1={62} y2={100} label="" anchor="start" />
            <text x={225} y={93} textAnchor="end" fontSize={10} fill="#1e3a8a">감싸기</text>
            <line x1={284} x2={237} y1={72} y2={80} stroke={BLUE} strokeWidth={1} strokeDasharray="3 2" />
            <Node x={196} y={100} w={72} h={40} title="W" sub={`${s.w}로 감쌈`}hot={hot("w")} />
            <rect x={278} y={22} width={74} height={74} rx={6} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 3" />
            <text x={315} y={36} textAnchor="middle" fontSize={10} fill="#64748b">KMS / HSM</text>
            <Node x={284} y={48} w={62} h={40} title="K_E" sub={`KEK ${s.ke}`} hot={hot("ke")} />
            <line x1={12} x2={352} y1={174} y2={174} stroke="#e2e8f0" strokeWidth={1} />
            <text x={12} y={194} fontSize={12} fontWeight={700} fill={active === 0 ? "#334155" : AMBER}>{SCENES[active].redo}</text>
            <text x={12} y={209} fontSize={10} fill="#64748b">C: {hot("c") ? "다시 암호화" : active === 0 ? "새로 저장" : "그대로"} · W: {hot("w") ? "새로 만듦" : active === 0 ? "새로 저장" : "그대로"}</text>
          </svg>
        );
      }}
    />
  );
}
