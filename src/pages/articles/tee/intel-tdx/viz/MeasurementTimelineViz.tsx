import SceneShell from "./SceneShell";

/**
 * 본문 대응: #measurement-attestation — D_i = H(D_{i-1} ‖ t_i ‖ a_i ‖ H(P_i)) 공통 모형을
 * TDX lifecycle(BUILD → FINALIZE → RUN → ATTEST)의 시간 순서 위에 놓는다.
 * 실제 TDX encoding이 아니라 글이 밝힌 공통 모형이며, digest 값은 이름(D1, D2)만 쓴다.
 */
const STAGES = ["생성", "확정", "실행", "증명"] as const;

const SCENES = [
  {
    label: "생성 · 페이지를 순서대로 측정",
    summary: "D0 → D1 → D2",
    stage: 0,
    note: "페이지를 추가할 때마다 직전 해시값 뒤에 t, a, H(P)를 붙여 해시를 다시 계산한다. 그래서 D2에 페이지 내용과 주소, 순서가 함께 반영된다.",
  },
  {
    label: "같은 페이지를 다른 순서로 측정",
    summary: "D2′ ≠ D2",
    stage: 0,
    note: "페이지 내용이 같아도 순서가 바뀌면 해시 함수에 넣는 값이 달라진다. 해시 함수에 충돌 저항성이 있다는 전제에서 두 빌드를 구별할 수 있다.",
  },
  {
    label: "확정 · MRTD 고정",
    summary: "MRTD = D2 · 고정",
    stage: 1,
    note: "MR.FINALIZE로 생성 단계의 측정을 끝내 실행 대상을 식별하는 값을 확정한다. 이 값과 나중에 실행 중 바뀌는 상태를 구별한다.",
  },
  {
    label: "실행 · RTMR 갱신",
    summary: "MRTD 고정 · 실행 중 측정값만 갱신",
    stage: 2,
    note: "실행 중 측정한 값은 별도의 레지스터인 RTMR에 누적한다. MRTD와 목적과 갱신 시점이 다르다.",
  },
  {
    label: "증명 · 보고서에 서명",
    summary: "측정값 · TCB · REPORTDATA",
    stage: 3,
    note: "검증자는 DCAP 보조 자료와 증명 결과를 쓸 쪽의 정책으로 측정값과 TCB, REPORTDATA를 평가한다. 응용 프로그램의 계산이 맞는지, 장치가 기밀성을 지키는지는 따로 확인한다.",
  },
] as const;

const W = 360;
const H = 200;
const ACCENT = "#2563eb";
const ALERT = "#dc2626";
const MUTED = "#64748b";
const LINE = "#94a3b8";
const FAINT = "#cbd5e1";

const DW = 40;
const PW = 84;
const GAP = 14;
const X0 = 10;
const xs = {
  d0: X0,
  p1: X0 + DW + GAP,
  d1: X0 + DW + GAP + PW + GAP,
  p2: X0 + 2 * DW + 3 * GAP + PW,
  d2: X0 + 2 * DW + 4 * GAP + 2 * PW,
};

function Digest({ x, y, label, color, dashed = false }: { x: number; y: number; label: string; color: string; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={DW} height={30} rx={8} fill="none" stroke={color} strokeWidth={1.25} strokeDasharray={dashed ? "3 3" : undefined} />
      <text x={x + DW / 2} y={y + 19} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>{label}</text>
    </g>
  );
}

function Page({ x, y, page, addr, color }: { x: number; y: number; page: string; addr: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={PW} height={30} rx={4} fill="none" stroke={color} strokeWidth={1} />
      <text x={x + PW / 2} y={y + 13} textAnchor="middle" fontSize={10} fontWeight={700} fill={color}>{page} @ {addr}</text>
      <text x={x + PW / 2} y={y + 25} textAnchor="middle" fontSize={9} fill={MUTED}>t ‖ {addr} ‖ H({page})</text>
    </g>
  );
}

function Arrow({ x1, x2, y, color }: { x1: number; x2: number; y: number; color: string }) {
  return (
    <g>
      <line x1={x1} x2={x2 - 3} y1={y} y2={y} stroke={color} strokeWidth={1} />
      <path d={`M${x2 - 5} ${y - 3} L${x2} ${y} L${x2 - 5} ${y + 3}`} fill="none" stroke={color} strokeWidth={1} />
    </g>
  );
}

function Chain({ y, first, second, labels, color }: { y: number; first: readonly [string, string]; second: readonly [string, string]; labels: readonly [string, string]; color: string }) {
  const mid = y + 15;
  return (
    <g>
      <Digest x={xs.d0} y={y} label="D0" color={MUTED} />
      <Arrow x1={xs.d0 + DW} x2={xs.p1} y={mid} color={LINE} />
      <Page x={xs.p1} y={y} page={first[0]} addr={first[1]} color={color} />
      <Arrow x1={xs.p1 + PW} x2={xs.d1} y={mid} color={LINE} />
      <Digest x={xs.d1} y={y} label={labels[0]} color={color} />
      <Arrow x1={xs.d1 + DW} x2={xs.p2} y={mid} color={LINE} />
      <Page x={xs.p2} y={y} page={second[0]} addr={second[1]} color={color} />
      <Arrow x1={xs.p2 + PW} x2={xs.d2} y={mid} color={LINE} />
      <Digest x={xs.d2} y={y} label={labels[1]} color={color} />
    </g>
  );
}

function Register({ x, y, w, title, value, sub, color, dashed }: { x: number; y: number; w: number; title: string; value: string; sub: string; color: string; dashed: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={50} rx={8} fill="none" stroke={color} strokeWidth={1.25} strokeDasharray={dashed ? "3 3" : undefined} />
      <text x={x + 8} y={y + 15} fontSize={10} fontWeight={700} fill={MUTED}>{title}</text>
      <text x={x + 8} y={y + 31} fontSize={11} fontWeight={700} fill={color}>{value}</text>
      <text x={x + 8} y={y + 44} fontSize={10} fill={MUTED}>{sub}</text>
    </g>
  );
}

export default function MeasurementTimelineViz() {
  return (
    <SceneShell
      eyebrow="측정값을 쌓고 확정하는 시점"
      title="생성 순서는 MRTD에 남고 확정 이후의 측정값은 RTMR에 쌓인다"
      description="MRTD는 신뢰 도메인을 만들 때의 측정값을 담는 레지스터다. D는 누적 해시값이고 t는 코드나 데이터 같은 측정 종류, a는 페이지 주소, H(P)는 페이지 내용의 해시값이다. 아래 식을 설명하려고 페이지 두 장을 가정했다. 실제 TDX의 바이트 표현은 제품 규격을 따른다."
      ariaLabel="TDX의 초기 측정값이 페이지 순서대로 누적되고 확정된 뒤 실행 중 측정과 증명으로 이어지는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const finalized = scene.stage >= 1;
        const running = scene.stage >= 2;
        const attesting = scene.stage === 3;
        return (
          <>
            <div className="space-y-2 text-[13px] leading-5 sm:hidden">
              <ol className="grid grid-cols-4 gap-1">
                {STAGES.map((name, i) => (
                  <li key={name} className={scene.stage === i ? "rounded border border-primary text-center font-bold text-primary" : "text-center"}>{name}</li>
                ))}
              </ol>
              <div className="rounded-md border p-2">
                <p className="font-semibold">빌드 A · 시작값 D0</p>
                <p>P1 · t ‖ a1 ‖ H(P1) → D1</p>
                <p>P2 · t ‖ a2 ‖ H(P2) → D2</p>
              </div>
              {active === 1 && (
                <div className="rounded-md border p-2">
                  <p className="font-semibold">빌드 B · 시작값 D0</p>
                  <p>P2 · t ‖ a2 ‖ H(P2) → D1′</p>
                  <p>P1 · t ‖ a1 ‖ H(P1) → D2′</p>
                  <p>입력이 달라 D2′ ≠ D2</p>
                </div>
              )}
              <div className="rounded-md border p-2">
                <p>MRTD · {finalized ? "D2로 확정" : "페이지마다 갱신"}</p>
                <p>RTMR · {running ? "실행 중 갱신" : "실행 단계에서 확인"}</p>
              </div>
              {attesting && (
                <div className="rounded-md border p-2">
                  <p className="font-semibold">TDREPORT → 서명된 보고서</p>
                  <p>MRTD와 RTMR, TCB, REPORTDATA에 담은 일회용 값과 키를 정책과 대조한다.</p>
                </div>
              )}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto hidden h-auto w-full sm:block max-w-[480px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              {STAGES.map((stage, index) => {
                const on = index === scene.stage;
                const done = index < scene.stage;
                return (
                  <g key={stage}>
                    <rect x={10 + index * 86} y={4} width={80} height={22} rx={6} fill={on ? "#dbeafe" : "none"} stroke={on ? ACCENT : FAINT} strokeWidth={1} />
                    <text x={50 + index * 86} y={19} textAnchor="middle" fontSize={10} fontWeight={700} fill={on ? ACCENT : done ? MUTED : LINE}>
                      {index + 1}. {stage}
                    </text>
                  </g>
                );
              })}

              <text x={10} y={40} fontSize={10} fill={MUTED}>빌드 A · P1 먼저</text>
              <Chain y={44} first={["P1", "a1"]} second={["P2", "a2"]} labels={["D1", "D2"]} color={ACCENT} />

              {active === 1 && (
                <g>
                  <text x={10} y={88} fontSize={10} fill={MUTED}>빌드 B · 같은 페이지로 P2 먼저</text>
                  <Chain y={92} first={["P2", "a2"]} second={["P1", "a1"]} labels={["D1′", "D2′"]} color={ALERT} />
                  <text x={xs.d2 + DW} y={136} textAnchor="end" fontSize={10} fontWeight={700} fill={ALERT}>입력이 달라 D2′ ≠ D2</text>
                </g>
              )}

              {attesting && (
                <g>
                  <rect x={10} y={88} width={340} height={44} rx={8} fill="none" stroke={ACCENT} strokeWidth={1.25} />
                  <text x={20} y={105} fontSize={10} fontWeight={700} fill={ACCENT}>TDREPORT → quote</text>
                  <text x={20} y={122} fontSize={10} fill={MUTED}>MRTD · RTMR · TCB · REPORTDATA(일회용 값과 키) 대조</text>
                </g>
              )}

              <Register
                x={10}
                y={146}
                w={166}
                title="MRTD · 생성 단계"
                value={finalized ? "= D2 · 고정" : "누적 중 …"}
                sub={finalized ? "확정 이후 갱신하지 않음" : "페이지마다 갱신"}
                color={finalized ? ACCENT : MUTED}
                dashed={!finalized}
              />
              <Register
                x={184}
                y={146}
                w={166}
                title="RTMR · 실행 단계"
                value={running ? "실행 중 갱신" : "실행 장면에서 확인"}
                sub={running ? "MRTD와 갱신 시점이 다름" : "MRTD와 목적이 다름"}
                color={running ? "#d97706" : LINE}
                dashed={!running}
              />
              {attesting && (
                <g>
                  <line x1={93} x2={93} y1={146} y2={132} stroke={LINE} strokeWidth={1} />
                  <line x1={267} x2={267} y1={146} y2={132} stroke={LINE} strokeWidth={1} />
                </g>
              )}
            </svg>
          </>
        );
      }}
    />
  );
}
