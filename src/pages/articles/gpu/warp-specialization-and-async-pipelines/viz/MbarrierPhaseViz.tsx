import SceneShell from "./SceneShell";

/**
 * 본문 대응: #mbarrier-handshake — stage 하나의 full barrier 가 도착 1 과 transaction byte 32,768 을 세다가
 * 둘 다 0 이 되면 phase 를 뒤집고, consumer 는 기다리는 parity 를 들고 다닌다.
 * A·B 가 16 KB 씩 끝나는 순서(A 먼저)는 설명용 가정.
 */
const FULL_BYTES = 32768;

interface State {
  arrivals: number;
  bytes: number;
  phaseBit: 0 | 1;
  waitParity: 0 | 1;
  released: boolean;
  from: "none" | "producer" | "tma";
}

const STATES: readonly State[] = [
  { arrivals: 1, bytes: 0, phaseBit: 0, waitParity: 0, released: false, from: "none" },
  { arrivals: 0, bytes: 32768, phaseBit: 0, waitParity: 0, released: false, from: "producer" },
  { arrivals: 0, bytes: 16384, phaseBit: 0, waitParity: 0, released: false, from: "tma" },
  { arrivals: 0, bytes: 0, phaseBit: 1, waitParity: 0, released: true, from: "tma" },
  { arrivals: 1, bytes: 0, phaseBit: 1, waitParity: 1, released: false, from: "none" },
];

const SCENES = [
  { label: "초기 상태", summary: "한 명의 도착을 기다린다", note: "full은 한 명의 도착을 기다리도록 초기화한다. 소비자는 try_wait.parity로 차례 0이 끝나기를 기다린다." },
  { label: "생산자 도착", summary: "남은 인원 0명과 32,768바이트", note: "생산자 한 명이 도착하면서 32KiB를 받을 예정이라고 적는다. 사람은 다 왔지만 입력이 남아서 차례는 그대로다." },
  { label: "A 도착", summary: "32,768 − 16,384 = 16,384", note: "TMA가 한 번 복사를 끝낼 때마다 complete_tx로 옮긴 바이트 수만큼 뺀다. 이 예에서는 A의 16KiB가 먼저 왔다고 가정한다." },
  { label: "B 도착", summary: "남은 인원과 바이트 수가 모두 0", note: "남은 두 수가 0이 되면서 차례 0이 끝나고 비트가 1로 바뀐다. 차례 0의 완료를 기다리던 소비자가 이 칸을 읽는다." },
  { label: "다음 바퀴", summary: "차례 1 완료 대기", note: "한 바퀴 돌아 같은 칸에 오면 배리어는 다시 한 명의 도착을 기다린다. 소비자도 차례 1을 확인하므로 지난 차례 0의 완료를 이번 신호로 잘못 읽지 않는다." },
] as const;

const C = { producer: "#0284c7", tma: "#0891b2", barrier: "#4f46e5", consumer: "#d97706", stop: "#dc2626", go: "#059669", base: "#64748b" } as const;

export default function MbarrierPhaseViz() {
  return (
    <SceneShell
      eyebrow="mbarrier가 세는 두 수"
      title="대표 한 명과 32KiB가 모두 오면 차례 비트가 바뀐다"
      description="가운데는 한 칸의 입력이 다 왔는지 알리는 full 배리어다. 공유 메모리에 둔 64비트 mbarrier가 아직 안 온 참여자 수와 바이트 수를 센다. 0과 1을 번갈아 써서 차례를 구별한다."
      ariaLabel="full에서 남은 인원과 기다리는 바이트 수가 0이 돼 차례가 바뀌는 과정"
      scenes={SCENES}
      render={(active) => {
        const s = STATES[active];
        const gauge = (s.bytes / FULL_BYTES) * 104;
        return (
          <svg viewBox="0 0 360 214" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <rect x={6} y={14} width={92} height={40} rx={8} fill={s.from === "producer" ? `${C.producer}22` : "none"} stroke={C.producer} strokeWidth={1} />
            <text x={52} y={31} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.producer}>생산자</text>
            <text x={52} y={45} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.8}>대표 한 명</text>
            <rect x={6} y={78} width={92} height={40} rx={8} fill={s.from === "tma" ? `${C.tma}22` : "none"} stroke={C.tma} strokeWidth={1} />
            <text x={52} y={95} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tma}>TMA</text>
            <text x={52} y={109} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.8}>전송 장치</text>

            {s.from === "producer" ? (
              <>
                <line x1={98} y1={34} x2={124} y2={50} stroke={C.producer} strokeWidth={1.25} />
                <text x={52} y={68} textAnchor="middle" fontSize={12} fill={C.producer}>도착 알림</text>
              </>
            ) : null}
            {s.from === "tma" ? (
              <>
                <line x1={98} y1={98} x2={124} y2={82} stroke={C.tma} strokeWidth={1.25} />
                <text x={52} y={134} textAnchor="middle" fontSize={12} fill={C.tma}>완료 알림</text>
              </>
            ) : null}

            <rect x={126} y={14} width={124} height={118} rx={10} fill={`${C.barrier}0f`} stroke={C.barrier} strokeWidth={1} />
            <text x={188} y={30} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.barrier}>도착 신호 full</text>
            <text x={136} y={52} fontSize={12} fill="currentColor">남은 인원</text>
            <text x={240} y={52} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">{s.arrivals}</text>
            <text x={136} y={74} fontSize={12} fill="currentColor">남은 양</text>
            <text x={240} y={74} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">{s.bytes.toLocaleString("en-US")}</text>
            <rect x={136} y={80} width={104} height={8} fill="none" stroke={C.base} strokeWidth={1} />
            <rect x={136} y={80} width={gauge} height={8} fill={`${C.barrier}66`} />
            <text x={136} y={112} fontSize={12} fill="currentColor">차례 비트</text>
            <text x={240} y={112} textAnchor="end" fontSize={12} fontWeight={700} fill={active === 3 ? C.go : "currentColor"}>{active === 3 ? "0 → 1" : s.phaseBit}</text>

            <line x1={250} y1={60} x2={270} y2={60} stroke={s.released ? C.go : C.base} strokeWidth={s.released ? 1.25 : 1} strokeDasharray={s.released ? undefined : "3 3"} />
            <rect x={272} y={14} width={82} height={92} rx={8} fill={s.released ? `${C.go}1a` : `${C.stop}10`} stroke={s.released ? C.go : C.stop} strokeWidth={1} />
            <text x={313} y={31} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.consumer}>소비자</text>
            <text x={313} y={52} textAnchor="middle" fontSize={12} fill="currentColor">완료 대기</text>
            <text x={313} y={65} textAnchor="middle" fontSize={12} fill="currentColor">차례 {s.waitParity}</text>
            <text x={313} y={90} textAnchor="middle" fontSize={12} fontWeight={700} fill={s.released ? C.go : C.stop}>{s.released ? "읽기 시작" : "멈춤"}</text>

            <line x1={6} y1={150} x2={354} y2={150} stroke={C.base} strokeWidth={1} opacity={0.4} />
            {[0, 1].map((lap) => {
              const current = (active === 4 ? 1 : 0) === lap;
              return (
                <g key={lap} opacity={current ? 1 : 0.3}>
                  <rect x={6 + lap * 178} y={162} width={170} height={40} rx={8} fill="none" stroke={current ? C.barrier : C.base} strokeWidth={1} />
                  <text x={91 + lap * 178} y={179} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">{lap === 0 ? "첫 바퀴" : "둘째 바퀴"}</text>
                  <text x={91 + lap * 178} y={194} textAnchor="middle" fontSize={12} fill="currentColor">{lap === 0 ? "차례 0 완료 대기" : "차례 1 완료 대기"}</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
