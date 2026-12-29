import SceneShell from "./SceneShell";

// 급여 요청 한 건을 전용 메모리에 반영한 뒤 결과만 내보낸다.
// 두 번째와 세 번째 장면은 같은 검사에서 갈리는 두 결과다.
const SCENES = [
  { label: "입력 도착", summary: "호스트 → 공유 버퍼", note: "네트워크로 도착한 급여 패킷이 공유 버퍼에 놓인다. 호스트도 이곳에 쓸 수 있으므로 아직 급여 계산에 쓰지 않는다." },
  { label: "검사 실패", summary: "거부 · 추가 반영 0회", note: "복사할 구간이 버퍼 안에 있는지 확인하고 전용 버퍼로 복사한다. 여기서는 복사본에 적힌 길이가 허용 범위를 넘었다. 형식이나 순번이 맞지 않을 때도 요청을 거부하고 급여 기록을 그대로 둔다." },
  { label: "검사 통과", summary: "성공 뒤 1회 반영", note: "이번에는 정상 입력이다. 호스트가 바꿀 수 없는 전용 복사본의 길이와 형식, 순번을 확인한다. 같은 사본으로 계산을 마친 뒤 급여 기록을 한 번만 바꾼다." },
  { label: "결과 전송", summary: "새 메시지만 공유", note: "비밀 값과 내부 주소를 가리키는 포인터, 패딩과 상세 오류를 뺀다. 통신 규약에 맞춰 새로 만든 결과 메시지만 공유 버퍼에 복사한다." },
] as const;

const HOST = 6;
const SHARED = 122;
const PRIVATE = 240;
const ZONE_W = 94;
const TOP = 26;
const ZONE_H = 134;
const GATE_X = 229;
const RED = "#dc2626";
const GREEN = "#15803d";
const BLUE = "#2563eb";
const INK = "#334155";
const MUTED = "#64748b";

function Zone({ x, title, sub, fill, stroke }: { x: number; title: string; sub: string; fill: string; stroke: string }) {
  return (
    <g>
      <text x={x + ZONE_W / 2} y={TOP - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={INK}>{title}</text>
      <rect x={x} y={TOP} width={ZONE_W} height={ZONE_H} rx={8} fill={fill} stroke={stroke} strokeWidth={1} />
      <text x={x + ZONE_W / 2} y={TOP + ZONE_H + 14} textAnchor="middle" fontSize={9} fill={MUTED}>{sub}</text>
    </g>
  );
}

function Chip({ x, y, label, color, strike = false }: { x: number; y: number; label: string; color: string; strike?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={78} height={22} rx={4} fill="#ffffff" stroke={color} strokeWidth={1} strokeDasharray={strike ? "3 2" : undefined} />
      <text x={x + 39} y={y + 15} textAnchor="middle" fontSize={10} fontWeight={700} fill={color}>{label}</text>
    </g>
  );
}

function Arrow({ x1, x2, y, color }: { x1: number; x2: number; y: number; color: string }) {
  const dir = x2 > x1 ? 1 : -1;
  return (
    <g>
      <line x1={x1} x2={x2 - dir * 4} y1={y} y2={y} stroke={color} strokeWidth={1.25} />
      <path d={`M${x2},${y} L${x2 - dir * 6},${y - 4} L${x2 - dir * 6},${y + 4}Z`} fill={color} />
    </g>
  );
}

export default function PayrollPacketBoundaryViz() {
  return (
    <SceneShell
      eyebrow="공유 버퍼에서 전용 버퍼로"
      title="급여 패킷의 복사본을 검사한다"
      description="호스트와 함께 쓰는 공유 버퍼에서 TEE 안의 전용 버퍼로 자료를 복사한다. 큰 화면의 세로 점선은 두 버퍼의 경계다. 검사 결과에 따라 급여 기록이 달라진다."
      ariaLabel="공유 영역에서 복사한 급여 패킷을 전용 영역에서 검사한 뒤 결과만 내보내는 과정"
      scenes={SCENES}
      render={(active) => {
        const committed = active >= 2;
        return (
          <>
            <div className="space-y-2 text-sm leading-5 sm:hidden">
              <div className="space-y-1 rounded-lg border border-border p-2">
                <p className="font-semibold">{active === 3 ? "전용 버퍼에서 내보낸 결과" : "호스트가 받은 급여 패킷"}</p>
                <p>{active === 3 ? "포인터와 비밀 값 제외" : "네트워크에서 도착"}</p>
              </div>
              <p className="text-center">↓ 공유 버퍼</p>
              <div className="space-y-1 rounded-lg border border-border p-2">
                <p className="font-semibold">{["받은 자료 보관", "전용 버퍼에 복사", "전용 버퍼에 복사", "새 메시지를 호스트로 전송"][active]}</p>
                <p>{["입력 검사 전", "길이 초과로 거부", "길이와 형식, 순번 일치", "결과 메시지만 전달"][active]}</p>
              </div>
              <p className="font-semibold">급여 기록 · {committed ? "1회 갱신" : "이전 그대로"}</p>
            </div>
            <svg viewBox="0 0 340 184" className="mx-auto hidden h-auto w-full max-w-[560px] sm:block" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              <Zone x={HOST} title="호스트" sub="네트워크" fill="#f8fafc" stroke="#94a3b8" />
              <Zone x={SHARED} title="공유 버퍼" sub="호스트도 접근" fill="#fffbeb" stroke="#d97706" />
              <Zone x={PRIVATE} title="전용 버퍼" sub="TEE 소유" fill="#eff6ff" stroke={BLUE} />
              <line x1={GATE_X} x2={GATE_X} y1={TOP + 4} y2={TOP + ZONE_H - 4} stroke={INK} strokeWidth={1.25} strokeDasharray="2 2" />

              {active === 0 && (
                <g>
                  <Chip x={HOST + 8} y={46} label="급여 패킷" color={MUTED} />
                  <Arrow x1={HOST + 88} x2={SHARED + 6} y={57} color={MUTED} />
                  <Chip x={SHARED + 8} y={46} label="받은 자료" color="#b45309" />
                </g>
              )}

              {active === 1 && (
                <g>
                  <Chip x={SHARED + 8} y={46} label="받은 자료" color="#b45309" />
                  <Arrow x1={SHARED + 86} x2={PRIVATE + 6} y={57} color={MUTED} />
                  <Chip x={PRIVATE + 8} y={46} label="길이 초과" color={RED} />
                  <text x={PRIVATE + 47} y={88} textAnchor="middle" fontSize={10} fill={RED}>길이·형식·순번</text>
                  <text x={PRIVATE + 47} y={101} textAnchor="middle" fontSize={10} fontWeight={700} fill={RED}>✕ 검사 실패</text>
                  <Chip x={SHARED + 8} y={109} label="오류 응답" color={RED} />
                  <Arrow x1={SHARED + 6} x2={HOST + 88} y={120} color={RED} />
                  <Chip x={HOST + 8} y={109} label="거부" color={RED} />
                </g>
              )}

              {active === 2 && (
                <g>
                  <Chip x={SHARED + 8} y={46} label="받은 자료" color="#b45309" />
                  <Arrow x1={SHARED + 86} x2={PRIVATE + 6} y={57} color={GREEN} />
                  <Chip x={PRIVATE + 8} y={46} label="복사본" color={BLUE} />
                  <text x={PRIVATE + 47} y={88} textAnchor="middle" fontSize={10} fill={GREEN}>길이·형식·순번</text>
                  <text x={PRIVATE + 47} y={101} textAnchor="middle" fontSize={10} fontWeight={700} fill={GREEN}>✓ 통과</text>
                </g>
              )}

              {active === 3 && (
                <g>
                  <Chip x={PRIVATE + 8} y={42} label="비밀 값 제외" color={RED} strike />
                  <Chip x={PRIVATE + 8} y={70} label="새 메시지" color={BLUE} />
                  <Arrow x1={PRIVATE + 6} x2={SHARED + 88} y={81} color={BLUE} />
                  <Chip x={SHARED + 8} y={70} label="새 메시지" color="#b45309" />
                  <Arrow x1={SHARED + 6} x2={HOST + 88} y={81} color={MUTED} />
                  <Chip x={HOST + 8} y={70} label="결과 전송" color={MUTED} />
                </g>
              )}

              <rect x={PRIVATE + 8} y={112} width={78} height={38} rx={4} fill="#ffffff" stroke={committed ? BLUE : "#94a3b8"} strokeWidth={1} />
              <text x={PRIVATE + 47} y={127} textAnchor="middle" fontSize={10} fontWeight={700} fill={INK}>급여 기록</text>
              <text x={PRIVATE + 47} y={142} textAnchor="middle" fontSize={10} fill={committed ? BLUE : MUTED}>{committed ? "1회 갱신" : "이전 그대로"}</text>
            </svg>
          </>
        );
      }}
    />
  );
}
