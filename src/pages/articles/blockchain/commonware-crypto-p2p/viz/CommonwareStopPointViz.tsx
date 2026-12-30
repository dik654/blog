import SceneShell from "./SceneShell";

/**
 * 본문 대응: #handshake의 timestamp 허용 범위, #local-submission의 caller 결과 분기,
 * #failure-boundaries의 실패별 멈춤 지점. 모든 이름·순서·수치는 본문에서 가져왔습니다.
 */

/* ---------- 1. Handshake timestamp half-open window ---------- */

const T_NOW = 100_000;
const A_MAX = 5_000;
const S_BOUND = 2_000;
const A_MAX_WIDE = 10_000;

const TIME_SCENES = [
  { label: "범위 만들기", summary: "[95,000, 102,000) ms", peer: null, aMax: A_MAX, note: "100,000 − 5,000 = 95,000이 하한, 100,000 + 2,000 = 102,000이 상한입니다. 칠한 점은 포함, 빈 점은 미포함입니다." },
  { label: "하한에 딱 맞은 시각", summary: "95,000 → 통과", peer: 95_000, aMax: A_MAX, note: "하한은 포함되므로 통과합니다. 시각 검사 하나를 넘었을 뿐이고 signature와 confirmation 검증이 이어집니다." },
  { label: "상한에 딱 맞은 시각", summary: "102,000 → 거절", peer: 102_000, aMax: A_MAX, note: "상한 102,000ms 자체는 범위에 들어가지 않으므로 본문 예처럼 거절됩니다." },
  { label: "너무 오래된 시각", summary: "90,000 → 거절 (가정)", peer: 90_000, aMax: A_MAX, note: "가정한 값 90,000ms는 하한보다 이릅니다. Signature가 맞아도 오래된 handshake로 거절합니다." },
  { label: "max age를 늘리면", summary: "[90,000, 102,000) ms", peer: 90_000, aMax: A_MAX_WIDE, note: "max age를 10,000ms로 늘리면(가정) 같은 시각이 통과하지만, 허용하는 replay window도 커집니다." },
] as const;

const AX_LO = 88_000;
const AX_HI = 104_000;
const TW = 360;
const tx = (t: number) => 20 + ((t - AX_LO) / (AX_HI - AX_LO)) * 320;
const accepted = (t: number, aMax: number) => t >= T_NOW - aMax && t < T_NOW + S_BOUND;
const fmt = (t: number) => t.toLocaleString("en-US");

export function CommonwareTimestampWindowViz() {
  return (
    <SceneShell
      eyebrow="Handshake 시각 검사 · 본문 예시 값"
      title="하한은 포함하고 상한은 빼는 시각 범위만 통과합니다"
      description="가로축은 ms 시각입니다. a_max는 max_handshake_age(받아 줄 최대 나이), s는 synchrony_bound(상대 clock이 미래로 앞서도 받아 줄 폭)입니다."
      note="t_now 100,000·a_max 5,000·s 2,000ms는 본문의 해석 예입니다. 90,000ms와 10,000ms는 경계를 보이려는 가정입니다. 이 검사는 signature와 key confirmation을 대신하지 않습니다."
      ariaLabel="handshake timestamp가 허용 범위에 드는지 다섯 장면으로 확인"
      scenes={TIME_SCENES}
      render={(active) => {
        const scene = TIME_SCENES[active];
        const lo = T_NOW - scene.aMax;
        const hi = T_NOW + S_BOUND;
        const ok = scene.peer === null ? null : accepted(scene.peer, scene.aMax);
        const labelX = scene.peer === null ? 0 : Math.min(Math.max(tx(scene.peer), 72), TW - 72);
        return (
          <svg viewBox={`0 0 ${TW} 168`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <line x1={20} x2={340} y1={96} y2={96} stroke="#94a3b8" strokeWidth={1} />
            {[88_000, 92_000, 96_000, 100_000, 104_000].map((t) => (
              <g key={t}>
                <line x1={tx(t)} x2={tx(t)} y1={92} y2={100} stroke="#94a3b8" strokeWidth={1} />
                <text x={tx(t)} y={150} textAnchor="middle" fontSize={11} fill="#64748b">{fmt(t)}</text>
              </g>
            ))}
            <rect x={tx(lo)} y={88} width={tx(hi) - tx(lo)} height={16} fill="#2563eb" opacity={0.18} />
            <line x1={tx(lo)} x2={tx(hi)} y1={96} y2={96} stroke="#2563eb" strokeWidth={1.25} />
            <circle cx={tx(lo)} cy={96} r={5} fill="#2563eb" />
            <circle cx={tx(hi)} cy={96} r={5} fill="#ffffff" stroke="#2563eb" strokeWidth={1.25} />
            <text x={tx(lo)} y={124} textAnchor="middle" fontSize={12} fontWeight={700} fill="#2563eb">{fmt(lo)}</text>
            <text x={tx(hi)} y={124} textAnchor="middle" fontSize={12} fontWeight={700} fill="#2563eb">{fmt(hi)}</text>
            <line x1={tx(T_NOW)} x2={tx(T_NOW)} y1={70} y2={104} stroke="#334155" strokeWidth={1} strokeDasharray="3 2" />
            <text x={tx(T_NOW)} y={64} textAnchor="middle" fontSize={12} fill="#334155">t_now</text>
            <text x={(tx(lo) + tx(T_NOW)) / 2} y={84} textAnchor="middle" fontSize={11} fill="#64748b">a_max {fmt(scene.aMax)}</text>
            <text x={(tx(T_NOW) + tx(hi)) / 2} y={84} textAnchor="middle" fontSize={11} fill="#64748b">s {fmt(S_BOUND)}</text>
            {scene.peer !== null && (
              <g>
                <line x1={tx(scene.peer)} x2={tx(scene.peer)} y1={30} y2={96} stroke={ok ? "#16a34a" : "#dc2626"} strokeWidth={1.25} />
                <rect x={labelX - 68} y={10} width={136} height={22} rx={4} fill="#ffffff" stroke={ok ? "#16a34a" : "#dc2626"} strokeWidth={1} />
                <text x={labelX} y={25} textAnchor="middle" fontSize={12} fontWeight={700} fill={ok ? "#15803d" : "#b91c1c"}>
                  t_peer {fmt(scene.peer)} · {ok ? "통과" : "거절"}
                </text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}

/* ---------- shared stage strip ---------- */

type Mark = "pass" | "stop" | "none" | "skip";

function StageStrip({ stages, marks, token }: { stages: readonly (readonly [string, string])[]; marks: readonly Mark[]; token: number }) {
  return (
    <ol className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-3">
      {stages.map(([name, role], index) => {
        const mark = marks[index];
        const tone =
          mark === "stop"
            ? "ring-2 ring-inset ring-red-600"
            : mark === "pass"
              ? "ring-1 ring-inset ring-primary"
              : "opacity-45";
        return (
          <li key={name} className={`relative min-w-0 bg-background px-2 py-1.5 sm:min-h-[5.5rem] sm:px-2.5 sm:py-2 ${tone}`}>
            <div className="flex items-start justify-between gap-1">
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")} · {name}{token === index && <span className="sm:hidden"> · m7</span>}</span>
              <span className={`font-mono text-[10px] font-black ${mark === "stop" ? "text-red-700 dark:text-red-400" : "text-primary"}`} aria-hidden>
                {mark === "stop" ? "✕" : mark === "pass" ? "✓" : ""}
              </span>
            </div>
            <span className="mt-1 hidden break-keep text-[11px] leading-4 text-foreground sm:block">{role}</span>
            {token === index && (
              <span className="mt-1.5 hidden min-h-6 items-center border border-primary bg-primary/10 px-1.5 font-mono text-[10px] font-black text-primary sm:inline-flex">m7 여기까지</span>
            )}
            <span className="sr-only">{mark === "stop" ? "여기서 멈춤" : mark === "pass" ? "통과" : "도달하지 않음"}</span>
          </li>
        );
      })}
    </ol>
  );
}

function ResultRow({ left, right }: { left: string; right: string }) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-px bg-border p-px text-[11px] leading-4 sm:text-xs sm:leading-5">
      <p className="min-w-0 wrap-anywhere bg-background p-2 sm:min-h-[3.75rem] sm:p-2.5"><strong className="block font-mono text-[10px] text-primary">전송을 요청한 쪽의 결과</strong>{left}</p>
      <p className="min-w-0 wrap-anywhere bg-background p-2 sm:min-h-[3.75rem] sm:p-2.5"><strong className="block font-mono text-[10px] text-primary">실제로 일어난 일</strong>{right}</p>
    </div>
  );
}

/* ---------- 2. Local submission: caller result vs actual ---------- */

const SUBMIT_STAGES = [
  ["SENDER", "크기와 상대별 한도 확인"],
  ["ENCODE", "채널과 원문을 한 번에 기록"],
  ["ROUTER MAILBOX", "공용 대기열"],
  ["RELAY", "연결된 상대의 중계 경로"],
  ["HIGH · LOW QUEUE", "우선순위에 따른 대기열"],
  ["BOB", "메시지 읽기와 수신"],
] as const;

const SUBMIT_SCENES = [
  {
    label: "라우터가 동작하고 Bob이 연결된 경우",
    summary: "Alice 쪽 접수만 확인",
    marks: ["pass", "pass", "pass", "pass", "pass", "none"] as const,
    token: 4,
    left: "전송을 시도한 상대 목록과 Alice 쪽의 접수 결과",
    right: "m7이 우선순위에 따라 Bob과 연결된 중계 경로의 대기열에 들어갔다. 이 결과는 라우터 안에서 처리한다.",
    note: "이 순서대로 전달돼도 Bob이 받았다는 응답이 Alice의 전송 함수에 돌아오지는 않는다.",
  },
  {
    label: "모든 상대의 전송 한도를 채운 경우",
    summary: "가장 이른 재시도 시각",
    marks: ["stop", "skip", "skip", "skip", "skip", "skip"] as const,
    token: 0,
    left: "check가 돌려준 가장 이른 재시도 시각",
    right: "모든 상대에게 보낼 수 있는 양을 다 써서 전송 한도를 확인하는 단계에서 멈췄다.",
    note: "한도는 상대별로 따로 쓴다. 모든 상대의 한도를 채웠을 때 이 결과가 나온다.",
  },
  {
    label: "라우터가 시작되기 전",
    summary: "Ok를 반환했지만 보낸 데이터는 없음",
    marks: ["pass", "stop", "skip", "skip", "skip", "skip"] as const,
    token: 0,
    left: "Feedback::Ok",
    right: "연결된 상대가 아직 없다. 전송할 프레임을 만들지도, 라우터 대기열에 넣지도 않는다.",
    note: "이때 Ok가 나와도 Bob이 받은 메시지는 없다.",
  },
  {
    label: "라우터는 동작하지만 Bob과 연결되지 않은 경우",
    summary: "중계 경로를 찾지 못함",
    marks: ["pass", "pass", "pass", "stop", "skip", "skip"] as const,
    token: 2,
    left: "전송을 시도한 상대 목록과 Alice 쪽 접수 결과만 확인",
    right: "라우터는 연결된 상대의 중계 경로만 찾는다. Bob에게 보낼 프레임은 중계되지 않는다.",
    note: "이때는 Alice가 접수한 뒤 Bob에게 전달하는 단계에서 멈췄다.",
  },
] as const;

export function CommonwareLocalSubmissionViz() {
  return (
    <SceneShell
      eyebrow="Alice의 send가 끝나는 지점"
      title="Alice가 받은 결과와 m7이 실제로 도착한 곳을 대조한다"
      description="통과한 칸에 ✓, 멈춘 칸에 ✕를 표시한다. 아직 가지 않은 곳은 흐리다. m7은 데이터가 있는 마지막 칸에 표시한다."
      note="m7과 7번 채널은 예시다. 어느 경우에도 Alice의 전송 함수가 Bob의 수신 확인을 돌려주지는 않는다."
      ariaLabel="네 가지 상황에서 전송 결과와 실제 m7의 위치 비교"
      scenes={SUBMIT_SCENES}
      render={(active) => {
        const scene = SUBMIT_SCENES[active];
        return (
          <div className="min-w-0">
            <StageStrip stages={SUBMIT_STAGES} marks={scene.marks} token={scene.token} />
            <ResultRow left={scene.left} right={scene.right} />
          </div>
        );
      }}
    />
  );
}

/* ---------- 3. Failure stop points ---------- */

const PATH_STAGES = [
  ["SESSION", "신원 · 시각 · 서명 · AEAD"],
  ["LOCAL SUBMISSION", "전송 한도와 라우터 대기열"],
  ["DELIVERY", "Bob 연결과 중계 대기열"],
  ["BOB PEER ACTOR", "데이터 읽기와 채널 등록 확인"],
  ["CHANNEL INBOX", "용량이 정해진 수신함"],
  ["BOB APP", "Receiver → (Alice, m7)"],
] as const;

const FAIL_SCENES = [
  {
    label: "연결을 쓸 수 없는 경우",
    summary: "세션 없음",
    stop: 0,
    causes: "신원이나 시각이 맞지 않음 · 서명이나 확인값 불일치 · AEAD 오류",
    remains: "사용할 수 있는 연결이 없다. AEAD 오류가 났다면 카운터를 되돌리지 않고 새로 연결해 상대를 다시 확인한다.",
    note: "상대를 확인하는 도중에 멈추거나 열어 둔 연결을 종료한 경우다.",
  },
  {
    label: "전송 요청을 접수하지 못한 경우",
    summary: "Alice의 노드 안에서 중단",
    stop: 1,
    causes: "Alice 쪽의 전송 한도 소진 · 라우터 대기열에 빈자리 없음",
    remains: "m7은 Alice의 노드를 떠나지 못했다.",
    note: "Bob 쪽에는 아직 m7이 도착하지 않았다.",
  },
  {
    label: "전달이 멈춘 경우",
    summary: "수신 응답 없음",
    stop: 2,
    causes: "상대와 연결되지 않음 · 중계 대기열에 빈자리 없음",
    remains: "Alice가 요청을 받았지만 m7은 Bob에게 도착하지 못했다. 전송 함수는 이 단계의 결과를 알려 주지 않는다.",
    note: "Alice가 받은 결과만으로는 여기서 멈췄는지 알 수 없다.",
  },
  {
    label: "Bob의 노드에서 멈춘 경우",
    summary: "연결 담당 작업 종료 가능",
    stop: 3,
    causes: "미등록 채널 · 메시지 해석 오류",
    remains: "데이터는 Bob에게 도착했지만 수신함에 들어가지 못했다. 연결을 맡은 작업이 끝날 수 있다.",
    note: "다음 장면처럼 수신함에 빈자리가 없을 때는 새로 온 한 건만 버린다.",
  },
  {
    label: "수신함이 다 찬 경우",
    summary: "새 메시지만 버림",
    stop: 4,
    causes: "이 채널의 수신함에 빈자리 없음",
    remains: "기존 메시지는 남고 새로 온 한 건만 버린다. 연결을 확인하는 핑과 다른 채널은 계속 처리한다.",
    note: "수신함이 찬 순간에 새로 넣으려는 메시지에만 Rejected가 나온다.",
  },
  {
    label: "Alice가 수신 여부를 알아야 하는 경우",
    summary: "작업 번호와 별도 응답",
    stop: -1,
    causes: "메시지 전달 성공 · Receiver가 (Alice, m7) 반환",
    remains: "현재는 Bob의 프로그램만 수신을 확인했다. 응답도 같은 통신 경로로 가므로 중복과 시간 초과는 프로그램이 처리한다.",
    note: "어디까지 처리했는지 확인한 뒤 재시도 여부를 정한다.",
  },
] as const;

export function CommonwareFailureStopViz() {
  return (
    <SceneShell
      eyebrow="전달이 멈춘 곳"
      title="각 단계가 끝났는지 확인하고 다시 보낼지 정한다"
      description="m7이 지나는 순서대로 읽는다. ✓는 통과, ✕는 중단을 뜻한다. 아직 도착하지 않은 칸은 흐리다."
      note="첫 칸은 연결을 열지 못했거나 사용 중 AEAD 오류가 나서 그 연결을 끝낸 경우를 가리킨다."
      ariaLabel="Commonware P2P의 전달이 멈추는 다섯 곳과 수신 확인 방법"
      scenes={FAIL_SCENES}
      render={(active) => {
        const scene = FAIL_SCENES[active];
        const marks = PATH_STAGES.map((_, index): Mark => {
          if (scene.stop < 0) return "pass";
          if (index < scene.stop) return "pass";
          if (index === scene.stop) return "stop";
          return "skip";
        });
        return (
          <div className="min-w-0">
            <StageStrip stages={PATH_STAGES} marks={marks} token={-1} />
            <div className="mt-3 grid grid-cols-2 gap-px bg-border p-px text-[11px] leading-4 sm:text-xs sm:leading-5">
              <p className="min-w-0 wrap-anywhere bg-background p-2 sm:min-h-[4.75rem] sm:p-2.5"><strong className="block font-mono text-[10px] text-primary">원인</strong>{scene.causes}</p>
              <p className="min-w-0 wrap-anywhere bg-background p-2 sm:min-h-[4.75rem] sm:p-2.5"><strong className="block font-mono text-[10px] text-primary">남는 상태</strong>{scene.remains}</p>
            </div>
          </div>
        );
      }}
    />
  );
}
