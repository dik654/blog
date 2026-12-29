import SceneShell from "./SceneShell";

/**
 * 본문 대응: #measurement-attestation — D_i = H(D_{i-1} ‖ t_i ‖ a_i ‖ H(P_i)) 공통 모형을
 * SGX lifecycle의 BUILD(ECREATE → EADD → EEXTEND)와 PROVE(report → quote) 위에 놓는다.
 * 실제 SGX encoding이 아니라 글이 밝힌 공통 모형이다. page 두 장은 가정이고 digest는 이름(D1, D2)만 쓴다.
 * MRENCLAVE가 runtime input·OCALL result를 측정하지 않는다는 점, 그리고 failure 표의
 * "Old valid quote replay → fresh nonce 불일치로 key release 0회"를 마지막 장면으로 둔다.
 */
type Scene = {
  label: string;
  summary: string;
  mode: "build" | "swap" | "runtime" | "prove" | "replay";
  note: string;
};

const SCENES: readonly Scene[] = [
  {
    label: "초기 페이지를 순서대로 측정",
    summary: "D0 → D1 → D2 = MRENCLAVE",
    mode: "build",
    note: "페이지를 넣을 때마다 직전 해시값 뒤에 t, a, H(P)를 붙여 다시 해시를 계산한다. 마지막 값에 페이지 내용과 위치, 순서가 반영된다.",
  },
  {
    label: "같은 페이지를 다른 순서로 측정",
    summary: "D2′ ≠ D2",
    mode: "swap",
    note: "페이지 내용이 같아도 순서가 바뀌면 해시 함수에 넣는 값이 달라진다. 해시 함수에 충돌 저항성이 있다는 전제에서 두 식별값을 구별할 수 있다.",
  },
  {
    label: "MRENCLAVE가 측정하지 않는 것",
    summary: "실행 중 입력이 와도 그대로",
    mode: "runtime",
    note: "실행 중 받은 입력과 OCALL 결과, 부채널에 대한 안전성, 업무 처리 결과가 맞는지는 MRENCLAVE와 별도로 확인한다.",
  },
  {
    label: "증명 · 네 조건을 모두 확인",
    summary: "급여 키 지급 1회",
    mode: "prove",
    note: "네 항목을 기준 정책과 대조해 모두 맞을 때만 비밀을 해당 통신 채널에 묶어 지급한다.",
  },
  {
    label: "예전에 유효했던 보고서",
    summary: "일회용 값 불일치 → 지급 0회",
    mode: "replay",
    note: "서명과 보조 검증 자료, TCB 상태는 아직 유효하다고 하자. 보고서에 든 일회용 값이 이번 요청과 달라 최신성을 확인할 수 없다. 키 지급은 0회다.",
  },
];

const W = 360;
const H = 214;
const ACCENT = "#2563eb";
const ALERT = "#dc2626";
const OK = "#15803d";
const MUTED = "#64748b";
const LINE = "#94a3b8";
const FAINT = "#cbd5e1";

const DW = 40;
const PW = 84;
const GAP = 14;
const X0 = 10;
const XS = [X0, X0 + DW + GAP, X0 + DW + 2 * GAP + PW, X0 + 2 * DW + 3 * GAP + PW, X0 + 2 * DW + 4 * GAP + 2 * PW] as const;

const CHECKS = ["측정값·서명자·속성", "서명과 보조 자료", "TCB와 디버그 모드", "일회용 값·작업용 키"] as const;

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g>
      <line x1={x1} x2={x2 - 3} y1={y} y2={y} stroke={LINE} strokeWidth={1} />
      <path d={`M${x2 - 5} ${y - 3} L${x2} ${y} L${x2 - 5} ${y + 3}`} fill="none" stroke={LINE} strokeWidth={1} />
    </g>
  );
}

function Chain({ y, pages, names, color }: { y: number; pages: readonly [string, string]; names: readonly [string, string]; color: string }) {
  const mid = y + 15;
  const digest = (x: number, label: string, c: string) => (
    <g>
      <rect x={x} y={y} width={DW} height={30} rx={8} fill="none" stroke={c} strokeWidth={1.25} />
      <text x={x + DW / 2} y={y + 19} textAnchor="middle" fontSize={11} fontWeight={700} fill={c}>{label}</text>
    </g>
  );
  const page = (x: number, p: string) => {
    const addr = p === "P1" ? "a1" : "a2";
    return (
      <g>
        <rect x={x} y={y} width={PW} height={30} rx={4} fill="none" stroke={color} strokeWidth={1} />
        <text x={x + PW / 2} y={y + 13} textAnchor="middle" fontSize={10} fontWeight={700} fill={color}>{p} @ {addr}</text>
        <text x={x + PW / 2} y={y + 25} textAnchor="middle" fontSize={10} fill={MUTED}>t ‖ {addr} ‖ H({p})</text>
      </g>
    );
  };
  return (
    <g>
      {digest(XS[0], "D0", MUTED)}
      <Arrow x1={XS[0] + DW} x2={XS[1]} y={mid} />
      {page(XS[1], pages[0])}
      <Arrow x1={XS[1] + PW} x2={XS[2]} y={mid} />
      {digest(XS[2], names[0], color)}
      <Arrow x1={XS[2] + DW} x2={XS[3]} y={mid} />
      {page(XS[3], pages[1])}
      <Arrow x1={XS[3] + PW} x2={XS[4]} y={mid} />
      {digest(XS[4], names[1], color)}
    </g>
  );
}

export default function MrenclaveReleaseViz() {
  return (
    <SceneShell
      eyebrow="MRENCLAVE와 급여 키 지급"
      title="초기 페이지 순서를 확인하고 이번 요청의 증명 보고서까지 검사한다"
      description="MRENCLAVE는 인클레이브를 만들 때 넣은 페이지로 계산한 초기 식별값이다. 아래 식에서 D는 누적 해시값이고 D0은 시작값이다. t는 측정 종류, a는 페이지 주소, H(P)는 내용의 해시값이다. 페이지 두 장을 쓰는 설명용 모형이며 실제 SGX의 바이트 표현은 규격을 따른다."
      ariaLabel="초기 페이지와 순서에 따른 MRENCLAVE의 변화, 실행 중 별도로 확인할 값, 증명 보고서의 네 조건과 지난 요청의 일회용 값 거부를 비교하는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const proving = scene.mode === "prove" || scene.mode === "replay";
        const released = scene.mode === "prove" ? 1 : 0;
        return (
          <>
            <div className="space-y-2 text-[13px] leading-5 sm:hidden">
              <div className="rounded-md border p-2">
                <p className="font-semibold">생성 · ECREATE → EADD → EEXTEND</p>
                <p>시작값 D0</p>
                <p>P1 · t ‖ a1 ‖ H(P1) → D1</p>
                <p>P2 · t ‖ a2 ‖ H(P2) → D2</p>
                <p className="font-semibold">MRENCLAVE = D2</p>
              </div>
              {scene.mode === "swap" && (
                <div className="rounded-md border p-2">
                  <p className="font-semibold">같은 두 페이지로 P2부터 측정</p>
                  <p>시작값 D0</p>
                  <p>P2 · t ‖ a2 ‖ H(P2) → D1′</p>
                  <p>P1 · t ‖ a1 ‖ H(P1) → D2′</p>
                  <p className="font-semibold">입력이 달라 D2′ ≠ D2</p>
                </div>
              )}
              {scene.mode === "runtime" && (
                <div className="rounded-md border border-dashed p-2">
                  <p className="font-semibold">초기 측정값과 별도로 확인</p>
                  <p>ECALL 입력과 OCALL 결과</p>
                  <p>부채널 방어와 계산의 정확성</p>
                </div>
              )}
              {proving && (
                <div className="rounded-md border p-2">
                  <p className="font-semibold">증명 보고서와 검증자 정책 대조</p>
                  <ul className="divide-y">
                    {CHECKS.map((check, index) => (
                      <li key={check} className="flex flex-wrap justify-between gap-1 py-1">
                        <span>{check}</span>
                        <span>{scene.mode === "replay" && index === 3 ? "불일치" : "통과"}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-semibold">급여 키 지급 {released}회</p>
                </div>
              )}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto hidden h-auto w-full max-w-[440px] sm:block" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              <text x={X0} y={14} fontSize={10} fontWeight={700} fill={MUTED}>생성 · ECREATE → EADD → EEXTEND</text>
              <Chain y={20} pages={["P1", "P2"]} names={["D1", "D2"]} color={ACCENT} />

              {scene.mode === "swap" && (
                <g>
                  <text x={X0} y={70} fontSize={10} fill={MUTED}>같은 두 페이지로 P2부터 측정</text>
                  <Chain y={76} pages={["P2", "P1"]} names={["D1′", "D2′"]} color={ALERT} />
                  <text x={XS[4] + DW} y={122} textAnchor="end" fontSize={10} fontWeight={700} fill={ALERT}>입력이 달라 D2′ ≠ D2</text>
                </g>
              )}

              {scene.mode === "runtime" && (
                <g>
                  <rect x={X0} y={70} width={340} height={56} rx={8} fill="none" stroke={LINE} strokeWidth={1} strokeDasharray="3 3" />
                  <text x={X0 + 10} y={88} fontSize={10} fontWeight={700} fill={MUTED}>MRENCLAVE와 별도로 확인</text>
                  <text x={X0 + 10} y={104} fontSize={10} fill={MUTED}>실행 중 받는 값 · ECALL 입력과 OCALL 결과</text>
                  <text x={X0 + 10} y={118} fontSize={10} fill={MUTED}>코드의 성질 · 부채널 방어와 계산의 정확성</text>
                </g>
              )}

              {proving && (
                <g>
                  <text x={X0} y={70} fontSize={10} fontWeight={700} fill={MUTED}>증명 · 보고서 작성 → 서명 → 검증자 정책</text>
                  {CHECKS.map((check, index) => {
                    const fail = scene.mode === "replay" && index === 3;
                    const x = X0 + (index % 2) * 172;
                    const y = 76 + Math.floor(index / 2) * 26;
                    const color = fail ? ALERT : OK;
                    return (
                      <g key={check}>
                        <rect x={x} y={y} width={168} height={22} rx={6} fill="none" stroke={color} strokeWidth={1.25} />
                        <text x={x + 7} y={y + 15} fontSize={10} fontWeight={700} fill={color}>{fail ? "✗" : "✓"} {check}</text>
                      </g>
                    );
                  })}
                </g>
              )}

              <rect x={X0} y={140} width={166} height={58} rx={8} fill="none" stroke={ACCENT} strokeWidth={1.25} />
              <text x={X0 + 8} y={156} fontSize={10} fontWeight={700} fill={MUTED}>MRENCLAVE</text>
              <text x={X0 + 8} y={173} fontSize={11} fontWeight={700} fill={ACCENT}>= D2 (첫 줄 순서)</text>
              <text x={X0 + 8} y={189} fontSize={10} fill={MUTED}>{scene.mode === "runtime" ? "실행 중 입력과 무관" : "초기 페이지로 정해짐"}</text>

              <rect x={X0 + 174} y={140} width={166} height={58} rx={8} fill="none" stroke={proving ? (released ? OK : ALERT) : FAINT} strokeWidth={1.25} strokeDasharray={proving ? undefined : "3 3"} />
              <text x={X0 + 182} y={156} fontSize={10} fontWeight={700} fill={MUTED}>급여 키 지급</text>
              {proving ? (
                <text x={X0 + 182} y={186} fontSize={22} fontWeight={700} fill={released ? OK : ALERT}>{released}회</text>
              ) : (
                <text x={X0 + 182} y={180} fontSize={10} fill={LINE}>증명 장면에서 확인</text>
              )}
            </svg>
          </>
        );
      }}
    />
  );
}
