import TcpSceneShell from "./TcpSceneShell";

/**
 * 본문 대응: #upgrade-chain — 설명용 고정 trace(실제 benchmark 아님).
 * socket 준비 0.4ms → TCP connect 28ms(누적 28.4) → Noise 17ms(45.4) → Yamux 4ms(49.4).
 */
const SEGMENTS = [
  { name: "socket 준비", ms: 0.4, color: "#94a3b8" },
  { name: "TCP connect", ms: 28, color: "#64748b" },
  { name: "Noise", ms: 17, color: "#2563eb" },
  { name: "Yamux", ms: 4, color: "#16a34a" },
] as const;

const ENDS = SEGMENTS.map((_, index) => SEGMENTS.slice(0, index + 1).reduce<number>((sum, item) => sum + item.ms, 0));
const STARTS = ENDS.map((end, index) => end - SEGMENTS[index].ms);
const TOTAL = ENDS[ENDS.length - 1];

const W = 320;
const H = 150;
const LEFT = 16;
const RIGHT = 16;
const BAR_Y = 44;
const BAR_H = 26;
const x = (ms: number) => LEFT + (ms / TOTAL) * (W - LEFT - RIGHT);

const SCENES = [
  { label: "Socket 준비", summary: "0.4ms", note: "주소를 읽고 설정을 적용했다. 아직 SYN을 보내 연결을 확정하기 전이다.", upto: 0 },
  { label: "Raw TCP", summary: "0.4 + 28 = 28.4ms", note: "순서대로 바이트를 전달하는 통로가 생겨 TCP 측정은 여기서 끝난다. 밥의 PeerId는 아직 확인하지 못했다.", upto: 1 },
  { label: "Noise 인증", summary: "28.4 + 17 = 45.4ms", note: "Noise가 키와 신원의 관계를 검증해 상대의 실제 PeerId를 얻었다. 하위 스트림을 열 다중화 계층은 아직 없다.", upto: 2 },
  { label: "Swarm-ready", summary: "45.4 + 4 = 49.4ms", note: "Yamux까지 끝나면 PeerId와 StreamMuxer를 연결 풀에 넘긴다. 여기서 밥의 ID와 맞는지 확인한다. 병목을 찾으려면 28.4ms와 49.4ms에 각각 무엇이 끝났는지 구분해야 한다.", upto: 3 },
] as const;

export default function ReadyTimelineViz() {
  return (
    <TcpSceneShell
      eyebrow="두 개의 완료 시점"
      title="TCP 연결이 끝나면 무엇이 남을까?"
      description="가로축은 연결 시도부터 흐른 시간이다. 0.4, 28, 17, 4ms는 순서대로 실행한다고 가정한 예시다. 실제 측정값은 아니다. 점선 칸은 아직 지나지 않은 단계다."
      ariaLabel="socket 준비, TCP connect, Noise, Yamux가 이어져 28.4ms와 49.4ms에 각각 완료되는 시간 막대"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[600px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {SEGMENTS.map((segment, index) => {
              const done = index <= scene.upto;
              const x0 = x(STARTS[index]);
              const width = Math.max(x(ENDS[index]) - x0, 2);
              return (
                <g key={segment.name}>
                  <rect
                    x={x0}
                    y={BAR_Y}
                    width={width}
                    height={BAR_H}
                    fill={done ? segment.color : "#ffffff"}
                    fillOpacity={done ? 0.9 : 0}
                    stroke={done ? segment.color : "#94a3b8"}
                    strokeWidth={1}
                    strokeDasharray={done ? undefined : "3 3"}
                  />
                </g>
              );
            })}
            <text x={(x(STARTS[1]) + x(ENDS[1])) / 2} y={BAR_Y + 18} textAnchor="middle" fontSize={13} fontWeight={600} fill={scene.upto >= 1 ? "#ffffff" : "#64748b"}>TCP connect 28</text>
            <text x={(x(STARTS[2]) + x(ENDS[2])) / 2} y={BAR_Y + 18} textAnchor="middle" fontSize={13} fontWeight={600} fill={scene.upto >= 2 ? "#ffffff" : "#64748b"}>Noise 17</text>
            <text x={x(TOTAL)} y={BAR_Y - 8} textAnchor="end" fontSize={12} fill="#64748b">Yamux 4</text>
            <text x={x(0)} y={BAR_Y - 8} textAnchor="start" fontSize={12} fill="#64748b">socket 준비 0.4</text>

            <line x1={x(ENDS[1])} x2={x(ENDS[1])} y1={BAR_Y - 2} y2={BAR_Y + BAR_H + 30} stroke="#64748b" strokeWidth={1} strokeDasharray={scene.upto >= 1 ? undefined : "2 3"} />
            <text x={x(ENDS[1])} y={BAR_Y + BAR_H + 44} textAnchor="middle" fontSize={13} fontWeight={scene.upto >= 1 ? 700 : 400} fill={scene.upto >= 1 ? "#475569" : "#94a3b8"}>TCP 지표 끝 28.4ms</text>

            <line x1={x(TOTAL)} x2={x(TOTAL)} y1={BAR_Y - 2} y2={BAR_Y + BAR_H + 56} stroke="#16a34a" strokeWidth={1} strokeDasharray={scene.upto >= 3 ? undefined : "2 3"} />
            <text x={x(TOTAL)} y={BAR_Y + BAR_H + 68} textAnchor="end" fontSize={13} fontWeight={scene.upto >= 3 ? 700 : 400} fill={scene.upto >= 3 ? "#15803d" : "#94a3b8"}>Swarm-ready 49.4ms</text>
          </svg>
        );
      }}
    />
  );
}
